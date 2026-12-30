import type {
  CountrySummaryItem,
  CustomRecipeInput,
  Difficulty,
  Ingredient,
  Recipe,
  RecipeFilterState,
  Region,
  UnitSystem,
  ValidationErrors,
} from '../types/recipe';

const DIFFICULTY_RANK: Record<Difficulty, number> = {
  Easy: 1,
  Medium: 2,
  Traditional: 3,
};

export const REGIONS: Region[] = [
  'South Asia',
  'East Asia',
  'Southeast Asia',
  'Middle East',
  'Europe',
  'Americas',
  'Africa',
  'Oceania',
];

export const REGION_PLATE_TONES: Record<Region, string> = {
  'South Asia': '#1D352B',
  'East Asia': '#2A2F35',
  'Southeast Asia': '#283A33',
  'Middle East': '#3A2E25',
  Europe: '#292D36',
  Americas: '#342A27',
  Africa: '#382C22',
  Oceania: '#213339',
};

export function filterAndSortRecipes(
  recipes: Recipe[],
  filters: RecipeFilterState,
  savedIds: Set<string>,
): Recipe[] {
  const query = filters.search.trim().toLowerCase();

  const filtered = recipes.filter((recipe) => {
    if (filters.savedOnly && !savedIds.has(recipe.id)) {
      return false;
    }
    if (filters.region !== 'All' && recipe.region !== filters.region) {
      return false;
    }
    if (filters.country !== 'All' && recipe.country !== filters.country) {
      return false;
    }
    if (filters.dietary !== 'All' && !recipe.dietary.includes(filters.dietary)) {
      return false;
    }
    if (query.length > 0) {
      const haystack = [
        recipe.name,
        recipe.nativeName,
        recipe.country,
        recipe.region,
        recipe.category,
        recipe.summary,
        ...recipe.ingredients.map((i) => i.item),
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });

  const sorted = [...filtered];
  switch (filters.sort) {
    case 'country':
      sorted.sort((a, b) => a.country.localeCompare(b.country) || a.name.localeCompare(b.name));
      break;
    case 'fastest':
      sorted.sort((a, b) => a.prepMinutes + a.cookMinutes - (b.prepMinutes + b.cookMinutes));
      break;
    case 'difficulty':
      sorted.sort(
        (a, b) =>
          DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty] ||
          a.name.localeCompare(b.name),
      );
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => {
        if (Boolean(a.isCustom) !== Boolean(b.isCustom)) {
          return a.isCustom ? -1 : 1;
        }
        if (Boolean(a.featured) !== Boolean(b.featured)) {
          return a.featured ? -1 : 1;
        }
        if (a.country === 'Bangladesh' && b.country !== 'Bangladesh') return -1;
        if (b.country === 'Bangladesh' && a.country !== 'Bangladesh') return 1;
        return a.plateNumber.localeCompare(b.plateNumber);
      });
      break;
  }

  return sorted;
}

export function scaleQuantity(
  amount: number | null,
  baseServings: number,
  targetServings: number,
): number | null {
  if (amount === null || !Number.isFinite(amount)) return null;
  if (baseServings <= 0 || targetServings <= 0) return amount;
  return (amount * targetServings) / baseServings;
}

export function convertUnit(
  amount: number | null,
  unit: string,
  system: UnitSystem,
): { amount: number | null; unit: string } {
  if (amount === null) return { amount: null, unit };

  const normalized = unit.trim().toLowerCase();

  if (system === 'metric') {
    return { amount, unit };
  }

  switch (normalized) {
    case 'g': {
      if (amount >= 453.6) {
        return { amount: amount / 453.592, unit: 'lb' };
      }
      return { amount: amount / 28.3495, unit: 'oz' };
    }
    case 'kg':
      return { amount: amount * 2.20462, unit: 'lb' };
    case 'ml': {
      if (amount >= 60) {
        const cups = amount / 236.588;
        return { amount: cups, unit: cups > 1.05 ? 'cups' : 'cup' };
      }
      return { amount: amount / 29.5735, unit: 'fl oz' };
    }
    case 'l': {
      const cups = amount * 4.22675;
      return { amount: cups, unit: cups > 1.05 ? 'cups' : 'cup' };
    }
    default:
      return { amount, unit };
  }
}

export function formatAmount(amount: number | null, unit: string): string {
  if (amount === null) return '';

  const rounded = Math.round(amount * 100) / 100;
  const whole = Math.floor(rounded);
  const frac = rounded - whole;

  const isMetricWeight = unit === 'g' || unit === 'ml';
  if (isMetricWeight) {
    if (rounded >= 10) return String(Math.round(rounded));
    return String(Math.round(rounded * 10) / 10);
  }

  const isDecimalUS = unit === 'lb' || unit === 'oz' || unit === 'fl oz';
  if (isDecimalUS) {
    const dec = Math.round(rounded * 10) / 10;
    return Number.isInteger(dec) ? String(dec) : dec.toFixed(1);
  }

  const fractions: Array<[number, string]> = [
    [0.125, '⅛'],
    [0.25, '¼'],
    [0.333, '⅓'],
    [0.5, '½'],
    [0.667, '⅔'],
    [0.75, '¾'],
  ];

  for (const [val, symbol] of fractions) {
    if (Math.abs(frac - val) < 0.06) {
      return whole > 0 ? `${whole} ${symbol}` : symbol;
    }
  }

  if (frac < 0.06) return String(whole || 1);
  if (frac > 0.94) return String(whole + 1);

  return String(Math.round(rounded * 10) / 10);
}

