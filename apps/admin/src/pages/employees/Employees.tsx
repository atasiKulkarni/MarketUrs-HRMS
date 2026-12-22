
import { useMemo, useState, type FormEvent } from "react";
import {
  Search,
  Plus,
  Users,
  UserCheck,
  UserX,
  Eye,
  X,
  BriefcaseBusiness,
  Mail,
  Phone,
  Building2,
  UserRound,
  Filter,
  CheckCircle2,
  XCircle,
} from "lucide-react";

interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  status: "Active" | "Inactive";
  initials: string;
}

const initialEmployees: Employee[] = [
  {
    id: "MU001",
    name: "Rahul Sharma",
    email: "rahul@marketurs.com",
    phone: "+91 9876543210",
    department: "Engineering",
    designation: "Software Developer",
    status: "Active",
    initials: "RS",
  },
  {
    id: "MU002",
    name: "Priya Deshmukh",
    email: "priya@marketurs.com",
    phone: "+91 9876543211",
    department: "Human Resources",
    designation: "HR Executive",
    status: "Active",
    initials: "PD",
  },
  {
    id: "MU003",
    name: "Amit Patel",
    email: "amit@marketurs.com",
    phone: "+91 9876543212",
    department: "Finance",
    designation: "Accountant",
    status: "Active",
    initials: "AP",
  },
  {
    id: "MU004",
    name: "Sneha Kulkarni",
    email: "sneha@marketurs.com",
    phone: "+91 9876543213",
    department: "Marketing",
    designation: "Marketing Executive",
    status: "Inactive",
    initials: "SK",
  },
  {
    id: "MU005",
    name: "Neha Patil",
    email: "neha@marketurs.com",
    phone: "+91 9876543214",
    department: "Engineering",
    designation: "UI Developer",
    status: "Active",
    initials: "NP",
  },
];

const departments = [
  "All Departments",
  "Engineering",
  "Human Resources",
  "Finance",
  "Marketing",
];

const avatarColors = [
  "bg-blue-100 text-blue-700",
  "bg-indigo-100 text-indigo-700",
  "bg-sky-100 text-sky-700",
  "bg-violet-100 text-violet-700",
];

