
import { useMemo, useState } from "react";
import {
  Search,
  Cake,
  BriefcaseBusiness,
  CalendarDays,
  Gift,
  Plus,
  X,
  PartyPopper,
  RotateCcw,
  Filter,
  Clock,
} from "lucide-react";

type CelebrationType = "Birthday" | "Work Anniversary";

interface Celebration {
  id: string;
  name: string;
  employeeId: string;
  department: string;
  designation: string;
  date: string;
  type: CelebrationType;
  year?: number;
}

const initialCelebrations: Celebration[] = [
  {
    id: "1",
    name: "Rahul Sharma",
    employeeId: "MU001",
    department: "Engineering",
    designation: "Software Developer",
    date: "2026-12-23",
    type: "Birthday",
  },
  {
    id: "2",
    name: "Priya Deshmukh",
    employeeId: "MU002",
    department: "Human Resources",
    designation: "HR Executive",
    date: "2026-12-25",
    type: "Work Anniversary",
    year: 3,
  },
  {
    id: "3",
    name: "Amit Patel",
    employeeId: "MU003",
    department: "Finance",
    designation: "Accountant",
    date: "2026-12-27",
    type: "Birthday",
  },
  {
    id: "4",
    name: "Sneha Kulkarni",
    employeeId: "MU004",
    department: "Marketing",
    designation: "Marketing Executive",
    date: "2026-12-29",
    type: "Work Anniversary",
    year: 2,
  },
  {
    id: "5",
    name: "Neha Patil",
    employeeId: "MU005",
    department: "Engineering",
    designation: "UI Developer",
    date: "2026-12-30",
    type: "Birthday",
  },
];

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const getTodayString = () => {
  const today = new Date();

  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
};

