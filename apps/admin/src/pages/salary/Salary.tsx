
import { useMemo, useState } from "react";
import {
  Search,
  Wallet,
  Users,
  CheckCircle2,
  Clock,
  Eye,
  X,
  CalendarDays,
  RotateCcw,
  TrendingUp,
  Filter,
} from "lucide-react";

type PayrollStatus = "Paid" | "Pending" | "Processed";

interface SalaryRecord {
  id: string;
  name: string;
  employeeId: string;
  department: string;
  designation: string;
  fixedSalary: number;
  variableSalary: number;
  incentives: number;
  deductions: number;
  status: PayrollStatus;
}

const initialRecords: SalaryRecord[] = [
  {
    id: "1",
    name: "Rahul Sharma",
    employeeId: "MU001",
    department: "Engineering",
    designation: "Software Developer",
    fixedSalary: 45000,
    variableSalary: 5000,
    incentives: 3000,
    deductions: 1000,
    status: "Paid",
  },
  {
    id: "2",
    name: "Priya Deshmukh",
    employeeId: "MU002",
    department: "Human Resources",
    designation: "HR Executive",
    fixedSalary: 35000,
    variableSalary: 2000,
    incentives: 1500,
    deductions: 500,
    status: "Pending",
  },
  {
    id: "3",
    name: "Amit Patel",
    employeeId: "MU003",
    department: "Finance",
    designation: "Accountant",
    fixedSalary: 40000,
    variableSalary: 3000,
    incentives: 2000,
    deductions: 1500,
    status: "Processed",
  },
  {
    id: "4",
    name: "Sneha Kulkarni",
    employeeId: "MU004",
    department: "Marketing",
    designation: "Marketing Executive",
    fixedSalary: 32000,
    variableSalary: 4000,
    incentives: 2500,
    deductions: 0,
    status: "Paid",
  },
  {
    id: "5",
    name: "Neha Patil",
    employeeId: "MU005",
    department: "Engineering",
    designation: "UI Developer",
    fixedSalary: 42000,
    variableSalary: 3500,
    incentives: 2000,
    deductions: 1000,
    status: "Pending",
  },
];

