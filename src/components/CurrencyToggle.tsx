import React from 'react';
import { useUniSathi } from '../context/UniSathiContext.tsx';

export const CurrencyToggle: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { currency, setCurrency } = useUniSathi();

  return (
    <div className={`inline-flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs font-semibold ${className}`}>
      <button
        type="button"
        onClick={() => setCurrency('INR')}
        className={`px-2.5 py-1 rounded-md transition-all font-semibold ${
          currency === 'INR'
            ? 'bg-[#0A192F] text-white shadow-xs'
            : 'text-slate-600 hover:text-slate-900'
        }`}
        title="Show prices in Indian Rupee (INR)"
        aria-label="Set currency to Indian Rupee (INR)"
      >
        <span>INR</span>
      </button>
      <button
        type="button"
        onClick={() => setCurrency('NPR')}
        className={`px-2.5 py-1 rounded-md transition-all flex items-center gap-1 font-semibold ${
          currency === 'NPR'
            ? 'bg-[#F97316] text-white shadow-xs'
            : 'text-slate-600 hover:text-slate-900'
        }`}
        title="Show prices converted to Nepalese Rupee (1 INR = 1.60 NPR)"
        aria-label="Set currency to Nepalese Rupee (NPR)"
      >
        <span>NPR (Rs.)</span>
        <span className="text-[10px] opacity-80">(1.6x)</span>
      </button>
    </div>
  );
};
