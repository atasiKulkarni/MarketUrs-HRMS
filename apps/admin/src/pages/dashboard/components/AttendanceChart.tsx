
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const attendanceData = [
  { day: "Mon", present: 38, absent: 6, leave: 4 },
  { day: "Tue", present: 41, absent: 4, leave: 3 },
  { day: "Wed", present: 40, absent: 5, leave: 3 },
  { day: "Thu", present: 39, absent: 5, leave: 4 },
  { day: "Fri", present: 42, absent: 3, leave: 3 },
  { day: "Sat", present: 35, absent: 8, leave: 5 },
];

export default function AttendanceChart() {
  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm">

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-[#142d4e]">
            Attendance Overview
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Weekly employee attendance statistics
          </p>
        </div>

        <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 outline-none focus:border-blue-500">
          <option>This Week</option>
          <option>Last Week</option>
          <option>This Month</option>
        </select>
      </div>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={attendanceData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#e8edf5"
            />

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 12 }}
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 12 }}
            />

            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #e2e8f0",
                fontSize: "12px",
              }}
              cursor={{ fill: "#f1f5f9" }}
            />

            <Legend
              verticalAlign="top"
              align="right"
              iconType="circle"
              wrapperStyle={{
                fontSize: "12px",
                paddingBottom: "20px",
              }}
            />

            <Bar
              dataKey="present"
              name="Present"
              fill="#2563eb"
              radius={[4, 4, 0, 0]}
              barSize={13}
            />

            <Bar
              dataKey="absent"
              name="Absent"
              fill="#93c5fd"
              radius={[4, 4, 0, 0]}
              barSize={13}
            />

            <Bar
              dataKey="leave"
              name="On Leave"
              fill="#64748b"
              radius={[4, 4, 0, 0]}
              barSize={13}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
