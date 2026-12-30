import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  savedCount: number;
  activeNav: 'recipes' | 'countries' | 'saved' | 'about';
  onNavigate: (target: 'recipes' | 'countries' | 'saved' | 'about') => void;
  onAddRecipe: () => void;
  onResetHome: () => void;
}

export function Header({
  savedCount,
  activeNav,
  onNavigate,
  onAddRecipe,
  onResetHome,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{ id: 'recipes' | 'countries' | 'saved' | 'about'; label: string }> = [
    { id: 'recipes', label: 'Recipes' },
    { id: 'countries', label: 'Countries' },
    { id: 'saved', label: savedCount > 0 ? `Saved (${savedCount})` : 'Saved' },
    { id: 'about', label: 'About' },
  ];

  const handleLinkClick = (id: 'recipes' | 'countries' | 'saved' | 'about') => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4E4DF] bg-[#FAFAFA]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-element wordmark */}
        <button
          type="button"
          onClick={onResetHome}
          className="font-display text-lg font-semibold tracking-tight text-[#141413] transition-opacity hover:opacity-75 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2"
        >
          ALL NAME BD
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`relative py-1 text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2 ${
                  isActive
                    ? 'font-medium text-[#141413]'
                    : 'text-[#5C5C57] hover:text-[#141413]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-[#14532D]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onAddRecipe}
            className="hidden h-9 items-center justify-center bg-[#14532D] px-4 text-sm font-medium text-white transition-colors hover:bg-[#0F3F22] whitespace-nowrap shrink-0 cursor-pointer md:inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2"
          >
            Add Recipe
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#E4E4DF] bg-white text-[#141413] md:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-[#E4E4DF] bg-white px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`flex h-11 items-center text-left text-sm transition-colors cursor-pointer ${
                  activeNav === item.id
                    ? 'font-semibold text-[#14532D]'
                    : 'text-[#141413] hover:text-[#14532D]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onAddRecipe();
              }}
              className="mt-2 flex h-11 items-center justify-center bg-[#14532D] px-4 text-sm font-medium text-white cursor-pointer"
            >
              Add Recipe
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
