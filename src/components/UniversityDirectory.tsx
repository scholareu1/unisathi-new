import React, { useState, useMemo, useEffect, useRef, lazy, Suspense } from 'react';
import { createPortal } from 'react-dom';
import {
  Search,
  Filter,
  RotateCcw,
  Plus,
  Loader2,
  X
} from 'lucide-react';
import { useUniKhoj } from '../context/UniKhojContext.tsx';
import { GLOBAL_TAB_RESET_EVENT } from '../utils/navigationReset.ts';
import { UniversityNumberRow } from './UniversityNumberRow.tsx';
import { UpcomingDestinationsGrid } from './UpcomingDestinationsGrid.tsx';
import {
  filterUniversities,
  sortUniversitiesGlobal,
  getFeaturedTopUniversities,
  type FeaturedUniversityFilterMode,
  type GlobalUniversitySortOption
} from '../utils/matching.ts';
import {
  GLOBAL_STUDY_DESTINATIONS,
  formatLatestMonthYear,
  formatAvailableUniversitiesLabel,
  filterUpcomingDestinations,
  prioritizeActiveAndUpcomingUniversities,
  type DirectoryStatusFilter
} from '../utils/universityDirectoryFilters.ts';
import type { University } from '../types/index.ts';
import { UniversityNumberRowSkeleton } from './loading/UniversityNumberRowSkeleton.tsx';
import { EmptyState } from './loading/EmptyState.tsx';
import { ErrorState } from './loading/ErrorState.tsx';
import { NepalExamGuidanceRoadmap } from './NepalExamGuidanceRoadmap.tsx';

const UniversityEditModal = lazy(() =>
  import('./admin/modals/UniversityEditModal.tsx').then((m) => ({ default: m.UniversityEditModal }))
);

interface UniversityDirectoryProps {
  initialSearch?: string;
  initialStream?: string;
  initialDegree?: string;
  initialLocation?: string;
  initialBudget?: number;
}

