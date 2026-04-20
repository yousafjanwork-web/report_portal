import { RefreshCw, Download } from "lucide-react";

export default function DateRangeToolbar({
  startDate,
  endDate,
  onStartChange,
  onEndChange,
  onFetch,
  onExport,
  loading,
}) {
  return (
    <div className="flex flex-wrap gap-3 mb-4">
      {/* Start Date */}
      <div className="flex flex-col gap-1">
        <label className="text-xs text-slate-500 font-medium">Start Date</label>
        <input
          type="date"
          value={startDate}
          onChange={(e) => onStartChange(e.target.value)}
          className="px-3 py-2.5 border border-slate-300 rounded-lg text-sm
                     focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        />
      </div>

      {/* End Date */}
      <div className="flex flex-col gap-1">
        <label className="text-xs text-slate-500 font-medium">End Date</label>
        <input
          type="date"
          value={endDate}
          onChange={(e) => onEndChange(e.target.value)}
          className="px-3 py-2.5 border border-slate-300 rounded-lg text-sm
                     focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        />
      </div>

      {/* Fetch Button */}
      <div className="flex flex-col gap-1 justify-end">
        <button
          onClick={onFetch}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white
                     rounded-lg text-sm hover:bg-blue-700 transition font-medium
                     disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
          {loading ? "Loading..." : "Fetch Data"}
        </button>
      </div>

      {/* Export Button */}
      {onExport && (
        <div className="flex flex-col gap-1 justify-end">
          <button
            onClick={onExport}
            className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 text-white
                       rounded-lg text-sm hover:bg-slate-700 transition font-medium"
          >
            <Download size={15} />
            Export CSV
          </button>
        </div>
      )}
    </div>
  );
}
