// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import { HiOutlineSparkles, HiOutlineCalendarDays, HiOutlineAcademicCap, HiArrowUpRight } from "react-icons/hi2";
// import api, { imageUrl } from "../lib/axios";
// import PaisleyDivider from "../components/site/PaisleyDivider";
// import rightimage from "../assets/rightimage.png"
// const fadeUp = {
//   hidden: { opacity: 0, y: 28 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
// };

// export default function Home() {
//   const [about, setAbout] = useState(null);
//   const [services, setServices] = useState([]);
//   const [gallery, setGallery] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     Promise.allSettled([
//       api.get("/about").then(({ data }) => setAbout(data.about)),
//       api.get("/services").then(({ data }) => setServices(data.services.slice(0, 3))),
//       api.get("/gallery").then(({ data }) => setGallery(data.gallery ? data.gallery.slice(0, 6) : [])),
//     ]).finally(() => {
//       setLoading(false);
//     });
//   }, []);

//   return (
//     <div>
//       {/* HERO */}
//       <section className="relative overflow-hidden bg-gradient-to-b from-ivory to-cream/60">
//         <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-10 lg:py-28">
//           {/* Left: content */}
//           <motion.div initial="hidden" animate="show" variants={fadeUp}>
//             <span className="font-utility inline-flex items-center gap-2 rounded-full border border-gold-line bg-ivory/80 px-4 py-1.5 text-[11px] uppercase tracking-widest text-henna">
//               <HiOutlineSparkles className="h-3.5 w-3.5" />
//               Bridal Season Slots Open
//             </span>
//             <h1 className="mt-6 font-display text-4xl leading-[1.1] text-charcoal sm:text-5xl lg:text-6xl">
//               Where every line of henna <span className="italic text-henna">tells a story.</span>
//             </h1>
//             <p className="mt-6 max-w-md text-base leading-relaxed text-charcoal/70">
//               A boutique studio for bridal mehandi, fine nail art and artistry courses — crafted by hand,
//               designed for the moments you'll remember.
//             </p>
//             <div className="mt-9 flex flex-wrap gap-4">
//               <Link
//                 to="/book"
//                 className="rounded-full bg-henna px-7 py-3.5 font-utility text-[12px] uppercase tracking-wider text-ivory shadow-md transition hover:-translate-y-0.5 hover:bg-henna-dark"
//               >
//                 Book an Appointment
//               </Link>
//               <Link
//                 to="/gallery"
//                 className="rounded-full border border-charcoal/20 px-7 py-3.5 font-utility text-[12px] uppercase tracking-wider text-charcoal transition hover:-translate-y-0.5 hover:border-henna hover:text-henna"
//               >
//                 View Gallery
//               </Link>
//             </div>

//             <div className="mt-12 grid grid-cols-3 gap-6 border-t border-gold-line/40 pt-6">
//               <div>
//                 <p className="font-display text-3xl text-henna">{about?.happyClients || 500}+</p>
//                 <p className="font-utility mt-1 text-[11px] uppercase tracking-wider text-charcoal/60">Happy Clients</p>
//               </div>
//               <div>
//                 <p className="font-display text-3xl text-henna">{about?.yearsOfExperience || 5}+</p>
//                 <p className="font-utility mt-1 text-[11px] uppercase tracking-wider text-charcoal/60">Years</p>
//               </div>
//               <div>
//                 <p className="font-display text-3xl text-henna">{about?.artists || 4}</p>
//                 <p className="font-utility mt-1 text-[11px] uppercase tracking-wider text-charcoal/60">Artists</p>
//               </div>
//             </div>
//           </motion.div>