export const UniversityDirectory: React.FC<UniversityDirectoryProps> = ({
  initialSearch = '',
  initialStream = 'All',
  initialDegree = 'All',
  initialLocation = 'All',
  initialBudget
}) => {
  const { 
    universities, 
    setSelectedUniForModal, 
    startAdmissionInquiry,
    isAdmin,
    addUniversity,
    updateUniversity,
    deleteUniversity
  } = useUniKhoj();

  // Admin CMS Modal
  const [editingUniversity, setEditingUniversity] = useState<University | null | undefined>(undefined);
  const [deleteTargetUniversity, setDeleteTargetUniversity] = useState<University | null>(null);

  // Search, Featured Filter & Global Sort state
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch);
  const [selectedState, setSelectedState] = useState(initialLocation);
  const [selectedStream, setSelectedStream] = useState(initialStream);
  const [selectedDegree, setSelectedDegree] = useState(initialDegree);
  const [selectedType, setSelectedType] = useState('All');
  const [maxBudgetINR, setMaxBudgetINR] = useState<number>(initialBudget || 450000);
  const [hasNepaliCommunity, setHasNepaliCommunity] = useState(false);
  const [featuredFilter, setFeaturedFilter] = useState<FeaturedUniversityFilterMode>('all');
  const [sortBy, setSortBy] = useState<GlobalUniversitySortOption>('nirf-asc');
  const [statusFilter, setStatusFilter] = useState<DirectoryStatusFilter>('active');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [isFilterLoading, setIsFilterLoading] = useState(false);
  const [hasFetchError, setHasFetchError] = useState(false);
  const INITIAL_VISIBLE_COUNT = 20;
  const LOAD_MORE_STEP = 30;
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE_COUNT);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const isFetchingBatchRef = useRef(false);
  const batchTimeoutRef = useRef<number | null>(null);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const filterPopoverRef = useRef<HTMLDivElement | null>(null);

  // Close compact filter popover on outside click or Escape
  useEffect(() => {
    if (!mobileFilterOpen) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        filterPopoverRef.current &&
        !filterPopoverRef.current.contains(event.target as Node)
      ) {
        setMobileFilterOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileFilterOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileFilterOpen]);

  // Universal Pop-to-Root: close drawers/popovers/modals when University tab is clicked or reset
  useEffect(() => {
    const handleTabReset = (e: Event) => {
      const custom = e as CustomEvent<{ tab?: string }>;
      if (custom.detail?.tab !== 'universities') return;
      setMobileFilterOpen(false);
      setEditingUniversity(undefined);
      setDeleteTargetUniversity(null);
    };
    window.addEventListener(GLOBAL_TAB_RESET_EVENT, handleTabReset);
    return () => window.removeEventListener(GLOBAL_TAB_RESET_EVENT, handleTabReset);
  }, []);

  // Auto-updating monthly timestamp & dynamic availability label
  const latestMonthYearLabel = useMemo(() => formatLatestMonthYear(), []);
  const availableUniversitiesLabel = useMemo(
    () => formatAvailableUniversitiesLabel(universities.length),
    [universities.length]
  );

  // Upcoming 16 countries filtered cleanly by search term without India-filter interference
  const upcomingDestinations = useMemo(
    () => filterUpcomingDestinations(GLOBAL_STUDY_DESTINATIONS, searchTerm),
    [searchTerm]
  );

  const hasActiveAdvancedFilters =
    selectedState !== 'All' ||
    selectedStream !== 'All' ||
    selectedDegree !== 'All' ||
    selectedType !== 'All' ||
    maxBudgetINR < 450000 ||
    hasNepaliCommunity ||
    featuredFilter !== 'all';

  // Debounce search input (300ms) to avoid redundant re-renders and filter passes on every keystroke
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 300);
    return () => clearTimeout(t);
  }, [searchTerm]);

  // Reset visibleCount to 20 immediately whenever searchQuery, selectedFilters, featuredFilter, statusFilter, or sortBy changes
  useEffect(() => {
    if (batchTimeoutRef.current !== null) {
      window.clearTimeout(batchTimeoutRef.current);
      batchTimeoutRef.current = null;
    }
    isFetchingBatchRef.current = false;
    setIsLoadingMore(false);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
    setIsFilterLoading(false);
  }, [
    searchTerm,
    debouncedSearch,
    selectedState,
    selectedStream,
    selectedDegree,
    selectedType,
    maxBudgetINR,
    hasNepaliCommunity,
    featuredFilter,
    sortBy,
    statusFilter
  ]);

  const stateOptions = useMemo(() => {
    const set = new Set(universities.map(u => u.state));
    return ['All', ...Array.from(set)];
  }, [universities]);

  // Dynamically compute all degrees from university courses
  const degreeOptions = useMemo(() => {
    const set = new Set<string>();
    universities.forEach(u => u.courses.forEach(c => {
      if (c.degree) set.add(c.degree);
    }));
    const standards = [
      'Diploma in Engineering',
      'Diploma in Pharmacy',
      'B.Tech',
      'B.Tech (Lateral Entry)',
      'BBA',
      'BCA',
      'B.Sc Nursing',
      'B.Pharm',
      'BA LLB',
      'BHM',
      'MCA',
      'MBA',
      'M.Tech',
      'M.Sc',
      'LL.M.',
      'M.Pharm'
    ];
    standards.forEach(s => set.add(s));
    return ['All', ...Array.from(set)];
  }, [universities]);

  // Dynamically compute all streams from university courses
  const streamOptions = useMemo(() => {
    const set = new Set<string>();
    universities.forEach(u => u.courses.forEach(c => {
      if (c.stream) set.add(c.stream);
    }));
    const standards = [
      'Engineering & Tech',
      'Computer Applications & IT',
      'Management',
      'Medicine & Health',
      'Pharmacy',
      'Polytechnic & Diploma',
      'Law & Humanities',
      'Applied Sciences',
      'Hospitality & Hotel Mgmt',
      'Design & Media'
    ];
    standards.forEach(s => set.add(s));
    return ['All', ...Array.from(set)];
  }, [universities]);

  // Filtered & Globally Sorted universities across all 780+ database entries
  const effectiveSearch = searchTerm;
  const filteredList = useMemo(() => {
    let list = filterUniversities(universities, {
      search: effectiveSearch,
      state: selectedState,
      stream: selectedStream,
      degree: selectedDegree,
      type: selectedType,
      maxBudgetINR: maxBudgetINR < 450000 ? maxBudgetINR : undefined,
      hasNepaliCommunity: hasNepaliCommunity
    });

    // 1. Featured Universities Filter ('featured' Admin-selected | 'top10' | 'top20')
    if (featuredFilter === 'featured' || featuredFilter === 'top10' || featuredFilter === 'top20') {
      list = getFeaturedTopUniversities(list, featuredFilter);
    }

    // 2. Global Sort across ALL universities in the list, then keep Active & Upcoming strictly above closed/inactive
    const sorted = sortUniversitiesGlobal(list, sortBy);
    return prioritizeActiveAndUpcomingUniversities(sorted);
  }, [
    universities,
    effectiveSearch,
    selectedState,
    selectedStream,
    selectedDegree,
    selectedType,
    maxBudgetINR,
    hasNepaliCommunity,
    featuredFilter,
    sortBy
  ]);

  const handleResetFilters = () => {
    if (batchTimeoutRef.current !== null) {
      window.clearTimeout(batchTimeoutRef.current);
      batchTimeoutRef.current = null;
    }
    isFetchingBatchRef.current = false;
    setIsLoadingMore(false);
    setSearchTerm('');
    setDebouncedSearch('');
    setSelectedState('All');
    setSelectedStream('All');
    setSelectedDegree('All');
    setSelectedType('All');
    setMaxBudgetINR(450000);
    setHasNepaliCommunity(false);
    setFeaturedFilter('all');
    setSortBy('nirf-asc');
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const displayedList = useMemo(() => {
    return filteredList.slice(0, visibleCount);
  }, [filteredList, visibleCount]);

  // Automated IntersectionObserver Sentinel with Strict Loading Lock & 350ms 60/120FPS Batch Append (+30)
  useEffect(() => {
    const sentinelEl = loadMoreRef.current;
    if (!sentinelEl) return;
    if (visibleCount >= filteredList.length) return;
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (
          entry &&
          entry.isIntersecting &&
          !isFetchingBatchRef.current &&
          visibleCount < filteredList.length
        ) {
          isFetchingBatchRef.current = true;
          setIsLoadingMore(true);

          requestAnimationFrame(() => {
            if (batchTimeoutRef.current !== null) {
              window.clearTimeout(batchTimeoutRef.current);
            }
            batchTimeoutRef.current = window.setTimeout(() => {
              setVisibleCount((prev) => Math.min(prev + LOAD_MORE_STEP, filteredList.length));
              isFetchingBatchRef.current = false;
              setIsLoadingMore(false);
              batchTimeoutRef.current = null;
            }, 350);
          });
        }
      },
      { root: null, rootMargin: '250px', threshold: 0.1 }
    );

    observer.observe(sentinelEl);
    return () => {
      observer.disconnect();
    };
  }, [visibleCount, filteredList.length, isFilterLoading]);

  useEffect(() => {
    return () => {
      if (batchTimeoutRef.current !== null) {
        window.clearTimeout(batchTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="w-full max-w-5xl mx-auto px-2.5 sm:px-6 lg:px-8 pt-2 pb-24 sm:pb-10 space-y-2 box-border">
      {/* Page Title Directly at the Top (Zero Duplicate Branding) */}
      <div className="flex items-center justify-between gap-2 pb-0.5 min-w-0">
        <h1
          data-testid="explore-universities-heading"
          className="text-base sm:text-lg font-semibold tracking-tight text-[#0B2545] leading-snug"
        >
          Best Universities in India for Nepali Students (2027)
        </h1>

        {isAdmin && (
          <button
            type="button"
            onClick={() => setEditingUniversity(null)}
            className="px-2.5 py-1 rounded-full bg-orange-600 hover:bg-orange-700 text-white font-semibold text-xs flex items-center gap-1 shadow-2xs cursor-pointer active:scale-95 transition-all shrink-0"
          >
            <Plus className="w-3 h-3" />
            <span>Add</span>
          </button>
        )}
      </div>

      {/* Slim, Ultra-Compact Frosted-Glass Toolbar & Metadata Caption */}
      <header
        data-testid="explore-universities-header"
        className="glass-directory-plate w-full max-w-full box-border px-2.5 sm:px-3 py-2 rounded-2xl relative z-30"
      >
        <div className="glass-directory-sheen" aria-hidden="true" />

        <div className="relative z-10 space-y-1.5">
          {/* Compact Search, Active/Upcoming Pills, Sort & Filter Popover Row */}
          <div
            data-testid="explore-universities-action-bar"
            className="flex flex-col md:flex-row md:items-center gap-1.5 w-full max-w-full box-border"
          >
            {/* Slim Inline Status Pills — Active & Upcoming First */}
            <div
              role="group"
              aria-label="Directory status filters"
              data-testid="directory-status-filters"
              className="flex items-center gap-1.5 shrink-0"
            >
              <button
                type="button"
                data-testid="filter-status-active"
                aria-pressed={statusFilter === 'active'}
                onClick={() => setStatusFilter('active')}
                className={`inline-flex items-center gap-1.5 h-8 px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  statusFilter === 'active'
                    ? 'bg-[#0B2545] text-white border border-[#0B2545] shadow-2xs'
                    : 'glass-tactile-chip text-slate-700 hover:text-[#0B2545]'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    statusFilter === 'active' ? 'bg-emerald-400' : 'bg-emerald-500'
                  }`}
                />
                <span>Active</span>
              </button>

              <button
                type="button"
                data-testid="filter-status-upcoming"
                aria-pressed={statusFilter === 'upcoming'}
                onClick={() => {
                  setStatusFilter('upcoming');
                  setMobileFilterOpen(false);
                }}
                className={`inline-flex items-center gap-1.5 h-8 px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  statusFilter === 'upcoming'
                    ? 'bg-[#0B2545] text-white border border-[#0B2545] shadow-2xs'
                    : 'glass-tactile-chip text-slate-700 hover:text-[#0B2545]'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    statusFilter === 'upcoming' ? 'bg-amber-400' : 'bg-amber-500'
                  }`}
                />
                <span>Upcoming</span>
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-semibold ${
                    statusFilter === 'upcoming'
                      ? 'bg-white/15 text-amber-200'
                      : 'bg-amber-500/15 text-amber-800'
                  }`}
                >
                  {GLOBAL_STUDY_DESTINATIONS.length}
                </span>
              </button>
            </div>

            {/* Compact Search Input */}
            <div className="relative flex items-center flex-1 min-w-0 w-full box-border">
              {isFilterLoading ? (
                <Loader2 className="w-3.5 h-3.5 text-emerald-600 animate-spin absolute left-2.5 z-10 pointer-events-none" />
              ) : (
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 z-10 pointer-events-none" />
              )}
              <input
                type="text"
                data-testid="explore-universities-instant-search"
                aria-label={
                  statusFilter === 'upcoming'
                    ? 'Search upcoming countries'
                    : 'Search Indian universities, acronyms, or cities'
                }
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={
                  statusFilter === 'upcoming'
                    ? 'Search 16 upcoming countries...'
                    : 'Search university, acronym or city...'
                }
                className="glass-input h-8 w-full max-w-full box-border rounded-full focus:bg-white/90 pl-8 pr-7 text-xs text-slate-900 placeholder:text-slate-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15 focus:outline-hidden transition-all"
              />
              {searchTerm && (
                <button
                  type="button"
                  data-testid="explore-universities-search-clear"
                  onClick={() => setSearchTerm('')}
                  className="absolute right-1.5 z-10 w-5 h-5 rounded-full bg-white/85 hover:bg-white text-slate-600 border border-white flex items-center justify-center cursor-pointer transition-colors"
                  aria-label="Clear search"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Compact Sort & Anchored Filter Popover (Active View Only) */}
            {statusFilter === 'active' && (
              <div className="flex items-center gap-1.5 shrink-0 w-full md:w-auto">
                <select
                  id="explore-universities-sort-select"
                  data-testid="explore-universities-sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as GlobalUniversitySortOption)}
                  aria-label="Sort universities by"
                  className="glass-input h-8 px-2.5 rounded-full hover:bg-white/85 text-slate-900 text-xs font-medium focus:border-emerald-500 focus:outline-hidden flex-1 md:flex-none md:w-44 min-w-0 box-border truncate cursor-pointer"
                >
                  <option value="nirf-asc">Sort: Featured + NIRF</option>
                  <option value="fee-asc">Sort: Fees Low to High</option>
                  <option value="fee-desc">Sort: Fees High to Low</option>
                  <option value="name-asc">Sort: Name A to Z</option>
                </select>

                {/* Filter Button + Compact Floating Glass Popover */}
                <div ref={filterPopoverRef} className="relative shrink-0">
                  <button
                    type="button"
                    data-testid="mobile-filters-toggle-btn"
                    onClick={() => setMobileFilterOpen((prev) => !prev)}
                    aria-expanded={mobileFilterOpen}
                    aria-haspopup="dialog"
                    aria-label="Filter universities"
                    className={`relative h-8 px-3 rounded-full inline-flex items-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                      mobileFilterOpen
                        ? 'bg-[#0B2545] text-white border border-[#0B2545] shadow-2xs'
                        : 'glass-tactile-chip text-slate-700 hover:text-[#0B2545]'
                    }`}
                  >
                    <Filter className="w-3.5 h-3.5" />
                    <span>Filter</span>
                    {hasActiveAdvancedFilters && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-emerald-500"
                        aria-hidden="true"
                      />
                    )}
                  </button>

                  {mobileFilterOpen && (
                    <div
                      role="dialog"
                      aria-label="Filter universities"
                      data-testid="directory-filter-popover"
                      className="absolute right-0 top-full mt-1.5 z-50 w-64 max-w-[88vw] p-2.5 rounded-xl bg-white/94 backdrop-blur-xl border border-white/95 shadow-[0_14px_34px_rgba(15,23,42,0.14)] ring-1 ring-slate-900/5 text-xs space-y-2 animate-in fade-in slide-in-from-top-2"
                    >
                      <div className="flex items-center justify-between pb-1.5 border-b border-slate-200/70">
                        <span className="font-semibold text-[#0B2545] text-xs">
                          Filter Universities
                        </span>
                        <button
                          type="button"
                          onClick={() => setMobileFilterOpen(false)}
                          aria-label="Close filters"
                          className="w-5 h-5 rounded-md hover:bg-slate-100 text-slate-500 flex items-center justify-center cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="space-y-1.5">
                        <div>
                          <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">
                            Stream
                          </label>
                          <select
                            value={selectedStream}
                            onChange={(e) => setSelectedStream(e.target.value)}
                            className="w-full h-7.5 px-2 rounded-lg bg-slate-50/90 border border-slate-200/80 text-xs text-slate-900 focus:border-emerald-500 outline-hidden"
                          >
                            {streamOptions.map(st => (
                              <option key={st} value={st}>{st}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">
                            Degree
                          </label>
                          <select
                            value={selectedDegree}
                            onChange={(e) => setSelectedDegree(e.target.value)}
                            className="w-full h-7.5 px-2 rounded-lg bg-slate-50/90 border border-slate-200/80 text-xs text-slate-900 focus:border-emerald-500 outline-hidden"
                          >
                            {degreeOptions.map(d => (
                              <option key={d} value={d}>{d}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">
                            State
                          </label>
                          <select
                            value={selectedState}
                            onChange={(e) => setSelectedState(e.target.value)}
                            className="w-full h-7.5 px-2 rounded-lg bg-slate-50/90 border border-slate-200/80 text-xs text-slate-900 focus:border-emerald-500 outline-hidden"
                          >
                            {stateOptions.map(st => (
                              <option key={st} value={st}>{st}</option>
                            ))}
                          </select>
                        </div>

                        <div className="pt-0.5 space-y-1">
                          <div className="flex items-center justify-between text-[11px]">
                            <label className="font-semibold text-slate-500 text-[10px]">
                              Max Tuition
                            </label>
                            <span className="font-semibold text-[#0B2545]">
                              {maxBudgetINR >= 450000 ? 'Any' : `₹${(maxBudgetINR / 100000).toFixed(1)}L/yr`}
                            </span>
                          </div>
                          <input
                            type="range"
                            min="80000"
                            max="450000"
                            step="20000"
                            value={maxBudgetINR}
                            onChange={(e) => setMaxBudgetINR(parseInt(e.target.value))}
                            className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
                          />
                        </div>

                        <label className="flex items-center gap-1.5 pt-0.5 cursor-pointer text-[11px] text-slate-700 font-medium">
                          <input
                            type="checkbox"
                            checked={hasNepaliCommunity}
                            onChange={(e) => setHasNepaliCommunity(e.target.checked)}
                            className="rounded border-slate-300 text-orange-600 focus:ring-orange-500"
                          />
                          <span>🇳🇵 Nepali Seniors On-Campus</span>
                        </label>
                      </div>

                      <div className="pt-1.5 border-t border-slate-200/70 flex items-center justify-between gap-1.5">
                        <button
                          type="button"
                          data-testid="filter-popover-reset-btn"
                          onClick={handleResetFilters}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer transition-colors"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Reset</span>
                        </button>
                        <button
                          type="button"
                          data-testid="filter-popover-apply-btn"
                          onClick={() => setMobileFilterOpen(false)}
                          className="px-3 py-1 rounded-lg bg-[#0B2545] hover:bg-[#163861] text-white text-[11px] font-semibold cursor-pointer transition-colors"
                        >
                          Apply
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Ultra-Compact Availability & Auto-Updating Date Caption */}
          <div
            data-testid="explore-universities-meta-strip"
            className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-slate-200/50 text-[11px] sm:text-xs"
          >
            <span
              data-testid="explore-universities-availability"
              className="font-medium text-slate-600"
            >
              {availableUniversitiesLabel}
            </span>

            <span
              data-testid="universities-freshness-badge"
              className="font-medium text-slate-500 whitespace-nowrap"
            >
              {latestMonthYearLabel}
            </span>
          </div>
        </div>
      </header>

      {/* Main Layout: Lightweight Inline Upcoming Countries Grid OR Restored Text-First University Cards */}
      <div className="w-full max-w-5xl mx-auto space-y-2.5 overflow-hidden">
        {statusFilter === 'upcoming' ? (
          <UpcomingDestinationsGrid
            destinations={upcomingDestinations}
            totalCount={GLOBAL_STUDY_DESTINATIONS.length}
            searchTerm={searchTerm}
            onClearSearch={() => setSearchTerm('')}
          />
        ) : (
          <>

            {/* Directory Content Area — Locked Text-First Card Layout (Photo-Free) */}
            <div className="w-full max-w-5xl mx-auto overflow-hidden space-y-3">
              {hasFetchError ? (
                <ErrorState
                  title="Unable to Load Universities"
                  message="We encountered an issue loading university directory data. Please retry."
                  onRetry={() => {
                    setHasFetchError(false);
                    setIsFilterLoading(false);
                  }}
                />
              ) : isFilterLoading ? (
                <div className="space-y-2.5" role="status" aria-label="Loading universities">
                  {[1, 2, 3, 4, 5].map(i => (
                    <UniversityNumberRowSkeleton key={i} />
                  ))}
                </div>
              ) : filteredList.length === 0 ? (
                <EmptyState
                  title="No universities match your filters"
                  description="Try widening your tuition budget, clearing stream filters, or exploring other states in India."
                  actionLabel="Reset All Filters"
                  onAction={handleResetFilters}
                />
              ) : (
                <div className="space-y-3 w-full min-w-0 max-w-full overflow-hidden">
                  {/* Locked Text-First University Cards (Zero Photos) */}
                  <div
                    data-testid="university-text-card-list"
                    className="space-y-2.5 w-full min-w-0 max-w-full overflow-hidden"
                  >
                    {displayedList.map((uni, idx) => (
                      <UniversityNumberRow
                        key={uni.id}
                        index={idx + 1}
                        university={uni}
                        onViewProfile={setSelectedUniForModal}
                        onApply={startAdmissionInquiry}
                        onEdit={(u) => setEditingUniversity(u)}
                        onDelete={() => setDeleteTargetUniversity(uni)}
                      />
                    ))}
                  </div>

                  {/* Automated IntersectionObserver Sentinel */}
                  {visibleCount < filteredList.length && (
                    <div
                      ref={loadMoreRef}
                      data-testid="infinite-scroll-sentinel"
                      className="min-h-[72px] w-full flex flex-col items-center justify-center py-4 [overflow-anchor:none]"
                    >
                      <div
                        data-testid="infinite-scroll-loader-content"
                        className={`flex flex-col items-center justify-center transition-opacity duration-200 ${
                          isLoadingMore ? 'opacity-100' : 'opacity-90'
                        }`}
                      >
                        <Loader2 className="w-6 h-6 animate-spin text-amber-600 mb-1.5" />
                        <span className="text-xs font-medium tracking-wide text-slate-600">
                          Loading more universities...
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Scannable Frosted-Glass Nepal Exam & Admission Guidance Roadmap */}
              <NepalExamGuidanceRoadmap
                selectedDegree={selectedDegree !== 'All' ? selectedDegree : undefined}
                compactMobile={true}
              />
            </div>
          </>
        )}
      </div>

      {/* Safe Custom University Delete / Archive Confirmation Modal */}
      {deleteTargetUniversity && typeof document !== 'undefined' && createPortal(
        <div
          className="fixed inset-0 z-[9999] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setDeleteTargetUniversity(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full p-5 sm:p-6 space-y-4 animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-extrabold text-slate-900">Remove University from Directory?</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              You can archive <span className="font-bold text-slate-900">&ldquo;{deleteTargetUniversity.name}&rdquo;</span> to hide it from the public directory while retaining it in the Admin CMS, or permanently delete it.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setDeleteTargetUniversity(null)}
                className="px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  updateUniversity({ ...deleteTargetUniversity, publishStatus: 'archived' });
                  setDeleteTargetUniversity(null);
                }}
                className="px-3 py-2 text-xs font-bold text-amber-800 bg-amber-100 hover:bg-amber-200 rounded-lg cursor-pointer"
              >
                Archive Instead
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteUniversity(deleteTargetUniversity.id);
                  setDeleteTargetUniversity(null);
                }}
                className="px-3.5 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-lg cursor-pointer"
              >
                Delete Permanently
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Admin CMS University Add / Edit Modal (Lazy-loaded on demand) */}
      {editingUniversity !== undefined && (
        <Suspense fallback={null}>
          <UniversityEditModal
            isOpen={true}
            onClose={() => setEditingUniversity(undefined)}
            university={editingUniversity || null}
            onSave={(saved) => {
              if (editingUniversity) {
                updateUniversity(saved);
              } else {
                addUniversity(saved);
              }
            }}
          />
        </Suspense>
      )}
    </div>
  );
};
