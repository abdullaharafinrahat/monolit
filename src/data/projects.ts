import { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 1,
    slug: 'house-at-lake-lucerne',
    title: 'House at Lake Lucerne',
    location: 'Lucerne, Switzerland',
    year: 2022,
    category: 'Residential',
    scale: '580 m²',
    client: 'Private Family',
    program: 'Single-family residence',
    engineer: 'Buro Happold',
    climate: 'Passive house standards, geothermal',
    awards: ['RIBA International Award 2023'],
    description: 'Cantilevered timber and glass residence overlooking Lake Lucerne.',
    narrative: 'A monolithic volume that appears to float above the lake, anchored by raw board-formed concrete and dark stained timber. Light is orchestrated through a series of precisely positioned skylights and clerestory windows.',
    coordinates: [47.0502, 8.3093],
    images: {
      main: '/images/projects/project-1-ext.jpg',
      gallery: ['/images/projects/project-1-ext.jpg', '/images/projects/project-1-int.jpg', '/images/projects/project-1-det.jpg']
    }
  },
  {
    id: 2,
    slug: 'vitra-pavilion-gallery',
    title: 'Vitra Pavilion Gallery',
    location: 'Weil am Rhein, Germany',
    year: 2021,
    category: 'Institutional',
    scale: '1,240 m²',
    client: 'Vitra Design Museum',
    program: 'Exhibition pavilion',
    engineer: 'Werner Sobek',
    climate: 'Natural ventilation, solar shading',
    awards: ['Mies van der Rohe Nominee 2022'],
    description: 'Low-slung limestone cultural building with sweeping glass facade.',
    narrative: 'A refined limestone volume that gently merges with the Vitra campus landscape. The sweeping glass facade reflects the surrounding gardens while creating serene white cube interiors.',
    coordinates: [47.6045, 7.6190],
    images: {
      main: '/images/projects/project-2-ext.jpg',
      gallery: ['/images/projects/project-2-ext.jpg', '/images/projects/project-2-int.jpg']
    }
  },
  {
    id: 3,
    slug: 'sihl-river-urban-masterplan',
    title: 'Sihl River Urban Masterplan',
    location: 'Zurich, Switzerland',
    year: 2023,
    category: 'Urban',
    scale: '4,800 m²',
    client: 'City of Zurich',
    program: 'Mixed-use office + public space',
    engineer: 'ARUP',
    climate: 'Net-zero ready, rooftop gardens',
    awards: ['Swiss Architecture Award 2024'],
    description: 'Sustainable urban office building with bronze louvers.',
    narrative: 'A contemporary landmark that defines the new urban edge of the Sihl River. Vertical bronze louvers create a dynamic facade responding to solar movement while providing thermal performance.',
    coordinates: [47.3769, 8.5417],
    images: {
      main: '/images/projects/project-3-ext.jpg',
      gallery: ['/images/projects/project-3-ext.jpg', '/images/projects/project-3-int.jpg']
    }
  },
  {
    id: 4,
    slug: 'kytos-pavilion',
    title: 'Kytos Pavilion',
    location: 'Black Forest, Germany',
    year: 2020,
    category: 'Residential',
    scale: '142 m²',
    client: 'Private Collector',
    program: 'Artist retreat',
    engineer: 'Structural Studio',
    climate: 'Off-grid capable, wood heating',
    awards: ['Detail Award 2021'],
    description: 'Minimal black steel and glass forest pavilion.',
    narrative: 'A silent black steel pavilion set within the pine forest. The structure disappears into reflections and mist, creating a contemplative space for creation and observation.',
    coordinates: [48.2094, 8.1247],
    images: {
      main: '/images/projects/project-4-ext.jpg',
      gallery: ['/images/projects/project-4-ext.jpg', '/images/projects/project-4-int.jpg']
    }
  },
  {
    id: 5,
    slug: 'gothard-stone-winery',
    title: 'Gothard Stone Winery',
    location: 'Ticino, Switzerland',
    year: 2024,
    category: 'Commercial',
    scale: '2,150 m²',
    client: 'Gothard Estates',
    program: 'Winery + tasting rooms',
    engineer: 'Canton Engineering',
    climate: 'Earth-sheltered, geothermal',
    awards: ['Architonic Award 2025'],
    description: 'Monolithic granite winery carved into terraced vineyard.',
    narrative: 'A raw granite mass emerging from the terraced hillside. The winery is an exercise in material permanence and the careful choreography of light within earth-bound spaces.',
    coordinates: [46.2395, 8.9763],
    images: {
      main: '/images/projects/project-3-ext.jpg', // fallback to existing image
      gallery: ['/images/projects/project-3-ext.jpg', '/images/projects/project-3-int.jpg']
    }
  }
];