import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCustomRecipe,
  convertUnit,
  extractStepMinutes,
  filterAndSortRecipes,
  formatAmount,
  formatDuration,
  getCountrySummary,
  parseIngredientLine,
  scaleQuantity,
  validateCustomRecipe,
} from './recipeUtils';
import type { Recipe, RecipeFilterState } from '../types/recipe';

const sampleRecipes: Recipe[] = [
  {
    id: 'bd-kacchi',
    plateNumber: '01',
    name: 'Old Dhaka Kacchi Biryani',
    nativeName: 'কাচ্চি বিরিয়ানি',
    country: 'Bangladesh',
    countryCode: 'BGD',
    region: 'South Asia',
    category: 'Rice Feast',
    summary: 'Slow-cooked saffron basmati rice layered with marinated mutton and potatoes.',
    culturalNote: 'Celebration staple in Old Dhaka.',
    prepMinutes: 45,
    cookMinutes: 90,
    servings: 4,
    difficulty: 'Traditional',
    dietary: ['Halal', 'Gluten-Free'],
    plateMotif: 'rice',
    plateTone: '#1D352B',
    featured: true,
    ingredients: [
      { id: '1', item: 'Mutton', amount: 1000, unit: 'g' },
      { id: '2', item: 'Basmati rice', amount: 500, unit: 'g' },
    ],
    steps: [{ id: 's1', title: 'Seal and steam', instruction: 'Cook over low heat for 45 minutes.' }],
  },
  {
    id: 'jp-ramen',
    plateNumber: '02',
    name: 'Tokyo Shoyu Ramen',
    nativeName: '醤油ラーメン',
    country: 'Japan',
    countryCode: 'JPN',
    region: 'East Asia',
    category: 'Noodle Soup',
    summary: 'Amber soy-dashi broth with springy alkaline noodles and soft egg.',
    culturalNote: 'Classic neighborhood ramen.',
    prepMinutes: 20,
    cookMinutes: 30,
    servings: 2,
    difficulty: 'Medium',
    dietary: ['Seafood'],
    plateMotif: 'noodle',
    plateTone: '#2A2F35',
    ingredients: [{ id: '1', item: 'Ramen noodles', amount: 260, unit: 'g' }],
    steps: [{ id: 's1', title: 'Boil', instruction: 'Simmer noodles for 2–3 minutes.' }],
  },
  {
    id: 'gr-salad',
    plateNumber: '03',
    name: 'Horiatiki Village Salad',
    nativeName: 'Χωριάτικη σαλάτα',
    country: 'Greece',
    countryCode: 'GRC',
    region: 'Europe',
    category: 'Salad',
    summary: 'Ripe tomatoes, cucumber, Kalamata olives, and feta dressed in olive oil.',
    culturalNote: 'Served across Greek tavernas.',
    prepMinutes: 15,
    cookMinutes: 0,
    servings: 4,
    difficulty: 'Easy',
    dietary: ['Vegetarian', 'Gluten-Free'],
    plateMotif: 'salad',
    plateTone: '#292D36',
    ingredients: [{ id: '1', item: 'Tomatoes', amount: 500, unit: 'g' }],
    steps: [{ id: 's1', title: 'Toss', instruction: 'Combine fresh vegetables and serve chilled.' }],
  },
];

const defaultFilters: RecipeFilterState = {
  search: '',
  region: 'All',
  country: 'All',
  dietary: 'All',
  sort: 'featured',
  savedOnly: false,
};

test('filterAndSortRecipes filters by search query across native name and ingredients', () => {
  const byNative = filterAndSortRecipes(
    sampleRecipes,
    { ...defaultFilters, search: 'কাচ্চি' },
    new Set(),
  );
  assert.equal(byNative.length, 1);
  assert.equal(byNative[0].id, 'bd-kacchi');

  const byIngredient = filterAndSortRecipes(
    sampleRecipes,
    { ...defaultFilters, search: 'noodles' },
    new Set(),
  );
  assert.equal(byIngredient.length, 1);
  assert.equal(byIngredient[0].id, 'jp-ramen');
});

test('filterAndSortRecipes supports savedOnly, region, dietary, and fastest sort', () => {
  const saved = filterAndSortRecipes(
    sampleRecipes,
    { ...defaultFilters, savedOnly: true },
    new Set(['jp-ramen']),
  );
  assert.deepEqual(
    saved.map((r) => r.id),
    ['jp-ramen'],
  );

  const veg = filterAndSortRecipes(
    sampleRecipes,
    { ...defaultFilters, dietary: 'Vegetarian' },
    new Set(),
  );
  assert.deepEqual(
    veg.map((r) => r.id),
    ['gr-salad'],
  );

  const fastest = filterAndSortRecipes(
    sampleRecipes,
    { ...defaultFilters, sort: 'fastest' },
    new Set(),
  );
  assert.deepEqual(
    fastest.map((r) => r.id),
    ['gr-salad', 'jp-ramen', 'bd-kacchi'],
  );
});

