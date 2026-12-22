
import { useMemo, useState } from "react";
import {
  Search,
  FileText,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  X,
  CalendarDays,
  RotateCcw,
  Filter,
} from "lucide-react";

type RequestStatus = "Pending" | "Approved" | "Rejected";

interface PayslipRequest {
  id: string;
  employee: string;
  employeeId: string;
  department: string;
  month: string;
  requestDate: string;
  reason: string;
  status: RequestStatus;
}

const initialRequests: PayslipRequest[] = [
  {
    id: "PS001",
    employee: "Rahul Sharma",
    employeeId: "MU001",
    department: "Engineering",
    month: "November 2026",
    requestDate: "18 Dec 2026",
    reason: "Required for personal loan application.",
    status: "Pending",
  },
  {
    id: "PS002",
    employee: "Priya Deshmukh",
    employeeId: "MU002",
    department: "Human Resources",
    month: "October 2026",
    requestDate: "15 Dec 2026",
    reason: "Required for bank documentation.",
    status: "Approved",
  },
  {
    id: "PS003",
    employee: "Amit Patel",
    employeeId: "MU003",
    department: "Finance",
    month: "November 2026",
    requestDate: "17 Dec 2026",
    reason: "Required for home loan processing.",
    status: "Pending",
  },
  {
    id: "PS004",
    employee: "Sneha Kulkarni",
    employeeId: "MU004",
    department: "Marketing",
    month: "September 2026",
    requestDate: "10 Dec 2026",
    reason: "Personal record keeping.",
    status: "Rejected",
  },
  {
    id: "PS005",
    employee: "Neha Patil",
    employeeId: "MU005",
    department: "Engineering",
    month: "November 2026",
    requestDate: "19 Dec 2026",
    reason: "Required for visa documentation.",
    status: "Pending",
  },
];

const statusStyles: Record<RequestStatus, string> = {
  Pending: "bg-amber-50 text-amber-700 border-amber-100",
  Approved: "bg-blue-50 text-blue-700 border-blue-100",
  Rejected: "bg-red-50 text-red-600 border-red-100",
};

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export default function PayslipRequests() {
  const [requests, setRequests] = useState(initialRequests);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [selectedRequest, setSelectedRequest] =
    useState<PayslipRequest | null>(null);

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
        request.department.toLowerCase().includes(searchValue) ||
        request.month.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || request.status === statusFilter;

      const matchesDepartment =
        departmentFilter === "All" ||
        request.department === departmentFilter;

      return matchesSearch && matchesStatus && matchesDepartment;
    });
  }, [requests, search, statusFilter, departmentFilter]);

  const updateStatus = (id: string, status: RequestStatus) => {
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
      icon: FileText,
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
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#142d4e]">
          Payslip Requests
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Review and manage employee payslip requests.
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

      {/* Requests Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 xl:flex-row xl:items-center">
          <div>
            <h2 className="font-semibold text-[#142d4e]">
              All Payslip Requests
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Employee payslip request history and approval status.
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
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-48"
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
                <th className="px-5 py-4 font-semibold">Payslip Month</th>
                <th className="px-5 py-4 font-semibold">Request Date</th>
                <th className="px-5 py-4 font-semibold">Reason</th>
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
                    <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                      <CalendarDays size={15} className="text-slate-400" />
                      {request.month}
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {request.requestDate}
                  </td>

                  <td className="max-w-52 px-5 py-4">
                    <p className="truncate text-sm text-slate-600" title={request.reason}>
                      {request.reason}
                    </p>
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
                    No payslip requests found.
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

      {/* Request Details Modal */}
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
                  Payslip Request Details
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
                  <p className="text-xs text-slate-400">Payslip Month</p>
                  <p className="mt-1 font-semibold text-slate-700">
                    {selectedRequest.month}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">Request Date</p>
                  <p className="mt-1 font-semibold text-slate-700">
                    {selectedRequest.requestDate}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs text-slate-400">Reason for Request</p>
                <p className="mt-2 rounded-lg bg-slate-50 p-3 leading-relaxed text-slate-700">
                  {selectedRequest.reason}
                </p>
              </div>

              <div>
                <p className="mb-2 text-xs text-slate-400">Request Status</p>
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
                  onClick={() =>
                    updateStatus(selectedRequest.id, "Rejected")
                  }
                  className="flex items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
                >
                  <XCircle size={16} />
                  Reject Request
                </button>

                <button
                  onClick={() =>
                    updateStatus(selectedRequest.id, "Approved")
                  }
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
