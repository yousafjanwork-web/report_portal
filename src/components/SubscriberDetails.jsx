import { useState } from "react";
import { getSubscriberDetails, postUnsubscribe } from "../api/reportsApi";
import TableShell from "./TableShell";
import { Search, UserMinus } from "lucide-react";
import Loader from "./Loader";

export default function SubscriberDetails() {
  const [msisdn, setMsisdn] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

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
      const res = await getSubscriberDetails(normalizedMsisdn);
      const result = res.data;
      if (Array.isArray(result)) {
        setData(result);
      } else if (result && typeof result === "object") {
        setData([result]);
      } else {
        setData([]);
      }
    } catch (err) {
      setError("Subscriber not found.");
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  const handleUnsubscribe = async (targetMsisdn) => {
    const normalizedTarget = formatMSISDN(targetMsisdn);
    if (
      !window.confirm(
        `Are you sure you want to unsubscribe ${normalizedTarget}?`,
      )
    )
      return;

    try {
      setActionLoading(true);
      await postUnsubscribe(normalizedTarget);
      alert("Subscriber unsubscribed successfully.");
      const res = await getSubscriberDetails(normalizedTarget);
      setData(Array.isArray(res.data) ? res.data : [res.data]);
    } catch (err) {
      console.error("Unsubscribe Error:", err);
      alert("Failed to unsubscribe. Please try again.");
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* 
        FULL PAGE LOADER for unsubscribe action
        We use fullPage here because unsubscribe is a critical action —
        we don't want the user clicking anything else while it processes
      */}
      {actionLoading && <Loader fullPage text="Processing unsubscribe..." />}

      <div>
        <h2 className="text-xl font-bold text-slate-800">Subscriber Details</h2>
        <p className="text-slate-500 text-sm">
          Enter MSISDN (e.g., 0300... or 92300...) to manage account
        </p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2 max-w-md">
        <input
          type="text"
          placeholder="03XXXXXXXXX or 923XXXXXXXXX"
          className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          value={msisdn}
          onChange={(e) => setMsisdn(e.target.value)}
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2 transition disabled:opacity-50"
        >
          <Search size={18} />
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {/* 
        INLINE LOADER — shows inside the page while search is running.
        We don't use fullPage here because the user just typed a number
        and is waiting for results — a small inline spinner is enough.
        We only show it when loading is true AND no data has loaded yet.
      */}
      {loading && <Loader text="Searching subscriber..." />}

      {/* 
        Only show the table when NOT loading
        The !loading check prevents the empty table from flashing
        before the loader appears
      */}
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
                MSISDN
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">
                Service
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase">
                Date
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-slate-500 uppercase">
                Action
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
                  <td className="px-4 py-3 font-medium text-slate-700">
                    {row.msisdn}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {row.service_name}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded-full text-[10px] font-bold
                      ${
                        row.subscription_status === "ACTIVE"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {row.subscription_status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-500 text-xs">
                    {row.subscription_date
                      ? new Date(row.subscription_date).toLocaleString()
                      : "N/A"}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {row.subscription_status === "ACTIVE" ? (
                      <button
                        onClick={() => handleUnsubscribe(row.msisdn)}
                        disabled={actionLoading}
                        className="inline-flex items-center gap-1.5 text-red-600 hover:bg-red-50 border border-red-200 px-3 py-1.5 rounded-md text-xs font-semibold transition disabled:opacity-50"
                      >
                        <UserMinus size={14} />
                        Unsubscribe
                      </button>
                    ) : (
                      <span className="text-slate-400 text-xs italic">
                        No Action Available
                      </span>
                    )}
                  </td>
                </tr>
              ))}
          </tbody>
        </TableShell>
      )}
    </div>
  );
}
