export type ImpressumSection = {
  title: string;
  lines: readonly string[];
};

export type ImpressumContent = {
  seoTitle: string;
  description: string;
  title: string;
  subtitle: string;
  /** Rendered in the left column of the mockup layout. */
  left: readonly ImpressumSection[];
  /** Rendered in the right column of the mockup layout. */
  right: readonly ImpressumSection[];
  note?: string;
};
