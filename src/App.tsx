import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Bookmark, LayoutGrid, List, Search, X } from 'lucide-react';
import { INITIAL_RECIPES } from './data/recipes';
import type {
  DietaryTag,
  Recipe,
  RecipeFilterState,
  Region,
  SortOption,
} from './types/recipe';
import {
  filterAndSortRecipes,
  formatDuration,
  REGIONS,
} from './utils/recipeUtils';
import { Header } from './components/Header';
import { RecipeCard } from './components/RecipeCard';
import { RecipeDetailModal } from './components/RecipeDetailModal';
import { AddRecipeModal } from './components/AddRecipeModal';
import { CountryAtlas } from './components/CountryAtlas';
import { PlateArtwork } from './components/PlateArtwork';

const STORAGE_KEYS = {
  saved: 'allnamebd_saved_ids_v1',
  custom: 'allnamebd_custom_recipes_v1',
  checked: 'allnamebd_checked_ingredients_v1',
  notes: 'allnamebd_recipe_notes_v1',
};

const DIETARY_FILTERS: Array<DietaryTag | 'All'> = [
  'All',
  'Halal',
  'Vegetarian',
  'Gluten-Free',
  'Spicy',
  'Seafood',
];

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [customRecipes, setCustomRecipes] = useState<Recipe[]>(() =>
    readJson<Recipe[]>(STORAGE_KEYS.custom, []),
  );
  const [savedIdsArray, setSavedIdsArray] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_KEYS.saved, []),
  );
  const [checkedMap, setCheckedMap] = useState<Record<string, string[]>>(() =>
    readJson<Record<string, string[]>>(STORAGE_KEYS.checked, {}),
  );
  const [notesMap, setNotesMap] = useState<Record<string, string>>(() =>
    readJson<Record<string, string>>(STORAGE_KEYS.notes, {}),
  );

  const [filters, setFilters] = useState<RecipeFilterState>({
    search: '',
    region: 'All',
    country: 'All',
    dietary: 'All',
    sort: 'featured',
    savedOnly: false,
  });

  const [viewMode, setViewMode] = useState<'gallery' | 'index'>('gallery');
  const [activeNav, setActiveNav] = useState<'recipes' | 'countries' | 'saved' | 'about'>('recipes');
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedIdsArray));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIdsArray]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.custom, JSON.stringify(customRecipes));
    } catch {
      // Ignore storage quota errors
    }
  }, [customRecipes]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.checked, JSON.stringify(checkedMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedMap]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notesMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [notesMap]);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const allRecipes = useMemo(
    () => [...customRecipes, ...INITIAL_RECIPES],
    [customRecipes],
  );

  const savedIds = useMemo(() => new Set(savedIdsArray), [savedIdsArray]);

  const filteredRecipes = useMemo(
    () => filterAndSortRecipes(allRecipes, filters, savedIds),
    [allRecipes, filters, savedIds],
  );

  const countryList = useMemo(() => {
    const unique = Array.from(new Set(allRecipes.map((r) => r.country)));
    return unique.sort((a, b) => {
      if (a === 'Bangladesh') return -1;
      if (b === 'Bangladesh') return 1;
      return a.localeCompare(b);
    });
  }, [allRecipes]);

  const heroRecipe = useMemo(
    () => INITIAL_RECIPES.find((r) => r.id === 'bd-kacchi-biryani') ?? INITIAL_RECIPES[0],
    [],
  );

  const selectedRecipe = useMemo(
    () => allRecipes.find((r) => r.id === selectedRecipeId) ?? null,
    [allRecipes, selectedRecipeId],
  );

  const hasActiveFilters =
    filters.search.trim().length > 0 ||
    filters.region !== 'All' ||
    filters.country !== 'All' ||
    filters.dietary !== 'All' ||
    filters.savedOnly;

  const regionCount = useMemo(
    () => new Set(allRecipes.map((r) => r.region)).size,
    [allRecipes],
  );

  const clearFilters = () => {
    setFilters({
      search: '',
      region: 'All',
      country: 'All',
      dietary: 'All',
      sort: 'featured',
      savedOnly: false,
    });
    setActiveNav('recipes');
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigate = (target: 'recipes' | 'countries' | 'saved' | 'about') => {
    setActiveNav(target);
    if (target === 'saved') {
      setFilters((prev) => ({
        ...prev,
        savedOnly: true,
        region: 'All',
        country: 'All',
        dietary: 'All',
      }));
      scrollToSection('recipes');
    } else if (target === 'recipes') {
      setFilters((prev) => ({ ...prev, savedOnly: false }));
      scrollToSection('recipes');
    } else if (target === 'countries') {
      scrollToSection('countries');
    } else if (target === 'about') {
      scrollToSection('about');
    }
  };

  const handleToggleSave = (recipeId: string) => {
    setSavedIdsArray((prev) => {
      const exists = prev.includes(recipeId);
      const next = exists ? prev.filter((id) => id !== recipeId) : [...prev, recipeId];
      const dish = allRecipes.find((r) => r.id === recipeId);
      if (dish) {
        setToastMessage(exists ? `Removed ${dish.name} from Saved` : `Saved ${dish.name}`);
      }
      return next;
    });
  };

  const handleToggleIngredient = (recipeId: string, ingredientId: string) => {
    setCheckedMap((prev) => {
      const current = prev[recipeId] ?? [];
      const next = current.includes(ingredientId)
        ? current.filter((id) => id !== ingredientId)
        : [...current, ingredientId];
      return { ...prev, [recipeId]: next };
    });
  };

  const handleClearIngredients = (recipeId: string) => {
    setCheckedMap((prev) => ({ ...prev, [recipeId]: [] }));
  };

  const handleSaveNote = (recipeId: string, text: string) => {
    setNotesMap((prev) => ({ ...prev, [recipeId]: text }));
  };

  const handleCreateRecipe = (recipe: Recipe) => {
    setCustomRecipes((prev) => [recipe, ...prev]);
    setFilters({
      search: '',
      region: 'All',
      country: 'All',
      dietary: 'All',
      sort: 'featured',
      savedOnly: false,
    });
    setActiveNav('recipes');
    setToastMessage(`Added ${recipe.name} to the archive`);
    scrollToSection('recipes');
  };

  const handleDeleteCustom = (recipeId: string) => {
    setCustomRecipes((prev) => prev.filter((r) => r.id !== recipeId));
    setSavedIdsArray((prev) => prev.filter((id) => id !== recipeId));
    setSelectedRecipeId(null);
    setToastMessage('Deleted custom recipe');
  };

  const handleSelectCountry = (country: string, region: Region) => {
    setFilters({
      search: '',
      region,
      country,
      dietary: 'All',
      sort: 'featured',
      savedOnly: false,
    });
    setActiveNav('recipes');
    scrollToSection('recipes');
  };

  const handleJumpBangladesh = () => {
    setFilters({
      search: '',
      region: 'South Asia',
      country: 'Bangladesh',
      dietary: 'All',
      sort: 'featured',
      savedOnly: false,
    });
    setActiveNav('recipes');
    scrollToSection('recipes');
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#141413]">
      <Header
        savedCount={savedIdsArray.length}
        activeNav={activeNav}
        onNavigate={handleNavigate}
        onAddRecipe={() => setAddModalOpen(true)}
        onResetHome={() => {
          clearFilters();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <main>
        {/* Editorial Split Hero */}
        <section className="mx-auto max-w-7xl px-6 pt-12 pb-12 lg:px-10 lg:pt-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left column */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-xs text-[#5C5C57]">
                  World Culinary Archive · {countryList.length} Countries
                </p>
                <h1 className="mt-4 font-display text-[clamp(2.5rem,4.4vw,4rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#141413] text-balance">
                  Dishes from every corner of the world.
                </h1>
                <p className="mt-5 max-w-md text-base leading-relaxed text-[#5C5C57]">
                  Traditional home and celebration recipes curated by ALL NAME BD — beginning in
                  Bangladesh and traveling across every continent with scaled ingredients and guided
                  cook mode.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => handleNavigate('recipes')}
                    className="inline-flex h-11 items-center gap-2 bg-[#14532D] px-6 text-sm font-medium text-white transition-colors hover:bg-[#0F3F22] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2"
                  >
                    Explore All Recipes
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleJumpBangladesh}
                    className="text-sm font-medium text-[#141413] underline underline-offset-4 transition-colors hover:text-[#14532D] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Bangladesh Collection
                  </button>
                </div>
              </div>

              <div className="mt-10 border-t border-[#E4E4DF] pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedRecipeId(heroRecipe.id)}
                  className="group flex w-full items-baseline justify-between gap-4 text-left cursor-pointer"
                >
                  <div>
                    <p className="text-xs text-[#5C5C57]">Featured Plate · {heroRecipe.country}</p>
                    <p className="mt-1 font-display text-lg font-medium text-[#141413] group-hover:text-[#14532D]">
                      {heroRecipe.name}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#5C5C57] group-hover:text-[#141413]">
                    Read recipe
                  </span>
                </button>
              </div>
            </div>

            {/* Right column: Full-height hero photograph */}
            <div className="flex flex-col lg:col-span-7">
              <button
                type="button"
                onClick={() => setSelectedRecipeId(heroRecipe.id)}
                aria-label={`Open featured recipe: ${heroRecipe.name}`}
                className="group block w-full overflow-hidden border border-[#E4E4DF] bg-[#ECECE7] text-left lg:flex-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
              >
                <PlateArtwork
                  recipe={heroRecipe}
                  aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[400px]"
                  size="hero"
                  priority
                />
              </button>
              <p className="mt-2.5 flex items-baseline justify-between gap-4 text-xs text-[#5C5C57]">
                <span className="font-display italic">
                  Plate 01 — Old Dhaka Kacchi Biryani ({heroRecipe.nativeName}), Bangladesh
                </span>
                <span className="font-mono tabular-nums whitespace-nowrap shrink-0">
                  Serves {heroRecipe.servings}
                </span>
              </p>
            </div>
          </div>

          {/* Full-width archival stats strip below split */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-y border-[#E4E4DF] py-6 sm:grid-cols-4">
            <div>
              <p className="font-mono text-2xl font-medium text-[#141413] tabular-nums">
                {countryList.length}
              </p>
              <p className="mt-1 text-xs text-[#5C5C57]">Countries Represented</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-medium text-[#141413] tabular-nums">
                {allRecipes.length}
              </p>
              <p className="mt-1 text-xs text-[#5C5C57]">Curated & Custom Dishes</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-medium text-[#141413] tabular-nums">
                {regionCount}
              </p>
              <p className="mt-1 text-xs text-[#5C5C57]">World Culinary Regions</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-medium text-[#141413] tabular-nums">
                {savedIdsArray.length}
              </p>
              <p className="mt-1 text-xs text-[#5C5C57]">Saved in Your Kitchen</p>
            </div>
          </div>
        </section>

        {/* Recipes Discovery & Filter Workbench */}
        <section
          id="recipes"
          aria-labelledby="recipes-heading"
          className="mx-auto max-w-7xl px-6 py-12 lg:px-10"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs text-[#5C5C57]">
                {filters.savedOnly ? 'Personal Collection' : 'Complete Index'}
              </p>
              <h2
                id="recipes-heading"
                className="mt-1.5 font-display text-3xl font-medium tracking-tight text-[#141413] md:text-4xl"
              >
                {filters.savedOnly
                  ? 'Saved Recipes'
                  : filters.country !== 'All'
                    ? `${filters.country} Dishes`
                    : filters.region !== 'All'
                      ? `${filters.region} Kitchen`
                      : 'All World Recipes'}
              </h2>
            </div>

            <div className="flex items-center gap-4 text-xs text-[#5C5C57]">
              <span data-testid="recipe-count" className="font-mono tabular-nums">
                {filteredRecipes.length} {filteredRecipes.length === 1 ? 'dish' : 'dishes'}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1 font-medium text-[#14532D] underline underline-offset-4 hover:text-[#0F3F22] cursor-pointer"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          {/* Search + Selects + View Toggle */}
          <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5C5C57]"
              />
              <label htmlFor="recipe-search" className="sr-only">
                Search recipes by dish name, country, native name, or ingredient
              </label>
              <input
                id="recipe-search"
                type="search"
                value={filters.search}
                onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
                placeholder="Search dish, country, native name, or ingredient..."
                className="h-11 w-full border border-[#E4E4DF] bg-white pr-9 pl-10 text-sm text-[#141413] placeholder:text-[#5C5C57]/70 focus:border-[#14532D] focus:outline-none"
              />
              {filters.search && (
                <button
                  type="button"
                  aria-label="Clear search query"
                  onClick={() => setFilters((f) => ({ ...f, search: '' }))}
                  className="absolute top-1/2 right-2.5 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center text-[#5C5C57] hover:text-[#141413] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="md:col-span-2">
              <label htmlFor="country-filter" className="sr-only">
                Filter by country
              </label>
              <select
                id="country-filter"
                value={filters.country}
                onChange={(e) => setFilters((f) => ({ ...f, country: e.target.value }))}
                className="h-11 w-full border border-[#E4E4DF] bg-white px-3 text-sm text-[#141413] focus:border-[#14532D] focus:outline-none"
              >
                <option value="All">All Countries</option>
                {countryList.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label htmlFor="dietary-filter" className="sr-only">
                Filter by dietary preference
              </label>
              <select
                id="dietary-filter"
                value={filters.dietary}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, dietary: e.target.value as DietaryTag | 'All' }))
                }
                className="h-11 w-full border border-[#E4E4DF] bg-white px-3 text-sm text-[#141413] focus:border-[#14532D] focus:outline-none"
              >
                {DIETARY_FILTERS.map((diet) => (
                  <option key={diet} value={diet}>
                    {diet === 'All' ? 'All Diets' : diet}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label htmlFor="sort-recipes" className="sr-only">
                Sort recipes
              </label>
              <select
                id="sort-recipes"
                value={filters.sort}
                onChange={(e) => setFilters((f) => ({ ...f, sort: e.target.value as SortOption }))}
                className="h-11 w-full border border-[#E4E4DF] bg-white px-3 text-sm text-[#141413] focus:border-[#14532D] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="country">Sort: Country A–Z</option>
                <option value="fastest">Sort: Fastest First</option>
                <option value="difficulty">Sort: Easiest First</option>
              </select>
            </div>

            <div className="flex items-center md:col-span-1">
              <div
                role="group"
                aria-label="View layout"
                className="grid h-11 w-full grid-cols-2 border border-[#E4E4DF] bg-[#F2F2EF] p-0.5"
              >
                <button
                  type="button"
                  aria-label="Gallery view"
                  aria-pressed={viewMode === 'gallery'}
                  onClick={() => setViewMode('gallery')}
                  className={`flex items-center justify-center transition-colors cursor-pointer ${
                    viewMode === 'gallery'
                      ? 'bg-white text-[#141413] shadow-xs'
                      : 'text-[#5C5C57] hover:text-[#141413]'
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Index table view"
                  aria-pressed={viewMode === 'index'}
                  onClick={() => setViewMode('index')}
                  className={`flex items-center justify-center transition-colors cursor-pointer ${
                    viewMode === 'index'
                      ? 'bg-white text-[#141413] shadow-xs'
                      : 'text-[#5C5C57] hover:text-[#141413]'
                  }`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Region Filter Tabs */}
          <div
            role="group"
            aria-label="Filter by region"
            className="mt-5 flex items-center gap-1 overflow-x-auto border-b border-[#E4E4DF] pb-3"
          >
            {(['All', ...REGIONS] as const).map((region) => {
              const isActive = filters.region === region && !filters.savedOnly;
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => {
                    setActiveNav('recipes');
                    setFilters((f) => ({
                      ...f,
                      region,
                      country: 'All',
                      savedOnly: false,
                    }));
                  }}
                  aria-pressed={isActive}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                    isActive
                      ? 'bg-[#141413] text-white'
                      : 'text-[#5C5C57] hover:bg-[#F2F2EF] hover:text-[#141413]'
                  }`}
                >
                  {region === 'All' ? 'All Regions' : region}
                </button>
              );
            })}
          </div>

          {/* Recipe Grid / Index Table / Empty State */}
          {filteredRecipes.length === 0 ? (
            <div className="mt-10 border border-[#E4E4DF] bg-white px-6 py-16 text-center">
              <p className="font-display text-2xl font-medium text-[#141413]">
                {filters.savedOnly
                  ? 'No saved recipes yet'
                  : 'No dishes match your current filters'}
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#5C5C57]">
                {filters.savedOnly
                  ? 'Bookmark any dish across the world archive to keep it ready in your personal kitchen list.'
                  : 'Try broadening your search, picking another region, or clearing your filters to explore all dishes.'}
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 h-10 bg-[#14532D] px-5 text-sm font-medium text-white hover:bg-[#0F3F22] cursor-pointer"
              >
                {filters.savedOnly ? 'Browse All Recipes' : 'Clear Filters'}
              </button>
            </div>
          ) : viewMode === 'gallery' ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredRecipes.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  isSaved={savedIds.has(recipe.id)}
                  onSelect={(r) => setSelectedRecipeId(r.id)}
                  onToggleSave={handleToggleSave}
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 overflow-x-auto border border-[#E4E4DF] bg-white">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E4E4DF] bg-[#FAFAFA] text-xs font-medium text-[#5C5C57]">
                    <th className="px-4 py-3 font-medium">Plate</th>
                    <th className="px-4 py-3 font-medium">Dish</th>
                    <th className="px-4 py-3 font-medium">Country</th>
                    <th className="px-4 py-3 font-medium">Region</th>
                    <th className="px-4 py-3 font-medium">Time</th>
                    <th className="px-4 py-3 font-medium">Level</th>
                    <th className="px-4 py-3 text-right font-medium">Save</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E4DF]">
                  {filteredRecipes.map((recipe) => {
                    const isSaved = savedIds.has(recipe.id);
                    return (
                      <tr
                        key={recipe.id}
                        className="transition-colors hover:bg-[#FAFAFA]"
                      >
                        <td className="px-4 py-3 font-mono text-xs text-[#5C5C57] tabular-nums">
                          {recipe.plateNumber}
                        </td>
                        <td className="px-4 py-3">
                          <button
                            type="button"
                            onClick={() => setSelectedRecipeId(recipe.id)}
                            className="text-left font-medium text-[#141413] hover:text-[#14532D] cursor-pointer"
                          >
                            <span>{recipe.name}</span>
                            {recipe.nativeName !== recipe.name && (
                              <span className="ml-2 text-xs font-normal text-[#5C5C57]">
                                {recipe.nativeName}
                              </span>
                            )}
                          </button>
                        </td>
                        <td className="px-4 py-3 text-[#141413]">{recipe.country}</td>
                        <td className="px-4 py-3 text-[#5C5C57]">{recipe.region}</td>
                        <td className="px-4 py-3 font-mono text-xs text-[#5C5C57] tabular-nums">
                          {formatDuration(recipe.prepMinutes + recipe.cookMinutes)}
                        </td>
                        <td className="px-4 py-3 text-xs text-[#5C5C57]">{recipe.difficulty}</td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            aria-label={
                              isSaved
                                ? `Remove ${recipe.name} from saved`
                                : `Save ${recipe.name}`
                            }
                            onClick={() => handleToggleSave(recipe.id)}
                            className={`inline-flex h-8 w-8 items-center justify-center cursor-pointer ${
                              isSaved ? 'text-[#14532D]' : 'text-[#5C5C57] hover:text-[#141413]'
                            }`}
                          >
                            <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Global Country Atlas */}
        <CountryAtlas
          recipes={allRecipes}
          selectedCountry={filters.country}
          onSelectCountry={handleSelectCountry}
        />

        {/* Editorial About Section */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="border-t border-[#E4E4DF] bg-[#FAFAFA] py-20"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:px-10">
            <div className="lg:col-span-5">
              <p className="text-xs text-[#5C5C57]">About the Archive</p>
              <h2
                id="about-heading"
                className="mt-2 font-display text-3xl font-medium tracking-tight text-[#141413] text-balance"
              >
                Every national table deserves clear measurements and respect.
              </h2>
            </div>
            <div className="space-y-4 text-base leading-relaxed text-[#5C5C57] lg:col-span-7 max-w-2xl">
              <p>
                ALL NAME BD brings together iconic recipes from Bangladesh—Old Dhaka Kacchi
                Biryani, Shorshe Ilish, Bhuna Khichuri, and Beef Tehari—alongside home-kitchen
                classics from twenty-five countries across Asia, the Middle East, Europe, the
                Americas, Africa, and Oceania.
              </p>
              <p>
                Every dish pairs its native name and cultural note with live servings scaling,
                metric-to-US conversion, checkable ingredient lists, step timers inside Cook Mode,
                and local storage so your own family recipes and kitchen notes remain right here
                whenever you return.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E4E4DF] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-[#5C5C57] sm:flex-row sm:items-center lg:px-10">
          <p className="font-display text-sm font-medium text-[#141413]">ALL NAME BD</p>
          <p>World Dish Recipe Archive · All saved recipes & notes stored locally in your browser.</p>
        </div>
      </footer>

      {/* Recipe Detail Modal */}
      <RecipeDetailModal
        recipe={selectedRecipe}
        isSaved={selectedRecipe ? savedIds.has(selectedRecipe.id) : false}
        checkedIngredientIds={selectedRecipe ? (checkedMap[selectedRecipe.id] ?? []) : []}
        note={selectedRecipe ? (notesMap[selectedRecipe.id] ?? '') : ''}
        onClose={() => setSelectedRecipeId(null)}
        onToggleSave={handleToggleSave}
        onToggleIngredient={handleToggleIngredient}
        onClearIngredients={handleClearIngredients}
        onSaveNote={handleSaveNote}
        onDeleteCustom={handleDeleteCustom}
      />

      {/* Add Custom Recipe Modal */}
      <AddRecipeModal
        open={addModalOpen}
        nextPlateNum={allRecipes.length + 1}
        onClose={() => setAddModalOpen(false)}
        onCreate={handleCreateRecipe}
      />

      {/* Subtle Toast Confirmation */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed right-6 bottom-6 z-50 border border-[#141413] bg-[#141413] px-4 py-2.5 text-xs font-medium text-white shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
