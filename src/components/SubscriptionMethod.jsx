import { useMemo } from "react";
import { useDateRange } from "../hooks/useDateRange";
import { getSubscriptionMethodReport } from "../api/reportsApi";
import DateRangeToolbar from "./DateRangeToolbar";
import TableShell from "./TableShell";
import Loader from "./Loader";
export default function SubscriptionMethod() {
  const {
    data,
    loading,
    error,
    startDate,
    endDate,
    setStartDate,
    setEndDate,
    fetchData,
  } = useDateRange(getSubscriptionMethodReport);

  // 🔹 Group data by date
  const groupedData = useMemo(() => {
    const map = {};

    data.forEach((row) => {
      const date = new Date(row.date).toDateString();

      if (!map[date]) {
        map[date] = {
          date: row.date,
          WEB: 0,
          CRM: 0,
          MZA: 0,
          total: 0,
        };
      }

      map[date][row.subscription_method] = row.total;
      map[date].total += row.total;
    });

    return Object.values(map);
  }, [data]);

  // 🔹 Summary stats
  const summary = useMemo(() => {
    let WEB = 0,
      CRM = 0,
      MZA = 0,
      total = 0;

    data.forEach((row) => {
      if (row.subscription_method === "WEB") WEB += row.total;
      else if (row.subscription_method === "CRM") CRM += row.total;
      else if (row.subscription_method === "MZA") MZA += row.total;

      total += row.total;
    });

    return { WEB, CRM, MZA, total };
  }, [data]);

  return (
    <div>
      {loading && <Loader fullPage text="Fetching method data..." />}
      {/* 🔹 Header */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800">
          Subscription Method Report
        </h2>
        <p className="text-slate-500 text-sm mt-1">
          How subscribers are joining · {data.length} records
        </p>
      </div>

      {/* 🔹 Filters */}
      <DateRangeToolbar
        startDate={startDate}
        endDate={endDate}
        onStartChange={setStartDate}
        onEndChange={setEndDate}
        onFetch={fetchData}
        loading={loading}
      />

      {/* 🔹 Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-6">
        <Card title="Total" value={summary.total} />
        <Card title="WEB" value={summary.WEB} color="blue" />
        <Card title="CRM" value={summary.CRM} color="purple" />
        <Card title="MZA" value={summary.MZA} color="gray" />
      </div>

      {/* 🔥 Mobile View (Cards) */}
      <div className="md:hidden space-y-3 mt-4">
        {groupedData.map((row, i) => (
          <div key={i} className="p-4 border rounded-lg shadow-sm bg-white">
            <p className="text-sm text-slate-500">
              {new Date(row.date).toLocaleDateString("en-PK", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </p>

            <div className="flex justify-between mt-2 text-sm font-medium">
              <span className="text-blue-700">WEB: {row.WEB || 0}</span>
              <span className="text-purple-700">CRM: {row.CRM || 0}</span>
              <span className="text-slate-600">MZA: {row.MZA || 0}</span>
            </div>

            <p className="mt-2 font-bold text-slate-800">Total: {row.total}</p>
          </div>
        ))}
      </div>

      {/* 🔹 Desktop Table */}
      <div className="hidden md:block">
        <TableShell
          loading={loading}
          error={error}
          isEmpty={groupedData.length === 0}
          colSpan={5}
        >
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              {["Date", "WEB", "CRM", "MZA", "Total"].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {groupedData.map((row, i) => (
              <tr key={i} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium text-slate-800">
                  {new Date(row.date).toLocaleDateString("en-PK", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </td>

                <td className="px-4 py-3 text-blue-700 font-semibold">
                  {row.WEB || 0}
                </td>

                <td className="px-4 py-3 text-purple-700 font-semibold">
                  {row.CRM || 0}
                </td>

                <td className="px-4 py-3 text-slate-600 font-semibold">
                  {row.MZA || 0}
                </td>

                <td className="px-4 py-3 font-bold text-slate-900">
                  {row.total}
                </td>
              </tr>
            ))}
          </tbody>
        </TableShell>
      </div>
    </div>
  );
}

// 🔹 Card Component
function Card({ title, value, color = "slate" }) {
  const colors = {
    blue: "bg-blue-50 text-blue-700",
    purple: "bg-purple-50 text-purple-700",
    gray: "bg-slate-100 text-slate-700",
    slate: "bg-slate-50 text-slate-800",
  };

  return (
    <div className={`p-4 rounded-xl border ${colors[color]}`}>
      <p className="text-sm">{title}</p>
      <h3 className="text-xl font-bold mt-1">{value}</h3>
    </div>
  );
}
