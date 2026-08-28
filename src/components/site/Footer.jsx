import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaWhatsapp, FaYoutube, FaPinterestP } from "react-icons/fa";
import api from "../../lib/axios";

const socialIcons = [
  { key: "instagram", Icon: FaInstagram, label: "Instagram" },
  { key: "facebook", Icon: FaFacebookF, label: "Facebook" },
  { key: "whatsapp", Icon: FaWhatsapp, label: "WhatsApp" },
  { key: "youtube", Icon: FaYoutube, label: "YouTube" },
  { key: "pinterest", Icon: FaPinterestP, label: "Pinterest" },
];

export default function Footer() {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    api
      .get("/settings")
      .then(({ data }) => setSettings(data.settings))
      .catch(() => {});
  }, []);

  return (
    <footer className="border-t border-gold-line/40 bg-charcoal text-ivory/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-display text-2xl font-semibold text-gold-soft">Mayuri Artistry</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/60">
            {settings?.tagline || "Luxury Mehandi & Nail Art Studio"} — where tradition meets fine detail, appointment by appointment.
          </p>
        </div>

        <div>
          <h4 className="font-utility text-xs uppercase tracking-wider text-gold-soft">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ["About", "/about"],
              ["Services", "/services"],
              ["Gallery", "/gallery"],
              ["Courses", "/courses"],
              ["Reviews", "/reviews"],
              ["Contact", "/contact"],
            ].map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="text-ivory/60 transition hover:text-gold-soft">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-utility text-xs uppercase tracking-wider text-gold-soft">Get in touch</h4>
          <ul className="mt-4 space-y-2 text-sm text-ivory/60">
            <li>{settings?.email || "hello@hennaandhue.com"}</li>
            <li>{settings?.phone || "+91 98765 43210"}</li>
            <li>{settings?.address || "Koregaon Park, Pune, Maharashtra"}</li>
          </ul>
        </div>

        <div>
          <h4 className="font-utility text-xs uppercase tracking-wider text-gold-soft">Follow along</h4>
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
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-line/40 text-ivory/80 transition hover:border-gold hover:bg-gold hover:text-charcoal"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            {!settings && (
              <p className="text-sm text-ivory/40">Social links will appear once configured in Admin &gt; Settings.</p>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-gold-line/20 py-6 text-center font-utility text-[11px] uppercase tracking-wider text-ivory/40">
        © {new Date().getFullYear()} {settings?.siteName || "Henna & Hue"}. All rights reserved.
      </div>
    </footer>
  );
}
