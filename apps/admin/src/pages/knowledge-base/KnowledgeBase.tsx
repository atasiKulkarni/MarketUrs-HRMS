
import { useMemo, useState } from "react";
import {
  Search,
  BrainCircuit,
  FileText,
  Plus,
  Eye,
  Pencil,
  Trash2,
  X,
  CheckCircle2,
  Clock,
  Sparkles,
  BookOpen,
  RefreshCw,
} from "lucide-react";

type DocumentStatus = "Published" | "Draft";
type DocumentType = "Policy" | "FAQ" | "Guideline";
type StatFilter = "All" | "Published" | "Draft" | "Indexed";

interface KnowledgeDocument {
  id: string;
  title: string;
  category: string;
  description: string;
  type: DocumentType;
  status: DocumentStatus;
  updatedAt: string;
  indexed: boolean;
}

const initialDocuments: KnowledgeDocument[] = [
  {
    id: "KB001",
    title: "Employee Leave Policy",
    category: "Leave & Attendance",
    description:
      "Guidelines covering casual leave, sick leave, earned leave and leave application procedures.",
    type: "Policy",
    status: "Published",
    updatedAt: "20 Dec 2026",
    indexed: true,
  },
  {
    id: "KB002",
    title: "Work From Home Policy",
    category: "Company Policies",
    description: "Rules and guidelines for employees working remotely.",
    type: "Policy",
    status: "Published",
    updatedAt: "18 Dec 2026",
    indexed: true,
  },
  {
    id: "KB003",
    title: "Salary and Payroll FAQs",
    category: "Payroll",
    description:
      "Frequently asked questions about salary processing, incentives and deductions.",
    type: "FAQ",
    status: "Published",
    updatedAt: "15 Dec 2026",
    indexed: true,
  },
  {
    id: "KB004",
    title: "Employee Code of Conduct",
    category: "Company Policies",
    description:
      "Professional behaviour, workplace ethics and employee responsibilities.",
    type: "Guideline",
    status: "Draft",
    updatedAt: "12 Dec 2026",
    indexed: false,
  },
  {
    id: "KB005",
    title: "Attendance and Working Hours",
    category: "Leave & Attendance",
    description:
      "Information about office timings, attendance tracking and late arrivals.",
    type: "Policy",
    status: "Published",
    updatedAt: "10 Dec 2026",
    indexed: true,
  },
];

const categories = [
  "Company Policies",
  "Leave & Attendance",
  "Payroll",
  "Employee Benefits",
  "General HR",
];

const emptyForm = {
  title: "",
  category: "Company Policies",
  description: "",
  type: "Policy" as DocumentType,
};

