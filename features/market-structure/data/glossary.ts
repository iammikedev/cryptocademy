/**
 * Module 01 glossary excerpts — short definitions for the sidebar.
 */

export const STRUCTURE_GLOSSARY: Record<string, { term: string; definition: string }> = {
  hh: {
    term: "Higher High (HH)",
    definition: "A swing high that prints above the previous swing high — buyers extending the uptrend.",
  },
  hl: {
    term: "Higher Low (HL)",
    definition: "A swing low that holds above the previous swing low — demand defending the trend.",
  },
  lh: {
    term: "Lower High (LH)",
    definition: "A swing high that fails below the prior high — sellers capping upside momentum.",
  },
  ll: {
    term: "Lower Low (LL)",
    definition: "A swing low below the previous low — sellers driving continuation lower.",
  },
  bos: {
    term: "Break of Structure (BOS)",
    definition: "Price closes beyond a key swing in the direction of the trend — continuation confirmation.",
  },
  choch: {
    term: "Change of Character (CHOCH)",
    definition: "First break against the prior trend — early warning that character may be shifting.",
  },
  range: {
    term: "Range",
    definition: "Overlapping swings without clear HH/HL or LH/LL progression — liquidity often builds at edges.",
  },
  swing: {
    term: "Swing point",
    definition: "A local peak or trough used to define structure — the building block of trend reading.",
  },
};

export type GlossaryKey = keyof typeof STRUCTURE_GLOSSARY;
