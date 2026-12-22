
import { Gift, Cake, ArrowRight } from "lucide-react";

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
  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm">

      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#142d4e]">
            Upcoming Celebrations
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Birthdays & work anniversaries
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <Gift size={20} />
        </div>
      </div>

      <div className="space-y-4">
        {celebrations.map((person) => (
          <div
            key={person.id}
            className="flex items-center justify-between gap-3 rounded-xl p-2 transition hover:bg-blue-50/40"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${person.avatarColor}`}>
                {person.initials}
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-700">
                  {person.name}
                </p>

                <p className="mt-1 truncate text-xs text-slate-400">
                  {person.department}
                </p>

                <div className="mt-1 flex items-center gap-1">
                  {person.type === "Birthday" ? (
                    <Cake size={12} className="text-blue-500" />
                  ) : (
                    <Gift size={12} className="text-indigo-500" />
                  )}

                  <span className="text-[11px] text-slate-500">
                    {person.type}
                  </span>
                </div>
              </div>
            </div>

            <span className={`shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
              person.date === "Today"
                ? "bg-blue-100 text-blue-700"
                : "bg-slate-100 text-slate-600"
            }`}>
              {person.date}
            </span>
          </div>
        ))}
      </div>

      <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-blue-100 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50">
        View All Celebrations
        <ArrowRight size={16} />
      </button>
    </div>
  );
}