const getToday = () =>
  new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export default function KnowledgeBase() {
  const [documents, setDocuments] = useState(initialDocuments);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statFilter, setStatFilter] = useState<StatFilter>("All");

  const [showForm, setShowForm] = useState(false);
  const [selectedDocumentId, setSelectedDocumentId] = useState<string | null>(
    null
  );
  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState(emptyForm);

  const publishedCount = documents.filter(
    (doc) => doc.status === "Published"
  ).length;

  const draftCount = documents.filter(
    (doc) => doc.status === "Draft"
  ).length;

  const indexedCount = documents.filter((doc) => doc.indexed).length;

  const selectedDocument =
    documents.find((doc) => doc.id === selectedDocumentId) ?? null;

  const filteredDocuments = useMemo(() => {
    return documents.filter((doc) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        doc.title.toLowerCase().includes(query) ||
        doc.category.toLowerCase().includes(query) ||
        doc.description.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || doc.status === statusFilter;

      const matchesType = typeFilter === "All" || doc.type === typeFilter;

      const matchesStat =
        statFilter === "All" ||
        (statFilter === "Indexed" && doc.indexed) ||
        (statFilter === "Published" && doc.status === "Published") ||
        (statFilter === "Draft" && doc.status === "Draft");

      return (
        matchesSearch && matchesStatus && matchesType && matchesStat
      );
    });
  }, [documents, search, statusFilter, typeFilter, statFilter]);

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setTypeFilter("All");
    setStatFilter("All");
  };

  const openCreateForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (doc: KnowledgeDocument) => {
    setSelectedDocumentId(null);
    setEditingId(doc.id);
    setForm({
      title: doc.title,
      category: doc.category,
      description: doc.description,
      type: doc.type,
    });
    setShowForm(true);
  };

  const saveDocument = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const title = form.title.trim();
    const description = form.description.trim();

    if (!title || !description) return;

    if (
      documents.some(
        (doc) =>
          doc.title.toLowerCase() === title.toLowerCase() &&
          doc.id !== editingId
      )
    ) {
      window.alert("A document with this title already exists.");
      return;
    }

    if (editingId) {
      setDocuments((previous) =>
        previous.map((doc) =>
          doc.id === editingId
            ? {
                ...doc,
                ...form,
                title,
                description,
                updatedAt: getToday(),
                indexed: false,
              }
            : doc
        )
      );
    } else {
      const newDocument: KnowledgeDocument = {
        id: `KB${Date.now()}`,
        ...form,
        title,
        description,
        status: "Draft",
        updatedAt: getToday(),
        indexed: false,
      };

      setDocuments((previous) => [newDocument, ...previous]);
    }

    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const togglePublish = (id: string) => {
    setDocuments((previous) =>
      previous.map((doc) =>
        doc.id === id
          ? {
              ...doc,
              status: doc.status === "Published" ? "Draft" : "Published",
              indexed: false,
              updatedAt: getToday(),
            }
          : doc
      )
    );
  };

  const deleteDocument = (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this knowledge document?"
    );

    if (!confirmed) return;

    setDocuments((previous) =>
      previous.filter((doc) => doc.id !== id)
    );

    if (selectedDocumentId === id) {
      setSelectedDocumentId(null);
    }
  };

  const simulateIndexing = (id: string) => {
    setDocuments((previous) =>
      previous.map((doc) =>
        doc.id === id && doc.status === "Published"
          ? { ...doc, indexed: true }
          : doc
      )
    );
  };

  const stats = [
    {
      title: "Total Documents",
      count: documents.length,
      icon: FileText,
      color: "text-blue-600",
      bg: "bg-blue-50",
      filter: "All" as StatFilter,
    },
    {
      title: "Published",
      count: publishedCount,
      icon: CheckCircle2,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      filter: "Published" as StatFilter,
    },
    {
      title: "Drafts",
      count: draftCount,
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-50",
      filter: "Draft" as StatFilter,
    },
    {
      title: "AI Indexed",
      count: indexedCount,
      icon: BrainCircuit,
      color: "text-sky-600",
      bg: "bg-sky-50",
      filter: "Indexed" as StatFilter,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#142d4e]">
            AI Knowledge Base
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage HR policies, FAQs and knowledge for the AI Assistant.
          </p>
        </div>

        <button
          onClick={openCreateForm}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          <Plus size={17} />
          Add Knowledge
        </button>
      </div>

      {/* AI Information Banner */}
      <div className="flex flex-col gap-4 rounded-xl border border-blue-100 bg-blue-50 p-5 sm:flex-row sm:items-center">
        <div className="w-fit rounded-xl bg-white p-3">
          <Sparkles size={26} className="text-blue-600" />
        </div>

        <div>
          <h2 className="font-semibold text-[#142d4e]">
            Power your AI HR Assistant
          </h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            Published and indexed knowledge will be available to the AI
            Assistant once backend and RAG integration are implemented.
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;
          const isActive = statFilter === item.filter;

          return (
            <button
              key={item.title}
              onClick={() => setStatFilter(item.filter)}
              className={`rounded-xl border bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                isActive
                  ? "border-blue-400 ring-2 ring-blue-100"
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

      {/* Knowledge Documents */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-semibold text-[#142d4e]">
              Knowledge Documents
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Manage your company's HR knowledge resources.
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
                placeholder="Search documents..."
                className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-52"
              />
            </div>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All Types</option>
              <option value="Policy">Policy</option>
              <option value="FAQ">FAQ</option>
              <option value="Guideline">Guideline</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
            </select>

            {(search ||
              statusFilter !== "All" ||
              typeFilter !== "All" ||
              statFilter !== "All") && (
              <button
                onClick={clearFilters}
                className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Active Filter */}
        {statFilter !== "All" && (
          <div className="flex items-center gap-2 border-b border-slate-100 bg-blue-50/50 px-5 py-3">
            <span className="text-xs text-slate-500">
              Showing:
            </span>
            <span className="text-xs font-semibold text-blue-700">
              {statFilter} Documents
            </span>
            <button
              onClick={() => setStatFilter("All")}
              className="ml-auto text-xs font-medium text-blue-600 hover:underline"
            >
              Remove filter
            </button>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs uppercase tracking-wide text-slate-500">
                <th className="px-5 py-4">Document</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Type</th>
                <th className="px-5 py-4">Last Updated</th>
                <th className="px-5 py-4">AI Status</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredDocuments.map((doc) => (
                <tr
                  key={doc.id}
                  className="transition hover:bg-slate-50"
                >
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-[#142d4e]">
                      {doc.title}
                    </p>
                    <p className="mt-1 max-w-xs truncate text-xs text-slate-400">
                      {doc.description}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {doc.category}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {doc.type}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-500">
                    {doc.updatedAt}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${
                          doc.indexed
                            ? "bg-blue-50 text-blue-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {doc.indexed ? "Indexed" : "Not Indexed"}
                      </span>

                      {doc.status === "Published" && !doc.indexed && (
                        <button
                          onClick={() => simulateIndexing(doc.id)}
                          className="text-xs font-semibold text-blue-600 hover:underline"
                        >
                          Index
                        </button>
                      )}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${
                        doc.status === "Published"
                          ? "bg-blue-50 text-blue-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {doc.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedDocumentId(doc.id)}
                        title="View"
                        className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50"
                      >
                        <Eye size={15} />
                      </button>

                      <button
                        onClick={() => openEditForm(doc)}
                        title="Edit"
                        className="rounded-lg border border-slate-200 p-2 text-blue-600 transition hover:bg-blue-50"
                      >
                        <Pencil size={15} />
                      </button>

                      <button
                        onClick={() => togglePublish(doc.id)}
                        className="whitespace-nowrap rounded-lg border border-slate-200 px-2 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
                      >
                        {doc.status === "Published" ? "Unpublish" : "Publish"}
                      </button>

                      <button
                        onClick={() => deleteDocument(doc.id)}
                        title="Delete"
                        className="rounded-lg border border-red-100 p-2 text-red-500 transition hover:bg-red-50"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredDocuments.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="py-12 text-center"
                  >
                    <FileText
                      size={30}
                      className="mx-auto mb-3 text-slate-300"
                    />
                    <p className="text-sm font-medium text-slate-600">
                      No knowledge documents found.
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Try changing your search or filters.
                    </p>
                    <button
                      onClick={clearFilters}
                      className="mt-3 text-xs font-semibold text-blue-600 hover:underline"
                    >
                      Clear all filters
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-3">
          <p className="text-xs text-slate-500">
            Showing {filteredDocuments.length} of {documents.length} documents
          </p>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#142d4e]">
                  {editingId ? "Edit Knowledge" : "Add Knowledge"}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Add company knowledge for your AI HR Assistant.
                </p>
              </div>

              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveDocument} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Document Title <span className="text-red-500">*</span>
                </label>
                <input
                  required
                  maxLength={100}
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                  placeholder="Enter document title"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
                <p className="mt-1 text-right text-xs text-slate-400">
                  {form.title.length}/100
                </p>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  maxLength={500}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Describe this document..."
                  className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
                <p className="mt-1 text-right text-xs text-slate-400">
                  {form.description.length}/500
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
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Document Type
                  </label>
                  <select
                    value={form.type}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        type: e.target.value as DocumentType,
                      })
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="Policy">Policy</option>
                    <option value="FAQ">FAQ</option>
                    <option value="Guideline">Guideline</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 rounded-lg border border-slate-200 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-blue-600 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                >
                  {editingId ? "Save Changes" : "Create Draft"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Document Details Modal */}
      {selectedDocument && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#142d4e]">
                  Knowledge Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Document ID: {selectedDocument.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedDocumentId(null)}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-3">
                <BookOpen size={22} className="text-blue-600" />
              </div>

              <div className="min-w-0">
                <h3 className="font-semibold text-[#142d4e]">
                  {selectedDocument.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {selectedDocument.category}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                Description
              </p>
              <p className="text-sm leading-6 text-slate-600">
                {selectedDocument.description}
              </p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
              <div className="rounded-lg bg-slate-50 p-3">
                <p className="text-xs text-slate-400">Document Type</p>
                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {selectedDocument.type}
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 p-3">
                <p className="text-xs text-slate-400">Last Updated</p>
                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {selectedDocument.updatedAt}
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 p-3">
                <p className="text-xs text-slate-400">Publication Status</p>
                <p
                  className={`mt-1 text-sm font-semibold ${
                    selectedDocument.status === "Published"
                      ? "text-blue-600"
                      : "text-amber-600"
                  }`}
                >
                  {selectedDocument.status}
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 p-3">
                <p className="text-xs text-slate-400">AI Indexing</p>
                <p
                  className={`mt-1 text-sm font-semibold ${
                    selectedDocument.indexed
                      ? "text-blue-600"
                      : "text-slate-500"
                  }`}
                >
                  {selectedDocument.indexed ? "Indexed" : "Not Indexed"}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
              <button
                onClick={() => openEditForm(selectedDocument)}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
              >
                <Pencil size={14} />
                Edit Document
              </button>

              {selectedDocument.status === "Published" &&
                !selectedDocument.indexed && (
                  <button
                    onClick={() => simulateIndexing(selectedDocument.id)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
                  >
                    <RefreshCw size={14} />
                    Index Document
                  </button>
                )}

              <button
                onClick={() => togglePublish(selectedDocument.id)}
                className="flex-1 rounded-lg border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                {selectedDocument.status === "Published"
                  ? "Unpublish"
                  : "Publish"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
