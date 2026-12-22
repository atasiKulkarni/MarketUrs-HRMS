
import { useState, type FormEvent } from "react";
import {
  Building2,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

 const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  navigate("/dashboard");
};

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f3f6fc] p-5">

      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl shadow-blue-950/5 md:grid-cols-2">

        {/* Left Branding Section */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-[#142d4e] p-12 text-white md:flex">

          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

          <div className="relative flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600">
              <Building2 size={26} />
            </div>

            <div>
              <h1 className="text-2xl font-bold">MarketUrs</h1>
              <p className="text-[10px] tracking-[2px] text-blue-200">
                WORKFORCE MANAGEMENT
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
              <ShieldCheck size={34} className="text-blue-300" />
            </div>

            <h2 className="max-w-sm text-3xl font-bold leading-tight">
              Smarter workforce management starts here.
            </h2>

            <p className="mt-5 max-w-sm text-sm leading-7 text-blue-100/70">
              Manage employees, attendance, payroll and your organization
              from one secure administration platform.
            </p>
          </div>

          <p className="relative text-xs text-blue-200/60">
            © 2026 MarketUrs. All rights reserved.
          </p>
        </div>

        {/* Login Form */}
        <div className="flex items-center justify-center p-8 sm:p-12">
          <div className="w-full max-w-md">

            <div className="mb-8 md:hidden">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <Building2 size={24} />
                </div>
                <h1 className="text-2xl font-bold text-[#142d4e]">
                  MarketUrs
                </h1>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-blue-600">
                ADMIN PORTAL
              </p>

              <h2 className="mt-2 text-3xl font-bold text-[#142d4e]">
                Welcome back!
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Sign in to access your HR administration dashboard.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Admin Email Address
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
                  <Mail size={18} className="text-slate-400" />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@marketurs.com"
                    required
                    className="w-full text-sm outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Password
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
                  <LockKeyhole size={18} className="text-slate-400" />

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="w-full text-sm outline-none placeholder:text-slate-400"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-slate-400 hover:text-blue-600"
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
              >
                Login
                <ArrowRight size={17} />
              </button>
            </form>

            <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-400">
              <ShieldCheck size={15} className="text-blue-500" />
              Authorized administrator access only
            </div>

            <p className="mt-6 text-center text-xs text-slate-400">
              © 2026 MarketUrs. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
