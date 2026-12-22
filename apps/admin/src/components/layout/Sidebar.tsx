
import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  CalendarDays,
  Wallet,
  FileText,
  Gift,
  Megaphone,
  Settings,
  BrainCircuit,
  Building2,
  LogOut,
  Menu,
  X,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";

const navigationItems = [
  {
    title: "MAIN MENU",
    items: [
      { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
      { name: "Employees", path: "/employees", icon: Users },
      { name: "Attendance", path: "/attendance", icon: CalendarCheck },
      { name: "Leave Management", path: "/leaves", icon: CalendarDays },
    ],
  },
  {
    title: "PAYROLL",
    items: [
      { name: "Salary & Payroll", path: "/salary", icon: Wallet },
      { name: "Payslip Requests", path: "/payslips", icon: FileText },
    ],
  },
  {
    title: "ORGANIZATION",
    items: [
      { name: "Celebrations", path: "/celebrations", icon: Gift },
      { name: "Announcements", path: "/announcements", icon: Megaphone },
      { name: "AI Knowledge Base", path: "/knowledge-base", icon: BrainCircuit },
      { name: "Company Settings", path: "/settings", icon: Settings },
    ],
  },
];

export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-5 z-50 rounded-lg bg-[#142d4e] p-2 text-white shadow-lg md:hidden"
        aria-label="Open navigation menu"
      >
        <Menu size={22} />
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-[255px] flex-col bg-[#142d4e] text-white shadow-xl transition-transform duration-300 md:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="flex h-[80px] shrink-0 items-center justify-between border-b border-white/10 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563eb]">
              <Building2 size={23} className="text-white" />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-wide">
                MarketUrs
              </h1>
              <p className="text-[10px] tracking-[1.5px] text-blue-200/70">
                WORKFORCE MANAGEMENT
              </p>
            </div>
          </div>

          <button
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1.5 text-blue-200/60 hover:bg-white/10 hover:text-white md:hidden"
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-6">
          {navigationItems.map((section) => (
            <div key={section.title} className="mb-7">
              <p className="mb-3 px-3 text-[10px] font-semibold tracking-[1.5px] text-blue-200/50">
                {section.title}
              </p>

              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.name}
                      to={item.path}
                      end={item.path === "/"}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-lg px-3 py-3 text-[13px] font-medium transition-all duration-200 ${
                          isActive
                            ? "bg-[#2563eb] text-white shadow-md shadow-blue-950/20"
                            : "text-blue-100/75 hover:bg-white/10 hover:text-white"
                        }`
                      }
                    >
                      <Icon size={18} strokeWidth={1.8} />
                      <span>{item.name}</span>
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="shrink-0 border-t border-white/10 p-4">
          <div className="mb-3 flex items-center gap-3 rounded-xl bg-white/10 p-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-800">
              HR
            </div>

            <div>
              <p className="text-sm font-semibold">HR Admin</p>
              <p className="text-xs text-blue-200/60">Administrator</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-[13px] font-medium text-blue-100/75 transition-all hover:bg-white/10 hover:text-white "
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
