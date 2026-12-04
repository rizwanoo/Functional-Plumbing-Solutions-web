export type RoutePath = '/' | '/services' | '/work' | '/about-contact';

export const BRAND = {
  name: 'Functional Plumbing Solutions',
  shortName: 'Functional Plumbing',
  instagramHandle: '@functional_plumbing_solutions',
  instagramUrl: 'https://www.instagram.com/functional_plumbing_solutions/',
  profileName: 'DiegoSanDiego',
  tagline: 'Plumber with functional solutions.',
  stats: {
    posts: '45',
    followers: '~455',
    following: '~419',
  },
  logoPath: '/assets/images/functional-plumbing-solutions/original-logo/profile-logo-150x150.jpg',
} as const;

export const EDITORIAL_IMAGERY = {
  heroManifold: '/src/assets/images/hero_plumbing_architecture_1796376607915.jpg',
  wrenchCraft: '/src/assets/images/craft_pipe_wrench_tools_1796376607087.jpg',
  bathFixture: '/src/assets/images/fixture_architectural_bath_1796376609490.jpg',
  copperLines: '/src/assets/images/water_heater_copper_lines_1796376609130.jpg',
  kitchenInstall: '/src/assets/images/kitchen_fixture_install_1796376611344.jpg',
} as const;

export interface ServiceScope {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export const PLUMBING_SCOPES: ServiceScope[] = [
  {
    id: 'water-supply-pipework',
    number: '01',
    title: 'Water Supply & Copper / PEX Pipework',
    subtitle: 'Structured manifolds, clean runs, dependable shutoffs',
    description:
      'Methodical supply routing built for clear access, balanced flow, and long-term serviceability. Every valve, union, and support bracket is aligned so future maintenance remains straightforward.',
    highlights: [
      'Copper and PEX supply line routing and replacement',
      'Quarter-turn brass ball valve and shutoff upgrades',
      'Pressure regulation and clean mechanical manifold layouts',
    ],
    image: EDITORIAL_IMAGERY.heroManifold,
    imageAlt: 'Clean architectural copper and brass water supply manifold assembly',
  },
  {
    id: 'plumbing-installations',
    number: '02',
    title: 'Plumbing Installations & Fixture Upgrades',
    subtitle: 'Clean finish carpentry meets watertight connections',
    description:
      'From architectural faucets and stone apron sinks to wall-mounted rough-in valves, installations are measured, level, and leak-tested before final handoff.',
    highlights: [
      'Kitchen and bathroom faucet, sink, and trim installations',
      'Supply stops, braided risers, and trap assemblies',
      'New build and remodel fixture rough-in through finish trim',
    ],
    image: EDITORIAL_IMAGERY.kitchenInstall,
    imageAlt: 'Modern kitchen apron sink with brushed brass gooseneck faucet installation',
  },
  {
    id: 'plumbing-repairs',
    number: '03',
    title: 'Plumbing Repairs & Leak Diagnostics',
    subtitle: 'Practical troubleshooting that fixes the root cause',
    description:
      'Targeted diagnostics to isolate pressure drops, weeping joints, faulty cartridges, and worn piping—delivering durable repairs without unnecessary disruption.',
    highlights: [
      'Active leak tracing and faulty fitting replacement',
      'Valve, cartridge, and supply line repair',
      'Mechanical joint tightening, resealing, and pressure verification',
    ],
    image: EDITORIAL_IMAGERY.wrenchCraft,
    imageAlt: 'Heavy-duty red pipe wrench alongside brass valves, copper elbows, and PEX tubing',
  },
  {
    id: 'water-heating-systems',
    number: '04',
    title: 'Water Heating & Mechanical Connections',
    subtitle: 'Tidy copper headers and reliable domestic hot water',
    description:
      'Clean hot-and-cold transition piping, dedicated isolation valves, and pressure monitoring so domestic water heating operates safely and predictably.',
    highlights: [
      'Hot and cold supply tie-ins and isolation ball valves',
      'Pressure gauge verification and thermal expansion readiness',
      'Clean mechanical wall organization and clear line labeling',
    ],
    image: EDITORIAL_IMAGERY.copperLines,
    imageAlt: 'Parallel soldered copper hot and cold water lines with brass shutoffs and pressure gauge',
  },
  {
    id: 'bathroom-kitchen-plumbing',
    number: '05',
    title: 'Bathroom & Kitchen Plumbing',
    subtitle: 'Concealed rough-ins tailored to architectural interiors',
    description:
      'Coordinated rough-in depth, balanced hot/cold mixing, and precise drain alignment for modern residential kitchens, baths, and utility spaces.',
    highlights: [
      'Shower mixing valves, risers, and multi-outlet trims',
      'Vanity waste lines, wall-hung rough-ins, and basin drains',
      'Appliance water connections and under-sink trap configurations',
    ],
    image: EDITORIAL_IMAGERY.bathFixture,
    imageAlt: 'Bright architectural bathroom featuring brushed brass wall-mounted fixtures and stone basin',
  },
];

export const SERVICE_FORM_OPTIONS = [
  'General Plumbing & Diagnostics',
  'Plumbing Installations',
  'Plumbing Repairs & Leak Resolution',
  'Water Supply & Pipework',
  'Water Heating Systems',
  'Bathroom & Kitchen Plumbing',
  'Drainage & Flow Maintenance',
  'Other Plumbing Project',
] as const;

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  sourceNote: string;
  image: string;
  aspect: 'wide' | 'tall' | 'portrait';
}