export function formatDuration(totalMinutes: number): string {
  const safe = Math.max(0, Math.round(totalMinutes));
  if (safe < 60) return `${safe} min`;
  const hrs = Math.floor(safe / 60);
  const mins = safe % 60;
  if (mins === 0) return hrs === 1 ? '1 hr' : `${hrs} hrs`;
  return `${hrs} hr ${mins} min`;
}

export function extractStepMinutes(instruction: string): number | null {
  const hourMatch = instruction.match(/(\d+(?:\.\d+)?)\s*(?:hours?|hrs?)\b/i);
  if (hourMatch) {
    const hours = parseFloat(hourMatch[1]);
    if (Number.isFinite(hours) && hours > 0) {
      return Math.round(hours * 60);
    }
  }
  const minRangeMatch = instruction.match(/(\d+)\s*(?:–|-|to)\s*(\d+)\s*(?:minutes?|mins?)\b/i);
  if (minRangeMatch) {
    const high = parseInt(minRangeMatch[2], 10);
    if (Number.isFinite(high) && high > 0) return high;
  }
  const minMatch = instruction.match(/(\d+)\s*(?:minutes?|mins?)\b/i);
  if (minMatch) {
    const mins = parseInt(minMatch[1], 10);
    if (Number.isFinite(mins) && mins > 0) return mins;
  }
  return null;
}

export function getCountrySummary(recipes: Recipe[]): Record<Region, CountrySummaryItem[]> {
  const grouped = REGIONS.reduce(
    (acc, region) => {
      acc[region] = [];
      return acc;
    },
    {} as Record<Region, CountrySummaryItem[]>,
  );

  const map = new Map<string, CountrySummaryItem>();
  for (const r of recipes) {
    const existing = map.get(r.country);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(r.country, {
        country: r.country,
        countryCode: r.countryCode,
        region: r.region,
        count: 1,
        sampleDish: r.name,
      });
    }
  }

  for (const item of map.values()) {
    grouped[item.region].push(item);
  }

  for (const region of REGIONS) {
    grouped[region].sort((a, b) => {
      if (a.country === 'Bangladesh') return -1;
      if (b.country === 'Bangladesh') return 1;
      return a.country.localeCompare(b.country);
    });
  }

  return grouped;
}

export function validateCustomRecipe(input: CustomRecipeInput): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!input.name.trim()) {
    errors.name = 'Please enter a dish name.';
  }
  if (!input.country.trim()) {
    errors.country = 'Please enter the country of origin.';
  }
  if (!input.summary.trim() || input.summary.trim().length < 12) {
    errors.summary = 'Add a brief description (at least 12 characters).';
  }

  const prep = Number(input.prepMinutes);
  if (input.prepMinutes.trim() === '' || !Number.isFinite(prep) || prep < 0) {
    errors.prepMinutes = 'Enter valid prep minutes (0 or more).';
  }

  const cook = Number(input.cookMinutes);
  if (input.cookMinutes.trim() === '' || !Number.isFinite(cook) || cook < 0) {
    errors.cookMinutes = 'Enter valid cook minutes (0 or more).';
  }

  const servings = Number(input.servings);
  if (!Number.isInteger(servings) || servings < 1 || servings > 40) {
    errors.servings = 'Servings must be a whole number between 1 and 40.';
  }

  const ingLines = input.ingredientsText
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  if (ingLines.length < 2) {
    errors.ingredientsText = 'List at least 2 ingredients, one per line.';
  }

  const stepLines = input.stepsText
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  if (stepLines.length < 2) {
    errors.stepsText = 'Add at least 2 cooking steps, one per line.';
  }

  return errors;
}

export function parseIngredientLine(line: string, idx: number): Ingredient {
  const trimmed = line.trim();
  const match = trimmed.match(/^(\d+(?:\.\d+)?)\s*(g|kg|ml|l|cups?|tbsp|tsp|cloves?|pieces?|oz|lb)\b\s*(.*)$/i);
  if (match) {
    return {
      id: `custom-ing-${idx}`,
      amount: parseFloat(match[1]),
      unit: match[2].toLowerCase(),
      item: match[3].trim() || trimmed,
    };
  }
  return {
    id: `custom-ing-${idx}`,
    amount: null,
    unit: '',
    item: trimmed,
  };
}

export function buildCustomRecipe(input: CustomRecipeInput, nextPlateNum: number): Recipe {
  const cleanCountry = input.country.trim();
  const countryCode = cleanCountry.slice(0, 3).toUpperCase();
  const id = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

  const ingredients = input.ingredientsText
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line, i) => parseIngredientLine(line, i));

  const steps = input.stepsText
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((instruction, i) => ({
      id: `${id}-step-${i + 1}`,
      title: `Step ${i + 1}`,
      instruction,
    }));

  return {
    id,
    plateNumber: String(nextPlateNum).padStart(2, '0'),
    name: input.name.trim(),
    nativeName: input.nativeName.trim() || input.name.trim(),
    country: cleanCountry,
    countryCode,
    region: input.region,
    category: input.category.trim() || 'Main Course',
    summary: input.summary.trim(),
    culturalNote: `Community recipe added to the ALL NAME BD archive from ${cleanCountry}.`,
    prepMinutes: Math.max(0, Math.round(Number(input.prepMinutes))),
    cookMinutes: Math.max(0, Math.round(Number(input.cookMinutes))),
    servings: Math.max(1, Math.round(Number(input.servings))),
    difficulty: input.difficulty,
    dietary: input.dietary,
    plateMotif: 'stew',
    plateTone: REGION_PLATE_TONES[input.region],
    ingredients,
    steps,
    isCustom: true,
  };
}
