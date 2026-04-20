import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  CreditCard,
  Users,
  ChevronDown,
  ChevronRight,
  LogOut,
  X,
  BarChart2,
  DollarSign,
  Smartphone,
} from "lucide-react";
import zaheenlogo from "../../public/images/zaheenlogo.png";

const zaheenSubItems = [
  {
    label: "Subscription Report",
    icon: BarChart2,
    path: "/dashboard/subscriptions",
  },
  { label: "Subscriber Details", icon: Users, path: "/dashboard/subscriber" },
  { label: "Transactions", icon: CreditCard, path: "/dashboard/transactions" },
  { label: "Revenue", icon: DollarSign, path: "/dashboard/revenue" },
  { label: "Sub By Method", icon: Smartphone, path: "/dashboard/sub-method" },
];

export default function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [zaheenOpen, setZaheenOpen] = useState(false);

  const [showWarning, setShowWarning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(30);

  const isZaheenActive = zaheenSubItems.some(
    (item) => location.pathname === item.path,
  );

  function goTo(path) {
    navigate(path);
    onClose();
  }

  function handleSignOut() {
    localStorage.removeItem("zaheen_auth");
    navigate("/");
  }

  useEffect(() => {
    let logoutTimer;
    let warningTimer;
    let countdownInterval;

    const SESSION_TIME = 2 * 60 * 1000;
    const WARNING_TIME = 30 * 1000;

    const startTimers = () => {
      clearTimeout(logoutTimer);
      clearTimeout(warningTimer);
      clearInterval(countdownInterval);

      setShowWarning(false);
      setSecondsLeft(30);

      warningTimer = setTimeout(() => {
        setShowWarning(true);
        countdownInterval = setInterval(() => {
          setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
        }, 1000);
      }, SESSION_TIME - WARNING_TIME);

      logoutTimer = setTimeout(() => {
        handleSignOut();
      }, SESSION_TIME);
    };

    const resetTimer = () => startTimers();

    window.addEventListener("mousemove", resetTimer);
    window.addEventListener("keydown", resetTimer);
    window.addEventListener("click", resetTimer);

    startTimers();

    return () => {
      clearTimeout(logoutTimer);
      clearTimeout(warningTimer);
      clearInterval(countdownInterval);
      window.removeEventListener("mousemove", resetTimer);
      window.removeEventListener("keydown", resetTimer);
      window.removeEventListener("click", resetTimer);
    };
  }, []);

  return (
    <>
      {showWarning && (
        <div className="fixed bottom-5 right-5 bg-red-600 text-white px-5 py-3 rounded-lg shadow-lg z-50">
          Session expires in <strong>{secondsLeft}s</strong>
        </div>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={[
          "h-screen w-64 bg-slate-900 text-white flex flex-col transition-transform duration-300 z-30",
          "fixed top-0 left-0 md:sticky", // Sticky ensures it stays put while content scrolls
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
        ].join(" ")}
      >
        {/* Logo Section - flex-shrink-0 ensures it doesn't squish */}
        <div className="flex-shrink-0 flex items-center justify-between px-5 py-5 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
              <img className="w-10 h-7" src={zaheenlogo} alt="Logo" />
            </div>
            <span className="font-bold text-lg tracking-tight">
              Zaheen Portal
            </span>
          </div>
          <button
            onClick={onClose}
            className="md:hidden text-slate-400 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation - flex-1 and overflow-y-auto allows internal scrolling */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto custom-scrollbar">
          <button
            onClick={() => goTo("/dashboard")}
            className={[
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition",
              location.pathname === "/dashboard"
                ? "bg-blue-600 text-white"
                : "text-slate-300 hover:bg-slate-800 hover:text-white",
            ].join(" ")}
          >
            <LayoutDashboard size={18} />
            Dashboard
          </button>

          <div>
            <button
              onClick={() => setZaheenOpen(!zaheenOpen)}
              className={[
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition",
                isZaheenActive || zaheenOpen
                  ? "bg-slate-700 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white",
              ].join(" ")}
            >
              <BookOpen size={18} />
              <span className="flex-1 text-left">Zaheen</span>
              {zaheenOpen ? (
                <ChevronDown size={16} />
              ) : (
                <ChevronRight size={16} />
              )}
            </button>

            {/* FIXED: max-h increased to 96 so Sub. Method isn't cut off */}
            <div
              className={[
                "overflow-hidden transition-all duration-300",
                zaheenOpen ? "max-h-96 opacity-100 mt-1" : "max-h-0 opacity-0",
              ].join(" ")}
            >
              {zaheenSubItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <button
                    key={item.path}
                    onClick={() => goTo(item.path)}
                    className={[
                      "w-full flex items-center gap-3 pl-9 pr-3 py-2 rounded-lg text-sm transition mt-0.5",
                      isActive
                        ? "bg-blue-600 text-white shadow-sm"
                        : "text-slate-400 hover:bg-slate-800 hover:text-white",
                    ].join(" ")}
                  >
                    <Icon size={15} />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Sign Out Section - flex-shrink-0 keeps it visible at the bottom */}
        <div className="flex-shrink-0 px-3 pb-4 border-t border-slate-700 pt-3">
          <button
            onClick={handleSignOut}
            className=" cursor-pointer w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:bg-slate-800 hover:text-white transition font-medium"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
