
import {
  Search,
  Bell,
  ChevronDown,
  Menu,
} from "lucide-react";

export default function Header() {
  const today = new Date();

  const formattedDate = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="sticky top-0 z-30 flex h-[80px] items-center justify-between border-b border-slate-200 bg-white px-8">

      <div className="flex items-center gap-4">
        <button className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 lg:hidden">
          <Menu size={21} />
        </button>

        <div>
          <h2 className="text-xl font-semibold text-[#142d4e]">
            HR Administration
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Manage your workforce efficiently
          </p>
        </div>
      </div>

      <div className="flex items-center gap-5">

        <p className="hidden text-sm text-slate-500 xl:block">
          {formattedDate}
        </p>

        <div className="hidden w-[230px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 md:flex focus-within:border-blue-400">
          <Search size={17} className="text-slate-400" />

          <input
            type="text"
            placeholder="Search anything..."
            className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
          />
        </div>

        <button className="relative rounded-xl p-2.5 text-slate-500 transition hover:bg-blue-50 hover:text-blue-600">
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-blue-600" />
        </button>

        <button className="flex items-center gap-2 border-l border-slate-200 pl-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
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

          <ChevronDown size={16} className="text-slate-400" />
        </button>
      </div>
    </header>
  );
}
