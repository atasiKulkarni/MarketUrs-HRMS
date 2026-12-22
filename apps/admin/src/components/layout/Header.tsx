
import { useState } from "react";
import {
  Search,
  Bell,
  ChevronDown,
  User,
  Settings,
  LogOut,
  X,
  CheckCheck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const navigate = useNavigate();

  const today = new Date();

  const formattedDate = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const notifications = [
    {
      id: 1,
      title: "New Leave Request",
      description: "Rahul Sharma submitted a leave request.",
      time: "10 minutes ago",
    },
    {
      id: 2,
      title: "Payslip Request",
      description: "Priya Deshmukh requested a payslip.",
      time: "1 hour ago",
    },
    {
      id: 3,
      title: "New Announcement",
      description: "A new company announcement is available.",
      time: "Yesterday",
    },
  ];

  const handleLogout = () => {
    setShowProfile(false);
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-30 flex h-[80px] items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">

      {/* Left Section */}
      <div className="flex items-center gap-4">
        <div>
          <h2 className="text-lg font-semibold text-[#142d4e] sm:text-xl">
            HR Administration
          </h2>
          <p className="mt-1 hidden text-xs text-slate-500 sm:block">
            Manage your workforce efficiently
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2 sm:gap-4 lg:gap-5">

        {/* Date */}
        <p className="hidden text-sm text-slate-500 2xl:block">
          {formattedDate}
        </p>

        {/* Search */}
        <div className="hidden w-[190px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 transition focus-within:border-blue-400 focus-within:bg-white lg:flex xl:w-[230px]">
          <Search size={17} className="shrink-0 text-slate-400" />

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search anything..."
            className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
          />

          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="text-slate-400 hover:text-slate-700"
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfile(false);
            }}
            className="relative rounded-xl p-2.5 text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
            aria-label="Notifications"
          >
            <Bell size={20} />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-blue-600" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-12 z-50 w-[320px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl sm:w-[360px]">
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                <div>
                  <h3 className="text-sm font-semibold text-[#142d4e]">
                    Notifications
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    You have 3 new notifications
                  </p>
                </div>

                <button
                  onClick={() => setShowNotifications(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
                  aria-label="Close notifications"
                >
                  <X size={17} />
                </button>
              </div>

              <div className="max-h-[320px] overflow-y-auto">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className="border-b border-slate-100 px-4 py-3 transition hover:bg-blue-50/50"
                  >
                    <div className="flex gap-3">
                      <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-600" />

                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {notification.title}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          {notification.description}
                        </p>
                        <p className="mt-1 text-[11px] text-slate-400">
                          {notification.time}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setShowNotifications(false)}
                className="flex w-full items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-blue-600 hover:bg-blue-50"
              >
                <CheckCheck size={15} />
                Close notifications
              </button>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative border-l border-slate-200 pl-3 sm:pl-5">
          <button
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2 rounded-lg py-1 transition hover:bg-slate-50"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700 sm:h-10 sm:w-10">
              HR
            </div>

            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold text-[#142d4e]">
                HR Admin
              </p>
              <p className="text-xs text-slate-500">
                Administrator
              </p>
            </div>

            <ChevronDown
              size={16}
              className={`hidden text-slate-400 transition-transform sm:block ${
                showProfile ? "rotate-180" : ""
              }`}
            />
          </button>

          {showProfile && (
            <div className="absolute right-0 top-14 z-50 w-52 overflow-hidden rounded-xl border border-slate-200 bg-white py-2 shadow-xl">
              <div className="border-b border-slate-100 px-4 py-3">
                <p className="text-sm font-semibold text-[#142d4e]">
                  HR Admin
                </p>
                <p className="text-xs text-slate-500">
                  Administrator
                </p>
              </div>

              <button
                onClick={() => {
                  setShowProfile(false);
                  navigate("/settings");
                }}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600"
              >
                <User size={16} />
                Company Profile
              </button>

              <button
                onClick={() => {
                  setShowProfile(false);
                  navigate("/settings");
                }}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600"
              >
                <Settings size={16} />
                Settings
              </button>

              <div className="my-1 border-t border-slate-100" />

              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
