
import { Clock3, ArrowUpRight } from "lucide-react";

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
  Present: "bg-blue-50 text-blue-700",
  Late: "bg-amber-50 text-amber-700",
  "On Leave": "bg-indigo-50 text-indigo-700",
};

export default function RecentAttendance() {
  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white shadow-sm">

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
        <div>
          <h2 className="text-lg font-semibold text-[#142d4e]">
            Recent Attendance
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Latest employee attendance activity
          </p>
        </div>

        <button className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-800">
          View All
          <ArrowUpRight size={16} />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-left">
          <thead>
            <tr className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-400">
              <th className="px-5 py-4">Employee</th>
              <th className="px-5 py-4">Department</th>
              <th className="px-5 py-4">Punch In</th>
              <th className="px-5 py-4">Punch Out</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {attendanceRecords.map((record) => (
              <tr key={record.id} className="transition hover:bg-blue-50/30">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold ${record.avatarColor}`}>
                      {record.initials}
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-700">
                        {record.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {record.employeeId}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-5 py-4 text-sm text-slate-500">
                  {record.department}
                </td>

                <td className="px-5 py-4 text-sm text-slate-600">
                  <span className="flex items-center gap-2">
                    <Clock3 size={14} className="text-slate-400" />
                    {record.punchIn}
                  </span>
                </td>

                <td className="px-5 py-4 text-sm text-slate-600">
                  {record.punchOut}
                </td>

                <td className="px-5 py-4">
                  <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[record.status]}`}>
                    {record.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="border-t border-slate-100 px-5 py-3">
        <p className="text-xs text-slate-400">
          Showing {attendanceRecords.length} recent records
        </p>
      </div>
    </div>
  );
}
