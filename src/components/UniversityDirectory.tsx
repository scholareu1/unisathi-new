import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  MapPin, 
  Sliders, 
  GraduationCap, 
  DollarSign, 
  Building, 
  CheckCircle2, 
  Sparkles,
  ArrowUpDown,
  RotateCcw
} from 'lucide-react';
import { useUniSathi } from '../context/UniSathiContext.tsx';
import { UniversityCard } from './UniversityCard.tsx';
import { filterUniversities, formatCurrency } from '../utils/matching.ts';
import { University } from '../types/index.ts';

interface UniversityDirectoryProps {
  initialSearch?: string;
  initialStream?: string;
}

export const UniversityDirectory: React.FC<UniversityDirectoryProps> = ({
  initialSearch = '',
  initialStream = 'All'
}) => {
  const { 
    universities, 
    currency, 
    setSelectedUniForModal, 
    startAdmissionInquiry 
  } = useUniSathi();

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedState, setSelectedState] = useState('All');
  const [selectedStream, setSelectedStream] = useState(initialStream);
  const [selectedDegree, setSelectedDegree] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [maxBudgetINR, setMaxBudgetINR] = useState<number>(450000);
  const [hasNepaliCommunity, setHasNepaliCommunity] = useState(false);
  const [sortBy, setSortBy] = useState<'ranking' | 'fee-asc' | 'fee-desc' | 'name'>('ranking');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // States list from universities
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

  // Filtered universities
  const filteredList = useMemo(() => {
    let list = filterUniversities(universities, {
      search: searchTerm,
      state: selectedState,
      stream: selectedStream,
      degree: selectedDegree,
      type: selectedType,
      maxBudgetINR: maxBudgetINR < 450000 ? maxBudgetINR : undefined,
      hasNepaliCommunity: hasNepaliCommunity
    });

    // Sorting
    list = [...list].sort((a, b) => {
      if (sortBy === 'fee-asc') {
        const minA = Math.min(...a.courses.map(c => c.annualTuitionINR));
        const minB = Math.min(...b.courses.map(c => c.annualTuitionINR));
        return minA - minB;
      }
      if (sortBy === 'fee-desc') {
        const minA = Math.min(...a.courses.map(c => c.annualTuitionINR));
        const minB = Math.min(...b.courses.map(c => c.annualTuitionINR));
        return minB - minA;
      }
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      // default: NIRF ranking (lowest number first, undefined at end)
      const rankA = typeof a.nirfRanking === 'number' ? a.nirfRanking : 999;
      const rankB = typeof b.nirfRanking === 'number' ? b.nirfRanking : 999;
      return rankA - rankB;
    });

    return list;
  }, [
    universities,
    searchTerm,
    selectedState,
    selectedStream,
    selectedDegree,
    selectedType,
    maxBudgetINR,
    hasNepaliCommunity,
    sortBy
  ]);

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedState('All');
    setSelectedStream('All');
    setSelectedDegree('All');
    setSelectedType('All');
    setMaxBudgetINR(450000);
    setHasNepaliCommunity(false);
    setSortBy('ranking');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-900 mb-2">
            <Building className="w-3.5 h-3.5" />
            <span>Verified Institutional Directory</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0A192F] font-display">
            Explore Indian Universities
          </h1>
          <p className="text-slate-600 text-sm mt-1 max-w-2xl">
            Compare recognized central, deemed, and state private institutions in India accepting Nepali +2 qualifications, with official fee disclosures in {currency}.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
          className="md:hidden px-4 py-2 rounded-xl bg-[#0A192F] text-white text-xs font-bold flex items-center gap-2 self-start"
        >
          <Filter className="w-4 h-4" />
          <span>Filters ({filteredList.length} results)</span>
        </button>
      </div>

      {/* Main Layout: Filters Sidebar + Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <aside className={`md:block space-y-6 ${mobileFilterOpen ? 'block' : 'hidden'}`}>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-5 sticky top-24">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-orange-500" />
                <span>Search & Filter</span>
              </h3>
              <button
                type="button"
                onClick={handleResetFilters}
                className="text-[11px] text-blue-700 font-semibold hover:underline flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Keyword Search */}
            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                Keywords / Name
              </label>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="VIT, B.Tech, Bangalore..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs bg-slate-50/50 focus:border-blue-600"
                />
              </div>
            </div>

            {/* Target Degree */}
            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                Degree Level
              </label>
              <select
                value={selectedDegree}
                onChange={(e) => setSelectedDegree(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs bg-white focus:border-blue-600"
              >
                {degreeOptions.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            {/* Academic Stream */}
            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                Academic Stream
              </label>
              <select
                value={selectedStream}
                onChange={(e) => setSelectedStream(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs bg-white focus:border-blue-600"
              >
                {streamOptions.map(st => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            {/* Indian State */}
            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                Indian State
              </label>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs bg-white focus:border-blue-600"
              >
                {stateOptions.map(st => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            {/* Max Annual Budget Slider */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                  Max Tuition ({currency})
                </label>
                <span className="text-xs font-bold text-[#0A192F]">
                  {maxBudgetINR >= 450000 ? 'Any Budget' : formatCurrency(maxBudgetINR, currency)}
                </span>
              </div>
              <input
                type="range"
                min="100000"
                max="450000"
                step="25000"
                value={maxBudgetINR}
                onChange={(e) => setMaxBudgetINR(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>{currency === 'INR' ? '1.0 Lakh' : '1.6 Lakh'}</span>
                <span>{currency === 'INR' ? '2.5 Lakh' : '4.0 Lakh'}</span>
                <span>Any Budget</span>
              </div>
            </div>

            {/* Checkbox: Active Nepali Student Community */}
            <div className="pt-2 border-t border-slate-100">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-700 font-medium">
                <input
                  type="checkbox"
                  checked={hasNepaliCommunity}
                  onChange={(e) => setHasNepaliCommunity(e.target.checked)}
                  className="rounded border-slate-300 text-orange-600 focus:ring-orange-500"
                />
                <span>🇳🇵 Active Nepali Association (50+ students)</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Directory Cards Grid */}
        <div className="md:col-span-3 space-y-5">
          {/* Top Sort & Count Bar */}
          <div className="bg-white p-3.5 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <span className="text-slate-600 font-medium">
              Showing <strong>{filteredList.length}</strong> of <strong>{universities.length}</strong> Indian universities
            </span>

            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-semibold text-slate-700">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white font-medium text-slate-800 focus:border-blue-600"
              >
                <option value="ranking">NIRF Ranking</option>
                <option value="fee-asc">Tuition: Low to High</option>
                <option value="fee-desc">Tuition: High to Low</option>
                <option value="name">University Name (A-Z)</option>
              </select>
            </div>
          </div>

          {/* Universities List */}
          {filteredList.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">No universities match your filters</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Try widening your budget range or selecting "All" for states and degrees to see more options.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-[#0A192F] text-white hover:bg-[#1E3A8A]"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredList.map(uni => (
                <UniversityCard
                  key={uni.id}
                  university={uni}
                  onViewDetails={setSelectedUniForModal}
                  onApplyNow={startAdmissionInquiry}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
