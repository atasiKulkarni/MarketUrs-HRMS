
import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardLayout from "../components/layout/DashboardLayout";
import Dashboard from "../pages/dashboard/Dashboard";
import Login from "../pages/auth/Login";
import Employees from "../pages/employees/Employees";
import Attendance from "../pages/attendance/Attendance";
import Leaves from "../pages/leaves/Leaves";
import Salary from "../pages/salary/Salary";
import PayslipRequests from "../pages/payslips/PayslipRequests";
import Celebrations from "../pages/celebrations/Celebrations";
import Announcements from "../pages/announcements/Announcements";
import KnowledgeBase from "../pages/knowledge-base/KnowledgeBase";
import CompanySettings from "../pages/settings/CompanySettings"; 

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/leaves" element={<Leaves />} />
            <Route path="/salary" element={<Salary />} />
            <Route path="/payslips" element={<PayslipRequests />} />
            <Route path="/celebrations" element={<Celebrations />} />
            <Route path="/announcements" element={<Announcements />} />
            <Route path="/knowledge-base" element={<KnowledgeBase />} />
            <Route path="/settings" element={<CompanySettings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
