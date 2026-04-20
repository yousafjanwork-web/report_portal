import { useState } from "react";
import { useDateRange } from "../hooks/useDateRange";
import { getRevenueReport } from "../api/reportsApi";
import DateRangeToolbar from "./DateRangeToolbar";
import TableShell from "./TableShell";
import Loader from "./Loader";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { BarChart2, TrendingUp, Activity } from "lucide-react";

// -------------------------------------------------------
// CHART TYPE SELECTOR BUTTONS
// -------------------------------------------------------
// chartType state controls which chart is shown.
// We have 3 types: bar, line, area
// Each button sets the chartType to its value.
const chartTypes = [
  { value: "bar", label: "Bar Chart", Icon: BarChart2 },
  { value: "line", label: "Line Chart", Icon: TrendingUp },
  { value: "area", label: "Area Chart", Icon: Activity },
];

// -------------------------------------------------------
// CUSTOM TOOLTIP
// -------------------------------------------------------
// When user hovers over a point on the chart, Recharts calls
// this component with the data for that point.
// "active" = mouse is hovering, "payload" = the data values
function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl shadow-lg px-4 py-3">
        <p className="text-xs text-slate-500 mb-1">{label}</p>
        <p className="text-green-700 font-bold text-sm">
          Rs. {parseFloat(payload[0].value).toFixed(2)}
        </p>
      </div>
    );
  }
  return null;
}

