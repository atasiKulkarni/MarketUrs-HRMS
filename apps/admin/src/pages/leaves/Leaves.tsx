
import { useMemo, useState } from "react";
import {
  Search,
  CalendarDays,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  X,
  Filter,
  RotateCcw,
} from "lucide-react";

type LeaveStatus = "Pending" | "Approved" | "Rejected";

interface LeaveRequest {
  id: string;
  employee: string;
  employeeId: string;
  department: string;
  leaveType: string;
  from: string;
  to: string;
  days: number;
  reason: string;
  status: LeaveStatus;
}

const initialRequests: LeaveRequest[] = [
  {
    id: "LR001",
    employee: "Rahul Sharma",
    employeeId: "MU001",
    department: "Engineering",
    leaveType: "Casual Leave",
    from: "2026-12-24",
    to: "2026-12-25",
    days: 2,
    reason: "Personal work and family function.",
    status: "Pending",
  },
  {
    id: "LR002",
    employee: "Priya Deshmukh",
    employeeId: "MU002",
    department: "Human Resources",
    leaveType: "Sick Leave",
    from: "2026-12-20",
    to: "2026-12-21",
    days: 2,
    reason: "Not feeling well.",
    status: "Approved",
  },
  {
    id: "LR003",
    employee: "Amit Patel",
    employeeId: "MU003",
    department: "Finance",
    leaveType: "Earned Leave",
    from: "2026-12-28",
    to: "2026-12-30",
    days: 3,
    reason: "Planning a family trip.",
    status: "Pending",
  },
  {
    id: "LR004",
    employee: "Sneha Kulkarni",
    employeeId: "MU004",
    department: "Marketing",
    leaveType: "Casual Leave",
    from: "2026-12-15",
    to: "2026-12-15",
    days: 1,
    reason: "Personal appointment.",
    status: "Rejected",
  },
  {
    id: "LR005",
    employee: "Neha Patil",
    employeeId: "MU005",
    department: "Engineering",
    leaveType: "Sick Leave",
    from: "2026-12-26",
    to: "2026-12-27",
    days: 2,
    reason: "Medical rest required.",
    status: "Pending",
  },
];

