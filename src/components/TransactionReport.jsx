import { useState } from "react";
import { getTransactionReport } from "../api/reportsApi";
import TableShell from "./TableShell";
import { Search } from "lucide-react";
import Loader from "./Loader"; // ← added

export default function TransactionReport() {
  const [msisdn, setMsisdn] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const formatMSISDN = (number) => {
    let cleanNumber = number.trim();
    if (cleanNumber.startsWith("0")) {
      return "92" + cleanNumber.slice(1);
    }
    return cleanNumber;
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!msisdn) return;

    const normalizedMsisdn = formatMSISDN(msisdn);
    setLoading(true);
    setError(null);
    try {
      const res = await getTransactionReport(normalizedMsisdn);
      const result = res.data;
      setData(Array.isArray(result) ? result : result ? [result] : []);
    } catch (err) {
      setError("No transactions found.");
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  // Calculate total revenue from all transactions
  // Only count rows where charging was successful
  const totalRevenue = data
    ? data
        .filter((row) => row.charging_status === "SUCCESS")
        .reduce((sum, row) => sum + Number(row.amount || 0), 0)
    : 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-800">
          Transaction History
        </h2>
        <p className="text-slate-500 text-sm">
          View all billing attempts for a subscriber (e.g., 0300... or 92300...)
        </p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2 max-w-md">
        <input
          type="text"
          placeholder="03XXXXXXXXX or 923XXXXXXXXX"
          className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          value={msisdn}
          onChange={(e) => setMsisdn(e.target.value)}
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 flex items-center gap-2 transition disabled:opacity-50"
        >
          <Search size={18} />
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {/* 
        INLINE LOADER — same reasoning as SubscriberDetails.
        User is waiting for search results so inline is enough.
        fullPage would feel too heavy just for a search result.
      */}
      {loading && <Loader text="Fetching transactions..." />}

      {/* 
        Show total revenue summary card only when:
        - not loading (data has arrived)
        - data exists and has at least one row
        - at least one transaction was successful
      */}
      {!loading && data && data.length > 0 && totalRevenue > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-xl px-5 py-4 flex items-center justify-between">
          <span className="text-green-700 text-sm font-medium">
            Total Successful Revenue
          </span>
          <span className="text-green-800 text-xl font-bold">
            Rs. {totalRevenue.toFixed(2)}
          </span>
        </div>
      )}

      {/* Only render table when not loading */}
      {!loading && (
        <TableShell
          loading={loading}
          error={error}
          isEmpty={data && data.length === 0}
          colSpan={5}
        >
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">
                Date
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">
                Service
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">
                Type
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">
                Status
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {data &&
              data.map((row, i) => (
                <tr
                  key={i}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition"
                >
                  <td className="px-4 py-3 text-slate-500 text-xs">
                    {row.charging_date
                      ? new Date(row.charging_date).toLocaleString()
                      : "N/A"}
                  </td>
                  <td className="px-4 py-3 text-slate-700 font-medium text-xs">
                    {row.service_name}
                  </td>
                  <td className="px-4 py-3 text-slate-500 text-xs italic">
                    {row.charging_type}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold
                      ${
                        row.charging_status === "SUCCESS"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {row.charging_status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-slate-800">
                    Rs. {Number(row.amount || 0).toFixed(2)}
                  </td>
                </tr>
              ))}
          </tbody>
        </TableShell>
      )}
    </div>
  );
}
