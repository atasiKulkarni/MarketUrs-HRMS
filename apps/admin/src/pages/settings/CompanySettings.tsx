
import { useState } from "react";
import {
  Building2,
  Clock,
  CalendarDays,
  ShieldCheck,
  Save,
  Mail,
  Phone,
  MapPin,
  Globe,
  CheckCircle2,
  Settings2,
} from "lucide-react";

type CompanyData = {
  name: string;
  email: string;
  phone: string;
  website: string;
  address: string;
};

type WorkingData = {
  startTime: string;
  endTime: string;
  gracePeriod: string;
  workingHours: string;
  weekOff: string;
};

type LeaveData = {
  casual: string;
  sick: string;
  earned: string;
  maternity: string;
  carryForward: boolean;
};

type AttendanceData = {
  allowRegularization: boolean;
  trackLocation: boolean;
  halfDayHours: string;
  overtimeEnabled: boolean;
};

const initialCompany: CompanyData = {
  name: "MarketUrs Technologies",
  email: "hr@marketurs.com",
  phone: "+91 9876543210",
  website: "www.marketurs.com",
  address: "Pune, Maharashtra, India",
};

const initialWorking: WorkingData = {
  startTime: "09:30",
  endTime: "18:30",
  gracePeriod: "15",
  workingHours: "8",
  weekOff: "Saturday, Sunday",
};

const initialLeave: LeaveData = {
  casual: "12",
  sick: "10",
  earned: "15",
  maternity: "180",
  carryForward: true,
};

const initialAttendance: AttendanceData = {
  allowRegularization: true,
  trackLocation: false,
  halfDayHours: "4",
  overtimeEnabled: true,
};

const tabs = [
  { name: "Company Profile", icon: Building2 },
  { name: "Working Hours", icon: Clock },
  { name: "Leave Settings", icon: CalendarDays },
  { name: "Attendance Settings", icon: ShieldCheck },
];

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