//           {/* Right: image with Skeleton Loader */}
//           {/* <motion.div
//             initial={{ opacity: 0, scale: 0.94 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.8, ease: "easeOut" }}
//             className="relative"
//           >
//             <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gold-soft/40 blur-2xl" />
//             <div className="overflow-hidden rounded-[2rem] border border-gold-line/50 shadow-2xl">
//               {loading ? (
//                 <div className="h-[420px] w-full animate-pulse bg-charcoal/10 sm:h-[520px]" />
//               ) : about?.image ? (
//                 <div className="animate-float">
//                   <img src={imageUrl(about.image)} alt="Mehandi artistry" className="h-[420px] w-full object-cover sm:h-[520px]" />
//                 </div>
//               ) : (
//                 <div className="flex h-[420px] w-full items-center justify-center bg-gradient-to-br from-henna/90 to-charcoal text-ivory/70 sm:h-[520px]">
//                   <p className="font-display px-8 text-center text-xl">Studio image — add via Admin &gt; About</p>
//                 </div>
//               )}
//             </div>
//             {!loading && (
//               <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-gold-line/60 bg-ivory px-6 py-4 shadow-xl sm:block">
//                 <p className="font-display text-lg text-henna">"Pure artistry, gentle hands."</p>
//                 <p className="font-utility mt-1 text-[10px] uppercase tracking-wider text-charcoal/50">— A recent bride</p>
//               </div>
//             )}
//           </motion.div>
//            */}

// <motion.div
//   initial={{ opacity: 0, scale: 0.94 }}
//   animate={{ opacity: 1, scale: 1 }}
//   transition={{ duration: 0.8, ease: "easeOut" }}
//   className="relative"
// >
//   <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gold-soft/40 blur-2xl" />
//   <div className="overflow-hidden rounded-[1.2rem] border border-gold-line/50 shadow-2xl">
//     <img
//       src={rightimage}
//       alt="Mehandi Artistry"
//       className="h-auto w-full block"
//     />
//   </div>
// </motion.div>

//         </div>
//       </section>

//       <PaisleyDivider className="py-3" />

//       {/* ABOUT teaser */}
//       <motion.section
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true, amount: 0.3 }}
//         variants={fadeUp}
//         className="mx-auto max-w-4xl px-6 py-15 text-center lg:px-10"
//       >
//         <h2 className="font-display text-3xl text-charcoal sm:text-4xl">{about?.heading || "Our Story"}</h2>
//         <p className="font-utility mt-2 text-xs uppercase tracking-widest text-henna">
//           {about?.subheading || "Crafted by hand, worn with pride"}
//         </p>
//         <p className="mx-auto mt-6 max-w-4xl text-[20px] leading-relaxed text-charcoal/70">
//           {about?.description ||
//             "We are a boutique studio bringing together traditional mehandi artistry and modern nail design."}
//         </p>
//         <Link
//           to="/about"
//           className="mt-8 inline-block font-utility text-[12px] uppercase tracking-wider text-henna underline decoration-gold-line decoration-2 underline-offset-4"
//         >
//           Read our full story →
//         </Link>
//       </motion.section>

//       {/* PREMIUM GALLERY GRID SECTION */}
//       <section className="bg-gradient-to-b from-ivory to-cream/30 py-20">
//         <div className="mx-auto max-w-7xl px-6 lg:px-10">
//           <div className="flex flex-col items-center text-center">
//             <span className="font-utility text-xs uppercase tracking-widest text-henna">
//               Portfolio Showcase
//             </span>
//             <h2 className="mt-3 font-display text-3xl text-charcoal sm:text-5xl">
//               Recent Artworks
//             </h2>
//             <div className="mt-3 h-0.5 w-12 bg-gold-line/80" />
//           </div>

//           {loading ? (
//             /* Gallery Skeleton Grid */
//             <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
//               {[...Array(6)].map((_, i) => (
//                 <div
//                   key={i}
//                   className={`h-80 sm:h-96 w-full animate-pulse rounded-3xl bg-charcoal/10 ${
//                     i % 2 === 1 ? "lg:translate-y-4" : ""
//                   }`}
//                 />
//               ))}
//             </div>
//           ) : gallery.length === 0 ? (
//             <p className="mt-14 text-center font-utility text-sm text-charcoal/50">
//               No photos added to gallery yet.
//             </p>
//           ) : (
//             <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
//               {gallery.map((item, i) => (
//                 <motion.div
//                   key={item._id || i}
//                   initial={{ opacity: 0, y: 30 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true, amount: 0.2 }}
//                   transition={{ duration: 0.6, delay: i * 0.1 }}
//                   className={`group relative overflow-hidden rounded-3xl border border-gold-line/40 bg-ivory shadow-md transition-all duration-500 hover:shadow-xl ${
//                     i % 2 === 1 ? "lg:translate-y-4" : ""
//                   }`}
//                 >
//                   <Link to="/gallery" className="relative block h-80 w-full overflow-hidden sm:h-96">
//                     {item.image ? (
//                       <img
//                         src={imageUrl(item.image)}
//                         alt={item.title || "Gallery Item"}
//                         loading="lazy"
//                         className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
//                       />
//                     ) : (
//                       <div className="flex h-full w-full items-center justify-center bg-cream/80 text-charcoal/40">
//                         <span className="font-display text-lg">{item.category}</span>
//                       </div>
//                     )}

