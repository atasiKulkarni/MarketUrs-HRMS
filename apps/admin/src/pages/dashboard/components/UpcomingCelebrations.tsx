
import {
  Gift,
  Cake,
  ArrowRight,
  CalendarDays,
  PartyPopper,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Celebration {
  id: number;
  name: string;
  department: string;
  date: string;
  type: "Birthday" | "Work Anniversary";
  initials: string;
  avatarColor: string;
}

const celebrations: Celebration[] = [
  {
    id: 1,
    name: "Priya Deshmukh",
    department: "Human Resources",
    date: "Today",
    type: "Birthday",
    initials: "PD",
    avatarColor: "bg-blue-100 text-blue-700",
  },
  {
    id: 2,
    name: "Rahul Sharma",
    department: "Engineering",
    date: "Tomorrow",
    type: "Work Anniversary",
    initials: "RS",
    avatarColor: "bg-indigo-100 text-indigo-700",
  },
  {
    id: 3,
    name: "Sneha Kulkarni",
    department: "Marketing",
    date: "24 Dec",
    type: "Birthday",
    initials: "SK",
    avatarColor: "bg-sky-100 text-sky-700",
  },
  {
    id: 4,
    name: "Amit Patel",
    department: "Finance",
    date: "26 Dec",
    type: "Work Anniversary",
    initials: "AP",
    avatarColor: "bg-purple-100 text-purple-700",
  },
];

export default function UpcomingCelebrations() {
  const navigate = useNavigate();

  const todayCount = celebrations.filter(
    (person) => person.date === "Today"
  ).length;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md">

      {/* Header */}
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-[#142d4e]">
            Upcoming Celebrations
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            Birthdays & work anniversaries
          </p>
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <Gift size={21} />
        </div>
      </div>

      {/* Today's Celebration Highlight */}
      {todayCount > 0 && (
        <div className="mb-5 flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm">
            <PartyPopper size={18} />
          </div>

          <div>
            <p className="text-xs font-semibold text-blue-800">
              Celebration Today!
            </p>

            <p className="mt-0.5 text-[11px] text-blue-600">
              {todayCount} employee has a special day today.
            </p>
          </div>
        </div>
      )}

      {/* Celebration List */}
      <div className="space-y-2">
        {celebrations.map((person) => (
          <div
            key={person.id}
            className="flex items-center justify-between gap-3 rounded-xl border border-transparent p-2.5 transition-all duration-200 hover:border-blue-100 hover:bg-blue-50/40"
          >
            {/* Employee Details */}
            <div className="flex min-w-0 items-center gap-3">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xs font-bold ${person.avatarColor}`}
              >
                {person.initials}
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-700">
                  {person.name}
                </p>

                <p className="mt-0.5 truncate text-xs text-slate-400">
                  {person.department}
                </p>

                <div className="mt-1.5 flex items-center gap-1.5">
                  {person.type === "Birthday" ? (
                    <Cake size={13} className="text-blue-500" />
                  ) : (
                    <Gift size={13} className="text-indigo-500" />
                  )}

                  <span className="text-[11px] font-medium text-slate-500">
                    {person.type}
                  </span>
                </div>
              </div>
            </div>

            {/* Date */}
            <div
              className={`flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-2 ${
                person.date === "Today"
                  ? "bg-blue-100 text-blue-700"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              <CalendarDays size={13} />

              <span className="text-[11px] font-semibold">
                {person.date}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <button
        onClick={() => navigate("/celebrations")}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-blue-100 py-3 text-sm font-semibold text-blue-600 transition-all hover:bg-blue-50"
      >
        View All Celebrations
        <ArrowRight
          size={16}
          className="transition-transform group-hover:translate-x-1"
        />
      </button>
    </div>
  );
}
