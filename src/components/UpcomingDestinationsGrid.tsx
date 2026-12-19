import React from 'react';
import { CountryFlag } from './CountryFlag.tsx';
import type { GlobalStudyDestination } from '../utils/universityDirectoryFilters.ts';

interface UpcomingDestinationsGridProps {
  destinations: GlobalStudyDestination[];
  totalCount: number;
  searchTerm: string;
  onClearSearch: () => void;
}

export const UpcomingDestinationsGrid: React.FC<UpcomingDestinationsGridProps> = ({
  destinations,
  totalCount,
  searchTerm,
  onClearSearch,
}) => {
  return (
    <section
      data-testid="upcoming-countries-section"
      aria-label="Upcoming Study Destinations"
      className="w-full min-w-0 max-w-full"
    >
      {destinations.length === 0 ? (
        <div
          data-testid="upcoming-countries-empty"
          className="glass-directory-plate rounded-xl px-3.5 py-3 flex items-center justify-between gap-2 text-xs relative"
        >
          <div className="glass-directory-sheen" aria-hidden="true" />
          <span className="relative z-10 text-slate-600">
            No upcoming countries match &ldquo;{searchTerm.trim()}&rdquo;.
          </span>
          <button
            type="button"
            onClick={onClearSearch}
            className="relative z-10 px-2.5 py-1 rounded-full bg-[#0B2545] hover:bg-[#163861] text-white text-[11px] font-semibold transition-colors cursor-pointer shrink-0"
          >
            Show all {totalCount}
          </button>
        </div>
      ) : (
        <div
          data-testid="upcoming-countries-grid"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 w-full min-w-0 max-w-full"
        >
          {destinations.map((country) => (
            <div
              key={country.id}
              data-testid={`upcoming-country-card-${country.id}`}
              data-upcoming-country="true"
              className="glass-uni-card-surface rounded-xl p-2.5 flex items-center justify-between gap-2 min-w-0"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-5 h-5 rounded-md bg-white/85 border border-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <CountryFlag country={country.code} size="xs" />
                </span>
                <span className="text-xs sm:text-sm font-medium text-[#0B2545] truncate leading-tight">
                  {country.name}
                </span>
              </div>

              <span className="shrink-0 px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/12 text-amber-800 border border-amber-400/30 leading-none">
                2027
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
