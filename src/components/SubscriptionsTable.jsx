import { useDateRange } from "../hooks/useDateRange";
import { getSubscriptionReport } from "../api/reportsApi";
import DateRangeToolbar from "./DateRangeToolbar";
import TableShell from "./TableShell";
import Loader from "./Loader";
const HEADERS = [
  "Date",
  "Total Subscribers",
  "Charged",
  "Uncharged",
  "Renewed",
  "Unsubscribed",
];

function exportCSV(data) {
  const rows = data.map((r) =>
    [
      new Date(r.date).toLocaleDateString(),
      r.total_subscriber,
      r.charged_subscriber,
      r.uncharged_subscriber,
      r.renewed_users,
      r.total_unsub,
    ].join(","),
  );
  const csv = [HEADERS.join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "subscription_report.csv";
  link.click();
}

export default function SubscriptionsTable() {
  const {
    data,
    loading,
    error,
    startDate,
    endDate,
    setStartDate,
    setEndDate,
    fetchData,
  } = useDateRange(getSubscriptionReport);

  return (
    <div>
      {loading && <Loader fullPage text="Fetching subscription data..." />}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800 cursor-pointer">
          Subscription Report
        </h2>
        <p className="text-slate-500 text-sm mt-1">
          Daily subscriber counts · {data?.length || 0} records
        </p>
      </div>

      <DateRangeToolbar
        startDate={startDate}
        endDate={endDate}
        onStartChange={setStartDate}
        onEndChange={setEndDate}
        onFetch={fetchData}
        onExport={() => exportCSV(data)}
        loading={loading}
      />

      <TableShell
        loading={loading}
        error={error}
        isEmpty={!data || data.length === 0}
        colSpan={6}
      >
        {/* IMPORTANT: If TableShell already renders a <table> tag, 
          ensure these children are not wrapped in another <tbody> inside TableShell.
        */}
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            {HEADERS.map((h) => (
              <th
                key={h}
                className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {data &&
            data.map((row) => (
              <tr key={row.date} className="hover:bg-slate-50 transition">
                <td className="px-4 py-3 font-medium text-slate-800">
                  {new Date(row.date).toLocaleDateString("en-PK", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </td>
                <td className="px-4 py-3 font-semibold text-slate-700">
                  {row.total_subscriber}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      Number(row.charged_subscriber) > 0
                        ? "bg-green-100 text-green-700"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {row.charged_subscriber}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-600">
                  {row.uncharged_subscriber}
                </td>
                <td className="px-4 py-3 text-slate-600">
                  {row.renewed_users}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      Number(row.total_unsub) > 0
                        ? "bg-red-100 text-red-700"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {row.total_unsub}
                  </span>
                </td>
              </tr>
            ))}
        </tbody>
      </TableShell>
    </div>
  );
}
