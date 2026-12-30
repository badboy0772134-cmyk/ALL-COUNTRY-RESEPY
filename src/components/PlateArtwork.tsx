import { useState } from 'react';
import type { PlateMotif, Recipe } from '../types/recipe';

interface PlateArtworkProps {
  recipe: Recipe;
  aspectClass?: string;
  size?: 'card' | 'hero' | 'modal';
  priority?: boolean;
}

function MotifGlyph({ motif }: { motif: PlateMotif }) {
  switch (motif) {
    case 'fish':
      return (
        <svg viewBox="0 0 80 48" className="w-16 h-10 opacity-30" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M8 24C18 10 42 8 58 24C42 40 18 38 8 24Z" />
          <path d="M58 24L72 13V35L58 24Z" />
          <circle cx="23" cy="21" r="1.8" fill="currentColor" />
          <path d="M36 16C40 21 40 27 36 32" />
        </svg>
      );
    case 'noodle':
    case 'soup':
      return (
        <svg viewBox="0 0 80 56" className="w-16 h-11 opacity-30" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M16 28H64C64 41 53 49 40 49C27 49 16 41 16 28Z" />
          <path d="M27 21C27 16 32 16 32 11" />
          <path d="M40 21C40 16 45 16 45 11" />
          <path d="M53 21C53 16 58 16 58 11" />
          <path d="M26 51H54" />
        </svg>
      );
    case 'rice':
      return (
        <svg viewBox="0 0 80 56" className="w-16 h-11 opacity-30" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M14 31H66C64 43 53 50 40 50C27 50 16 43 14 31Z" />
          <path d="M22 31C26 20 54 20 58 31" />
          <circle cx="34" cy="26" r="1.2" fill="currentColor" />
          <circle cx="42" cy="23" r="1.2" fill="currentColor" />
          <circle cx="48" cy="27" r="1.2" fill="currentColor" />
        </svg>
      );
    case 'spice':
    case 'stew':
      return (
        <svg viewBox="0 0 80 56" className="w-16 h-11 opacity-30" fill="none" stroke="currentColor" strokeWidth="1.2">
          <ellipse cx="40" cy="25" rx="22" ry="7" />
          <path d="M18 25V37C18 44 28 49 40 49C52 49 62 44 62 37V25" />
          <path d="M12 27H18M62 27H68" />
          <path d="M35 13C35 9 39 9 39 5M45 14C45 10 49 10 49 6" />
        </svg>
      );
    case 'herb':
    case 'salad':
      return (
        <svg viewBox="0 0 80 56" className="w-16 h-11 opacity-30" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M40 48V18" />
          <path d="M40 38C25 38 18 28 20 18C30 18 40 26 40 38Z" />
          <path d="M40 30C55 30 62 20 60 10C50 10 40 18 40 30Z" />
        </svg>
      );
    case 'bread':
    case 'dumpling':
    case 'pastry':
      return (
        <svg viewBox="0 0 80 52" className="w-16 h-10 opacity-30" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M14 34C14 19 26 11 40 11C54 11 66 19 66 34C66 39 60 42 40 42C20 42 14 39 14 34Z" />
          <path d="M28 19L34 27M40 15V25M52 19L46 27" />
        </svg>
      );
    case 'grill':
    default:
      return (
        <svg viewBox="0 0 80 52" className="w-16 h-10 opacity-30" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M14 14L66 40" />
          <path d="M14 40L66 14" />
          <circle cx="40" cy="27" r="14" />
        </svg>
      );
  }
}

export function PlateArtwork({
  recipe,
  aspectClass = 'aspect-[4/3]',
  size = 'card',
  priority = false,
}: PlateArtworkProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showPhoto = Boolean(recipe.imageUrl) && !imageFailed;

  if (showPhoto) {
    return (
      <div className={`relative w-full overflow-hidden bg-[#ECECE7] ${aspectClass}`}>
        <img
          src={recipe.imageUrl}
          alt={`${recipe.name} from ${recipe.country}`}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setImageFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden text-[#F7F6F2] ${aspectClass}`}
      style={{ backgroundColor: recipe.plateTone }}
    >
      <div className="flex items-start justify-between p-5">
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#F7F6F2]/70 tabular-nums">
          Plate {recipe.plateNumber}
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#F7F6F2]/70">
          {recipe.countryCode}
        </span>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <MotifGlyph motif={recipe.plateMotif} />
        <p
          className={`mt-3 font-display tracking-tight text-[#F7F6F2] text-balance ${
            size === 'modal' ? 'text-3xl md:text-4xl' : 'text-2xl'
          }`}
        >
          {recipe.nativeName}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 text-[11px] tracking-wide text-[#F7F6F2]/75">
        <span>{recipe.country}</span>
        <span>{recipe.category}</span>
      </div>
    </div>
  );
}
