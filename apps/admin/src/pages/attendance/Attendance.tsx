
import { useMemo, useState } from "react";
import {
  Search,
  CalendarDays,
  Clock,
  Users,
  CheckCircle2,
  XCircle,
  Coffee,
  Download,
  ChevronDown,
  UserCheck,
  RotateCcw,
} from "lucide-react";

type AttendanceStatus = "Present" | "Absent" | "Late" | "On Leave";

interface AttendanceRecord {
  id: string;
  name: string;
  employeeId: string;
  department: string;
  checkIn: string;
  checkOut: string;
  workHours: string;
  status: AttendanceStatus;
  initials: string;
  avatarColor: string;
}

const initialAttendance: AttendanceRecord[] = [
  {
    id: "1",
    name: "Rahul Sharma",
    employeeId: "MU001",
    department: "Engineering",
    checkIn: "09:15 AM",
    checkOut: "06:20 PM",
    workHours: "9h 05m",
    status: "Present",
    initials: "RS",
    avatarColor: "bg-blue-100 text-blue-700",
  },
  {
    id: "2",
    name: "Priya Deshmukh",
    employeeId: "MU002",
    department: "Human Resources",
    checkIn: "09:45 AM",
    checkOut: "06:10 PM",
    workHours: "8h 25m",
    status: "Late",
    initials: "PD",
    avatarColor: "bg-indigo-100 text-indigo-700",
  },
  {
    id: "3",
    name: "Amit Patel",
    employeeId: "MU003",
    department: "Finance",
    checkIn: "--",
    checkOut: "--",
    workHours: "--",
    status: "Absent",
    initials: "AP",
    avatarColor: "bg-sky-100 text-sky-700",
  },
  {
    id: "4",
    name: "Sneha Kulkarni",
    employeeId: "MU004",
    department: "Marketing",
    checkIn: "09:05 AM",
    checkOut: "06:00 PM",
    workHours: "8h 55m",
    status: "Present",
    initials: "SK",
    avatarColor: "bg-violet-100 text-violet-700",
  },
  {
    id: "5",
    name: "Neha Patil",
    employeeId: "MU005",
    department: "Engineering",
    checkIn: "--",
    checkOut: "--",
    workHours: "--",
    status: "On Leave",
    initials: "NP",
    avatarColor: "bg-slate-100 text-slate-700",
  },
];

const statusStyles: Record<AttendanceStatus, string> = {
  Present: "bg-blue-50 text-blue-700 ring-blue-600/10",
  Absent: "bg-red-50 text-red-600 ring-red-600/10",
  Late: "bg-amber-50 text-amber-700 ring-amber-600/10",
  "On Leave": "bg-indigo-50 text-indigo-700 ring-indigo-600/10",
};

const departmentOptions = [
  "All",
  "Engineering",
  "Human Resources",
  "Finance",
  "Marketing",
];

const today = new Date();
const localToday = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0"),
].join("-");

