import React, { useEffect, useState } from "react";
import { Users, CreditCard, CheckCircle, RefreshCw } from "lucide-react";
import { getSubscriptionReport } from "../api/reportsApi";
import Loader from "./Loader";
const Statcards = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalSubs: 0,
    activeSubs: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);

        // Define date range
        const today = new Date().toISOString().split("T")[0];
        const startOfTime = "2024-01-01";

        const response = await getSubscriptionReport(startOfTime, today);
        const data = response.data;

        if (data && Array.isArray(data)) {
          // 1. Total Subscriptions - Force Number conversion inside reduce
          const total = data.reduce((sum, row) => {
            const val = Number(row.total_subscriber) || 0;
            return sum + val;
          }, 0);

          // 2. Active Subscriptions - Force Number conversion inside reduce
          const active = data.reduce((sum, row) => {
            const val = Number(row.charged_subscriber) || 0;
            return sum + val;
          }, 0);

          // 3. Total Users - Unique count of MSISDNs
          const uniqueUsers = new Set(data.map((s) => s.msisdn)).size;

          setStats({
            totalUsers: uniqueUsers || 0,
            totalSubs: total,
            activeSubs: active,
          });
        }
      } catch (error) {
        console.error("Dashboard Stats Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const cards = [
    {
      label: "Total Users",
      value: stats.totalUsers,
      icon: Users,
      color: "border-blue-400",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      label: "Total Subscriptions",
      value: stats.totalSubs,
      icon: CreditCard,
      color: "border-indigo-400",
      iconBg: "bg-indigo-100",
      iconColor: "text-indigo-600",
    },
    {
      label: "Active Subscriptions",
      value: stats.activeSubs,
      icon: CheckCircle,
      color: "border-green-400",
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
    },
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {loading && <Loader fullPage text="Fetching revenue data..." />}
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-white rounded-xl border-l-4 border-slate-100 h-28 animate-pulse shadow-sm"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className={`bg-white rounded-xl border-l-4 ${card.color} shadow-sm p-5 flex items-center gap-4`}
          >
            <div
              className={`w-12 h-12 ${card.iconBg} rounded-xl flex items-center justify-center flex-shrink-0`}
            >
              <Icon size={22} className={card.iconColor} />
            </div>
            <div className="min-w-0">
              <p className="text-sm text-slate-500 font-medium truncate">
                {card.label}
              </p>
              <p className="text-2xl font-bold text-slate-800">
                {card.value.toLocaleString()}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Statcards;
