import { useEffect, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import type {
  CustomRecipeInput,
  DietaryTag,
  Difficulty,
  Recipe,
  Region,
  ValidationErrors,
} from '../types/recipe';
import { buildCustomRecipe, REGIONS, validateCustomRecipe } from '../utils/recipeUtils';

interface AddRecipeModalProps {
  open: boolean;
  nextPlateNum: number;
  onClose: () => void;
  onCreate: (recipe: Recipe) => void;
}

const DIETARY_OPTIONS: DietaryTag[] = ['Vegetarian', 'Halal', 'Gluten-Free', 'Spicy', 'Seafood'];
const DIFFICULTY_OPTIONS: Difficulty[] = ['Easy', 'Medium', 'Traditional'];

const EMPTY_FORM: CustomRecipeInput = {
  name: '',
  nativeName: '',
  country: '',
  region: 'South Asia',
  category: '',
  summary: '',
  prepMinutes: '20',
  cookMinutes: '30',
  servings: '4',
  difficulty: 'Medium',
  dietary: [],
  ingredientsText: '',
  stepsText: '',
};

export function AddRecipeModal({ open, nextPlateNum, onClose, onCreate }: AddRecipeModalProps) {
  const [form, setForm] = useState<CustomRecipeInput>(EMPTY_FORM);
  const [errors, setErrors] = useState<ValidationErrors>({});

  useEffect(() => {
    if (!open) return;
    setForm(EMPTY_FORM);
    setErrors({});
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const toggleDietary = (tag: DietaryTag) => {
    setForm((prev) => ({
      ...prev,
      dietary: prev.dietary.includes(tag)
        ? prev.dietary.filter((t) => t !== tag)
        : [...prev.dietary, tag],
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validateCustomRecipe(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    const created = buildCustomRecipe(form, nextPlateNum);
    onCreate(created);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/55 p-3 backdrop-blur-[2px] sm:p-6 md:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-recipe-title"
        className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden border border-[#E4E4DF] bg-white shadow-2xl"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-[#E4E4DF] bg-white px-6 py-4">
          <div>
            <h2 id="add-recipe-title" className="font-display text-2xl font-medium text-[#141413]">
              Add a Dish to the Archive
            </h2>
            <p className="mt-0.5 text-xs text-[#5C5C57]">
              Saved locally in your browser so you can scale, check off, and cook anytime.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close add recipe form"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#E4E4DF] text-[#141413] hover:border-[#141413] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex-1 space-y-5 overflow-y-auto p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="dish-name" className="block text-xs font-medium text-[#141413]">
                Dish name *
              </label>
              <input
                id="dish-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="e.g., Sylheti Satkora Beef"
                className="mt-1.5 h-10 w-full border border-[#E4E4DF] bg-white px-3 text-sm text-[#141413] focus:border-[#14532D] focus:outline-none"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-700" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="dish-native" className="block text-xs font-medium text-[#141413]">
                Local / native name
              </label>
              <input
                id="dish-native"
                type="text"
                value={form.nativeName}
                onChange={(e) => setForm((f) => ({ ...f, nativeName: e.target.value }))}
                placeholder="e.g., সাতকড়া গরুর মাংস"
                className="mt-1.5 h-10 w-full border border-[#E4E4DF] bg-white px-3 text-sm text-[#141413] focus:border-[#14532D] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="dish-country" className="block text-xs font-medium text-[#141413]">
                Country *
              </label>
              <input
                id="dish-country"
                type="text"
                value={form.country}
                onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))}
                placeholder="e.g., Bangladesh"
                className="mt-1.5 h-10 w-full border border-[#E4E4DF] bg-white px-3 text-sm text-[#141413] focus:border-[#14532D] focus:outline-none"
              />
              {errors.country && (
                <p className="mt-1 text-xs text-red-700" role="alert">
                  {errors.country}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="dish-region" className="block text-xs font-medium text-[#141413]">
                Region
              </label>
              <select
                id="dish-region"
                value={form.region}
                onChange={(e) => setForm((f) => ({ ...f, region: e.target.value as Region }))}
                className="mt-1.5 h-10 w-full border border-[#E4E4DF] bg-white px-3 text-sm text-[#141413] focus:border-[#14532D] focus:outline-none"
              >
                {REGIONS.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="dish-category" className="block text-xs font-medium text-[#141413]">
                Dish style
              </label>
              <input
                id="dish-category"
                type="text"
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                placeholder="e.g., Curry, Rice Feast"
                className="mt-1.5 h-10 w-full border border-[#E4E4DF] bg-white px-3 text-sm text-[#141413] focus:border-[#14532D] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="dish-summary" className="block text-xs font-medium text-[#141413]">
              Short description *
            </label>
            <textarea
              id="dish-summary"
              rows={2}
              value={form.summary}
              onChange={(e) => setForm((f) => ({ ...f, summary: e.target.value }))}
              placeholder="A brief tasting note describing the dish and aroma..."
              className="mt-1.5 w-full border border-[#E4E4DF] bg-white px-3 py-2 text-sm text-[#141413] focus:border-[#14532D] focus:outline-none"
            />
            {errors.summary && (
              <p className="mt-1 text-xs text-red-700" role="alert">
                {errors.summary}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div>
              <label htmlFor="dish-prep" className="block text-xs font-medium text-[#141413]">
                Prep (min) *
              </label>
              <input
                id="dish-prep"
                type="number"
                min="0"
                value={form.prepMinutes}
                onChange={(e) => setForm((f) => ({ ...f, prepMinutes: e.target.value }))}
                className="mt-1.5 h-10 w-full border border-[#E4E4DF] bg-white px-3 font-mono text-sm tabular-nums text-[#141413] focus:border-[#14532D] focus:outline-none"
              />
              {errors.prepMinutes && (
                <p className="mt-1 text-xs text-red-700" role="alert">
                  {errors.prepMinutes}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="dish-cook" className="block text-xs font-medium text-[#141413]">
                Cook (min) *
              </label>
              <input
                id="dish-cook"
                type="number"
                min="0"
                value={form.cookMinutes}
                onChange={(e) => setForm((f) => ({ ...f, cookMinutes: e.target.value }))}
                className="mt-1.5 h-10 w-full border border-[#E4E4DF] bg-white px-3 font-mono text-sm tabular-nums text-[#141413] focus:border-[#14532D] focus:outline-none"
              />
              {errors.cookMinutes && (
                <p className="mt-1 text-xs text-red-700" role="alert">
                  {errors.cookMinutes}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="dish-servings" className="block text-xs font-medium text-[#141413]">
                Servings *
              </label>
              <input
                id="dish-servings"
                type="number"
                min="1"
                max="40"
                value={form.servings}
                onChange={(e) => setForm((f) => ({ ...f, servings: e.target.value }))}
                className="mt-1.5 h-10 w-full border border-[#E4E4DF] bg-white px-3 font-mono text-sm tabular-nums text-[#141413] focus:border-[#14532D] focus:outline-none"
              />
              {errors.servings && (
                <p className="mt-1 text-xs text-red-700" role="alert">
                  {errors.servings}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="dish-difficulty" className="block text-xs font-medium text-[#141413]">
                Difficulty
              </label>
              <select
                id="dish-difficulty"
                value={form.difficulty}
                onChange={(e) => setForm((f) => ({ ...f, difficulty: e.target.value as Difficulty }))}
                className="mt-1.5 h-10 w-full border border-[#E4E4DF] bg-white px-3 text-sm text-[#141413] focus:border-[#14532D] focus:outline-none"
              >
                {DIFFICULTY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <fieldset>
            <legend className="text-xs font-medium text-[#141413]">Dietary notes</legend>
            <div className="mt-2 flex flex-wrap gap-3">
              {DIETARY_OPTIONS.map((tag) => (
                <label
                  key={tag}
                  className="inline-flex cursor-pointer items-center gap-2 text-xs text-[#141413]"
                >
                  <input
                    type="checkbox"
                    checked={form.dietary.includes(tag)}
                    onChange={() => toggleDietary(tag)}
                    className="h-4 w-4 accent-[#14532D]"
                  />
                  {tag}
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="dish-ingredients" className="block text-xs font-medium text-[#141413]">
              Ingredients (one per line) *
            </label>
            <textarea
              id="dish-ingredients"
              rows={4}
              value={form.ingredientsText}
              onChange={(e) => setForm((f) => ({ ...f, ingredientsText: e.target.value }))}
              placeholder={'800 g beef chuck\n150 g sliced satkora\n2 tbsp mustard oil'}
              className="mt-1.5 w-full border border-[#E4E4DF] bg-white px-3 py-2 font-mono text-xs leading-relaxed text-[#141413] focus:border-[#14532D] focus:outline-none"
            />
            {errors.ingredientsText && (
              <p className="mt-1 text-xs text-red-700" role="alert">
                {errors.ingredientsText}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="dish-steps" className="block text-xs font-medium text-[#141413]">
              Method steps (one per line) *
            </label>
            <textarea
              id="dish-steps"
              rows={4}
              value={form.stepsText}
              onChange={(e) => setForm((f) => ({ ...f, stepsText: e.target.value }))}
              placeholder={'Brown onions and spices in oil for 8 minutes.\nBraise meat with satkora for 55 minutes until tender.'}
              className="mt-1.5 w-full border border-[#E4E4DF] bg-white px-3 py-2 text-sm leading-relaxed text-[#141413] focus:border-[#14532D] focus:outline-none"
            />
            {errors.stepsText && (
              <p className="mt-1 text-xs text-red-700" role="alert">
                {errors.stepsText}
              </p>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-[#E4E4DF] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="h-10 border border-[#E4E4DF] px-4 text-sm font-medium text-[#141413] hover:border-[#141413] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-10 bg-[#14532D] px-6 text-sm font-medium text-white transition-colors hover:bg-[#0F3F22] cursor-pointer"
            >
              Save Recipe
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