//                     {/* Gradient Overlay */}
//                     <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

//                     {/* Hover Content details */}
//                     <div className="absolute inset-x-0 bottom-0 flex translate-y-4 items-end justify-between p-6 text-ivory opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
//                       <div>
//                         <span className="font-utility text-[10px] uppercase tracking-widest text-gold-soft">
//                           {item.category || "Mehandi"}
//                         </span>
//                         <h3 className="mt-0.5 font-display text-xl leading-tight text-ivory">
//                           {item.title || "Bridal Artistry"}
//                         </h3>
//                       </div>
//                       <div className="rounded-full border border-ivory/30 bg-ivory/20 p-2.5 text-ivory backdrop-blur-md">
//                         <HiArrowUpRight className="h-4 w-4" />
//                       </div>
//                     </div>
//                   </Link>
//                 </motion.div>
//               ))}
//             </div>
//           )}

//           <div className="mt-16 text-center">
//             <Link
//               to="/gallery"
//               className="inline-flex items-center gap-2 rounded-full border border-henna px-8 py-3.5 font-utility text-[11px] uppercase tracking-widest text-henna shadow-sm transition duration-300 hover:bg-henna hover:text-ivory hover:shadow-md"
//             >
//               <span>Explore Entire Gallery</span>
//               <HiArrowUpRight className="h-4 w-4" />
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* SERVICES teaser */}
//       <section className="bg-charcoal py-20 text-ivory">
//         <div className="mx-auto max-w-7xl px-6 lg:px-10">
//           <div className="flex flex-col items-center text-center">
//             <span className="font-utility text-xs uppercase tracking-widest text-gold-soft">What we offer</span>
//             <h2 className="mt-3 font-display text-3xl sm:text-4xl">Signature Services</h2>
//           </div>
//           <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//             {loading ? (
//               [...Array(3)].map((_, i) => (
//                 <div key={i} className="h-48 w-full animate-pulse rounded-2xl bg-ivory/10" />
//               ))
//             ) : services.length === 0 ? (
//               <p className="col-span-full text-center text-ivory/50">Services will appear here once added from Admin.</p>
//             ) : (
//               services.map((s, i) => (
//                 <motion.div
//                   key={s._id}
//                   initial="hidden"
//                   whileInView="show"
//                   viewport={{ once: true, amount: 0.3 }}
//                   variants={fadeUp}
//                   transition={{ delay: i * 0.1 }}
//                   className="group rounded-2xl border border-ivory/10 bg-ivory/5 p-7 transition hover:border-gold/50 hover:bg-ivory/10"
//                 >
//                   <span className="font-utility text-[11px] uppercase tracking-widest text-gold-soft">{s.category}</span>
//                   <h3 className="mt-3 font-display text-xl text-ivory">{s.title}</h3>
//                   <p className="mt-2 line-clamp-2 text-sm text-ivory/60">{s.description}</p>
//                   <p className="mt-4 font-display text-2xl text-gold-soft">₹{s.price}</p>
//                 </motion.div>
//               ))
//             )}
//           </div>
//           <div className="mt-12 text-center">
//             <Link
//               to="/services"
//               className="rounded-full border border-gold/40 px-7 py-3 font-utility text-[12px] uppercase tracking-wider text-gold-soft transition hover:bg-gold hover:text-charcoal"
//             >
//               View All Services
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* Why us strip */}
//       <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
//   <div className="grid gap-8 sm:grid-cols-3">
//     {[
//       { Icon: HiOutlineSparkles, title: "Hand-crafted detail", desc: "Every design paced for precision, never rushed." },
//       { Icon: HiOutlineCalendarDays, title: "Easy online booking", desc: "Reserve your slot in minutes, manage it anytime." },
//       { Icon: HiOutlineAcademicCap, title: "Learn the craft", desc: "Courses for aspiring artists, beginner to advanced." },
//     ].map(({ Icon, title, desc }, i) => (
//       <motion.div
//         key={title}
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true, amount: 0.4 }}
//         variants={fadeUp}
//         transition={{ delay: i * 0.1 }}
//         className="group relative overflow-hidden rounded-3xl border border-gold-line/30 bg-gradient-to-b from-ivory to-cream/40 p-8 text-center shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-line hover:shadow-xl hover:shadow-henna/5"
//       >
//         {/* Subtle Top Accent Bar */}
//         <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-henna/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

