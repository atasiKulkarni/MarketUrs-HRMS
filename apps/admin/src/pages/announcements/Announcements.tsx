
import { useMemo, useState } from "react";
import {
  Search,
  Megaphone,
  Plus,
  Eye,
  Pencil,
  Trash2,
  X,
  Send,
  FileText,
  CalendarDays,
  RotateCcw,
  Filter,
  Users,
} from "lucide-react";

type AnnouncementStatus = "Published" | "Draft";

interface Announcement {
  id: string;
  title: string;
  description: string;
  category: string;
  audience: string;
  date: string;
  status: AnnouncementStatus;
}

const initialAnnouncements: Announcement[] = [
  {
    id: "ANN001",
    title: "Upcoming Christmas Holiday",
    description:
      "The office will remain closed on 25 December 2026 on account of Christmas. Employees are requested to plan their work accordingly.",
    category: "Holiday",
    audience: "All Employees",
    date: "2026-12-20",
    status: "Published",
  },
  {
    id: "ANN002",
    title: "Updated Leave Policy",
    description:
      "The company leave policy has been updated. All employees are requested to review the latest guidelines.",
    category: "HR Update",
    audience: "All Employees",
    date: "2026-12-18",
    status: "Published",
  },
  {
    id: "ANN003",
    title: "Annual Company Celebration",
    description:
      "We are planning our annual company celebration. More details will be shared soon.",
    category: "Event",
    audience: "All Employees",
    date: "2026-12-17",
    status: "Draft",
  },
  {
    id: "ANN004",
    title: "Engineering Team Meeting",
    description:
      "A monthly engineering team meeting is scheduled. Please coordinate with your reporting manager.",
    category: "General",
    audience: "Engineering",
    date: "2026-12-15",
    status: "Published",
  },
];

const categoryStyles: Record<string, string> = {
  General: "bg-slate-100 text-slate-700 border-slate-200",
  "HR Update": "bg-indigo-50 text-indigo-700 border-indigo-100",
  Holiday: "bg-blue-50 text-blue-700 border-blue-100",
  Event: "bg-sky-50 text-sky-700 border-sky-100",
};

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const getLocalDate = () => {
  const today = new Date();

  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
};

