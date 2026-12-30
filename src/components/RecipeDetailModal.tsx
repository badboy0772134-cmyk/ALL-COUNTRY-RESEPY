import { useEffect, useState } from 'react';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Minus,
  Pause,
  Play,
  Plus,
  Printer,
  RotateCcw,
  Timer,
  Trash2,
  X,
} from 'lucide-react';
import type { Recipe, UnitSystem } from '../types/recipe';
import {
  convertUnit,
  extractStepMinutes,
  formatAmount,
  formatDuration,
  scaleQuantity,
} from '../utils/recipeUtils';
import { PlateArtwork } from './PlateArtwork';

interface RecipeDetailModalProps {
  recipe: Recipe | null;
  isSaved: boolean;
  checkedIngredientIds: string[];
  note: string;
  onClose: () => void;
  onToggleSave: (recipeId: string) => void;
  onToggleIngredient: (recipeId: string, ingredientId: string) => void;
  onClearIngredients: (recipeId: string) => void;
  onSaveNote: (recipeId: string, text: string) => void;
  onDeleteCustom?: (recipeId: string) => void;
}

function formatTimerClock(seconds: number): string {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function RecipeDetailModal({
  recipe,
  isSaved,
  checkedIngredientIds,
  note,
  onClose,
  onToggleSave,
  onToggleIngredient,
  onClearIngredients,
  onSaveNote,
  onDeleteCustom,
}: RecipeDetailModalProps) {
  const [servings, setServings] = useState<number>(recipe?.servings ?? 4);
  const [unitSystem, setUnitSystem] = useState<UnitSystem>('metric');
  const [cookMode, setCookMode] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [confirmDelete, setConfirmDelete] = useState(false);

  // Step timer state
  const [timerSeconds, setTimerSeconds] = useState<number>(0);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!recipe) return;
    setServings(recipe.servings);
    setCookMode(false);
    setActiveStepIndex(0);
    setConfirmDelete(false);
    const firstStepMins = extractStepMinutes(recipe.steps[0]?.instruction ?? '');
    setTimerSeconds(firstStepMins ? firstStepMins * 60 : 0);
    setTimerRunning(false);
  }, [recipe?.id]);

  useEffect(() => {
    if (!recipe) return;
    const stepMins = extractStepMinutes(recipe.steps[activeStepIndex]?.instruction ?? '');
    setTimerRunning(false);
    setTimerSeconds(stepMins ? stepMins * 60 : 0);
  }, [activeStepIndex, recipe]);

  useEffect(() => {
    if (!timerRunning || timerSeconds <= 0) {
      if (timerRunning && timerSeconds <= 0) {
        setTimerRunning(false);
      }
      return;
    }
    const id = window.setInterval(() => {
      setTimerSeconds((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, timerSeconds]);

  useEffect(() => {
    if (!recipe) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (cookMode && e.key === 'ArrowRight') {
        setActiveStepIndex((prev) => Math.min(recipe.steps.length - 1, prev + 1));
      } else if (cookMode && e.key === 'ArrowLeft') {
        setActiveStepIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [recipe, cookMode, onClose]);

  if (!recipe) return null;

  const totalMinutes = recipe.prepMinutes + recipe.cookMinutes;
  const activeStep = recipe.steps[activeStepIndex];
  const checkedSet = new Set(checkedIngredientIds);
  const detectedMinutes = activeStep ? extractStepMinutes(activeStep.instruction) : null;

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
        aria-labelledby="recipe-modal-title"
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden border border-[#E4E4DF] bg-white shadow-2xl"
      >
        {/* Fixed top utility bar — never bleeds when scrolling */}
        <div className="no-print flex shrink-0 items-center justify-between gap-4 border-b border-[#E4E4DF] bg-white px-6 py-3.5">
          <div className="flex items-center gap-2 text-xs text-[#5C5C57]">
            <span className="font-mono tabular-nums">Plate {recipe.plateNumber}</span>
            <span aria-hidden="true">·</span>
            <span>{recipe.country}</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline">{recipe.region}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleSave(recipe.id)}
              aria-pressed={isSaved}
              className={`inline-flex h-9 items-center gap-1.5 border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSaved
                  ? 'border-[#14532D] bg-[#14532D] text-white'
                  : 'border-[#E4E4DF] bg-white text-[#141413] hover:border-[#141413]'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" fill={isSaved ? 'currentColor' : 'none'} />
              {isSaved ? 'Saved' : 'Save'}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              aria-label="Print recipe"
              className="hidden h-9 items-center gap-1.5 border border-[#E4E4DF] bg-white px-3 text-xs font-medium text-[#141413] transition-colors hover:border-[#141413] sm:inline-flex cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              Print
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close recipe"
              className="inline-flex h-9 w-9 items-center justify-center border border-[#E4E4DF] bg-white text-[#141413] transition-colors hover:border-[#141413] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto">
        {/* Plate hero */}
        <PlateArtwork recipe={recipe} aspectClass="aspect-[16/9] max-h-[380px]" size="modal" priority />

        {/* Title & cultural intro */}
        <div className="border-b border-[#E4E4DF] px-6 py-8 md:px-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <h2
                id="recipe-modal-title"
                className="font-display text-3xl font-medium tracking-tight text-[#141413] text-balance md:text-4xl"
              >
                {recipe.name}
              </h2>
              <p className="mt-1.5 text-sm text-[#5C5C57]">
                {recipe.nativeName}
                {recipe.dietary.length > 0 && (
                  <>
                    <span className="mx-2" aria-hidden="true">
                      ·
                    </span>
                    {recipe.dietary.join(' · ')}
                  </>
                )}
              </p>
            </div>
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#141413]/85">
            {recipe.summary}
          </p>

          {/* Accession metadata grid */}
          <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#E4E4DF] pt-6 sm:grid-cols-4">
            <div>
              <dt className="text-xs text-[#5C5C57]">Origin</dt>
              <dd className="mt-1 text-sm font-medium text-[#141413]">
                {recipe.country} ({recipe.countryCode})
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5C5C57]">Prep / Cook</dt>
              <dd className="mt-1 font-mono text-sm font-medium text-[#141413] tabular-nums">
                {formatDuration(recipe.prepMinutes)} / {formatDuration(recipe.cookMinutes)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5C5C57]">Total Time</dt>
              <dd className="mt-1 font-mono text-sm font-medium text-[#141413] tabular-nums">
                {formatDuration(totalMinutes)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5C5C57]">Difficulty</dt>
              <dd className="mt-1 text-sm font-medium text-[#141413]">{recipe.difficulty}</dd>
            </div>
          </dl>
        </div>

        {/* Ingredients + Instructions split */}
        <div className="grid grid-cols-1 divide-y divide-[#E4E4DF] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* Left column: Ingredients */}
          <div className="p-6 lg:col-span-5 md:p-8">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-xl font-medium text-[#141413]">Ingredients</h3>
              {checkedIngredientIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => onClearIngredients(recipe.id)}
                  className="text-xs text-[#5C5C57] underline underline-offset-4 hover:text-[#141413] cursor-pointer"
                >
                  Clear checks
                </button>
              )}
            </div>

            {/* Servings & Unit Controls */}
            <div className="no-print mt-4 flex flex-wrap items-center justify-between gap-3 border-y border-[#E4E4DF] py-3">
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#5C5C57]">Servings</span>
                <div className="inline-flex items-center border border-[#E4E4DF]">
                  <button
                    type="button"
                    aria-label="Decrease servings"
                    onClick={() => setServings((s) => Math.max(1, s - 1))}
                    className="inline-flex h-8 w-8 items-center justify-center text-[#141413] hover:bg-[#F2F2EF] cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span
                    data-testid="modal-servings-value"
                    className="w-8 text-center font-mono text-sm font-medium tabular-nums text-[#141413]"
                  >
                    {servings}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase servings"
                    onClick={() => setServings((s) => Math.min(32, s + 1))}
                    className="inline-flex h-8 w-8 items-center justify-center text-[#141413] hover:bg-[#F2F2EF] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div
                role="group"
                aria-label="Measurement units"
                className="inline-flex border border-[#E4E4DF] bg-[#F2F2EF] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setUnitSystem('metric')}
                  aria-pressed={unitSystem === 'metric'}
                  className={`px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    unitSystem === 'metric'
                      ? 'bg-white text-[#141413] shadow-xs'
                      : 'text-[#5C5C57] hover:text-[#141413]'
                  }`}
                >
                  Metric
                </button>
                <button
                  type="button"
                  onClick={() => setUnitSystem('us')}
                  aria-pressed={unitSystem === 'us'}
                  className={`px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    unitSystem === 'us'
                      ? 'bg-white text-[#141413] shadow-xs'
                      : 'text-[#5C5C57] hover:text-[#141413]'
                  }`}
                >
                  US
                </button>
              </div>
            </div>

            <ul className="mt-5 space-y-3">
              {recipe.ingredients.map((ing) => {
                const scaled = scaleQuantity(ing.amount, recipe.servings, servings);
                const converted = convertUnit(scaled, ing.unit, unitSystem);
                const amountLabel = formatAmount(converted.amount, converted.unit);
                const checked = checkedSet.has(ing.id);

                return (
                  <li key={ing.id}>
                    <label className="flex cursor-pointer items-start gap-3 text-sm leading-snug">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleIngredient(recipe.id, ing.id)}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#14532D] cursor-pointer"
                      />
                      <span
                        className={
                          checked ? 'text-[#5C5C57] line-through' : 'text-[#141413]'
                        }
                      >
                        {amountLabel && (
                          <span className="font-mono font-medium tabular-nums">
                            {amountLabel}
                            {converted.unit ? ` ${converted.unit}` : ''}{' '}
                          </span>
                        )}
                        <span>{ing.item}</span>
                        {ing.note && (
                          <span className="text-[#5C5C57]"> ({ing.note})</span>
                        )}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right column: Method / Cook Mode */}
          <div className="p-6 lg:col-span-7 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-xl font-medium text-[#141413]">Method</h3>
              <button
                type="button"
                onClick={() => setCookMode((prev) => !prev)}
                className={`no-print h-8 border px-3 text-xs font-medium transition-colors cursor-pointer ${
                  cookMode
                    ? 'border-[#14532D] bg-[#14532D] text-white'
                    : 'border-[#E4E4DF] bg-white text-[#141413] hover:border-[#141413]'
                }`}
              >
                {cookMode ? 'View all steps' : 'Start cook mode'}
              </button>
            </div>

            {cookMode && activeStep ? (
              <div className="mt-5 border border-[#E4E4DF] bg-[#FAFAFA] p-6">
                <div className="flex items-center justify-between text-xs text-[#5C5C57]">
                  <span className="font-mono tabular-nums">
                    Step {activeStepIndex + 1} of {recipe.steps.length}
                  </span>
                  <span>Use arrow keys to step through</span>
                </div>

                <h4 className="mt-4 font-display text-2xl font-medium text-[#141413]">
                  {activeStep.title}
                </h4>
                <p className="mt-3 text-base leading-relaxed text-[#141413]/90">
                  {activeStep.instruction}
                </p>

                {/* Built-in step timer */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E4DF] pt-4">
                  <div className="flex items-center gap-2.5">
                    <Timer className="h-4 w-4 text-[#14532D]" />
                    <span className="font-mono text-lg font-medium tabular-nums text-[#141413]">
                      {formatTimerClock(timerSeconds)}
                    </span>
                    {detectedMinutes && timerSeconds === detectedMinutes * 60 && !timerRunning && (
                      <span className="text-xs text-[#5C5C57]">detected from step</span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setTimerSeconds((s) => s + 60)}
                      className="h-8 border border-[#E4E4DF] bg-white px-2.5 text-xs font-medium text-[#141413] hover:border-[#141413] cursor-pointer"
                    >
                      +1 min
                    </button>
                    <button
                      type="button"
                      disabled={timerSeconds === 0}
                      onClick={() => setTimerRunning((r) => !r)}
                      aria-label={timerRunning ? 'Pause timer' : 'Start timer'}
                      className="inline-flex h-8 items-center gap-1 bg-[#14532D] px-3 text-xs font-medium text-white transition-colors hover:bg-[#0F3F22] disabled:opacity-40 cursor-pointer"
                    >
                      {timerRunning ? (
                        <>
                          <Pause className="h-3.5 w-3.5" />
                          Pause
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5" />
                          Start
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      aria-label="Reset timer"
                      onClick={() => {
                        setTimerRunning(false);
                        setTimerSeconds(detectedMinutes ? detectedMinutes * 60 : 0);
                      }}
                      className="inline-flex h-8 w-8 items-center justify-center border border-[#E4E4DF] bg-white text-[#141413] hover:border-[#141413] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E4E4DF] pt-4">
                  <button
                    type="button"
                    disabled={activeStepIndex === 0}
                    onClick={() => setActiveStepIndex((i) => Math.max(0, i - 1))}
                    className="inline-flex h-9 items-center gap-1 border border-[#E4E4DF] bg-white px-3 text-xs font-medium text-[#141413] disabled:opacity-40 hover:border-[#141413] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={activeStepIndex === recipe.steps.length - 1}
                    onClick={() =>
                      setActiveStepIndex((i) => Math.min(recipe.steps.length - 1, i + 1))
                    }
                    className="inline-flex h-9 items-center gap-1 bg-[#141413] px-4 text-xs font-medium text-white disabled:opacity-40 hover:bg-[#14532D] cursor-pointer"
                  >
                    Next step
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ) : (
              <ol className="mt-5 space-y-6">
                {recipe.steps.map((step, index) => (
                  <li
                    key={step.id}
                    className="border-b border-[#E4E4DF] pb-5 last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#5C5C57] tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h4 className="font-medium text-[#141413]">{step.title}</h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#5C5C57]">
                          {step.instruction}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            )}

            {/* Cultural note */}
            <div className="mt-8 border-t border-[#E4E4DF] pt-6">
              <p className="text-xs font-medium text-[#5C5C57]">Cultural Note</p>
              <p className="mt-2 font-display text-base italic leading-relaxed text-[#141413]/85">
                {recipe.culturalNote}
              </p>
            </div>

            {/* Personal kitchen notes */}
            <div className="no-print mt-6 border-t border-[#E4E4DF] pt-6">
              <label
                htmlFor="recipe-personal-note"
                className="block text-xs font-medium text-[#5C5C57]"
              >
                Personal Kitchen Notes (saved locally)
              </label>
              <textarea
                id="recipe-personal-note"
                rows={3}
                value={note}
                onChange={(e) => onSaveNote(recipe.id, e.target.value)}
                placeholder="Adjust spice level, substitutions, or serving notes..."
                className="mt-2 w-full border border-[#E4E4DF] bg-[#FAFAFA] px-3 py-2 text-sm text-[#141413] placeholder:text-[#5C5C57]/60 focus:border-[#14532D] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Custom recipe delete action */}
            {recipe.isCustom && onDeleteCustom && (
              <div className="no-print mt-6 flex items-center justify-end gap-3 border-t border-[#E4E4DF] pt-5">
                {confirmDelete ? (
                  <>
                    <span className="text-xs text-[#5C5C57]">Remove this custom recipe?</span>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="h-8 border border-[#E4E4DF] px-3 text-xs font-medium text-[#141413] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteCustom(recipe.id)}
                      className="h-8 bg-red-700 px-3 text-xs font-medium text-white hover:bg-red-800 cursor-pointer"
                    >
                      Confirm Delete
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className="inline-flex h-8 items-center gap-1.5 text-xs font-medium text-red-700 hover:text-red-800 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete custom recipe
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
