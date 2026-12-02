import React, { useState } from 'react';
import { Calendar, Download } from 'lucide-react';
import { downloadMonthlyPdf, getCurrentMonthValue } from '../utils/pdfExport';

/**
 * Reusable month selector paired with a monthly PDF export button.
 */
export default function MonthlyPdfDownload({
  endpoint,
  filenamePrefix,
  buttonLabel,
  buttonClassName = 'bg-indigo-600 border-indigo-500 hover:bg-indigo-700 disabled:bg-indigo-600/50',
}) {
  const currentMonth = getCurrentMonthValue();
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    if (!selectedMonth) return;
    setIsDownloading(true);
    try {
      await downloadMonthlyPdf({
        endpoint,
        month: selectedMonth,
        fallbackFilename: `${filenamePrefix}_${selectedMonth}.pdf`,
      });
    } catch (err) {
      console.error('Error downloading PDF:', err);
      alert(err.message || 'Failed to download PDF. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <label className="flex items-center gap-2 px-3 py-2 text-sm border rounded-lg bg-slate-900 border-slate-700 text-slate-200 focus-within:border-indigo-500">
        <Calendar size={16} className="text-slate-400 shrink-0" />
        <input
          type="month"
          value={selectedMonth}
          max={currentMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          aria-label="Select report month"
          className="bg-transparent text-sm text-slate-200 focus:outline-none [color-scheme:dark]"
        />
      </label>

      <button
        type="button"
        onClick={handleDownload}
        disabled={isDownloading || !selectedMonth}
        className={`flex items-center gap-2 px-4 py-2 font-medium text-white transition-colors border rounded-lg disabled:cursor-not-allowed ${buttonClassName}`}
      >
        {isDownloading ? (
          <div className="w-4 h-4 border-2 border-white rounded-full border-t-transparent animate-spin"></div>
        ) : (
          <Download size={18} />
        )}
        {isDownloading ? 'Generating...' : buttonLabel}
      </button>
    </div>
  );
}
