// src/components/UsersTable.jsx
//
// Derives unique users from subscriptions data.
// One user can have multiple subscriptions, so we deduplicate by MSISDN.

import { subscriptions } from "../data/mockData";

// Get unique users — one entry per phone number
// Map is like a dictionary: key → value
// We use MSISDN as the key, the subscription object as the value.
// If the same MSISDN appears twice, the second one overwrites the first (no duplicate).
// Then we take only the values with .values() and spread into an array.
const uniqueUsers = [
  ...new Map(subscriptions.map((s) => [s.msisdn, s])).values(),
];

const UsersTable = () => {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800">Zaheen — Users</h2>
        <p className="text-slate-500 text-sm mt-1">
          Registered learners · {uniqueUsers.length} total
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              {[
                "#",
                "MSISDN",
                "Latest Service",
                "Status",
                "Plan",
                "Sub Date",
              ].map((h) => (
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
            {uniqueUsers.map((user, index) => (
              <tr key={user.msisdn} className="hover:bg-slate-50 transition">
                <td className="px-4 py-3 text-slate-400 text-xs">
                  {index + 1}
                </td>
                <td className="px-4 py-3 font-mono text-xs text-slate-700">
                  {user.msisdn}
                </td>
                <td className="px-4 py-3 text-slate-700">{user.service}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                    ${
                      user.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-600">{user.plan}</td>
                <td className="px-4 py-3 text-slate-600">{user.subDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default UsersTable;
