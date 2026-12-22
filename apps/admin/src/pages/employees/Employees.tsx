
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
      const matchesSearch =
        employee.name.toLowerCase().includes(search.toLowerCase()) ||
        employee.id.toLowerCase().includes(search.toLowerCase()) ||
        employee.email.toLowerCase().includes(search.toLowerCase());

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

    const formData = new FormData(event.currentTarget);

    const name = String(formData.get("name")).trim();
    const email = String(formData.get("email")).trim();
    const phone = String(formData.get("phone")).trim();
    const employeeDepartment = String(formData.get("department"));
    const designation = String(formData.get("designation")).trim();

    if (!name || !email || !phone || !designation) return;

    const newEmployee: Employee = {
      id: `MU${String(employees.length + 1).padStart(3, "0")}`,
      name,
      email,
      phone,
      department: employeeDepartment,
      designation,
      status: "Active",
      initials: name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
    };

    setEmployees((previous) => [...previous, newEmployee]);
    setShowAddModal(false);
    event.currentTarget.reset();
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

  return (
    <div className="space-y-7">

      {/* Page Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#142d4e]">
            Employees
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your organization's employee information.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Employee
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Total Employees</p>
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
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

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Active Employees</p>
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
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

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Inactive Employees</p>
            <div className="rounded-xl bg-slate-100 p-3 text-slate-600">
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

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5">
          <div>
            <h2 className="text-lg font-semibold text-[#142d4e]">
              All Employees
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Employee directory and account status
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
              <Search size={16} className="text-slate-400" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search employees..."
                className="w-40 text-sm outline-none placeholder:text-slate-400"
              />
            </div>

            <select
              value={department}
              onChange={(event) => setDepartment(event.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 outline-none focus:border-blue-500"
            >
              {departments.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 outline-none focus:border-blue-500"
            >
              <option>All Status</option>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-400">
                <th className="px-5 py-4">Employee</th>
                <th className="px-5 py-4">Department</th>
                <th className="px-5 py-4">Designation</th>
                <th className="px-5 py-4">Phone</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredEmployees.map((employee) => (
                <tr
                  key={employee.id}
                  className="transition hover:bg-blue-50/30"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                        {employee.initials}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-700">
                          {employee.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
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
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        employee.status === "Active"
                          ? "bg-blue-50 text-blue-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {employee.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      onClick={() => setSelectedEmployee(employee)}
                      className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                      title="View employee"
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredEmployees.length === 0 && (
            <div className="p-10 text-center">
              <Users size={30} className="mx-auto text-slate-300" />
              <p className="mt-3 text-sm font-medium text-slate-600">
                No employees found
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Try changing your search or filters.
              </p>
            </div>
          )}
        </div>

        <div className="border-t border-slate-100 px-5 py-4">
          <p className="text-xs text-slate-400">
            Showing {filteredEmployees.length} of {employees.length} employees
          </p>
        </div>
      </div>

      {/* Add Employee Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">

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
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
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
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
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
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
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
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Department
                  </label>
                  <select
                    name="department"
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
                  >
                    {departments.slice(1).map((item) => (
                      <option key={item}>{item}</option>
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
                    className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#142d4e]">
                Employee Details
              </h2>
              <button
                onClick={() => setSelectedEmployee(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="my-6 flex flex-col items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-lg font-bold text-blue-700">
                {selectedEmployee.initials}
              </div>
              <h3 className="mt-3 text-lg font-semibold text-slate-800">
                {selectedEmployee.name}
              </h3>
              <p className="text-sm text-slate-400">
                {selectedEmployee.id}
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <p><span className="text-slate-400">Email:</span> {selectedEmployee.email}</p>
              <p><span className="text-slate-400">Phone:</span> {selectedEmployee.phone}</p>
              <p><span className="text-slate-400">Department:</span> {selectedEmployee.department}</p>
              <p><span className="text-slate-400">Designation:</span> {selectedEmployee.designation}</p>
              <p>
                <span className="text-slate-400">Status:</span>{" "}
                {selectedEmployee.status}
              </p>
            </div>

            <button
              onClick={() => toggleStatus(selectedEmployee.id)}
              className="mt-6 w-full rounded-lg border border-blue-200 py-3 text-sm font-semibold text-blue-600 hover:bg-blue-50"
            >
              {selectedEmployee.status === "Active"
                ? "Deactivate Employee"
                : "Activate Employee"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
