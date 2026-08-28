import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      toast.error("Please fill all required fields");
      return;
    }
    if (form.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    setLoading(true);
    try {
      await register(form);
      toast.success("Account created! Welcome to Henna & Hue.");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-center px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl border border-gold-line/40 bg-ivory p-8 shadow-sm"
      >
        <div className="text-center">
          <span className="font-utility text-xs uppercase tracking-widest text-henna">Join Us</span>
          <h1 className="mt-2 font-display text-3xl text-charcoal">Create Account</h1>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="font-utility text-[11px] uppercase tracking-wider text-charcoal/60">Full Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-henna"
              placeholder="Your full name"
            />
          </div>
          <div>
            <label className="font-utility text-[11px] uppercase tracking-wider text-charcoal/60">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-henna"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="font-utility text-[11px] uppercase tracking-wider text-charcoal/60">Phone</label>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-henna"
              placeholder="+91 00000 00000"
            />
          </div>
          <div>
            <label className="font-utility text-[11px] uppercase tracking-wider text-charcoal/60">Password</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-henna"
              placeholder="At least 6 characters"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-henna px-7 py-3.5 font-utility text-[12px] uppercase tracking-wider text-ivory transition hover:bg-henna-dark disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-charcoal/60">
          Already have an account?{" "}
          <Link to="/login" className="text-henna underline underline-offset-2">
            Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