test('scaleQuantity scales proportionally and handles null values', () => {
  assert.equal(scaleQuantity(500, 4, 8), 1000);
  assert.equal(scaleQuantity(1, 4, 2), 0.5);
  assert.equal(scaleQuantity(null, 4, 8), null);
});

test('convertUnit converts metric weights and volumes to US units', () => {
  const oz = convertUnit(100, 'g', 'us');
  assert.equal(oz.unit, 'oz');
  assert.ok(oz.amount !== null && Math.abs(oz.amount - 3.527) < 0.01);

  const lb = convertUnit(1000, 'g', 'us');
  assert.equal(lb.unit, 'lb');
  assert.ok(lb.amount !== null && Math.abs(lb.amount - 2.204) < 0.01);

  const cups = convertUnit(240, 'ml', 'us');
  assert.equal(cups.unit, 'cup');
  assert.ok(cups.amount !== null && Math.abs(cups.amount - 1.014) < 0.02);

  const manyCups = convertUnit(480, 'ml', 'us');
  assert.equal(manyCups.unit, 'cups');

  const preserved = convertUnit(2, 'tsp', 'us');
  assert.equal(preserved.unit, 'tsp');
  assert.equal(preserved.amount, 2);
});

test('formatAmount formats friendly fractions, decimals for lb/oz, and rounds metric weights cleanly', () => {
  assert.equal(formatAmount(0.5, 'cup'), '½');
  assert.equal(formatAmount(1.25, 'tsp'), '1 ¼');
  assert.equal(formatAmount(3.125, 'lb'), '3.1');
  assert.equal(formatAmount(499.7, 'g'), '500');
  assert.equal(formatAmount(null, ''), '');
});

test('formatDuration renders readable minute and hour strings', () => {
  assert.equal(formatDuration(45), '45 min');
  assert.equal(formatDuration(60), '1 hr');
  assert.equal(formatDuration(135), '2 hr 15 min');
});

test('extractStepMinutes detects minutes, ranges, and hours in step prose', () => {
  assert.equal(extractStepMinutes('Simmer gently for 25 minutes until tender.'), 25);
  assert.equal(extractStepMinutes('Boil noodles for 2–4 mins.'), 4);
  assert.equal(extractStepMinutes('Marinate covered for 2 hours.'), 120);
  assert.equal(extractStepMinutes('Garnish with cilantro and serve warm.'), null);
});

test('getCountrySummary groups recipes by region and prioritizes Bangladesh', () => {
  const summary = getCountrySummary(sampleRecipes);
  assert.equal(summary['South Asia'][0].country, 'Bangladesh');
  assert.equal(summary['South Asia'][0].count, 1);
  assert.equal(summary['East Asia'][0].country, 'Japan');
  assert.equal(summary.Europe[0].country, 'Greece');
});

test('validateCustomRecipe rejects incomplete forms and accepts valid entries', () => {
  const invalid = validateCustomRecipe({
    name: '',
    nativeName: '',
    country: '',
    region: 'South Asia',
    category: 'Curry',
    summary: 'Short',
    prepMinutes: '',
    cookMinutes: '-5',
    servings: '0',
    difficulty: 'Easy',
    dietary: [],
    ingredientsText: 'Only one',
    stepsText: 'Only one',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.country);
  assert.ok(invalid.summary);
  assert.ok(invalid.prepMinutes);
  assert.ok(invalid.cookMinutes);
  assert.ok(invalid.servings);
  assert.ok(invalid.ingredientsText);
  assert.ok(invalid.stepsText);

  const validInput = {
    name: 'Sylheti Satkora Beef',
    nativeName: 'সাতকড়া গরুর মাংস',
    country: 'Bangladesh',
    region: 'South Asia' as const,
    category: 'Curry',
    summary: 'Fragrant slow-braised beef cooked with citrusy wild satkora rind.',
    prepMinutes: '25',
    cookMinutes: '75',
    servings: '4',
    difficulty: 'Traditional' as const,
    dietary: ['Halal' as const, 'Spicy' as const],
    ingredientsText: '800 g beef chuck\n150 g sliced satkora citrus\n2 tbsp mustard oil',
    stepsText: 'Brown onions and spices in mustard oil.\nBraise beef with satkora until tender.',
  };
  assert.deepEqual(validateCustomRecipe(validInput), {});

  const built = buildCustomRecipe(validInput, 33);
  assert.equal(built.isCustom, true);
  assert.equal(built.plateNumber, '33');
  assert.equal(built.ingredients[0].amount, 800);
  assert.equal(built.ingredients[0].unit, 'g');
  assert.equal(built.steps.length, 2);
});

test('parseIngredientLine extracts numeric amount and unit when present', () => {
  const parsed = parseIngredientLine('250 ml coconut milk', 0);
  assert.equal(parsed.amount, 250);
  assert.equal(parsed.unit, 'ml');
  assert.equal(parsed.item, 'coconut milk');

  const unmeasured = parseIngredientLine('Fresh lime wedges to serve', 1);
  assert.equal(unmeasured.amount, null);
  assert.equal(unmeasured.item, 'Fresh lime wedges to serve');
});
