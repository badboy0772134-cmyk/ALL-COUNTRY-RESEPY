import { Bookmark } from 'lucide-react';
import type { Recipe } from '../types/recipe';
import { formatDuration } from '../utils/recipeUtils';
import { PlateArtwork } from './PlateArtwork';

interface RecipeCardProps {
  recipe: Recipe;
  isSaved: boolean;
  onSelect: (recipe: Recipe) => void;
  onToggleSave: (recipeId: string) => void;
}

export function RecipeCard({ recipe, isSaved, onSelect, onToggleSave }: RecipeCardProps) {
  const totalTime = formatDuration(recipe.prepMinutes + recipe.cookMinutes);

  return (
    <article className="group flex h-full flex-col border border-[#E4E4DF] bg-white transition-colors duration-200 hover:border-[#141413]/30">
      <button
        type="button"
        onClick={() => onSelect(recipe)}
        aria-label={`View recipe: ${recipe.name} from ${recipe.country}`}
        className="flex flex-1 flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#14532D]"
      >
        <PlateArtwork recipe={recipe} aspectClass="aspect-[4/3]" size="card" />

        <div className="flex flex-1 flex-col p-5">
          {/* Quiet unboxed metadata line */}
          <div className="flex items-center gap-1.5 text-xs text-[#5C5C57]">
            <span className="font-medium text-[#141413]">{recipe.country}</span>
            <span aria-hidden="true">·</span>
            <span>{recipe.region}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{totalTime}</span>
          </div>

          <h3 className="mt-2.5 font-display text-xl font-medium leading-snug tracking-tight text-[#141413] transition-colors group-hover:text-[#14532D]">
            {recipe.name}
          </h3>

          {recipe.nativeName !== recipe.name && (
            <p className="mt-0.5 text-xs text-[#5C5C57]">{recipe.nativeName}</p>
          )}

          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#5C5C57]">
            {recipe.summary}
          </p>
        </div>
      </button>

      <div className="flex items-center justify-between border-t border-[#E4E4DF] px-5 py-3 text-xs text-[#5C5C57]">
        <div className="flex items-center gap-1.5">
          <span>{recipe.difficulty}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">Serves {recipe.servings}</span>
          {recipe.isCustom && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#14532D]">Added</span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => onToggleSave(recipe.id)}
          aria-label={isSaved ? `Remove ${recipe.name} from saved` : `Save ${recipe.name}`}
          aria-pressed={isSaved}
          className={`inline-flex h-8 w-8 items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
            isSaved
              ? 'text-[#14532D]'
              : 'text-[#5C5C57] hover:text-[#141413]'
          }`}
        >
          <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>
    </article>
  );
}