export default function RevenueReport() {
  // chartType controls which chart component is rendered
  // Default is "bar" — most common for revenue reports
  const [chartType, setChartType] = useState("bar");

  const {
    data,
    loading,
    error,
    startDate,
    endDate,
    setStartDate,
    setEndDate,
    fetchData,
  } = useDateRange(getRevenueReport);

  const totalRevenue = (data || []).reduce(
    (sum, row) => sum + parseFloat(row.revenue || 0),
    0,
  );

  // -------------------------------------------------------
  // PREPARE CHART DATA
  // -------------------------------------------------------
  // Recharts needs data in a specific format:
  // [{ name: "Apr 1", revenue: 60 }, { name: "Apr 2", revenue: 120 }]
  // We transform our API data into this format using .map()
  const chartData = (data || []).map((row) => ({
    name: new Date(row.date).toLocaleDateString("en-PK", {
      month: "short",
      day: "numeric",
    }),
    revenue: parseFloat(row.revenue || 0),
  }));

  // -------------------------------------------------------
  // SHARED CHART PROPS
  // -------------------------------------------------------
  // All 3 chart types share the same axes and tooltip.
  // We define them once here instead of repeating in each chart.
  // This follows the DRY principle.
  const sharedProps = {
    data: chartData,
    margin: { top: 10, right: 20, left: 10, bottom: 5 },
  };

  const sharedChildren = (
    <>
      {/* CartesianGrid = the light gray grid lines behind the chart */}
      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />

      {/* XAxis = horizontal axis showing dates */}
      {/* tick = style of the label text */}
      <XAxis
        dataKey="name"
        tick={{ fontSize: 11, fill: "#94a3b8" }}
        axisLine={false}
        tickLine={false}
      />

      {/* YAxis = vertical axis showing revenue amounts */}
      {/* tickFormatter adds "Rs." prefix to each tick label */}
      <YAxis
        tick={{ fontSize: 11, fill: "#94a3b8" }}
        axisLine={false}
        tickLine={false}
        tickFormatter={(v) => `Rs.${v}`}
      />

      {/* Tooltip = popup when hovering over a data point */}
      <Tooltip content={<CustomTooltip />} />

      {/* Legend = label at top/bottom explaining what the color means */}
      <Legend
        formatter={() => "Daily Revenue (PKR)"}
        wrapperStyle={{ fontSize: "12px", color: "#64748b" }}
      />
    </>
  );

  return (
    <div>
      {loading && <Loader fullPage text="Fetching revenue data..." />}

      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800">Revenue Report</h2>
        <p className="text-slate-500 text-sm mt-1">
          Daily revenue data · {data?.length || 0} records
        </p>
      </div>

      <DateRangeToolbar
        startDate={startDate}
        endDate={endDate}
        onStartChange={setStartDate}
        onEndChange={setEndDate}
        onFetch={fetchData}
        loading={loading}
      />

      {/* Total Revenue Summary Card */}
      {data && data.length > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-xl px-5 py-4 mb-6 flex items-center justify-between">
          <span className="text-green-700 text-sm font-medium">
            Total Revenue for selected range
          </span>
          <span className="text-green-800 text-xl font-bold">
            Rs. {totalRevenue.toFixed(2)}
          </span>
        </div>
      )}

      {/* --------------------------------------------------- */}
      {/* CHART SECTION — only show when data is available    */}
      {/* --------------------------------------------------- */}
      {data && data.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 mb-6">
          {/* Chart header + type selector buttons */}
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
            <h3 className="text-sm font-semibold text-slate-700">
              Revenue Trend
            </h3>

            {/* Chart type toggle buttons */}
            {/* 
              When a button is clicked, setChartType(type.value) updates
              the state. React re-renders and the correct chart appears.
              The active button gets a blue background.
            */}
            <div className="flex items-center gap-2">
              {chartTypes.map((type) => {
                const Icon = type.Icon;
                const isActive = chartType === type.value;
                return (
                  <button
                    key={type.value}
                    onClick={() => setChartType(type.value)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition
                      ${
                        isActive
                          ? "bg-blue-600 text-white shadow-sm"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                  >
                    <Icon size={13} />
                    {type.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 
            ResponsiveContainer makes the chart fill its parent width.
            Without it, the chart has a fixed pixel width.
            height={280} sets a fixed height.
          */}
          <ResponsiveContainer width="100%" height={280}>
            {/* 
              CONDITIONAL CHART RENDERING
              Based on chartType state, we render a different chart.
              All three use the same data and shared children (axes, tooltip).
            */}

            {chartType === "bar" ? (
              // BAR CHART — good for comparing values across dates
              <BarChart {...sharedProps}>
                {sharedChildren}
                {/* 
                  Bar component draws the actual bars.
                  dataKey="revenue" tells it which field to use from data.
                  radius=[4,4,0,0] rounds the top corners of bars.
                  fill sets the bar color.
                */}
                <Bar
                  dataKey="revenue"
                  fill="#22c55e"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={50}
                />
              </BarChart>
            ) : chartType === "line" ? (
              // LINE CHART — good for showing trends over time
              <LineChart {...sharedProps}>
                {sharedChildren}
                {/*
                  Line component draws the line.
                  dot={{ r: 4 }} shows a circle on each data point.
                  activeDot shows a bigger circle on hover.
                  strokeWidth = thickness of the line.
                */}
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#22c55e"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "#22c55e", strokeWidth: 0 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            ) : (
              // AREA CHART — like line chart but with filled area below
              // Good for showing volume/accumulation
              <AreaChart {...sharedProps}>
                {sharedChildren}
                {/*
                  defs + linearGradient creates a gradient fill.
                  The gradient goes from green (top) to transparent (bottom).
                  This gives a nice fade effect under the line.
                */}
                <defs>
                  <linearGradient
                    id="revenueGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#22c55e"
                  strokeWidth={2.5}
                  fill="url(#revenueGradient)"
                  dot={{ r: 3, fill: "#22c55e", strokeWidth: 0 }}
                  activeDot={{ r: 6 }}
                />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>
      )}

      {/* --------------------------------------------------- */}
      {/* TABLE SECTION — same as before                      */}
      {/* --------------------------------------------------- */}
      <TableShell
        loading={loading}
        error={error}
        isEmpty={!data || data.length === 0}
        colSpan={2}
      >
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            {["Date", "Revenue (PKR)"].map((h, index) => (
              <th
                key={h}
                className={`px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide
                  ${index === 1 ? "text-right" : "text-left"}`}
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
                <td className="px-4 py-3 font-medium text-slate-800 text-left">
                  {new Date(row.date).toLocaleDateString("en-PK", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </td>
                <td className="px-4 py-3 font-semibold text-green-700 text-right">
                  Rs. {parseFloat(row.revenue || 0).toFixed(2)}
                </td>
              </tr>
            ))}
        </tbody>
      </TableShell>
    </div>
  );
}
