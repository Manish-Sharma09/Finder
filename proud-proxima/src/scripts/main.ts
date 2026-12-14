// Progressive enhancement. The page reads and navigates without this file; it adds the header
// state, the mobile menu, the shared "what do you need" choice, copy-to-clipboard and the brief.
// Every state changes on the event itself and CSS transitions show it, so a second tap mid-way
// turns an animation around instead of waiting for it (interrupt-ui).

const root = document.documentElement;

/* ---------- Header hairline ----------
   A 1px sentinel at the top of the page, watched by an IntersectionObserver: no scroll listener
   runs while the visitor scrolls. */
const header = document.querySelector<HTMLElement>('[data-header]');
const sentinel = document.querySelector<HTMLElement>('[data-top-sentinel]');

if (header && sentinel && 'IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    header.toggleAttribute('data-scrolled', !entry.isIntersecting);
  }).observe(sentinel);
}

/* ---------- Mobile menu ---------- */
const menuButton = document.querySelector<HTMLButtonElement>('[data-menu-button]');
const menu = document.querySelector<HTMLElement>('[data-menu]');

if (header && menuButton && menu) {
  const isOpen = () => header.hasAttribute('data-open');

  const setOpen = (open: boolean, returnFocus = false) => {
    header.toggleAttribute('data-open', open);
    root.toggleAttribute('data-menu-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.inert = !open;
    if (!open && returnFocus) menuButton.focus();
  };

  menuButton.addEventListener('click', () => setOpen(!isOpen()));

  // A link in the menu closes it before the browser follows the link, so the page is unlocked
  // and scrolls to the section.
  menu.addEventListener('click', (event) => {
    if ((event.target as Element).closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) setOpen(false, true);
  });

  // Rotating a tablet to a width where the menu doesn't exist closes it.
  window.matchMedia('(min-width: 48rem)').addEventListener('change', (event) => {
    if (event.matches && isOpen()) setOpen(false);
  });
}

/* ---------- What do you need ----------
   The same service can be ticked in three places: the hero slip, the services list and the
   brief form. They are one choice: ticking any of them ticks (or unticks) all the others. */
const needs = () => document.querySelectorAll<HTMLInputElement>('input[type="checkbox"][name="need"]');

document.addEventListener('change', (event) => {
  const input = event.target as HTMLInputElement;
  if (input.type !== 'checkbox' || input.name !== 'need') return;
  needs().forEach((other) => {
    if (other !== input && other.value === input.value) other.checked = input.checked;
  });
});

// A visit that arrives with ?need=… (the slip sent without JavaScript) keeps its choice.
new URLSearchParams(window.location.search).getAll('need').forEach((value) => {
  needs().forEach((input) => {
    if (input.value === value) input.checked = true;
  });
});

/* ---------- Hero slip ----------
   "Send brief" carries the ticked services down to the brief and puts the cursor in the first
   field. Without JavaScript the slip is a plain GET form that lands on #contact. */
const slip = document.querySelector<HTMLFormElement>('[data-slip]');
const contact = document.getElementById('contact');

if (slip && contact) {
  slip.addEventListener('submit', (event) => {
    event.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('brief-name')?.focus({ preventScroll: true });
    contact.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  });
}

/* ---------- Copy email ---------- */
async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers and non-secure contexts: a hidden field and execCommand.
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
    document.body.append(field);
    field.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    field.remove();
    return ok;
  }
}

document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
  const status = button.closest('dd')?.querySelector<HTMLElement>('[data-copy-status]');
  let timer = 0;

  button.addEventListener('click', async () => {
    const text = button.dataset.copy ?? '';
    const ok = await copyText(text);
    window.clearTimeout(timer);

    if (ok) {
      button.setAttribute('data-copied', '');
      if (status) status.textContent = 'Email address copied';
      timer = window.setTimeout(() => {
        button.removeAttribute('data-copied');
        if (status) status.textContent = '';
      }, 1800);
      return;
    }

    // Copying is blocked: select the address on the page so it can be copied by hand.
    const address = button.closest('dd')?.querySelector('[data-email-text]');
    if (address) window.getSelection()?.selectAllChildren(address);
    if (status) status.textContent = 'Copy is blocked here. The address is selected; copy it with your keyboard.';
  });
});

/* ---------- Project brief form ----------
   Errors show on submit and then clear as the visitor types. Each error line already has its
   height reserved, so showing one moves nothing. */
const form = document.querySelector<HTMLFormElement>('[data-brief]');

if (form) {
  const name = form.elements.namedItem('name') as HTMLInputElement;
  const details = form.elements.namedItem('details') as HTMLTextAreaElement;
  const status = form.querySelector<HTMLElement>('[data-brief-status]');
  const email = form.dataset.email ?? '';
  const whatsapp = form.dataset.whatsapp ?? '';

  const messages: Record<string, string> = {
    name: 'Add your name so I know who is writing.',
    details: 'Add a line or two about the project.',
  };

  const setError = (field: HTMLInputElement | HTMLTextAreaElement, message: string) => {
    const slot = form.querySelector<HTMLElement>(`[data-error-for="${field.name}"]`);
    if (slot) slot.textContent = message;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  };

  const check = (field: HTMLInputElement | HTMLTextAreaElement) => {
    const ok = field.value.trim().length > 0;
    setError(field, ok ? '' : messages[field.name]);
    return ok;
  };

  for (const field of [name, details]) {
    field.addEventListener('input', () => {
      if (field.hasAttribute('aria-invalid')) check(field);
    });
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nameOk = check(name);
    const detailsOk = check(details);
    if (!nameOk || !detailsOk) {
      (nameOk ? details : name).focus();
      return;
    }

    const via = (event.submitter as HTMLButtonElement | null)?.value === 'email' ? 'email' : 'whatsapp';
    const picked = [...form.querySelectorAll<HTMLInputElement>('input[name="need"]:checked')].map((i) => i.value);
    const who = name.value.trim();
    const message = [
      `Hi Manish, I’m ${who}.`,
      picked.length > 0 ? `I need: ${picked.join(', ')}` : null,
      '',
      details.value.trim(),
    ]
      .filter((line) => line !== null)
      .join('\n');

    if (via === 'email') {
      const subject = encodeURIComponent(`Project brief from ${who}`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${encodeURIComponent(message)}`;
      if (status) status.textContent = 'Your mail app should open with the brief ready to send.';
    } else {
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
      if (status) status.textContent = 'WhatsApp opened in a new tab with your brief filled in.';
    }
  });
}
