export type Region =
  | 'South Asia'
  | 'East Asia'
  | 'Southeast Asia'
  | 'Middle East'
  | 'Europe'
  | 'Americas'
  | 'Africa'
  | 'Oceania';

export type Difficulty = 'Easy' | 'Medium' | 'Traditional';

export type DietaryTag = 'Vegetarian' | 'Halal' | 'Gluten-Free' | 'Spicy' | 'Seafood';

export type UnitSystem = 'metric' | 'us';

export type SortOption = 'featured' | 'country' | 'fastest' | 'difficulty';

export type PlateMotif =
  | 'rice'
  | 'fish'
  | 'noodle'
  | 'herb'
  | 'spice'
  | 'bread'
  | 'stew'
  | 'dumpling'
  | 'grill'
  | 'pastry'
  | 'salad'
  | 'soup';

export interface Ingredient {
  id: string;
  item: string;
  amount: number | null;
  unit: string;
  note?: string;
}

export interface RecipeStep {
  id: string;
  title: string;
  instruction: string;
}

export interface Recipe {
  id: string;
  plateNumber: string;
  name: string;
  nativeName: string;
  country: string;
  countryCode: string;
  region: Region;
  category: string;
  summary: string;
  culturalNote: string;
  prepMinutes: number;
  cookMinutes: number;
  servings: number;
  difficulty: Difficulty;
  dietary: DietaryTag[];
  imageUrl?: string;
  plateMotif: PlateMotif;
  plateTone: string;
  ingredients: Ingredient[];
  steps: RecipeStep[];
  featured?: boolean;
  isCustom?: boolean;
}

export interface RecipeFilterState {
  search: string;
  region: Region | 'All';
  country: string | 'All';
  dietary: DietaryTag | 'All';
  sort: SortOption;
  savedOnly: boolean;
}

export interface CountrySummaryItem {
  country: string;
  countryCode: string;
  region: Region;
  count: number;
  sampleDish: string;
}

export interface CustomRecipeInput {
  name: string;
  nativeName: string;
  country: string;
  region: Region;
  category: string;
  summary: string;
  prepMinutes: string;
  cookMinutes: string;
  servings: string;
  difficulty: Difficulty;
  dietary: DietaryTag[];
  ingredientsText: string;
  stepsText: string;
}

export interface ValidationErrors {
  name?: string;
  country?: string;
  summary?: string;
  prepMinutes?: string;
  cookMinutes?: string;
  servings?: string;
  ingredientsText?: string;
  stepsText?: string;
}
