import type { IconRowItem } from "@/components/IconRow";

export type CareerItem = {
  id: string;
  title: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
  afterItems?: readonly string[];
};

export type MichaelFrankeContent = {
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
  iconRow: { heading: string; items: readonly IconRowItem[] };
  intro: { title: string; paragraphs: readonly string[] };
  career: { items: readonly CareerItem[] };
  signature: { claim: string; lines: readonly string[] };
};
