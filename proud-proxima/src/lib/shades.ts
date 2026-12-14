// The six paint shades of the shade card. Each is a four-step tint ladder (1 lightest, 4 deepest);
// the CSS for every ladder lives in global.css under [data-shade]. Components only pick a name.

export const shadeNames = ['indigo', 'rani', 'turmeric', 'peacock', 'vermilion', 'slate'] as const;
export type ShadeName = (typeof shadeNames)[number];

/** The shade a project uses: its own, or the next one in order. */
export function shadeFor(index: number, own?: ShadeName): ShadeName {
  return own ?? shadeNames[index % shadeNames.length];
}

/** A readable URL fragment for a name: "VelocityX and DTCX" → "velocityx-and-dtcx". */
export function slug(text: string): string {
  return (
    text
      .normalize('NFKD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60) || 'item'
  );
}
