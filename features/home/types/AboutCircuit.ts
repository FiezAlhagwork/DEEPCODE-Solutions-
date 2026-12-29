/** The rendered elements the About section's wires are measured from. */
export type AboutCircuitElements = {
  /** What the wires are positioned against. */
  wrap: HTMLElement;
  /** The row holding the text and the processor. */
  top: HTMLElement;
  chip: HTMLElement;
  /** The processor's outline, which the wires leave from. */
  body: SVGRectElement;
  cards: HTMLElement[];
  wires: SVGPathElement[];
  pulses: SVGPathElement[];
};
