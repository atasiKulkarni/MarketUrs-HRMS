
import {
  FileText,
  CalendarDays,
  Clock,
  ArrowRight,
} from "lucide-react";

interface PendingRequest {
  id: number;
  employee: string;
  employeeId: string;
  requestType: "Leave Request" | "Payslip Request";
  description: string;
  date: string;
  initials: string;
  avatarColor: string;
}

const pendingRequests: PendingRequest[] = [
  {
    id: 1,
    employee: "Neha Patil",
    employeeId: "MU005",
    requestType: "Leave Request",
    description: "Casual Leave · 23–24 Dec",
    date: "Today",
    initials: "NP",
    avatarColor: "bg-blue-100 text-blue-700",
  },
  {
    id: 2,
    employee: "Rohit Mehta",
    employeeId: "MU006",
    requestType: "Payslip Request",
    description: "November 2026 Payslip",
    date: "Today",
    initials: "RM",
    avatarColor: "bg-indigo-100 text-indigo-700",
  },
  {
    id: 3,
    employee: "Anjali Shah",
    employeeId: "MU007",
    requestType: "Leave Request",
    description: "Sick Leave · 26 Dec",
    date: "Yesterday",
    initials: "AS",
    avatarColor: "bg-sky-100 text-sky-700",
  },
];

export default function PendingRequests() {
  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm">

      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#142d4e]">
            Pending Requests
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Requests waiting for your review
          </p>
        </div>

        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          {pendingRequests.length} Pending
        </span>
      </div>

      <div className="space-y-3">
        {pendingRequests.map((request) => (
          <div
            key={request.id}
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-3 transition hover:bg-blue-50/30"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${request.avatarColor}`}>
                {request.initials}
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-700">
                  {request.employee}
                </p>

                <p className="mt-0.5 text-xs text-slate-400">
                  {request.employeeId}
                </p>

                <div className="mt-1 flex items-center gap-1">
                  {request.requestType === "Leave Request" ? (
                    <CalendarDays size={12} className="text-blue-500" />
                  ) : (
                    <FileText size={12} className="text-indigo-500" />
                  )}

                  <span className="text-xs text-slate-500">
                    {request.description}
                  </span>
                </div>
              </div>
            </div>

            <div className="shrink-0 text-right">
              <div className="flex items-center justify-end gap-1 text-xs text-slate-400">
                <Clock size={12} />
                {request.date}
              </div>

              <button className="mt-2 text-xs font-semibold text-blue-600 hover:text-blue-800">
                Review
              </button>
            </div>
          </div>
        ))}
      </div>

      <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-blue-100 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50">
        View All Requests
        <ArrowRight size={16} />
      </button>
    </div>
  );
}
