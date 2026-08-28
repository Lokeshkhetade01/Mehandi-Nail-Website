// import { useState } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";
// import toast from "react-hot-toast";
// import { useAuth } from "../context/AuthContext";

// export default function Login() {
//   const { login } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [loading, setLoading] = useState(false);

//   const from = location.state?.from?.pathname || "/";

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!form.email || !form.password) {
//       toast.error("Please enter your email and password");
//       return;
//     }
//     setLoading(true);
//     try {
//       await login(form.email, form.password);
//       toast.success("Welcome back!");
//       navigate(from, { replace: true });
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Login failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-center px-6 py-16">
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//         className="rounded-2xl border border-gold-line/40 bg-ivory p-8 shadow-sm"
//       >
//         <div className="text-center">
//           <span className="font-utility text-xs uppercase tracking-widest text-henna">Welcome Back</span>
//           <h1 className="mt-2 font-display text-3xl text-charcoal">Login</h1>
//         </div>

//         <form onSubmit={handleSubmit} className="mt-8 space-y-5">
//           <div>
//             <label className="font-utility text-[11px] uppercase tracking-wider text-charcoal/60">Email</label>
//             <input
//               type="email"
//               value={form.email}
//               onChange={(e) => setForm({ ...form, email: e.target.value })}
//               className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-henna"
//               placeholder="you@example.com"
//             />
//           </div>
//           <div>
//             <label className="font-utility text-[11px] uppercase tracking-wider text-charcoal/60">Password</label>
//             <input
//               type="password"
//               value={form.password}
//               onChange={(e) => setForm({ ...form, password: e.target.value })}
//               className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-henna"
//               placeholder="••••••••"
//             />
//           </div>
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full rounded-full bg-henna px-7 py-3.5 font-utility text-[12px] uppercase tracking-wider text-ivory transition hover:bg-henna-dark disabled:opacity-60"
//           >
//             {loading ? "Logging in..." : "Login"}
//           </button>
//         </form>

//         <p className="mt-6 text-center text-sm text-charcoal/60">
//           New here?{" "}
//           <Link to="/register" className="text-henna underline underline-offset-2">
//             Create an account
//           </Link>
//         </p>
//       </motion.div>
//     </div>
//   );
// }




import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { 
  HiOutlineEnvelope, 
  HiOutlineLockClosed, 
  HiOutlineEye, 
  HiOutlineEyeSlash,
  HiOutlineSparkles 
} from "react-icons/hi2";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const from = location.state?.from?.pathname || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      toast.error("Please enter your email and password");
      return;
    }
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success("Welcome back!");
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-gradient-to-b from-ivory via-cream/30 to-ivory px-6 py-16">
      {/* Background Decorative Lighting */}
      <div className="pointer-events-none absolute -left-20 top-1/4 h-80 w-80 rounded-full bg-gold-soft/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-1/4 h-80 w-80 rounded-full bg-henna/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-gold-line/50 bg-ivory/90 p-8 shadow-xl backdrop-blur-md sm:p-10"
      >
        {/* Subtle Accent Edge */}
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-henna via-gold-soft to-henna" />

        <div className="text-center">
          <span className="font-utility inline-flex items-center gap-1.5 rounded-full border border-gold-line/60 bg-cream/50 px-3.5 py-1 text-[10px] uppercase tracking-widest text-henna shadow-sm">
            Welcome Back
          </span>
          <h1 className="mt-3 font-display text-3xl text-charcoal sm:text-4xl">
            Client Login
          </h1>
          <p className="mt-2 text-xs text-charcoal/60">
            Access your bookings, reviews and custom saved designs.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          {/* Email Input */}
          <div>
            <label className="font-utility text-[11px] uppercase tracking-wider text-charcoal/70">
              Email Address
            </label>
            <div className="relative mt-1.5">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-charcoal/40">
                <HiOutlineEnvelope className="h-5 w-5" />
              </div>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-2xl border border-charcoal/15 bg-transparent py-3.5 pl-11 pr-4 text-sm text-charcoal outline-none transition focus:border-henna focus:ring-1 focus:ring-henna"
                placeholder="you@example.com"
              />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <div className="flex items-center justify-between">
              <label className="font-utility text-[11px] uppercase tracking-wider text-charcoal/70">
                Password
              </label>
            </div>
            <div className="relative mt-1.5">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-charcoal/40">
                <HiOutlineLockClosed className="h-5 w-5" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full rounded-2xl border border-charcoal/15 bg-transparent py-3.5 pl-11 pr-11 text-sm text-charcoal outline-none transition focus:border-henna focus:ring-1 focus:ring-henna"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-4 text-charcoal/40 transition hover:text-henna"
              >
                {showPassword ? (
                  <HiOutlineEyeSlash className="h-5 w-5" />
                ) : (
                  <HiOutlineEye className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="group relative flex w-full items-center justify-center rounded-full bg-henna px-7 py-3.5 font-utility text-[12px] uppercase tracking-wider text-ivory shadow-md transition-all duration-300 hover:bg-henna-dark hover:shadow-lg disabled:opacity-60"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <svg className="h-4 w-4 animate-spin text-ivory" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Signing in...</span>
              </div>
            ) : (
              <span>Sign In</span>
            )}
          </button>
        </form>

        <div className="mt-8 border-t border-gold-line/30 pt-6 text-center">
          <p className="text-sm text-charcoal/60">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-medium text-henna underline decoration-gold-line decoration-2 underline-offset-4 transition hover:text-henna-dark"
            >
              Create an account
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}