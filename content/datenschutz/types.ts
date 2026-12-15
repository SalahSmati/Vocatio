export type DatenschutzSection = {
  title: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
  afterParagraphs?: readonly string[];
  lines?: readonly string[];
  placeholder?: string;
};

export type DatenschutzContent = {
  seoTitle: string;
  description: string;
  hero: {
    title: string;
    subline: string;
    intro: string;
    actions: readonly { label: string; href: string }[];
    imageSrc: string;
    imageAlt: string;
  };
  intro: string;
  sections: readonly DatenschutzSection[];
  note?: string;
};
