
import {
  Users,
  UserCheck,
  UserX,
  CalendarDays,
  TrendingUp,
} from "lucide-react";

import StatsCard from "./components/StatsCard";
import AttendanceChart from "./components/AttendanceChart";
import RecentAttendance from "./components/RecentAttendance";
import UpcomingCelebrations from "./components/UpcomingCelebrations";
import PendingRequests from "./components/PendingRequests";

export default function Dashboard() {
  const today = new Date();

  const formattedMonth = today.toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });

  const formattedDate = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="space-y-7">

      {/* Page Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-[#142d4e]">
              Dashboard Overview
            </h1>

            <span className="rounded-md bg-blue-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-blue-600">
              Admin
            </span>
          </div>

          <p className="mt-2 text-sm text-slate-500">
            Welcome back, HR Admin! Here's what's happening in your organization.
          </p>
        </div>

        {/* Current Date */}
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
            <CalendarDays size={20} className="text-blue-600" />
          </div>

          <div>
            <p className="text-xs text-slate-500">
              Current Month
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[#142d4e]">
              {formattedMonth}
            </p>
          </div>
        </div>
      </div>

      {/* Today's Overview */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-[#142d4e]">
            Workforce Overview
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Here's your organization's current workforce summary.
          </p>
        </div>

        <p className="text-xs font-medium text-slate-400">
          {formattedDate}
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Total Employees"
          value={48}
          subtitle="Active employees"
          icon={Users}
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
          trend="+4 this month"
        />

        <StatsCard
          title="Present Today"
          value={39}
          subtitle="Employees present"
          icon={UserCheck}
          iconBg="bg-indigo-50"
          iconColor="text-indigo-600"
        />

        <StatsCard
          title="Absent Today"
          value={5}
          subtitle="Employees absent"
          icon={UserX}
          iconBg="bg-sky-50"
          iconColor="text-sky-600"
        />

        <StatsCard
          title="On Leave"
          value={4}
          subtitle="Approved leaves"
          icon={CalendarDays}
          iconBg="bg-slate-100"
          iconColor="text-slate-600"
        />
      </div>

      {/* Attendance Analytics */}
      <section className="space-y-4">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp size={18} className="text-blue-600" />
            <h2 className="text-base font-semibold text-[#142d4e]">
              Attendance Analytics
            </h2>
          </div>

          <p className="mt-1 text-xs text-slate-500">
            Monitor employee attendance trends and daily workforce activity.
          </p>
        </div>

        <AttendanceChart />
      </section>

      {/* Recent Attendance */}
      <section className="space-y-4">
        <div>
          <h2 className="text-base font-semibold text-[#142d4e]">
            Recent Attendance
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Overview of the latest employee attendance records.
          </p>
        </div>

        <RecentAttendance />
      </section>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <UpcomingCelebrations />
        <PendingRequests />
      </div>

    </div>
  );
}
