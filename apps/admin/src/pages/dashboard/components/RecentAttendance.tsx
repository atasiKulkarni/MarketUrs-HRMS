
import { useMemo, useState } from "react";
import {
  Clock3,
  ArrowUpRight,
  Search,
  Filter,
  CalendarCheck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

interface AttendanceRecord {
  id: string;
  name: string;
  employeeId: string;
  department: string;
  punchIn: string;
  punchOut: string;
  status: "Present" | "Late" | "On Leave";
  initials: string;
  avatarColor: string;
}

const attendanceRecords: AttendanceRecord[] = [
  {
    id: "1",
    name: "Rahul Sharma",
    employeeId: "MU001",
    department: "Engineering",
    punchIn: "09:05 AM",
    punchOut: "06:10 PM",
    status: "Present",
    initials: "RS",
    avatarColor: "bg-blue-100 text-blue-700",
  },
  {
    id: "2",
    name: "Priya Deshmukh",
    employeeId: "MU002",
    department: "Human Resources",
    punchIn: "09:35 AM",
    punchOut: "06:00 PM",
    status: "Late",
    initials: "PD",
    avatarColor: "bg-indigo-100 text-indigo-700",
  },
  {
    id: "3",
    name: "Amit Patel",
    employeeId: "MU003",
    department: "Finance",
    punchIn: "08:55 AM",
    punchOut: "06:15 PM",
    status: "Present",
    initials: "AP",
    avatarColor: "bg-sky-100 text-sky-700",
  },
  {
    id: "4",
    name: "Sneha Kulkarni",
    employeeId: "MU004",
    department: "Marketing",
    punchIn: "--",
    punchOut: "--",
    status: "On Leave",
    initials: "SK",
    avatarColor: "bg-purple-100 text-purple-700",
  },
];

const statusStyles = {
  Present: "bg-blue-50 text-blue-700 ring-blue-600/10",
  Late: "bg-amber-50 text-amber-700 ring-amber-600/10",
  "On Leave": "bg-indigo-50 text-indigo-700 ring-indigo-600/10",
};

export default function RecentAttendance() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const navigate = useNavigate();

  const filteredRecords = useMemo(() => {
    return attendanceRecords.filter((record) => {
      const matchesSearch =
        record.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.employeeId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.department.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || record.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter]);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
            <CalendarCheck size={20} className="text-blue-600" />
          </div>

          <div>
            <h2 className="text-base font-semibold text-[#142d4e]">
              Recent Attendance
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Latest employee attendance activity
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate("/attendance")}
          className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-50 hover:text-blue-800"
        >
          View All
          <ArrowUpRight size={16} />
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">

        <div className="flex w-full max-w-[280px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-400 focus-within:bg-white">
          <Search size={16} className="shrink-0 text-slate-400" />

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search employee..."
            className="w-full bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter size={15} className="text-slate-400" />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 outline-none focus:border-blue-400"
          >
            <option value="All">All Status</option>
            <option value="Present">Present</option>
            <option value="Late">Late</option>
            <option value="On Leave">On Leave</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px] text-left">

          <thead>
            <tr className="bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <th className="px-5 py-4">Employee</th>
              <th className="px-5 py-4">Department</th>
              <th className="px-5 py-4">Punch In</th>
              <th className="px-5 py-4">Punch Out</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {filteredRecords.length > 0 ? (
              filteredRecords.map((record) => (
                <tr
                  key={record.id}
                  className="transition-colors hover:bg-blue-50/40"
                >
                  {/* Employee */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${record.avatarColor}`}
                      >
                        {record.initials}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-700">
                          {record.name}
                        </p>
                        <p className="mt-1 text-[11px] text-slate-400">
                          {record.employeeId}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Department */}
                  <td className="px-5 py-4 text-sm text-slate-500">
                    {record.department}
                  </td>

                  {/* Punch In */}
                  <td className="px-5 py-4">
                    <span className="flex items-center gap-2 text-sm text-slate-600">
                      <Clock3 size={14} className="text-blue-500" />
                      {record.punchIn}
                    </span>
                  </td>

                  {/* Punch Out */}
                  <td className="px-5 py-4">
                    <span className="flex items-center gap-2 text-sm text-slate-600">
                      <Clock3 size={14} className="text-slate-400" />
                      {record.punchOut}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1.5 text-[11px] font-semibold ring-1 ring-inset ${statusStyles[record.status]}`}
                    >
                      <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-5 py-12 text-center">
                  <Search
                    size={24}
                    className="mx-auto mb-2 text-slate-300"
                  />
                  <p className="text-sm font-medium text-slate-500">
                    No attendance records found
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Try changing your search or filter.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-5 py-3">
        <p className="text-xs text-slate-400">
          Showing {filteredRecords.length} of {attendanceRecords.length} records
        </p>

        <button
          onClick={() => {
            setSearchQuery("");
            setStatusFilter("All");
          }}
          className="text-xs font-semibold text-blue-600 hover:text-blue-800"
        >
          Clear filters
        </button>
      </div>
    </div>
  );
}
