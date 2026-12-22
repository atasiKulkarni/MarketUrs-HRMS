
import { useState } from "react";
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

const weeklyData = [
  { day: "Mon", present: 38, absent: 6, leave: 4 },
  { day: "Tue", present: 41, absent: 4, leave: 3 },
  { day: "Wed", present: 40, absent: 5, leave: 3 },
  { day: "Thu", present: 39, absent: 5, leave: 4 },
  { day: "Fri", present: 42, absent: 3, leave: 3 },
  { day: "Sat", present: 35, absent: 8, leave: 5 },
];

const lastWeekData = [
  { day: "Mon", present: 36, absent: 7, leave: 5 },
  { day: "Tue", present: 39, absent: 5, leave: 4 },
  { day: "Wed", present: 37, absent: 8, leave: 3 },
  { day: "Thu", present: 40, absent: 4, leave: 4 },
  { day: "Fri", present: 41, absent: 3, leave: 4 },
  { day: "Sat", present: 34, absent: 9, leave: 5 },
];

const monthlyData = [
  { day: "Week 1", present: 38, absent: 6, leave: 4 },
  { day: "Week 2", present: 40, absent: 5, leave: 3 },
  { day: "Week 3", present: 42, absent: 3, leave: 3 },
  { day: "Week 4", present: 39, absent: 5, leave: 4 },
];

const chartOptions = {
  "This Week": weeklyData,
  "Last Week": lastWeekData,
  "This Month": monthlyData,
};

type ChartPeriod = keyof typeof chartOptions;

export default function AttendanceChart() {
  const [period, setPeriod] = useState<ChartPeriod>("This Week");

  const attendanceData = chartOptions[period];

  const totalPresent = attendanceData.reduce(
    (total, item) => total + item.present,
    0
  );

  const totalAbsent = attendanceData.reduce(
    (total, item) => total + item.absent,
    0
  );

  const totalLeave = attendanceData.reduce(
    (total, item) => total + item.leave,
    0
  );

  const totalRecords = totalPresent + totalAbsent + totalLeave;

  const attendancePercentage =
    totalRecords > 0
      ? Math.round((totalPresent / totalRecords) * 100)
      : 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-[#142d4e]">
            Attendance Overview
          </h2>

          <p className="mt-1 text-xs text-slate-400 sm:text-sm">
            Employee attendance statistics and trends
          </p>
        </div>

        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value as ChartPeriod)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:text-sm"
        >
          <option value="This Week">This Week</option>
          <option value="Last Week">Last Week</option>
          <option value="This Month">This Month</option>
        </select>
      </div>

      {/* Summary */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">

        <div className="rounded-xl bg-blue-50/70 p-3">
          <p className="text-xs font-medium text-slate-500">
            Attendance Rate
          </p>
          <h3 className="mt-2 text-xl font-bold text-blue-700">
            {attendancePercentage}%
          </h3>
        </div>

        <div className="rounded-xl bg-indigo-50/70 p-3">
          <p className="text-xs font-medium text-slate-500">
            Present
          </p>
          <h3 className="mt-2 text-xl font-bold text-indigo-700">
            {totalPresent}
          </h3>
        </div>

        <div className="rounded-xl bg-sky-50/70 p-3">
          <p className="text-xs font-medium text-slate-500">
            Absent
          </p>
          <h3 className="mt-2 text-xl font-bold text-sky-700">
            {totalAbsent}
          </h3>
        </div>

        <div className="rounded-xl bg-slate-100 p-3">
          <p className="text-xs font-medium text-slate-500">
            On Leave
          </p>
          <h3 className="mt-2 text-xl font-bold text-slate-700">
            {totalLeave}
          </h3>
        </div>
      </div>

      {/* Chart */}
      <div className="h-[280px] w-full sm:h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={attendanceData}
            margin={{ top: 10, right: 5, left: -20, bottom: 5 }}
            barGap={5}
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
              tick={{ fill: "#94a3b8", fontSize: 11 }}
              allowDecimals={false}
            />

            <Tooltip
              cursor={{ fill: "#f1f5f9" }}
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 8px 25px rgba(15, 23, 42, 0.08)",
                fontSize: "12px",
                padding: "10px 14px",
              }}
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
              radius={[5, 5, 0, 0]}
              maxBarSize={28}
            />

            <Bar
              dataKey="absent"
              name="Absent"
              fill="#93c5fd"
              radius={[5, 5, 0, 0]}
              maxBarSize={28}
            />

            <Bar
              dataKey="leave"
              name="On Leave"
              fill="#64748b"
              radius={[5, 5, 0, 0]}
              maxBarSize={28}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}
