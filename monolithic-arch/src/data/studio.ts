import { StudioMember, Award, PressItem } from '@/types';

export const studioMembers: StudioMember[] = [
  {
    name: 'Dr. Elias Voss',
    role: 'Founding Partner',
    bio: 'Architect and theorist. Educated at ETH Zurich and Harvard GSD. Elias leads the practice with a focus on material rationalism and contextual minimalism.',
    image: '/images/projects/studio-partner-1.jpg'
  },
  {
    name: 'Lina Moreau',
    role: 'Founding Partner',
    bio: 'Architect and urbanist. Previously at Herzog & de Meuron. Lina directs large-scale commissions with an emphasis on civic presence and temporal endurance.',
    image: '/images/projects/studio-partner-2.jpg'
  }
];

export const awards: Award[] = [
  { publication: 'Architectural Digest', award: 'AD100', year: 2024 },
  { publication: 'Detail Magazine', award: 'Detail Award', year: 2023 },
  { publication: 'Wallpaper*', award: 'Architect of the Year', year: 2022 },
  { publication: 'RIBA', award: 'International Award', year: 2023 }
];

export const press: PressItem[] = [
  { year: 2024, headline: 'Architecture of Quiet Permanence', publication: 'Architectural Digest', link: '#' },
  { year: 2023, headline: 'Material Restraint', publication: 'Detail Magazine', link: '#' },
  { year: 2022, headline: 'STUDIO MONOLITH: The New Minimal', publication: 'Wallpaper*', link: '#' }
];