export default function Employees() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All Departments");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] =
    useState<Employee | null>(null);

  const activeCount = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const inactiveCount = employees.length - activeCount;

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        employee.name.toLowerCase().includes(query) ||
        employee.id.toLowerCase().includes(query) ||
        employee.email.toLowerCase().includes(query) ||
        employee.department.toLowerCase().includes(query);

      const matchesDepartment =
        department === "All Departments" ||
        employee.department === department;

      const matchesStatus =
        statusFilter === "All Status" ||
        employee.status === statusFilter;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [employees, search, department, statusFilter]);

  const handleAddEmployee = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const employeeDepartment = String(
      formData.get("department") || ""
    );
    const designation = String(
      formData.get("designation") || ""
    ).trim();

    if (!name || !email || !phone || !designation) return;

    const duplicateEmail = employees.some(
      (employee) => employee.email.toLowerCase() === email.toLowerCase()
    );

    if (duplicateEmail) {
      alert("An employee with this email already exists.");
      return;
    }

    const highestId = employees.reduce((highest, employee) => {
      const numericId = Number(employee.id.replace("MU", ""));
      return Math.max(highest, numericId);
    }, 0);

    const newEmployee: Employee = {
      id: `MU${String(highestId + 1).padStart(3, "0")}`,
      name,
      email,
      phone,
      department: employeeDepartment,
      designation,
      status: "Active",
      initials: name
        .split(/\s+/)
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
    };

    setEmployees((previous) => [...previous, newEmployee]);
    setShowAddModal(false);
    form.reset();
  };

  const toggleStatus = (employeeId: string) => {
    setEmployees((previous) =>
      previous.map((employee) =>
        employee.id === employeeId
          ? {
              ...employee,
              status:
                employee.status === "Active" ? "Inactive" : "Active",
            }
          : employee
      )
    );

    setSelectedEmployee(null);
  };

  const clearFilters = () => {
    setSearch("");
    setDepartment("All Departments");
    setStatusFilter("All Status");
  };

  return (
    <div className="space-y-7">

      {/* Page Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-[#142d4e]">
              Employees
            </h1>
            <span className="rounded-md bg-blue-50 px-2 py-1 text-[10px] font-semibold uppercase text-blue-600">
              Directory
            </span>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            Manage your organization's employee information.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Employee
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

        <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Total Employees
            </p>
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600 transition group-hover:scale-110">
              <Users size={21} />
            </div>
          </div>

          <h2 className="mt-3 text-3xl font-bold text-[#142d4e]">
            {employees.length}
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            Registered employees
          </p>
        </div>

        <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Active Employees
            </p>
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600 transition group-hover:scale-110">
              <UserCheck size={21} />
            </div>
          </div>

          <h2 className="mt-3 text-3xl font-bold text-[#142d4e]">
            {activeCount}
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            Currently working
          </p>
        </div>

        <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Inactive Employees
            </p>
            <div className="rounded-xl bg-slate-100 p-3 text-slate-600 transition group-hover:scale-110">
              <UserX size={21} />
            </div>
          </div>

          <h2 className="mt-3 text-3xl font-bold text-[#142d4e]">
            {inactiveCount}
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            Deactivated accounts
          </p>
        </div>
      </div>

      {/* Employee Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* Table Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5">
          <div>
            <h2 className="text-lg font-semibold text-[#142d4e]">
              All Employees
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              Employee directory and account status
            </p>
          </div>

          <div className="flex w-full flex-wrap gap-3 lg:w-auto">

            {/* Search */}
            <div className="flex min-w-[200px] flex-1 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 transition focus-within:border-blue-400 focus-within:bg-white lg:flex-none">
              <Search size={16} className="shrink-0 text-slate-400" />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search employees..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400 lg:w-40"
              />
            </div>

            {/* Department Filter */}
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3">
              <BriefcaseBusiness size={15} className="text-slate-400" />

              <select
                value={department}
                onChange={(event) => setDepartment(event.target.value)}
                className="max-w-[150px] bg-white py-2.5 text-sm text-slate-600 outline-none"
              >
                {departments.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3">
              <Filter size={15} className="text-slate-400" />

              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="bg-white py-2.5 text-sm text-slate-600 outline-none"
              >
                <option value="All Status">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        {/* Employee Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">

            <thead>
              <tr className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                <th className="px-5 py-4">Employee</th>
                <th className="px-5 py-4">Department</th>
                <th className="px-5 py-4">Designation</th>
                <th className="px-5 py-4">Phone</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-center">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredEmployees.map((employee, index) => (
                <tr
                  key={employee.id}
                  className="transition-colors hover:bg-blue-50/40"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          avatarColors[index % avatarColors.length]
                        }`}
                      >
                        {employee.initials}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-700">
                          {employee.name}
                        </p>
                        <p className="mt-1 text-[11px] text-slate-400">
                          {employee.id}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {employee.department}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {employee.designation}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-500">
                    {employee.phone}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold ${
                        employee.status === "Active"
                          ? "bg-blue-50 text-blue-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      {employee.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-center">
                    <button
                      onClick={() => setSelectedEmployee(employee)}
                      className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                      title="View employee"
                      aria-label={`View ${employee.name}`}
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Empty State */}
          {filteredEmployees.length === 0 && (
            <div className="p-12 text-center">
              <Users size={32} className="mx-auto text-slate-300" />

              <p className="mt-3 text-sm font-semibold text-slate-600">
                No employees found
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Try changing your search or filters.
              </p>

              <button
                onClick={clearFilters}
                className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-800"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {/* Table Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-5 py-4">
          <p className="text-xs text-slate-400">
            Showing {filteredEmployees.length} of {employees.length} employees
          </p>

          <button
            onClick={clearFilters}
            className="text-xs font-semibold text-blue-600 hover:text-blue-800"
          >
            Reset Filters
          </button>
        </div>
      </div>

      {/* Add Employee Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-[2px]">
          <div className="my-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-[#142d4e]">
                  Add New Employee
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  Enter the employee's basic details.
                </p>
              </div>

              <button
                onClick={() => setShowAddModal(false)}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close add employee modal"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddEmployee} className="space-y-4">

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Full Name
                </label>

                <input
                  name="name"
                  required
                  placeholder="Enter employee name"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Work Email
                </label>

                <input
                  name="email"
                  type="email"
                  required
                  placeholder="employee@marketurs.com"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Phone Number
                </label>

                <input
                  name="phone"
                  type="tel"
                  required
                  placeholder="Enter phone number"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Department
                  </label>

                  <select
                    name="department"
                    required
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  >
                    {departments.slice(1).map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Designation
                  </label>

                  <input
                    name="designation"
                    required
                    placeholder="Job title"
                    className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  <Plus size={16} />
                  Add Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Employee Details Modal */}
      {selectedEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-[2px]">
          <div className="my-auto w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-[#142d4e]">
                  Employee Details
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Employee profile information
                </p>
              </div>

              <button
                onClick={() => setSelectedEmployee(null)}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100"
                aria-label="Close employee details"
              >
                <X size={20} />
              </button>
            </div>

            {/* Profile */}
            <div className="my-6 flex flex-col items-center rounded-xl bg-slate-50 py-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-lg font-bold text-blue-700">
                {selectedEmployee.initials}
              </div>

              <h3 className="mt-3 text-lg font-semibold text-slate-800">
                {selectedEmployee.name}
              </h3>

              <p className="mt-1 text-xs text-slate-400">
                {selectedEmployee.id}
              </p>

              <span
                className={`mt-3 rounded-full px-3 py-1 text-xs font-semibold ${
                  selectedEmployee.status === "Active"
                    ? "bg-blue-100 text-blue-700"
                    : "bg-slate-200 text-slate-600"
                }`}
              >
                {selectedEmployee.status}
              </span>
            </div>

            {/* Details */}
            <div className="space-y-4">

              <div className="flex items-start gap-3">
                <Mail size={17} className="mt-0.5 text-blue-500" />
                <div>
                  <p className="text-xs text-slate-400">Email Address</p>
                  <p className="mt-1 break-all text-sm font-medium text-slate-700">
                    {selectedEmployee.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={17} className="mt-0.5 text-blue-500" />
                <div>
                  <p className="text-xs text-slate-400">Phone Number</p>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {selectedEmployee.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Building2 size={17} className="mt-0.5 text-blue-500" />
                <div>
                  <p className="text-xs text-slate-400">Department</p>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {selectedEmployee.department}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <UserRound size={17} className="mt-0.5 text-blue-500" />
                <div>
                  <p className="text-xs text-slate-400">Designation</p>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {selectedEmployee.designation}
                  </p>
                </div>
              </div>
            </div>

            {/* Status Action */}
            <button
              onClick={() => toggleStatus(selectedEmployee.id)}
              className={`mt-7 flex w-full items-center justify-center gap-2 rounded-lg border py-3 text-sm font-semibold transition ${
                selectedEmployee.status === "Active"
                  ? "border-red-200 text-red-600 hover:bg-red-50"
                  : "border-blue-200 text-blue-600 hover:bg-blue-50"
              }`}
            >
              {selectedEmployee.status === "Active" ? (
                <>
                  <XCircle size={17} />
                  Deactivate Employee
                </>
              ) : (
                <>
                  <CheckCircle2 size={17} />
                  Activate Employee
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