export default function Announcements() {
  const [announcements, setAnnouncements] = useState(initialAnnouncements);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const [selectedAnnouncement, setSelectedAnnouncement] =
    useState<Announcement | null>(null);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "General",
    audience: "All Employees",
  });

  const publishedCount = announcements.filter(
    (item) => item.status === "Published"
  ).length;

  const draftCount = announcements.filter(
    (item) => item.status === "Draft"
  ).length;

  const categories = [
    ...new Set(announcements.map((item) => item.category)),
  ];

  const filteredAnnouncements = useMemo(() => {
    return announcements.filter((item) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        item.title.toLowerCase().includes(searchValue) ||
        item.category.toLowerCase().includes(searchValue) ||
        item.description.toLowerCase().includes(searchValue) ||
        item.audience.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesCategory =
        categoryFilter === "All" || item.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [announcements, search, statusFilter, categoryFilter]);

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setCategoryFilter("All");
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
  };

  const openCreateForm = () => {
    setEditingId(null);
    setForm({
      title: "",
      description: "",
      category: "General",
      audience: "All Employees",
    });
    setShowForm(true);
  };

  const openEditForm = (announcement: Announcement) => {
    setSelectedAnnouncement(null);
    setEditingId(announcement.id);

    setForm({
      title: announcement.title,
      description: announcement.description,
      category: announcement.category,
      audience: announcement.audience,
    });

    setShowForm(true);
  };

  const saveAnnouncement = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (editingId) {
      setAnnouncements((previous) =>
        previous.map((item) =>
          item.id === editingId
            ? { ...item, ...form }
            : item
        )
      );

      setSelectedAnnouncement((previous) =>
        previous?.id === editingId
          ? { ...previous, ...form }
          : previous
      );
    } else {
      const newAnnouncement: Announcement = {
        id: `ANN${Date.now()}`,
        ...form,
        date: getLocalDate(),
        status: "Draft",
      };

      setAnnouncements((previous) => [
        newAnnouncement,
        ...previous,
      ]);
    }

    closeForm();
  };

  const togglePublish = (id: string) => {
    setAnnouncements((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              status:
                item.status === "Published" ? "Draft" : "Published",
            }
          : item
      )
    );

    setSelectedAnnouncement((previous) =>
      previous?.id === id
        ? {
            ...previous,
            status:
              previous.status === "Published" ? "Draft" : "Published",
          }
        : previous
    );
  };

  const deleteAnnouncement = (id: string) => {
    if (
      window.confirm(
        "Are you sure you want to delete this announcement?"
      )
    ) {
      setAnnouncements((previous) =>
        previous.filter((item) => item.id !== id)
      );

      setSelectedAnnouncement((previous) =>
        previous?.id === id ? null : previous
      );
    }
  };

  const stats = [
    {
      title: "Total Announcements",
      count: announcements.length,
      icon: Megaphone,
      color: "text-blue-600",
      bg: "bg-blue-50",
      filter: "All",
    },
    {
      title: "Published",
      count: publishedCount,
      icon: Send,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      filter: "Published",
    },
    {
      title: "Drafts",
      count: draftCount,
      icon: FileText,
      color: "text-amber-600",
      bg: "bg-amber-50",
      filter: "Draft",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#142d4e]">
            Announcements
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Create and share important company updates with employees.
          </p>
        </div>

        <button
          onClick={openCreateForm}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          <Plus size={17} />
          Create Announcement
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((item) => {
          const Icon = item.icon;
          const isActive = statusFilter === item.filter;

          return (
            <button
              key={item.title}
              onClick={() => setStatusFilter(item.filter)}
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

      {/* Announcement List */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 xl:flex-row xl:items-center">
          <div>
            <h2 className="font-semibold text-[#142d4e]">
              All Announcements
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Manage company announcements and updates.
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
                placeholder="Search announcements..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-56"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-500"
            >
              <option value="All">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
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

        <div className="divide-y divide-slate-100">
          {filteredAnnouncements.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-4 p-5 transition hover:bg-blue-50/30 lg:flex-row lg:items-center"
            >
              <div className="flex min-w-0 items-start gap-4">
                <div className="shrink-0 rounded-xl bg-blue-50 p-3">
                  <Megaphone size={21} className="text-blue-600" />
                </div>

                <div className="min-w-0">
                  <h3 className="font-semibold text-[#142d4e]">
                    {item.title}
                  </h3>

                  <p className="mt-1 line-clamp-2 text-sm leading-5 text-slate-500">
                    {item.description}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-medium ${
                        categoryStyles[item.category] ||
                        "border-slate-200 bg-slate-100 text-slate-700"
                      }`}
                    >
                      {item.category}
                    </span>

                    <span className="flex items-center gap-1 text-xs text-slate-500">
                      <Users size={13} />
                      {item.audience}
                    </span>

                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <CalendarDays size={13} />
                      {formatDate(item.date)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 lg:shrink-0 lg:justify-end">
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-medium ${
                    item.status === "Published"
                      ? "border-blue-100 bg-blue-50 text-blue-700"
                      : "border-amber-100 bg-amber-50 text-amber-700"
                  }`}
                >
                  {item.status}
                </span>

                <button
                  onClick={() => setSelectedAnnouncement(item)}
                  title="View announcement"
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                >
                  <Eye size={16} />
                </button>

                <button
                  onClick={() => openEditForm(item)}
                  title="Edit announcement"
                  className="rounded-lg border border-slate-200 p-2 text-blue-600 transition hover:bg-blue-50"
                >
                  <Pencil size={16} />
                </button>

                <button
                  onClick={() => togglePublish(item.id)}
                  className="rounded-lg border border-slate-200 px-3 py-2 !text-[12px] font-medium text-slate-600 transition hover:bg-slate-50"
                >
                  {item.status === "Published" ? "Unpublish" : "Publish"}
                </button>

                <button
                  onClick={() => deleteAnnouncement(item.id)}
                  title="Delete announcement"
                  className="rounded-lg border border-red-100 p-2 text-red-500 transition hover:bg-red-50"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}

          {filteredAnnouncements.length === 0 && (
            <div className="py-12 text-center text-sm text-slate-500">
              <Filter
                size={26}
                className="mx-auto mb-2 text-slate-300"
              />
              No announcements found.
              <button
                onClick={clearFilters}
                className="ml-1 font-semibold text-blue-600 hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>

        <div className="border-t border-slate-100 px-5 py-4 text-xs text-slate-500">
          Showing {filteredAnnouncements.length} of {announcements.length} announcements
        </div>
      </div>

      {/* Create / Edit Modal */}
      {showForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
          onClick={closeForm}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#142d4e]">
                  {editingId ? "Edit Announcement" : "Create Announcement"}
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Share important information with your employees.
                </p>
              </div>

              <button
                onClick={closeForm}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveAnnouncement} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Announcement Title
                </label>
                <input
                  required
                  maxLength={100}
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                  placeholder="Enter announcement title"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Description
                </label>
                <textarea
                  required
                  rows={5}
                  maxLength={1000}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Write announcement details..."
                  className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
                <p className="mt-1 text-right text-xs text-slate-400">
                  {form.description.length}/1000
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  >
                    <option>General</option>
                    <option>HR Update</option>
                    <option>Holiday</option>
                    <option>Event</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Target Audience
                  </label>
                  <select
                    value={form.audience}
                    onChange={(e) =>
                      setForm({ ...form, audience: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  >
                    <option>All Employees</option>
                    <option>Engineering</option>
                    <option>Human Resources</option>
                    <option>Finance</option>
                    <option>Marketing</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeForm}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                >
                  {editingId ? <Pencil size={16} /> : <Plus size={16} />}
                  {editingId ? "Save Changes" : "Create Draft"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Announcement Details Modal */}
      {selectedAnnouncement && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
          onClick={() => setSelectedAnnouncement(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#142d4e]">
                  Announcement Details
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  {selectedAnnouncement.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedAnnouncement(null)}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mb-4 flex items-center gap-2">
              <span
                className={`rounded-full border px-3 py-1 text-xs font-medium ${
                  categoryStyles[selectedAnnouncement.category] ||
                  "border-slate-200 bg-slate-100 text-slate-700"
                }`}
              >
                {selectedAnnouncement.category}
              </span>

              <span
                className={`rounded-full border px-3 py-1 text-xs font-medium ${
                  selectedAnnouncement.status === "Published"
                    ? "border-blue-100 bg-blue-50 text-blue-700"
                    : "border-amber-100 bg-amber-50 text-amber-700"
                }`}
              >
                {selectedAnnouncement.status}
              </span>
            </div>

            <h3 className="text-xl font-bold text-[#142d4e]">
              {selectedAnnouncement.title}
            </h3>

            <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600">
              {selectedAnnouncement.description}
            </p>

            <div className="mt-6 space-y-4 rounded-xl bg-slate-50 p-4 text-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-slate-500">
                  <Users size={16} />
                  Target Audience
                </span>
                <span className="font-medium text-[#142d4e]">
                  {selectedAnnouncement.audience}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-slate-500">
                  <CalendarDays size={16} />
                  Created Date
                </span>
                <span className="font-medium text-[#142d4e]">
                  {formatDate(selectedAnnouncement.date)}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={() => togglePublish(selectedAnnouncement.id)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                {selectedAnnouncement.status === "Published"
                  ? "Unpublish"
                  : "Publish"}
              </button>

              <button
                onClick={() => openEditForm(selectedAnnouncement)}
                className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                <Pencil size={15} />
                Edit Announcement
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
