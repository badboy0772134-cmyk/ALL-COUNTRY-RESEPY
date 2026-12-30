import { ArrowUpRight } from 'lucide-react';
import type { Recipe, Region } from '../types/recipe';
import { getCountrySummary, REGIONS } from '../utils/recipeUtils';

interface CountryAtlasProps {
  recipes: Recipe[];
  selectedCountry: string | 'All';
  onSelectCountry: (country: string, region: Region) => void;
}

export function CountryAtlas({ recipes, selectedCountry, onSelectCountry }: CountryAtlasProps) {
  const grouped = getCountrySummary(recipes);

  return (
    <section
      id="countries"
      aria-labelledby="countries-heading"
      className="border-t border-[#E4E4DF] bg-white py-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E4E4DF] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs text-[#5C5C57]">Global Directory</p>
            <h2
              id="countries-heading"
              className="mt-2 font-display text-3xl font-medium tracking-tight text-[#141413] md:text-4xl text-balance"
            >
              Browse by Country & Region
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5C5C57]">
            Select any country below to jump straight to its traditional dishes, beginning with
            Bangladesh and spanning eight culinary regions worldwide.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {REGIONS.map((region) => {
            const countries = grouped[region];
            if (!countries || countries.length === 0) return null;

            return (
              <div key={region} className="border-t border-[#E4E4DF] pt-4">
                <h3 className="font-display text-lg font-medium text-[#141413]">{region}</h3>
                <ul className="mt-4 space-y-2.5">
                  {countries.map((item) => {
                    const isActive = selectedCountry === item.country;
                    return (
                      <li key={item.country}>
                        <button
                          type="button"
                          onClick={() => onSelectCountry(item.country, region)}
                          className={`group flex w-full items-baseline justify-between gap-2 text-left text-sm transition-colors cursor-pointer ${
                            isActive
                              ? 'font-semibold text-[#14532D]'
                              : 'text-[#141413] hover:text-[#14532D]'
                          }`}
                        >
                          <span className="inline-flex items-baseline gap-2">
                            <span>{item.country}</span>
                            <span className="font-mono text-[11px] text-[#5C5C57]">
                              {item.countryCode}
                            </span>
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono text-xs text-[#5C5C57] tabular-nums">
                            {item.count}
                            <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
