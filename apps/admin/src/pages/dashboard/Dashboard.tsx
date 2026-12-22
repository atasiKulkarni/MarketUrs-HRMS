
import {
  Users,
  UserCheck,
  UserX,
  CalendarDays,
} from "lucide-react";

import StatsCard from "./components/StatsCard";
import AttendanceChart from "./components/AttendanceChart";
import RecentAttendance from "./components/RecentAttendance";
import UpcomingCelebrations from "./components/UpcomingCelebrations";
import PendingRequests from "./components/PendingRequests";

export default function Dashboard() {
  return (
    <div className="space-y-7">

      {/* Page Heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Dashboard Overview
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Welcome back! Here's what's happening in your organization.
          </p>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm text-gray-600">
          December 2026
        </div>
      </div>

      {/* Statistics */}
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

      {/* Attendance Chart */}
      <AttendanceChart />

      {/* Recent Attendance */}
      <RecentAttendance />

      {/* Bottom Section */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <UpcomingCelebrations />
        <PendingRequests />
      </div>

    </div>
  );
}
