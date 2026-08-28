import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineSparkles,
  HiOutlineTrophy,
  HiOutlineCheckCircle,
  HiOutlineHeart,
  HiOutlineShieldCheck,
} from "react-icons/hi2";
import api, { imageUrl } from "../lib/axios";
import PaisleyDivider from "../components/site/PaisleyDivider";

export default function About() {
  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/about")
      .then(({ data }) => setAbout(data.about))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const highlights = [
    {
      title: "100% Organic Henna",
      desc: "Chemical-free natural cones for deep, rich dark stains.",
    },
    {
      title: "Sterilized Equipment",
      desc: "Strict hygiene and sanitized tools for safe nail extension art.",
    },
    {
      title: "Customized Themes",
      desc: "Tailored bridal and festive motifs suited to your unique style.",
    },
    {
      title: "Festive Perfection",
      desc: "Expertise in long-lasting waterproof art for Garba & celebrations.",
    },
  ];

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-ivory via-cream/20 to-ivory py-15 lg:py-15">
       {/* Decorative background glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-gold-soft/30 blur-3xl" />
      {/* Background Decorative Blur */}
      <div className="pointer-events-none absolute -left-20 top-20 h-96 w-96 rounded-full bg-gold-soft/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-2/3 h-96 w-96 rounded-full bg-henna/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-utility text-xs uppercase tracking-widest text-henna">
            Where Art Meets Beauty
          </span>

          <h1 className="mt-4 font-display text-4xl text-charcoal sm:text-5xl lg:text-6xl">
            {about?.heading || "Our Story"}
          </h1>
          <p className="mt-3 font-display text-lg italic text-charcoal/70 sm:text-xl">
            "{about?.subheading || "Crafted by hand, worn with pride"}"
          </p>
        </div>

        {/* Hero Section: Image + Main Story */}
        <div className="mt-16 grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Expanded Image Container with Floating Garba Winner Badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="relative lg:col-span-6"
          >
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gold-soft/30 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2.5rem] border border-gold-line/60 bg-ivory shadow-2xl">
              {loading ? (
                <div className="h-[520px] w-full animate-pulse bg-charcoal/10 lg:h-[620px]" />
              ) : about?.image ? (
                <img
                  src={imageUrl(about.image)}
                  alt="Studio and Artistry"
                  className="h-[520px] w-full object-cover transition-transform duration-700 hover:scale-105 lg:h-[650px]"
                />
              ) : (
                <div className="flex h-[520px] w-full flex-col items-center justify-center bg-gradient-to-br from-henna/90 via-charcoal to-charcoal p-8 text-ivory/80 lg:h-[620px]">
                  <HiOutlineHeart className="h-16 w-16 text-gold-soft/60" />
                  <p className="mt-4 font-display text-center text-xl">
                    Add a studio image via Admin &gt; About
                  </p>
                </div>
              )}

              {/* Floating Achievement Badge */}
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-ivory/40 bg-ivory/90 p-4 shadow-xl backdrop-blur-md sm:left-6 sm:right-auto sm:max-w-xs">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-henna text-ivory shadow-md">
                    <HiOutlineTrophy className="h-6 w-6 text-gold-soft" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-semibold text-charcoal">
                      4-Time Garba Champion
                    </p>
                    <p className="font-utility text-[10px] uppercase tracking-wider text-henna">
                      Authentic Cultural Flair
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Description & Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <h2 className="font-display text-2xl text-charcoal sm:text-3xl">
              Passion, Tradition & Modern Couture
            </h2>

            {about?.description ? (
  <div
    className="prose prose-neutral dark:prose-invert mt-6 max-w-none text-base leading-relaxed text-charcoal/75 sm:text-lg [&_ol]:list-decimal [&_ol]:pl-5 [&_strong]:font-semibold [&_strong]:text-charcoal [&_ul]:list-disc [&_ul]:pl-5"
    dangerouslySetInnerHTML={{ __html: about.description }}
  />
) : (
  <p className="mt-6 text-base leading-relaxed text-charcoal/75 sm:text-lg">
    At Mayuri Mehendi & Nail Art, beauty is an art form driven by passion and celebration. Backed by 4+ years of expertise and over 100+ happy clients, our studio brings a seamless blend of traditional henna motifs and modern nail extensions. Every design is customized with precision to make your special moments truly unforgettable.
  </p>
)}

            {/* Stats Counter Bar */}
            <div className="mt-10 grid grid-cols-3 gap-4 rounded-3xl border border-gold-line/40 bg-ivory/80 p-6 shadow-sm backdrop-blur-sm">
              <div className="text-center">
                <p className="font-display text-3xl text-henna sm:text-4xl">
                  {about?.yearsOfExperience || 4}+
                </p>
                <p className="font-utility mt-1 text-[10px] uppercase tracking-wider text-charcoal/60 sm:text-[11px]">
                  Years Experience
                </p>
              </div>
              <div className="text-center border-x border-gold-line/30 px-2">
                <p className="font-display text-3xl text-henna sm:text-4xl">
                  {about?.happyClients || 100}+
                </p>
                <p className="font-utility mt-1 text-[10px] uppercase tracking-wider text-charcoal/60 sm:text-[11px]">
                  Happy Clients
                </p>
              </div>
              <div className="text-center">
                <p className="font-display text-3xl text-henna sm:text-4xl">
                  {about?.artists || 4}
                </p>
                <p className="font-utility mt-1 text-[10px] uppercase tracking-wider text-charcoal/60 sm:text-[11px]">
                  Resident Artists
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Highlights Grid */}
        <div className="mt-20">
          <div className="text-center">
            <span className="font-utility text-xs uppercase tracking-widest text-henna">
              Why Choose Us
            </span>
            <h2 className="mt-2 font-display text-3xl text-charcoal">
              Crafted with Perfection
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group flex flex-col items-center text-center rounded-3xl border border-gold-line/40 bg-ivory p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gold-line hover:shadow-xl"
              >
                {/* Icon (Centered) */}
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-henna/10 text-henna transition duration-300 group-hover:bg-henna group-hover:text-ivory">
                  <HiOutlineCheckCircle className="h-6 w-6" />
                </div>

                {/* Title (Centered) */}
                <h3 className="mt-4 font-display text-lg text-charcoal">
                  {item.title}
                </h3>

                {/* Description (Centered) */}
                <p className="mt-2 text-xs leading-relaxed text-charcoal/65">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <PaisleyDivider className="my-20" />

        {/* Our Promise Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-gold-line/50 bg-gradient-to-br from-ivory via-cream/40 to-ivory p-8 text-center shadow-lg sm:p-12"
        >
          <HiOutlineShieldCheck className="mx-auto h-12 w-12 text-henna/80" />
          <h2 className="mt-3 font-display text-3xl text-charcoal">
            Our Promise
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-charcoal/75 sm:text-lg">
            We promise to deliver beautiful, hygienic, creative, and
            personalized Mehendi & Nail Art services with attention to every
            fine line. From your special wedding day to festive Garba nights and
            everyday elegance, we are committed to making every experience
            memorable.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
