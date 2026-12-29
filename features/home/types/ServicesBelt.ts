export type ServicesBeltOptions = {
  section: HTMLElement;
  belt: HTMLElement;
  rtl: boolean;
  reducedMotion: boolean;
  /** Called when another service's card reaches the light line. */
  onShow: (index: number) => void;
};
