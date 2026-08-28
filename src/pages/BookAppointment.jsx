import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import api from "../lib/axios";
import { useAuth } from "../context/AuthContext";

const timeSlots = [
  "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM",
  "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM",
];

export default function BookAppointment() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [services, setServices] = useState([]);
  const [settings, setSettings] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    service: "",
    name: user?.name || "",
    phone: user?.phone || "",
    date: "",
    timeSlot: "",
    notes: "",
    isHomeService: false,
    homeServiceAddress: "",
  });

  useEffect(() => {
    api.get("/services").then(({ data }) => setServices(data.services));
    api.get("/settings").then(({ data }) => setSettings(data.settings)).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.service || !form.name || !form.phone || !form.date || !form.timeSlot) {
      toast.error("Please fill in all required fields");
      return;
    }
    if (form.isHomeService && !form.homeServiceAddress.trim()) {
      toast.error("Please provide the address for home service");
      return;
    }
    setSubmitting(true);
    try {
      await api.post("/appointments", form);
      toast.success("Appointment requested! We'll confirm it shortly.");
      navigate("/my-appointments");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not book appointment");
    } finally {
      setSubmitting(false);
    }
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 lg:px-10 lg:py-15">
       {/* Decorative background glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-gold-soft/30 blur-3xl" />
      <div className="text-center">
        <span className="font-utility text-xs uppercase tracking-widest text-henna">Reserve Your Slot</span>
        <h1 className="mt-3 font-display text-4xl text-charcoal sm:text-5xl">Book an Appointment</h1>
        <p className="mx-auto mt-4 max-w-md text-charcoal/60">
          Choose a service, pick a date and time — we'll confirm your appointment from our end.
        </p>
      </div>

      <motion.form
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        onSubmit={handleSubmit}
        className="mt-12 space-y-5 rounded-2xl border border-gold-line/40 bg-ivory p-8 shadow-sm"
      >
        <div>
          <label className="font-utility text-[11px] uppercase tracking-wider text-charcoal/60">Service *</label>
          <select
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-henna"
          >
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s._id} value={s._id}>
                {s.title} — ₹{s.price}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="font-utility text-[11px] uppercase tracking-wider text-charcoal/60">Your Name *</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-henna"
              placeholder="Full name"
            />
          </div>
          <div>
            <label className="font-utility text-[11px] uppercase tracking-wider text-charcoal/60">Phone *</label>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-henna"
              placeholder="+91 00000 00000"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="font-utility text-[11px] uppercase tracking-wider text-charcoal/60">Date *</label>
            <input
              type="date"
              min={today}
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-henna"
            />
          </div>
          <div>
            <label className="font-utility text-[11px] uppercase tracking-wider text-charcoal/60">Time Slot *</label>
            <select
              value={form.timeSlot}
              onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-henna"
            >
              <option value="">Select a time</option>
              {timeSlots.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="rounded-xl border border-gold-line/40 bg-cream/40 p-4">
          <label className="flex items-center gap-2.5 text-sm text-charcoal">
            <input
              type="checkbox"
              checked={form.isHomeService}
              onChange={(e) => setForm({ ...form, isHomeService: e.target.checked })}
              className="h-4 w-4 rounded accent-henna"
            />
            Home Service required?
          </label>
          <p className="mt-1.5 pl-6 text-xs text-charcoal/50">
            Our artist travels to you, charged at ₹{settings?.homeServicePricePerKm ?? 20}/km (added to the final bill).
          </p>

          {form.isHomeService && (
            <div className="mt-4 pl-6">
              <label className="font-utility text-[11px] uppercase tracking-wider text-charcoal/60">
                Your Address *
              </label>
              <textarea
                rows={2}
                value={form.homeServiceAddress}
                onChange={(e) => setForm({ ...form, homeServiceAddress: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-henna"
                placeholder="Full address for the artist to reach you"
              />
            </div>
          )}
        </div>

        <div>
          <label className="font-utility text-[11px] uppercase tracking-wider text-charcoal/60">Notes (optional)</label>
          <textarea
            rows={3}
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-henna"
            placeholder="Any design preferences, occasion details, etc."
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-full bg-henna px-7 py-3.5 font-utility text-[12px] uppercase tracking-wider text-ivory transition hover:bg-henna-dark disabled:opacity-60"
        >
          {submitting ? "Booking..." : "Confirm Appointment"}
        </button>
      </motion.form>
    </div>
  );
}