const statusStyles: Record<PayrollStatus, string> = {
  Paid: "bg-blue-50 text-blue-700 border-blue-100",
  Pending: "bg-amber-50 text-amber-700 border-amber-100",
  Processed: "bg-indigo-50 text-indigo-700 border-indigo-100",
};

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export default function Salary() {
  const [records, setRecords] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedMonth, setSelectedMonth] = useState("2026-12");
  const [selectedRecord, setSelectedRecord] =
    useState<SalaryRecord | null>(null);

  const getNetSalary = (record: SalaryRecord) =>
    record.fixedSalary +
    record.variableSalary +
    record.incentives -
    record.deductions;

  const totalPayroll = records.reduce(
    (sum, record) => sum + getNetSalary(record),
    0
  );

  const paidCount = records.filter((r) => r.status === "Paid").length;
  const pendingCount = records.filter((r) => r.status === "Pending").length;
  const processedCount = records.filter(
    (r) => r.status === "Processed"
  ).length;

  const departments = [
    ...new Set(records.map((record) => record.department)),
  ];

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        record.name.toLowerCase().includes(searchValue) ||
        record.employeeId.toLowerCase().includes(searchValue) ||
        record.designation.toLowerCase().includes(searchValue);

      const matchesDepartment =
        departmentFilter === "All" ||
        record.department === departmentFilter;

      const matchesStatus =
        statusFilter === "All" || record.status === statusFilter;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [records, search, departmentFilter, statusFilter]);

  const updateStatus = (id: string, status: PayrollStatus) => {
    setRecords((previous) =>
      previous.map((record) =>
        record.id === id ? { ...record, status } : record
      )
    );

    setSelectedRecord((previous) =>
      previous?.id === id ? { ...previous, status } : previous
    );
  };

  const clearFilters = () => {
    setSearch("");
    setDepartmentFilter("All");
    setStatusFilter("All");
  };

  const monthLabel = new Date(
    `${selectedMonth}-01T00:00:00`
  ).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });

  const stats = [
    {
      title: "Total Payroll",
      value: formatCurrency(totalPayroll),
      icon: Wallet,
      color: "text-blue-600",
      bg: "bg-blue-50",
      filter: "All",
      description: "Total net salary amount",
    },
    {
      title: "Total Employees",
      value: records.length,
      icon: Users,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      filter: "All",
      description: "Employees in payroll",
    },
    {
      title: "Paid",
      value: paidCount,
      icon: CheckCircle2,
      color: "text-blue-600",
      bg: "bg-blue-50",
      filter: "Paid",
      description: "Salary successfully paid",
    },
    {
      title: "Pending",
      value: pendingCount,
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-50",
      filter: "Pending",
      description: "Awaiting payroll action",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#142d4e]">
            Salary & Payroll
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage employee salaries, incentives and monthly payroll.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
          <CalendarDays size={17} className="text-blue-600" />
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="bg-transparent text-sm font-medium text-slate-700 outline-none"
          />
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.title !== "Total Payroll" &&
            item.title !== "Total Employees" &&
            statusFilter === item.filter;

          return (
            <button
              key={item.title}
              onClick={() => {
                if (item.title === "Total Payroll" ||
                    item.title === "Total Employees") {
                  setStatusFilter("All");
                } else {
                  setStatusFilter(item.filter);
                }
              }}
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
                    {item.value}
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    {item.description}
                  </p>
                </div>

                <div className={`rounded-xl p-3 ${item.bg}`}>
                  <Icon size={22} className={item.color} />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Payroll Summary */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3">
              <Wallet size={21} className="text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Net Payroll Amount</p>
              <h3 className="mt-1 text-xl font-bold text-[#142d4e]">
                {formatCurrency(totalPayroll)}
              </h3>
            </div>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-600"
              style={{
                width: `${
                  records.length
                    ? (paidCount / records.length) * 100
                    : 0
                }%`,
              }}
            />
          </div>
          <p className="mt-2 text-xs text-slate-500">
            {paidCount} of {records.length} employees paid
          </p>
        </div>

        <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-50 p-3">
              <TrendingUp size={21} className="text-indigo-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Payroll Processing</p>
              <h3 className="mt-1 text-xl font-bold text-[#142d4e]">
                {processedCount} Processed
              </h3>
            </div>
          </div>
          <p className="mt-4 text-xs text-slate-500">
            {pendingCount} pending · {paidCount} paid · {processedCount} processed
          </p>
        </div>
      </div>

      {/* Employee Salary Records */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 xl:flex-row xl:items-center">
          <div>
            <h2 className="font-semibold text-[#142d4e]">
              Employee Salary Records
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {monthLabel} · Monthly salary breakdown and payment status.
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
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
              <option value="Processed">Processed</option>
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
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs uppercase tracking-wide text-slate-500">
                <th className="px-5 py-4 font-semibold">Employee</th>
                <th className="px-5 py-4 font-semibold">Fixed Salary</th>
                <th className="px-5 py-4 font-semibold">Variable</th>
                <th className="px-5 py-4 font-semibold">Incentives</th>
                <th className="px-5 py-4 font-semibold">Deductions</th>
                <th className="px-5 py-4 font-semibold">Net Salary</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredRecords.map((record) => (
                <tr
                  key={record.id}
                  className="transition hover:bg-blue-50/30"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                        {getInitials(record.name)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#142d4e]">
                          {record.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {record.employeeId} · {record.department}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {formatCurrency(record.fixedSalary)}
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-600">
                    {formatCurrency(record.variableSalary)}
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-600">
                    {formatCurrency(record.incentives)}
                  </td>
                  <td className="px-5 py-4 text-sm text-red-600">
                    -{formatCurrency(record.deductions)}
                  </td>
                  <td className="px-5 py-4 text-sm font-bold text-[#142d4e]">
                    {formatCurrency(getNetSalary(record))}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-medium ${statusStyles[record.status]}`}
                    >
                      {record.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <button
                      onClick={() => setSelectedRecord(record)}
                      className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                      title="View salary details"
                    >
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredRecords.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="py-12 text-center text-sm text-slate-500"
                  >
                    <Filter
                      size={25}
                      className="mx-auto mb-2 text-slate-300"
                    />
                    No salary records found.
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
          Showing {filteredRecords.length} of {records.length} employees
        </div>
      </div>

      {/* Salary Details Modal */}
      {selectedRecord && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
          onClick={() => setSelectedRecord(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#142d4e]">
                  Salary Breakdown
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {selectedRecord.name} · {selectedRecord.employeeId}
                </p>
              </div>

              <button
                onClick={() => setSelectedRecord(null)}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mb-5 rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-500">
                {selectedRecord.designation}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#142d4e]">
                {selectedRecord.department}
              </p>
            </div>

            <div className="space-y-4 text-sm">
              {[
                ["Fixed Salary", selectedRecord.fixedSalary],
                ["Variable Salary", selectedRecord.variableSalary],
                ["Incentives", selectedRecord.incentives],
                ["Deductions", -selectedRecord.deductions],
              ].map(([label, amount]) => (
                <div
                  key={String(label)}
                  className="flex justify-between border-b border-slate-100 pb-3"
                >
                  <span className="text-slate-500">{label}</span>
                  <span className="font-medium text-slate-700">
                    {formatCurrency(Number(amount))}
                  </span>
                </div>
              ))}

              <div className="flex items-center justify-between rounded-lg bg-blue-50 p-4">
                <span className="font-semibold text-[#142d4e]">
                  Net Salary
                </span>
                <span className="text-lg font-bold text-blue-700">
                  {formatCurrency(getNetSalary(selectedRecord))}
                </span>
              </div>

              <div>
                <p className="text-xs text-slate-400">Payroll Status</p>
                <select
                  value={selectedRecord.status}
                  onChange={(e) =>
                    updateStatus(
                      selectedRecord.id,
                      e.target.value as PayrollStatus
                    )
                  }
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-blue-500"
                >
                  <option value="Pending">Pending</option>
                  <option value="Processed">Processed</option>
                  <option value="Paid">Paid</option>
                </select>
              </div>
            </div>

            <button
              onClick={() => setSelectedRecord(null)}
              className="mt-6 w-full rounded-lg bg-[#2563eb] py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
