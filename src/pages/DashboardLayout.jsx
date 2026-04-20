// src/pages/DashboardLayout.jsx

import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Menu, Bell } from "lucide-react";
import Sidebar from "../components/Sidebar";
import StatCards from "../components/StatCards";
import SubscriptionsTable from "../components/SubscriptionsTable";
import SubscriberDetails from "../components/SubscriberDetails";
import TransactionReport from "../components/TransactionReport";
import RevenueReport from "../components/RevenueReport";
import SubscriptionMethod from "../components/SubscriptionMethod";

import UsersTable from "../components/UsersTable";

function DashboardHome() {
  return (
    <div>
      <h2 className="text-xl font-bold text-slate-800 mb-6">Overview</h2>
      <StatCards />
      <div className="mt-8 bg-white rounded-xl border border-slate-200 p-6">
        <p className="text-slate-500 text-sm text-center">
          Select a section from the sidebar to view details.
          <br />
          Click on <strong>Zaheen</strong> in the sidebar to see course data.
        </p>
      </div>
    </div>
  );
}

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    /*
      KEY FIX: we use min-h-screen instead of h-screen
      and remove overflow-hidden so the sidebar is not clipped.
      The sidebar uses position:fixed on mobile and static on desktop.
    */
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Right side */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-4 md:px-6 py-4 flex items-center gap-4 sticky top-0 z-10">
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden text-slate-600 hover:text-slate-900"
          >
            <Menu size={22} />
          </button>

          <div className="flex items-center gap-3">
            <h1 className="text-base font-semibold text-slate-800">
              Welcome, Admin Portal
            </h1>
            <span className="bg-green-100 text-green-700 text-xs font-medium px-2.5 py-0.5 rounded-full">
              Admin
            </span>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <button className="relative text-slate-500 hover:text-slate-800">
              <Bell size={20} />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
              <span className="text-white text-xs font-bold">A</span>
            </div>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 p-4 md:p-6">
          <Routes>
            <Route index element={<DashboardHome />} />
            <Route path="subscriptions" element={<SubscriptionsTable />} />
            <Route path="subscriber" element={<SubscriberDetails />} />
            <Route path="transactions" element={<TransactionReport />} />
            <Route path="revenue" element={<RevenueReport />} />
            <Route path="sub-method" element={<SubscriptionMethod />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