export default function Celebrations() {
  const [celebrations, setCelebrations] = useState(initialCelebrations);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [formError, setFormError] = useState("");

  const [form, setForm] = useState({
    name: "",
    employeeId: "",
    department: "",
    designation: "",
    date: "",
    type: "Birthday" as CelebrationType,
    year: "1",
  });

  const todayString = getTodayString();

  const birthdayCount = celebrations.filter(
    (item) => item.type === "Birthday"
  ).length;

  const anniversaryCount = celebrations.filter(
    (item) => item.type === "Work Anniversary"
  ).length;

  const todayCount = celebrations.filter(
    (item) => item.date === todayString
  ).length;

  const departments = [
    ...new Set(celebrations.map((item) => item.department)),
  ];

  const filteredCelebrations = useMemo(() => {
    return celebrations
      .filter((item) => {
        const searchValue = search.toLowerCase();

        const matchesSearch =
          item.name.toLowerCase().includes(searchValue) ||
          item.employeeId.toLowerCase().includes(searchValue) ||
          item.designation.toLowerCase().includes(searchValue);

        const matchesType = filter === "All" || item.type === filter;

        const matchesDepartment =
          departmentFilter === "All" ||
          item.department === departmentFilter;

        return matchesSearch && matchesType && matchesDepartment;
      })
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [celebrations, search, filter, departmentFilter]);

  const clearFilters = () => {
    setSearch("");
    setFilter("All");
    setDepartmentFilter("All");
  };

  const closeModal = () => {
    setShowModal(false);
    setFormError("");
  };

  const addCelebration = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");

    const normalizedId = form.employeeId.trim().toUpperCase();

    const duplicateEmployee = celebrations.some(
      (item) => item.employeeId.toLowerCase() === normalizedId.toLowerCase()
    );

    if (duplicateEmployee) {
      setFormError("A celebration already exists for this Employee ID.");
      return;
    }

    const newCelebration: Celebration = {
      id: Date.now().toString(),
      name: form.name.trim(),
      employeeId: normalizedId,
      department: form.department.trim(),
      designation: form.designation.trim(),
      date: form.date,
      type: form.type,
      year:
        form.type === "Work Anniversary"
          ? Number(form.year)
          : undefined,
    };

    setCelebrations((previous) => [...previous, newCelebration]);

    setForm({
      name: "",
      employeeId: "",
      department: "",
      designation: "",
      date: "",
      type: "Birthday",
      year: "1",
    });

    closeModal();
  };

  const stats = [
    {
      title: "Today's Celebrations",
      count: todayCount,
      icon: PartyPopper,
      bg: "bg-blue-50",
      color: "text-blue-600",
      filter: "Today",
    },
    {
      title: "Birthdays",
      count: birthdayCount,
      icon: Cake,
      bg: "bg-indigo-50",
      color: "text-indigo-600",
      filter: "Birthday",
    },
    {
      title: "Work Anniversaries",
      count: anniversaryCount,
      icon: BriefcaseBusiness,
      bg: "bg-sky-50",
      color: "text-sky-600",
      filter: "Work Anniversary",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#142d4e]">
            Celebrations
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Celebrate employee birthdays and work anniversaries.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          <Plus size={17} />
          Add Celebration
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((item) => {
          const Icon = item.icon;

          const isActive =
            (item.filter === "Today" && filter === "Today") ||
            filter === item.filter;

          return (
            <button
              key={item.title}
              onClick={() => {
                setFilter(item.filter);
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
                    {item.count}
                  </h2>
                </div>

                <div className={`rounded-xl p-3 ${item.bg}`}>
                  <Icon size={22} className={item.color} />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Celebration Banner */}
      <div className="flex items-center gap-4 rounded-xl border border-blue-100 bg-blue-50 p-5">
        <div className="rounded-xl bg-white p-3">
          <Gift size={26} className="text-blue-600" />
        </div>

        <div>
          <h2 className="font-semibold text-[#142d4e]">
            Make every milestone special!
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Recognize employees and make them feel valued.
          </p>
        </div>
      </div>

      {/* Upcoming Celebrations */}
      <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <Clock size={18} className="text-blue-600" />
          <h2 className="font-semibold text-[#142d4e]">
            Upcoming Celebrations
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {celebrations
            .filter((item) => item.date >= todayString)
            .sort((a, b) => a.date.localeCompare(b.date))
            .slice(0, 3)
            .map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-xl border border-slate-100 p-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                  {getInitials(item.name)}
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#142d4e]">
                    {item.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {item.type} · {formatDate(item.date)}
                  </p>
                </div>
              </div>
            ))}

          {celebrations.filter((item) => item.date >= todayString).length ===
            0 && (
            <p className="text-sm text-slate-500">
              No upcoming celebrations.
            </p>
          )}
        </div>
      </div>

      {/* Celebrations Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 xl:flex-row xl:items-center">
          <div>
            <h2 className="font-semibold text-[#142d4e]">
              All Celebrations
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Employee birthdays and anniversaries.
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
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-500"
            >
              <option value="All">All Celebrations</option>
              <option value="Today">Today's Celebrations</option>
              <option value="Birthday">Birthdays</option>
              <option value="Work Anniversary">Work Anniversaries</option>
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
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs uppercase tracking-wide text-slate-500">
                <th className="px-5 py-4 font-semibold">Employee</th>
                <th className="px-5 py-4 font-semibold">Department</th>
                <th className="px-5 py-4 font-semibold">Celebration</th>
                <th className="px-5 py-4 font-semibold">Date</th>
                <th className="px-5 py-4 font-semibold">Milestone</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredCelebrations
                .filter(
                  (item) => filter !== "Today" || item.date === todayString
                )
                .map((item) => (
                  <tr
                    key={item.id}
                    className="transition hover:bg-blue-50/30"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                          {getInitials(item.name)}
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-[#142d4e]">
                            {item.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {item.employeeId} · {item.designation}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {item.department}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-medium ${
                          item.type === "Birthday"
                            ? "border-indigo-100 bg-indigo-50 text-indigo-700"
                            : "border-blue-100 bg-blue-50 text-blue-700"
                        }`}
                      >
                        {item.type}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      <span className="flex items-center gap-2">
                        <CalendarDays size={15} className="text-blue-500" />
                        {formatDate(item.date)}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {item.type === "Birthday"
                        ? "Birthday"
                        : `${item.year} Year Anniversary`}
                    </td>
                  </tr>
                ))}

              {filteredCelebrations.filter(
                (item) => filter !== "Today" || item.date === todayString
              ).length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="py-12 text-center text-sm text-slate-500"
                  >
                    <Filter
                      size={25}
                      className="mx-auto mb-2 text-slate-300"
                    />
                    No celebrations found.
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
          Showing{" "}
          {
            filteredCelebrations.filter(
              (item) => filter !== "Today" || item.date === todayString
            ).length
          }{" "}
          celebrations
        </div>
      </div>

      {/* Add Celebration Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
          onClick={closeModal}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#142d4e]">
                  Add Celebration
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Add an employee birthday or work anniversary.
                </p>
              </div>

              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={addCelebration} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Employee Name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Enter employee name"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Employee ID
                </label>
                <input
                  required
                  value={form.employeeId}
                  onChange={(e) =>
                    setForm({ ...form, employeeId: e.target.value })
                  }
                  placeholder="e.g. MU006"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm uppercase outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Department
                  </label>
                  <input
                    required
                    value={form.department}
                    onChange={(e) =>
                      setForm({ ...form, department: e.target.value })
                    }
                    placeholder="Department"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Designation
                  </label>
                  <input
                    required
                    value={form.designation}
                    onChange={(e) =>
                      setForm({ ...form, designation: e.target.value })
                    }
                    placeholder="Designation"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Celebration Type
                </label>
                <select
                  value={form.type}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      type: e.target.value as CelebrationType,
                    })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                >
                  <option value="Birthday">Birthday</option>
                  <option value="Work Anniversary">Work Anniversary</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Celebration Date
                </label>
                <input
                  required
                  type="date"
                  value={form.date}
                  onChange={(e) =>
                    setForm({ ...form, date: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              {form.type === "Work Anniversary" && (
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Years Completed
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={form.year}
                    onChange={(e) =>
                      setForm({ ...form, year: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              )}

              {formError && (
                <p className="rounded-lg border border-red-100 bg-red-50 p-3 text-sm text-red-600">
                  {formError}
                </p>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                >
                  <Plus size={16} />
                  Save Celebration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