export default function CompanySettings() {
  const [activeTab, setActiveTab] = useState("Company Profile");
  const [saved, setSaved] = useState(false);

  const [company, setCompany] = useState(initialCompany);
  const [working, setWorking] = useState(initialWorking);
  const [leave, setLeave] = useState(initialLeave);
  const [attendance, setAttendance] = useState(initialAttendance);

  const [savedData, setSavedData] = useState({
    company: initialCompany,
    working: initialWorking,
    leave: initialLeave,
    attendance: initialAttendance,
  });

  const hasChanges =
    JSON.stringify(company) !== JSON.stringify(savedData.company) ||
    JSON.stringify(working) !== JSON.stringify(savedData.working) ||
    JSON.stringify(leave) !== JSON.stringify(savedData.leave) ||
    JSON.stringify(attendance) !== JSON.stringify(savedData.attendance);

  const handleSave = () => {
    if (!company.name.trim()) {
      window.alert("Please enter the company name.");
      setActiveTab("Company Profile");
      return;
    }

    if (!company.email.trim() || !/^\S+@\S+\.\S+$/.test(company.email)) {
      window.alert("Please enter a valid company email.");
      setActiveTab("Company Profile");
      return;
    }

    if (
      working.startTime &&
      working.endTime &&
      working.startTime >= working.endTime
    ) {
      window.alert("Office end time must be later than start time.");
      setActiveTab("Working Hours");
      return;
    }

    setSavedData({
      company: { ...company },
      working: { ...working },
      leave: { ...leave },
      attendance: { ...attendance },
    });

    setSaved(true);
  };

  const updateCompany = (key: keyof CompanyData, value: string) => {
    setCompany((previous) => ({ ...previous, [key]: value }));
    setSaved(false);
  };

  const updateWorking = (key: keyof WorkingData, value: string) => {
    setWorking((previous) => ({ ...previous, [key]: value }));
    setSaved(false);
  };

  const updateLeave = (key: keyof LeaveData, value: string | boolean) => {
    setLeave((previous) => ({ ...previous, [key]: value }));
    setSaved(false);
  };

  const updateAttendance = (
    key: keyof AttendanceData,
    value: string | boolean
  ) => {
    setAttendance((previous) => ({ ...previous, [key]: value }));
    setSaved(false);
  };

  const renderField = (
    label: string,
    value: string,
    onChange: (value: string) => void,
    options?: {
      type?: string;
      placeholder?: string;
      min?: string;
      icon?: React.ElementType;
    }
  ) => {
    const Icon = options?.icon;

    return (
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          {label}
        </label>

        <div className="relative">
          {Icon && (
            <Icon
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
          )}

          <input
            type={options?.type || "text"}
            min={options?.min}
            value={value}
            placeholder={options?.placeholder || label}
            onChange={(e) => onChange(e.target.value)}
            className={`${inputClass} ${Icon ? "pl-9" : ""}`}
          />
        </div>
      </div>
    );
  };

  const renderToggle = (
    title: string,
    description: string,
    checked: boolean,
    onChange: (value: boolean) => void
  ) => (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 p-4 transition hover:border-blue-200">
      <div>
        <p className="text-sm font-semibold text-[#142d4e]">{title}</p>
        <p className="mt-1 text-xs leading-5 text-slate-500">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-blue-600" : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#142d4e]">
            Company Settings
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage company information and HR management preferences.
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={!hasChanges}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          <Save size={17} />
          Save Changes
        </button>
      </div>

      {/* Save Message */}
      {saved && (
        <div className="flex items-center gap-3 rounded-lg border border-blue-100 bg-blue-50 px-4 py-3">
          <CheckCircle2 size={19} className="shrink-0 text-blue-600" />
          <div>
            <p className="text-sm font-semibold text-blue-800">
              Settings saved successfully!
            </p>
            <p className="mt-0.5 text-xs text-blue-600">
              Your changes are saved in the current demo session.
            </p>
          </div>
        </div>
      )}

      {/* Settings Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
        {/* Settings Navigation */}
        <div className="h-fit rounded-xl border border-slate-200 bg-white p-3">
          <div className="flex items-center gap-2 px-3 py-3">
            <Settings2 size={16} className="text-blue-600" />
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Settings
            </p>
          </div>

          <div className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.name;

              return (
                <button
                  key={tab.name}
                  onClick={() => setActiveTab(tab.name)}
                  className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium transition ${
                    active
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Icon size={18} />
                  <span className="whitespace-nowrap">{tab.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Settings Content */}
        <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
          {/* Company Profile */}
          {activeTab === "Company Profile" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-[#142d4e]">
                  Company Profile
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Update your organisation's basic information.
                </p>
              </div>

              <div className="flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white shadow-sm">
                  M
                </div>
                <div>
                  <h3 className="font-semibold text-[#142d4e]">
                    MarketUrs
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Company workspace
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {renderField(
                  "Company Name",
                  company.name,
                  (value) => updateCompany("name", value)
                )}

                {renderField(
                  "Company Email",
                  company.email,
                  (value) => updateCompany("email", value),
                  { type: "email", icon: Mail }
                )}

                {renderField(
                  "Contact Number",
                  company.phone,
                  (value) => updateCompany("phone", value),
                  { type: "tel", icon: Phone }
                )}

                {renderField(
                  "Website",
                  company.website,
                  (value) => updateCompany("website", value),
                  { icon: Globe }
                )}

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Company Address
                  </label>

                  <div className="relative">
                    <MapPin
                      size={16}
                      className="absolute left-3 top-3 text-slate-400"
                    />
                    <textarea
                      rows={3}
                      value={company.address}
                      onChange={(e) =>
                        updateCompany("address", e.target.value)
                      }
                      className={`${inputClass} resize-none pl-9`}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Working Hours */}
          {activeTab === "Working Hours" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-[#142d4e]">
                  Working Hours
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Configure office timings and weekly working schedule.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {renderField(
                  "Office Start Time",
                  working.startTime,
                  (value) => updateWorking("startTime", value),
                  { type: "time" }
                )}

                {renderField(
                  "Office End Time",
                  working.endTime,
                  (value) => updateWorking("endTime", value),
                  { type: "time" }
                )}

                {renderField(
                  "Daily Working Hours",
                  working.workingHours,
                  (value) => updateWorking("workingHours", value),
                  { type: "number", min: "1" }
                )}

                {renderField(
                  "Late Arrival Grace Period (Minutes)",
                  working.gracePeriod,
                  (value) => updateWorking("gracePeriod", value),
                  { type: "number", min: "0" }
                )}

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Weekly Off
                  </label>

                  <select
                    value={working.weekOff}
                    onChange={(e) =>
                      updateWorking("weekOff", e.target.value)
                    }
                    className={inputClass}
                  >
                    <option>Saturday, Sunday</option>
                    <option>Sunday</option>
                    <option>Friday, Saturday</option>
                    <option>Saturday</option>
                  </select>
                </div>
              </div>

              <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                <p className="text-sm font-semibold text-blue-800">
                  Working Schedule
                </p>
                <p className="mt-1 text-sm text-blue-700">
                  {working.startTime} – {working.endTime}
                  {" · "}
                  {working.workingHours || "0"} working hours per day
                </p>
              </div>
            </div>
          )}

          {/* Leave Settings */}
          {activeTab === "Leave Settings" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-[#142d4e]">
                  Leave Configuration
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Set annual leave entitlement for employees.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {(
                  [
                    ["Casual Leave (Days)", "casual"],
                    ["Sick Leave (Days)", "sick"],
                    ["Earned Leave (Days)", "earned"],
                    ["Maternity Leave (Days)", "maternity"],
                  ] as const
                ).map(([label, key]) => (
                  <div key={key}>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      {label}
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={leave[key]}
                      onChange={(e) =>
                        updateLeave(key, e.target.value)
                      }
                      className={inputClass}
                    />
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-slate-200 p-4">
                {renderToggle(
                  "Allow Leave Carry Forward",
                  "Allow eligible unused leave to carry into the next year.",
                  leave.carryForward,
                  (value) => updateLeave("carryForward", value)
                )}
              </div>

              <div className="rounded-xl bg-blue-50 p-4">
                <p className="text-sm font-semibold text-blue-800">
                  Annual Leave Summary
                </p>
                <p className="mt-1 text-xs text-blue-700">
                  Total configured leave days:{" "}
                  {Number(leave.casual || 0) +
                    Number(leave.sick || 0) +
                    Number(leave.earned || 0)}
                  {" "} (excluding maternity leave)
                </p>
              </div>
            </div>
          )}

          {/* Attendance Settings */}
          {activeTab === "Attendance Settings" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-[#142d4e]">
                  Attendance Settings
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Configure attendance and work-hour rules.
                </p>
              </div>

              <div className="space-y-4">
                {renderToggle(
                  "Allow Attendance Regularization",
                  "Employees can request corrections to attendance records.",
                  attendance.allowRegularization,
                  (value) =>
                    updateAttendance("allowRegularization", value)
                )}

                {renderToggle(
                  "Location Tracking",
                  "Enable location-based attendance verification.",
                  attendance.trackLocation,
                  (value) => updateAttendance("trackLocation", value)
                )}

                {renderToggle(
                  "Overtime Tracking",
                  "Track employee overtime hours.",
                  attendance.overtimeEnabled,
                  (value) => updateAttendance("overtimeEnabled", value)
                )}

                {renderField(
                  "Half Day Minimum Hours",
                  attendance.halfDayHours,
                  (value) => updateAttendance("halfDayHours", value),
                  { type: "number", min: "1" }
                )}
              </div>
            </div>
          )}

          {/* Bottom Save */}
          <div className="mt-8 flex flex-col-reverse justify-between gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
            <p className="text-xs text-slate-400">
              {hasChanges ? "You have unsaved changes." : "All changes saved."}
            </p>

            <button
              onClick={handleSave}
              disabled={!hasChanges}
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              <Save size={16} />
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
