
import {
  FileText,
  CalendarDays,
  Clock,
  ArrowRight,
  ClipboardList,
  ArrowUpRight,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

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
  const navigate = useNavigate();

  const leaveCount = pendingRequests.filter(
    (request) => request.requestType === "Leave Request"
  ).length;

  const payslipCount = pendingRequests.filter(
    (request) => request.requestType === "Payslip Request"
  ).length;

  const handleReview = (requestType: PendingRequest["requestType"]) => {
    if (requestType === "Leave Request") {
      navigate("/leaves");
    } else {
      navigate("/payslips");
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md">

      {/* Header */}
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <ClipboardList size={21} />
          </div>

          <div>
            <h2 className="text-base font-semibold text-[#142d4e]">
              Pending Requests
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              Requests waiting for your review
            </p>
          </div>
        </div>

        <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
          {pendingRequests.length} Pending
        </span>
      </div>

      {/* Request Summary */}
      <div className="mb-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-3">
          <div className="flex items-center gap-2">
            <CalendarDays size={15} className="text-blue-600" />
            <span className="text-xs font-medium text-slate-500">
              Leave Requests
            </span>
          </div>

          <p className="mt-2 text-xl font-bold text-[#142d4e]">
            {leaveCount}
          </p>
        </div>

        <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-3">
          <div className="flex items-center gap-2">
            <FileText size={15} className="text-indigo-600" />
            <span className="text-xs font-medium text-slate-500">
              Payslip Requests
            </span>
          </div>

          <p className="mt-2 text-xl font-bold text-[#142d4e]">
            {payslipCount}
          </p>
        </div>
      </div>

      {/* Requests List */}
      <div className="space-y-3">
        {pendingRequests.map((request) => (
          <div
            key={request.id}
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-3 transition-all duration-200 hover:border-blue-100 hover:bg-blue-50/30"
          >
            {/* Employee Details */}
            <div className="flex min-w-0 items-center gap-3">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${request.avatarColor}`}
              >
                {request.initials}
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-700">
                  {request.employee}
                </p>

                <p className="mt-0.5 text-[11px] text-slate-400">
                  {request.employeeId}
                </p>

                <div className="mt-1.5 flex items-center gap-1.5">
                  {request.requestType === "Leave Request" ? (
                    <CalendarDays size={12} className="shrink-0 text-blue-500" />
                  ) : (
                    <FileText size={12} className="shrink-0 text-indigo-500" />
                  )}

                  <span className="truncate text-[11px] text-slate-500">
                    {request.description}
                  </span>
                </div>
              </div>
            </div>

            {/* Date and Review */}
            <div className="shrink-0 text-right">
              <div className="flex items-center justify-end gap-1 text-[11px] text-slate-400">
                <Clock size={12} />
                {request.date}
              </div>

              <button
                onClick={() => handleReview(request.requestType)}
                className="mt-2 inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold text-blue-600 transition hover:bg-blue-50 hover:text-blue-800"
              >
                Review
                <ArrowUpRight size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <button
        onClick={() => navigate("/leaves")}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-blue-100 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
      >
        View All Requests
        <ArrowRight size={16} />
      </button>
    </div>
  );
}