//         {/* Floating Icon Container */}
//         <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-henna/20 bg-henna/10 text-henna shadow-inner transition-all duration-500 group-hover:scale-110 group-hover:border-henna group-hover:bg-henna group-hover:text-ivory group-hover:shadow-md">
//           <Icon className="h-7 w-7 transition-transform duration-500 group-hover:rotate-6" />
//         </div>

//         {/* Text Details */}
//         <h3 className="mt-6 font-display text-xl tracking-tight text-charcoal transition-colors duration-300 group-hover:text-henna">
//           {title}
//         </h3>
//         <p className="mt-2.5 text-sm leading-relaxed text-charcoal/65">
//           {desc}
//         </p>
//       </motion.div>
//     ))}
//   </div>
// </section>
//     </div>
//   );
// }





import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HiOutlineSparkles,
  HiOutlineCalendarDays,
  HiOutlineAcademicCap,
  HiArrowUpRight,
} from "react-icons/hi2";
import api, { imageUrl } from "../lib/axios";
import PaisleyDivider from "../components/site/PaisleyDivider";
import rightimage from "../assets/rightimage.png";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Home() {
  const [about, setAbout] = useState(null);
  const [services, setServices] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    Promise.allSettled([
      api.get("/about").then(({ data }) => setAbout(data.about)),
      api
        .get("/services")
        .then(({ data }) => setServices(data.services.slice(0, 6))),
      api
        .get("/gallery")
        .then(({ data }) =>
          setGallery(data.gallery ? data.gallery.slice(0, 6) : []),
        ),
    ]).finally(() => {
      setLoading(false);
    });
  }, []);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-ivory to-cream/60">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-10 lg:py-28">
          {/* Left: content */}
          <motion.div initial="hidden" animate="show" variants={fadeUp}>
            <span className="font-utility inline-flex items-center gap-2 rounded-full border border-gold-line bg-ivory/80 px-4 py-1.5 text-[11px] uppercase tracking-widest text-henna">
              <HiOutlineSparkles className="h-3.5 w-3.5" />
              Bridal Season Slots Open
            </span>
            <h1 className="mt-6 font-display text-4xl leading-[1.1] text-charcoal sm:text-5xl lg:text-6xl">
              Where every line of henna{" "}
              <span className="italic text-henna">tells a story.</span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-charcoal/70">
              A boutique studio for bridal mehandi, fine nail art and artistry
              courses — crafted by hand, designed for the moments you'll
              remember.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/book"
                className="rounded-full bg-henna px-7 py-3.5 font-utility text-[12px] uppercase tracking-wider text-ivory shadow-md transition hover:-translate-y-0.5 hover:bg-henna-dark"
              >
                Book an Appointment
              </Link>
              <Link
                to="/gallery"
                className="rounded-full border border-charcoal/20 px-7 py-3.5 font-utility text-[12px] uppercase tracking-wider text-charcoal transition hover:-translate-y-0.5 hover:border-henna hover:text-henna"
              >
                View Gallery
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-gold-line/40 pt-6">
              <div>
                <p className="font-display text-3xl text-henna">
                  {about?.happyClients || 500}+
                </p>
                <p className="font-utility mt-1 text-[11px] uppercase tracking-wider text-charcoal/60">
                  Happy Clients
                </p>
              </div>
              <div>
                <p className="font-display text-3xl text-henna">
                  {about?.yearsOfExperience || 5}+
                </p>
                <p className="font-utility mt-1 text-[11px] uppercase tracking-wider text-charcoal/60">
                  Years
                </p>
              </div>
              <div>
                <p className="font-display text-3xl text-henna">
                  {about?.artists || 4}
                </p>
                <p className="font-utility mt-1 text-[11px] uppercase tracking-wider text-charcoal/60">
                  Artists
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gold-soft/40 blur-2xl" />
            <div className="overflow-hidden rounded-[1.2rem] border border-gold-line/50 shadow-2xl">
              <img
                src={rightimage}
                alt="Mehandi Artistry"
                className="h-auto w-full block"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <PaisleyDivider className="py-3" />

      {/* ABOUT teaser */}
      <motion.section
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
        className="mx-auto max-w-4xl px-6 py-15 text-center lg:px-10"
      >
        <h2 className="font-display text-3xl text-charcoal sm:text-4xl">
          {about?.heading || "Our Story"}
        </h2>
        <p className="font-utility mt-2 text-xs uppercase tracking-widest text-henna">
          {about?.subheading || "Crafted by hand, worn with pride"}
        </p>
      <p 
  className="mx-auto mt-6 max-w-4xl text-[20px] leading-relaxed text-charcoal/70"
  dangerouslySetInnerHTML={{
    __html: about?.description || "We are a boutique studio bringing together traditional mehandi artistry and modern nail design."
  }}
