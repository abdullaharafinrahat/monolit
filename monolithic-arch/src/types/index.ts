export interface Project {
  id: number;
  slug: string;
  title: string;
  location: string;
  year: number;
  category: 'Residential' | 'Commercial' | 'Institutional' | 'Urban';
  scale: string;
  client: string;
  program: string;
  engineer: string;
  climate: string;
  awards: string[];
  description: string;
  narrative: string;
  coordinates: [number, number];
  images: {
    main: string;
    gallery: string[];
  };
}

export interface StudioMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface Award {
  publication: string;
  award: string;
  year: number;
}

export interface PressItem {
  year: number;
  headline: string;
  publication: string;
  link: string;
}

export type FilterCategory = 'All' | 'Residential' | 'Commercial' | 'Institutional' | 'Urban';
