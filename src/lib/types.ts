export type TourCategory = "Tour" | "Privado" | "Grupo" | "Experiencia" | "Regalo";
export type TourTypeFilter = "Grupo" | "Privado" | "Corporativo";
export type TourTime = "Almuerzo" | "Cena";

export type Tour = {
  id: string;
  name: string;
  description: string;
  priceLabel: string;
  priceValue: number | null;
  category: TourCategory;
  badge?: string;
  duration: string;
  type: TourTypeFilter;
  time: TourTime;
  highlights: string[];
  image: string;
  popularScore: number;
};

export type Testimonial = {
  id: string;
  author: string;
  country: string;
  quote: string;
  service: string;
};