/>
        <Link
          to="/about"
          className="mt-8 inline-block font-utility text-[12px] uppercase tracking-wider text-henna underline decoration-gold-line decoration-2 underline-offset-4"
        >
          Read our full story →
        </Link>
      </motion.section>

      {/* PREMIUM GALLERY GRID SECTION */}
      <section className="bg-gradient-to-b from-ivory to-cream/30 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col items-center text-center">
            <span className="font-utility text-xs uppercase tracking-widest text-henna">
              Portfolio Showcase
            </span>
            <h2 className="mt-3 font-display text-3xl text-charcoal sm:text-5xl">
              Recent Artworks
            </h2>
            <div className="mt-3 h-0.5 w-12 bg-gold-line/80" />
          </div>

          {loading ? (
            /* Gallery Skeleton Grid */
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className={`h-80 sm:h-96 w-full animate-pulse rounded-3xl bg-charcoal/10 ${
                    i % 2 === 1 ? "lg:translate-y-4" : ""
                  }`}
                />
              ))}
            </div>
          ) : gallery.length === 0 ? (
            <p className="mt-14 text-center font-utility text-sm text-charcoal/50">
              No photos added to gallery yet.
            </p>
          ) : (
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((item, i) => (
                <motion.div
                  key={item._id || i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className={`group relative overflow-hidden rounded-3xl border border-gold-line/40 bg-ivory shadow-md transition-all duration-500 hover:shadow-xl ${
                    i % 2 === 1 ? "lg:translate-y-4" : ""
                  }`}
                >
                  <Link
                    to="/gallery"
                    className="relative block h-80 w-full overflow-hidden sm:h-96"
                  >
                    {item.image ? (
                      <img
                        src={imageUrl(item.image)}
                        alt={item.title || "Gallery Item"}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-cream/80 text-charcoal/40">
                        <span className="font-display text-lg">
                          {item.category}
                        </span>
                      </div>
                    )}

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    {/* Hover Content details */}
                    <div className="absolute inset-x-0 bottom-0 flex translate-y-4 items-end justify-between p-6 text-ivory opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <div>
                        <span className="font-utility text-[10px] uppercase tracking-widest text-gold-soft">
                          {item.category || "Mehandi"}
                        </span>
                        <h3 className="mt-0.5 font-display text-xl leading-tight text-ivory">
                          {item.title || "Bridal Artistry"}
                        </h3>
                      </div>
                      <div className="rounded-full border border-ivory/30 bg-ivory/20 p-2.5 text-ivory backdrop-blur-md">
                        <HiArrowUpRight className="h-4 w-4" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}

          <div className="mt-16 text-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-henna px-8 py-3.5 font-utility text-[11px] uppercase tracking-widest text-henna shadow-sm transition duration-300 hover:bg-henna hover:text-ivory hover:shadow-md"
            >
              <span>Explore Entire Gallery</span>
              <HiArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES TEASER WITH CONTINUOUS HORIZONTAL SCROLL & IMAGE COVER */}
      <section className="bg-charcoal py-20 text-ivory overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col items-center text-center">
            <span className="font-utility text-xs uppercase tracking-widest text-gold-soft">
              What we offer
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">
              Signature Services
            </h2>
          </div>

          <div className="mt-12">
            {loading ? (
              /* Services Skeleton Grid */
              <div className="flex gap-6 overflow-hidden">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="h-80 w-72 shrink-0 animate-pulse rounded-2xl bg-ivory/10"
                  />
                ))}
              </div>
            ) : services.length === 0 ? (
              <p className="text-center text-ivory/50">
                Services will appear here once added from Admin.
              </p>
            ) : (
              /* Marquee Track */
              <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                <motion.div
                  className="flex w-max gap-6"
                  animate={{ x: ["0%", "-50%"] }}
                  transition={{
                    ease: "linear",
                    duration: services.length * 5,
                    repeat: Infinity,
                  }}
                >
                  {[...services, ...services].map((s, i) => (
                    <div
                      key={`${s._id}-${i}`}
                      onClick={() => navigate("/services")}
                      className="group relative h-96 w-72 shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-ivory/10 bg-ivory/5 transition-all duration-300 hover:border-gold-soft/50 hover:shadow-2xl"
                    >
                      {/* Background Image */}
                      {s.image ? (
                        <img
                          src={imageUrl(s.image)}
                          alt={s.title}
                          className="absolute inset-0 h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-charcoal-soft/80" />
                      )}

                      {/* Dark Overlay for Text Visibility */}
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />

                      {/* Card Info */}
                      <div className="relative z-10 flex h-full flex-col justify-between p-6">
                        <div>
                          <span className="inline-block rounded-full border border-gold-soft/30 bg-charcoal/60 px-3 py-1 font-utility text-[10px] uppercase tracking-widest text-gold-soft backdrop-blur-md">
                            {s.category}
                          </span>
                        </div>

                        <div>
                          <h3 className="font-display text-xl font-semibold text-ivory drop-shadow-sm">
                            {s.title}
                          </h3>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ivory/70">
                            {s.description}
                          </p>
                          <div className="mt-3 flex items-center justify-between border-t border-ivory/10 pt-3">
                            <span className="font-display text-2xl font-bold text-gold-soft">
                              ₹{s.price}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </div>
            )}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="rounded-full border border-gold/40 px-7 py-3 font-utility text-[12px] uppercase tracking-wider text-gold-soft transition hover:bg-gold hover:text-charcoal"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Why us strip */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-8 sm:grid-cols-3">
          {[
            {
              Icon: HiOutlineSparkles,
              title: "Hand-crafted detail",
              desc: "Every design paced for precision, never rushed.",
            },
            {
              Icon: HiOutlineCalendarDays,
              title: "Easy online booking",
              desc: "Reserve your slot in minutes, manage it anytime.",
            },
            {
              Icon: HiOutlineAcademicCap,
              title: "Learn the craft",
              desc: "Courses for aspiring artists, beginner to advanced.",
            },
          ].map(({ Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              variants={fadeUp}
              transition={{ delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-3xl border border-gold-line/30 bg-gradient-to-b from-ivory to-cream/40 p-8 text-center shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-line hover:shadow-xl hover:shadow-henna/5"
            >
              {/* Subtle Top Accent Bar */}
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-henna/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Floating Icon Container */}
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-henna/20 bg-henna/10 text-henna shadow-inner transition-all duration-500 group-hover:scale-110 group-hover:border-henna group-hover:bg-henna group-hover:text-ivory group-hover:shadow-md">
                <Icon className="h-7 w-7 transition-transform duration-500 group-hover:rotate-6" />
              </div>

              {/* Text Details */}
              <h3 className="mt-6 font-display text-xl tracking-tight text-charcoal transition-colors duration-300 group-hover:text-henna">
                {title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-charcoal/65">
                {desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