const statusStyles: Record<LeaveStatus, string> = {
  Pending: "bg-amber-50 text-amber-700 border-amber-100",
  Approved: "bg-blue-50 text-blue-700 border-blue-100",
  Rejected: "bg-red-50 text-red-600 border-red-100",
};

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export default function Leaves() {
  const [requests, setRequests] = useState(initialRequests);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [selectedRequest, setSelectedRequest] =
    useState<LeaveRequest | null>(null);

  const pending = requests.filter((r) => r.status === "Pending").length;
  const approved = requests.filter((r) => r.status === "Approved").length;
  const rejected = requests.filter((r) => r.status === "Rejected").length;

  const departments = [
    ...new Set(requests.map((request) => request.department)),
  ];

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        request.employee.toLowerCase().includes(searchValue) ||
        request.employeeId.toLowerCase().includes(searchValue) ||
        request.leaveType.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || request.status === statusFilter;

      const matchesDepartment =
        departmentFilter === "All" ||
        request.department === departmentFilter;

      return matchesSearch && matchesStatus && matchesDepartment;
    });
  }, [requests, search, statusFilter, departmentFilter]);

  const updateStatus = (id: string, status: LeaveStatus) => {
    setRequests((previous) =>
      previous.map((request) =>
        request.id === id ? { ...request, status } : request
      )
    );

    setSelectedRequest((previous) =>
      previous?.id === id ? { ...previous, status } : previous
    );
  };

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setDepartmentFilter("All");
  };

  const stats = [
    {
      title: "Total Requests",
      count: requests.length,
      icon: CalendarDays,
      color: "text-blue-600",
      bg: "bg-blue-50",
      filter: "All",
    },
    {
      title: "Pending Requests",
      count: pending,
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-50",
      filter: "Pending",
    },
    {
      title: "Approved",
      count: approved,
      icon: CheckCircle2,
      color: "text-blue-600",
      bg: "bg-blue-50",
      filter: "Approved",
    },
    {
      title: "Rejected",
      count: rejected,
      icon: XCircle,
      color: "text-red-600",
      bg: "bg-red-50",
      filter: "Rejected",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-[#142d4e]">
          Leave Management
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Review, approve and manage employee leave applications.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;
          const isActive = statusFilter === item.filter;

          return (
            <button
              key={item.title}
              onClick={() => setStatusFilter(item.filter)}
              className={`rounded-xl border bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                isActive
                  ? "border-blue-300 ring-2 ring-blue-100"
                  : "border-slate-100"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{item.title}</p>
                  <h2 className="mt-2 text-2xl font-bold text-[#142d4e]">
                    {item.count}
                  </h2>
                </div>

                <div className={`rounded-xl p-3 ${item.bg}`}>
                  <Icon size={22} className={item.color} />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Leave Applications */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 xl:flex-row xl:items-center">
          <div>
            <h2 className="font-semibold text-[#142d4e]">
              Leave Applications
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              View and manage employee leave requests.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search employee..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-52"
              />
            </div>

            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-500"
            >
              <option value="All">All Departments</option>
              {departments.map((department) => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>

            <button
              onClick={clearFilters}
              title="Clear filters"
              className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-600 transition hover:bg-slate-50"
            >
              <RotateCcw size={15} />
              Clear
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs uppercase tracking-wide text-slate-500">
                <th className="px-5 py-4 font-semibold">Employee</th>
                <th className="px-5 py-4 font-semibold">Leave Type</th>
                <th className="px-5 py-4 font-semibold">Duration</th>
                <th className="px-5 py-4 font-semibold">Days</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredRequests.map((request) => (
                <tr
                  key={request.id}
                  className="transition hover:bg-blue-50/30"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                        {getInitials(request.employee)}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-[#142d4e]">
                          {request.employee}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {request.employeeId} · {request.department}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span className="text-sm font-medium text-slate-700">
                      {request.leaveType}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    <div>{formatDate(request.from)}</div>
                    <div className="mt-1 text-xs text-slate-400">
                      to {formatDate(request.to)}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                      {request.days} days
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-medium ${statusStyles[request.status]}`}
                    >
                      {request.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedRequest(request)}
                        title="View details"
                        className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                      >
                        <Eye size={16} />
                      </button>

                      {request.status === "Pending" && (
                        <>
                          <button
                            onClick={() =>
                              updateStatus(request.id, "Approved")
                            }
                            title="Approve"
                            className="rounded-lg bg-blue-50 p-2 text-blue-700 transition hover:bg-blue-100"
                          >
                            <CheckCircle2 size={16} />
                          </button>

                          <button
                            onClick={() =>
                              updateStatus(request.id, "Rejected")
                            }
                            title="Reject"
                            className="rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
                          >
                            <XCircle size={16} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredRequests.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="py-12 text-center text-sm text-slate-500"
                  >
                    <Filter
                      size={25}
                      className="mx-auto mb-2 text-slate-300"
                    />
                    No leave requests found.
                    <button
                      onClick={clearFilters}
                      className="ml-1 font-semibold text-blue-600 hover:underline"
                    >
                      Clear filters
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-4 text-xs text-slate-500">
          Showing {filteredRequests.length} of {requests.length} requests
        </div>
      </div>

      {/* Details Modal */}
      {selectedRequest && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
          onClick={() => setSelectedRequest(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#142d4e]">
                  Leave Request Details
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Request ID: {selectedRequest.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedRequest(null)}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 text-sm">
              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                  {getInitials(selectedRequest.employee)}
                </div>

                <div>
                  <p className="font-semibold text-[#142d4e]">
                    {selectedRequest.employee}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedRequest.employeeId} · {selectedRequest.department}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-400">Leave Type</p>
                  <p className="mt-1 font-semibold text-slate-700">
                    {selectedRequest.leaveType}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">Total Days</p>
                  <p className="mt-1 font-semibold text-slate-700">
                    {selectedRequest.days} days
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">From Date</p>
                  <p className="mt-1 font-semibold text-slate-700">
                    {formatDate(selectedRequest.from)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">To Date</p>
                  <p className="mt-1 font-semibold text-slate-700">
                    {formatDate(selectedRequest.to)}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs text-slate-400">Reason for Leave</p>
                <p className="mt-2 rounded-lg bg-slate-50 p-3 leading-relaxed text-slate-700">
                  {selectedRequest.reason}
                </p>
              </div>

              <div>
                <p className="mb-2 text-xs text-slate-400">Current Status</p>
                <span
                  className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[selectedRequest.status]}`}
                >
                  {selectedRequest.status}
                </span>
              </div>
            </div>

            {selectedRequest.status === "Pending" && (
              <div className="mt-6 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  onClick={() => updateStatus(selectedRequest.id, "Rejected")}
                  className="flex items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
                >
                  <XCircle size={16} />
                  Reject Request
                </button>

                <button
                  onClick={() => updateStatus(selectedRequest.id, "Approved")}
                  className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                >
                  <CheckCircle2 size={16} />
                  Approve Request
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
