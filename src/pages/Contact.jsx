import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FaInstagram, FaFacebookF, FaWhatsapp, FaYoutube, FaPinterestP } from "react-icons/fa";
import { HiOutlineMapPin, HiOutlinePhone, HiOutlineEnvelope } from "react-icons/hi2";
import api from "../lib/axios";

const LATITUDE = 21.171341;  
const LONGITUDE = 79.128215; 
const socialIcons = [
  { key: "instagram", Icon: FaInstagram, label: "Instagram" },
  { key: "facebook", Icon: FaFacebookF, label: "Facebook" },
  { key: "whatsapp", Icon: FaWhatsapp, label: "WhatsApp" },
  { key: "youtube", Icon: FaYoutube, label: "YouTube" },
  { key: "pinterest", Icon: FaPinterestP, label: "Pinterest" },
];

export default function Contact() {
  const [settings, setSettings] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.get("/settings").then(({ data }) => setSettings(data.settings)).catch(() => {});
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in name, email and message");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      toast.success("Thanks! We'll get back to you shortly.");
      setForm({ name: "", email: "", phone: "", message: "" });
      setSubmitting(false);
    }, 700);
  };

  // Google Maps navigation & location links
  const mapEmbedUrl = `https://maps.google.com/maps?q=${LATITUDE},${LONGITUDE}&z=15&output=embed`;
  const navigationUrl = `https://www.google.com/maps/dir/?api=1&destination=${LATITUDE},${LONGITUDE}`;

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-15">
       {/* Decorative background glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-gold-soft/30 blur-3xl" />
      <div className="text-center">
        <span className="font-utility text-xs uppercase tracking-widest text-henna">Get In Touch</span>
        <h1 className="mt-3 font-display text-4xl text-charcoal sm:text-5xl">Contact Us</h1>
        <p className="mx-auto mt-4 max-w-xl text-charcoal/60">
          Questions about a service, a course, or a custom bridal package? Send us a note.
        </p>
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-5">
        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-gold-line/40 bg-ivory p-8 shadow-sm lg:col-span-3"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="font-utility text-[11px] uppercase tracking-wider text-charcoal/60">Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-henna"
                placeholder="Your full name"
              />
            </div>
            <div>
              <label className="font-utility text-[11px] uppercase tracking-wider text-charcoal/60">Phone</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-henna"
                placeholder="+91 00000 00000"
              />
            </div>
          </div>
          <div>
            <label className="font-utility text-[11px] uppercase tracking-wider text-charcoal/60">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-henna"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="font-utility text-[11px] uppercase tracking-wider text-charcoal/60">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={5}
              className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-henna"
              placeholder="Tell us about the occasion, date and design ideas..."
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-henna px-7 py-3.5 font-utility text-[12px] uppercase tracking-wider text-ivory transition hover:bg-henna-dark disabled:opacity-60"
          >
            {submitting ? "Sending..." : "Send Message"}
          </button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-2xl border border-gold-line/40 bg-charcoal p-8 text-ivory lg:col-span-2"
        >
          <h3 className="font-display text-xl text-gold-soft">Studio Details</h3>
          <ul className="mt-6 space-y-5 text-sm">
            <li className="flex items-start gap-3">
              <HiOutlineMapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <span className="text-ivory/70">{settings?.address || "Koregaon Park, Pune, Maharashtra"}</span>
            </li>
            <li className="flex items-start gap-3">
              <HiOutlinePhone className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <span className="text-ivory/70">{settings?.phone || "+91 98765 43210"}</span>
            </li>
            <li className="flex items-start gap-3">
              <HiOutlineEnvelope className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <span className="text-ivory/70">{settings?.email || "hello@hennaandhue.com"}</span>
            </li>
          </ul>

        

          <h3 className="mt-8 font-display text-xl text-gold-soft">Follow Along</h3>
          <div className="mt-4 flex flex-wrap gap-3">
            {socialIcons
              .filter((s) => settings?.[s.key])
              .map(({ key, Icon, label }) => (
                <a
                  key={key}
                  href={settings[key]}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-line/40 transition hover:border-gold hover:bg-gold hover:text-charcoal"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            {!settings && <p className="text-sm text-ivory/40">Social links appear once set in Admin &gt; Settings.</p>}
          </div>


  {/* 🗺️ MINI MAP DISPLAY & NAVIGATION */}
          <div className="mt-6">
            <div className="group relative h-40 w-full overflow-hidden rounded-xl border border-gold-line/30">
              <iframe
                title="Studio Location"
                src={mapEmbedUrl}
                className="h-full w-full border-0 grayscale hover:grayscale-0 transition duration-300 pointer-events-none"
                loading="lazy"
              />
              <a
                href={navigationUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="absolute inset-0 flex items-center justify-center bg-charcoal/40 opacity-0 transition group-hover:opacity-100"
              >
                <span className="rounded-full bg-gold px-4 py-2 font-utility text-xs uppercase tracking-wider text-charcoal font-semibold shadow-md">
                  Get Directions / Routes
                </span>
              </a>
            </div>
            <a
              href={navigationUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-utility text-gold-soft hover:underline"
            >
              <HiOutlineMapPin className="h-4 w-4" />
              Open in Google Maps for Navigation
            </a>
          </div>

        </motion.div>
      </div>
    </div>
  );
}