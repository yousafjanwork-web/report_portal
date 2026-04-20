import { RefreshCw } from "lucide-react";
import React from "react";

export default function TableShell({
  loading,
  error,
  isEmpty,
  colSpan,
  children,
}) {
  // We separate the thead from the tbody rows
  // We assume the first child is <thead> and the second is <tbody>
  const childrenArray = React.Children.toArray(children);
  const thead = childrenArray.find((child) => child.type === "thead");
  const tbodyContent = childrenArray.find((child) => child.type === "tbody");

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden overflow-x-auto">
      <table className="w-full text-sm">
        {/* 1. Render the Header */}
        {thead}

        {/* 2. Render the Body logic */}
        <tbody className="divide-y divide-slate-100">
          {loading ? (
            <tr>
              <td
                colSpan={colSpan}
                className="text-center py-12 text-slate-400 text-sm"
              >
                <div className="flex items-center justify-center gap-2">
                  <RefreshCw size={16} className="animate-spin" />
                  Fetching data...
                </div>
              </td>
            </tr>
          ) : error ? (
            <tr>
              <td
                colSpan={colSpan}
                className="text-center py-12 text-red-400 text-sm"
              >
                {error}
              </td>
            </tr>
          ) : isEmpty ? (
            <tr>
              <td
                colSpan={colSpan}
                className="text-center py-12 text-slate-400 text-sm"
              >
                No records found for this date range.
              </td>
            </tr>
          ) : (
            // IMPORTANT: We extract the rows FROM the passed <tbody>
            // to avoid <tbody> nested inside <tbody>
            tbodyContent.props.children
          )}
        </tbody>
      </table>
    </div>
  );
}