export default function Attendance() {
  const [records, setRecords] = useState(initialAttendance);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [attendanceDate, setAttendanceDate] = useState(localToday);

  const filteredRecords = useMemo(() => {
    const query = search.toLowerCase().trim();

    return records.filter((record) => {
      const matchesSearch =
        record.name.toLowerCase().includes(query) ||
        record.employeeId.toLowerCase().includes(query) ||
        record.department.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || record.status === statusFilter;

      const matchesDepartment =
        departmentFilter === "All" ||
        record.department === departmentFilter;

      return matchesSearch && matchesStatus && matchesDepartment;
    });
  }, [records, search, statusFilter, departmentFilter]);

  const presentCount = records.filter(
    (record) => record.status === "Present"
  ).length;

  const absentCount = records.filter(
    (record) => record.status === "Absent"
  ).length;

  const lateCount = records.filter(
    (record) => record.status === "Late"
  ).length;

  const leaveCount = records.filter(
    (record) => record.status === "On Leave"
  ).length;

  const totalAttendance = records.length;

  const attendancePercentage =
    totalAttendance > 0
      ? Math.round(((presentCount + lateCount) / totalAttendance) * 100)
      : 0;

  const updateStatus = (id: string, status: AttendanceStatus) => {
    setRecords((previous) =>
      previous.map((record) =>
        record.id === id ? { ...record, status } : record
      )
    );
  };

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setDepartmentFilter("All");
  };

  const formattedDate = new Date(
    `${attendanceDate}T00:00:00`
  ).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const stats = [
    {
      title: "Present Today",
      count: presentCount,
      icon: CheckCircle2,
      color: "text-blue-600",
      bg: "bg-blue-50",
      description: "Employees present",
    },
    {
      title: "Absent Today",
      count: absentCount,
      icon: XCircle,
      color: "text-red-600",
      bg: "bg-red-50",
      description: "Employees absent",
    },
    {
      title: "Late Arrivals",
      count: lateCount,
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-50",
      description: "Reported late",
    },
    {
      title: "On Leave",
      count: leaveCount,
      icon: Coffee,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      description: "Approved leaves",
    },
  ];

  return (
    <div className="space-y-7">

      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-[#142d4e]">
              Attendance Management
            </h1>

            <span className="rounded-md bg-blue-50 px-2 py-1 text-[10px] font-semibold uppercase text-blue-600">
              HR Admin
            </span>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            Monitor and manage daily employee attendance.
          </p>
        </div>

        <button
          onClick={() => alert("Export functionality will be added later.")}
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700"
        >
          <Download size={17} />
          Export Report
        </button>
      </div>

      {/* Date Selector */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <CalendarDays size={21} />
          </div>

          <div>
            <p className="text-sm font-semibold text-[#142d4e]">
              Attendance Date
            </p>
            <p className="mt-1 text-xs text-slate-400">
              {formattedDate}
            </p>
          </div>
        </div>

        <input
          type="date"
          value={attendanceDate}
          onChange={(event) => setAttendanceDate(event.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Attendance Summary */}
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-[#142d4e]">
              Today's Overview
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Employee attendance summary
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2">
            <UserCheck size={15} className="text-blue-600" />
            <span className="text-xs font-semibold text-blue-700">
              {attendancePercentage}% attendance rate
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {item.title}
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-[#142d4e]">
                      {item.count}
                    </h2>
                  </div>

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl transition group-hover:scale-110 ${item.bg}`}
                  >
                    <Icon size={22} className={item.color} />
                  </div>
                </div>

                <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Attendance Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* Table Header */}
        <div className="border-b border-slate-100 p-5">
          <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
            <div>
              <h2 className="text-lg font-semibold text-[#142d4e]">
                Daily Attendance Records
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Review employee attendance and update their status.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">

              {/* Search */}
              <div className="flex min-w-[200px] flex-1 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 transition focus-within:border-blue-400 focus-within:bg-white xl:flex-none">
                <Search size={16} className="shrink-0 text-slate-400" />

                <input
                  type="text"
                  placeholder="Search employee..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400 xl:w-40"
                />
              </div>

              {/* Department */}
              <div className="relative">
                <select
                  value={departmentFilter}
                  onChange={(event) =>
                    setDepartmentFilter(event.target.value)
                  }
                  className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-2.5 pl-3 pr-9 text-sm text-slate-600 outline-none focus:border-blue-500"
                >
                  {departmentOptions.map((item) => (
                    <option key={item} value={item}>
                      {item === "All" ? "All Departments" : item}
                    </option>
                  ))}
                </select>

                <ChevronDown
                  size={15}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
              </div>

              {/* Status */}
              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                  className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-2.5 pl-3 pr-9 text-sm text-slate-600 outline-none focus:border-blue-500"
                >
                  <option value="All">All Status</option>
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                  <option value="Late">Late</option>
                  <option value="On Leave">On Leave</option>
                </select>

                <ChevronDown
                  size={15}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">

            <thead className="bg-slate-50/80">
              <tr className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                <th className="px-5 py-4">Employee</th>
                <th className="px-5 py-4">Department</th>
                <th className="px-5 py-4">Check In</th>
                <th className="px-5 py-4">Check Out</th>
                <th className="px-5 py-4">Work Hours</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Update Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredRecords.length > 0 ? (
                filteredRecords.map((record) => (
                  <tr
                    key={record.id}
                    className="transition-colors hover:bg-blue-50/30"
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
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {record.department}
                    </td>

                    {/* Check In */}
                    <td className="px-5 py-4 text-sm text-slate-600">
                      <span className="flex items-center gap-2">
                        <Clock size={14} className="text-blue-500" />
                        {record.checkIn}
                      </span>
                    </td>

                    {/* Check Out */}
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {record.checkOut}
                    </td>

                    {/* Work Hours */}
                    <td className="px-5 py-4 text-sm font-medium text-slate-600">
                      {record.workHours}
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold ring-1 ring-inset ${statusStyles[record.status]}`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        {record.status}
                      </span>
                    </td>

                    {/* Update Status */}
                    <td className="px-5 py-4">
                      <select
                        value={record.status}
                        onChange={(event) =>
                          updateStatus(
                            record.id,
                            event.target.value as AttendanceStatus
                          )
                        }
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-600 outline-none transition focus:border-blue-500"
                        aria-label={`Update attendance for ${record.name}`}
                      >
                        <option value="Present">Present</option>
                        <option value="Absent">Absent</option>
                        <option value="Late">Late</option>
                        <option value="On Leave">On Leave</option>
                      </select>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center">
                    <Users
                      size={30}
                      className="mx-auto text-slate-300"
                    />

                    <p className="mt-3 text-sm font-semibold text-slate-600">
                      No attendance records found
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-4">
          <p className="text-xs text-slate-400">
            Showing {filteredRecords.length} of {records.length} employees
          </p>

          <button
            onClick={clearFilters}
            className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 transition hover:text-blue-800"
          >
            <RotateCcw size={13} />
            Clear Filters
          </button>
        </div>
      </div>
    </div>
  );
}