export const GALLERY_STUDIES: GalleryItem[] = [
  {
    id: 'brand-portrait',
    title: 'DiegoSanDiego — @functional_plumbing_solutions',
    category: 'Verified Brand Portrait · Original Instagram Profile',
    caption:
      'Original downloaded profile photograph from @functional_plumbing_solutions featuring the plumber with a red pipe wrench and stocked leather tool belt.',
    sourceNote: 'Original Instagram Profile Asset',
    image: BRAND.logoPath,
    aspect: 'portrait',
  },
  {
    id: 'manifold-study',
    title: 'Parallel Copper & Brass Distribution Manifold',
    category: 'Craft Study · Water Supply Architecture',
    caption:
      'Editorial illustration of structured copper risers, quarter-turn shutoff valves, and pressure monitoring.',
    sourceNote: 'Editorial Craft Study',
    image: EDITORIAL_IMAGERY.heroManifold,
    aspect: 'wide',
  },
  {
    id: 'workbench-tools',
    title: 'Pipe Wrench, Brass Compression & PEX Assembly',
    category: 'Craft Study · Tools & Fittings',
    caption:
      'Editorial close-up highlighting heavy-duty wrench work, brass ball valves, and clean copper couplings.',
    sourceNote: 'Editorial Craft Study',
    image: EDITORIAL_IMAGERY.wrenchCraft,
    aspect: 'tall',
  },
  {
    id: 'copper-header',
    title: 'Soldered Hot & Cold Mechanical Wall',
    category: 'Craft Study · Water Heating & Isolation',
    caption:
      'Editorial study of clean horizontal and vertical copper transitions with dedicated isolation valves.',
    sourceNote: 'Editorial Craft Study',
    image: EDITORIAL_IMAGERY.copperLines,
    aspect: 'tall',
  },
  {
    id: 'bath-brass',
    title: 'Architectural Brass Trim & Stone Vessel Basin',
    category: 'Craft Study · Residential Bath Plumbing',
    caption:
      'Editorial study showing concealed wall-valve precision paired with natural stone and warm plaster.',
    sourceNote: 'Editorial Craft Study',
    image: EDITORIAL_IMAGERY.bathFixture,
    aspect: 'wide',
  },
  {
    id: 'kitchen-apron',
    title: 'Gooseneck Faucet & Deep Apron Sink Trim',
    category: 'Craft Study · Residential Kitchen Plumbing',
    caption:
      'Editorial study of contemporary residential kitchen fixture alignment and sunlit architectural finish.',
    sourceNote: 'Editorial Craft Study',
    image: EDITORIAL_IMAGERY.kitchenInstall,
    aspect: 'tall',
  },
];
