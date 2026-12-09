export type PageId =
  | 'home'
  | 'story'
  | 'menu'
  | 'coffee'
  | 'experience'
  | 'journal'
  | 'contact';

export type MenuCategory =
  | 'Espresso Bar'
  | 'Manual Brews'
  | 'Signature Drinks'
  | 'Craft Bakes'
  | 'All-Day Plates';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  originOrBase: string;
  description: string;
  tastingNotes: string[];
  pairingSuggestion: string;
  dietary?: 'Vegan Option' | 'Gluten-Friendly' | 'House Classic';
  featured?: boolean;
}

export interface CoffeeEstate {
  id: string;
  name: string;
  region: string;
  state: string;
  elevation: string;
  varietal: string;
  process: string;
  roastLevel: string;
  tastingNotes: string[];
  story: string;
  profile: {
    sweetness: number;
    acidity: number;
    body: number;
    aroma: number;
  };
  price250g: number;
}

export interface BrewMethodSpec {
  id: string;
  name: string;
  ratio: number; // water ml per 1g coffee
  defaultDose: number;
  grind: string;
  tempC: number;
  totalTime: string;
  bloomSeconds: number;
  summary: string;
  steps: string[];
}

export interface CafeGathering {
  id: string;
  title: string;
  dayTime: string;
  cadence: string;
  seatsTotal: number;
  seatsLeft: number;
  host: string;
  description: string;
}

export interface JournalArticle {
  id: string;
  title: string;
  category: 'Origin & Farms' | 'Brew Craft' | 'Bakehouse' | 'Slow Living';
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  pullQuote: string;
  imageUrl?: string;
  imageAlt?: string;
  paragraphs: string[];
}
