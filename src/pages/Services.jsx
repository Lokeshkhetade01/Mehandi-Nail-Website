// import { useEffect, useMemo, useState } from "react";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import { HiSparkles } from "react-icons/hi2";
// import api, { imageUrl } from "../lib/axios";

// const categories = ["All", "Mehandi", "Nail Art", "Bridal", "Party", "Other"];

// export default function Services() {
//   const [services, setServices] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [active, setActive] = useState("All");

//   useEffect(() => {
//     api
//       .get("/services")
//       .then(({ data }) => setServices(data.services || []))
//       .catch(() => setServices([]))
//       .finally(() => setLoading(false));
//   }, []);

//   const filtered = useMemo(
//     () => (active === "All" ? services : services.filter((s) => s.category === active)),
//     [services, active]
//   );

//   return (
//     <div className="relative overflow-hidden bg-gradient-to-b from-ivory via-cream/30 to-ivory py-16 lg:py-15">
//       {/* Decorative background glow */}
//       <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-gold-soft/30 blur-3xl" />

//       <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
//         {/* Header Section */}
//         <div className="mx-auto max-w-2xl text-center">
//           <span className="font-utility text-xs uppercase tracking-widest text-henna">Menu</span>
//           <h1 className="mt-4 font-display text-4xl text-charcoal sm:text-5xl lg:text-6xl">
//             Our Services
//           </h1>
//           <p className="mt-4 text-base leading-relaxed text-charcoal/70">
//             Every service is priced transparently and booked at your convenience — from a quick party mehandi to a
//             full bridal sitting.
//           </p>
//         </div>

//         {/* Category Filters */}
//         <div className="mt-10 flex flex-wrap justify-center gap-2.5">
//           {categories.map((c) => (
//             <button
//               key={c}
//               onClick={() => setActive(c)}
//               className={`cursor-pointer rounded-full border px-5 py-2 font-utility text-[11px] uppercase tracking-wider transition-all duration-300 ${
//                 active === c
//                   ? "border-henna bg-henna text-ivory shadow-sm"
//                   : "border-charcoal/15 bg-ivory/50 text-charcoal/60 hover:border-henna hover:text-henna"
//               }`}
//             >
//               {c}
//             </button>
//           ))}
//         </div>

//         {/* Loading Skeleton */}
//         {loading ? (
//           <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
//             {[...Array(6)].map((_, i) => (
//               <div
//                 key={i}
//                 className="overflow-hidden rounded-3xl border border-gold-line/30 bg-ivory/80 shadow-sm"
//               >
//                 {/* Image Skeleton */}
//                 <div className="h-56 w-full animate-pulse bg-charcoal/10" />
//                 {/* Content Skeleton */}
//                 <div className="p-6 space-y-4">
//                   <div className="h-3 w-16 animate-pulse rounded-md bg-charcoal/10" />
//                   <div className="h-6 w-3/4 animate-pulse rounded-md bg-charcoal/10" />
//                   <div className="space-y-2">
//                     <div className="h-4 w-full animate-pulse rounded-md bg-charcoal/10" />
//                     <div className="h-4 w-4/5 animate-pulse rounded-md bg-charcoal/10" />
//                   </div>
//                   <div className="flex items-center justify-between border-t border-gold-line/20 pt-4">
//                     <div className="space-y-1">
//                       <div className="h-6 w-16 animate-pulse rounded-md bg-charcoal/10" />
//                       <div className="h-3 w-12 animate-pulse rounded-md bg-charcoal/10" />
//                     </div>
//                     <div className="h-9 w-20 animate-pulse rounded-full bg-charcoal/10" />
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : filtered.length === 0 ? (
//           /* Empty State */
//           <div className="mx-auto mt-16 max-w-md rounded-3xl border border-dashed border-gold-line p-10 text-center bg-ivory/50 backdrop-blur-sm">
//             <HiSparkles className="mx-auto h-12 w-12 text-henna/40" />
//             <p className="mt-4 font-display text-xl text-charcoal">No Services Found</p>
//             <p className="mt-2 text-sm text-charcoal/60">
//               No services are available under the "{active}" category at the moment.
//             </p>
//           </div>
//         ) : (
//           /* Services Grid */
//           <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
//             {filtered.map((s, i) => (
//               <motion.div
//                 key={s._id || i}
//                 initial={{ opacity: 0, y: 24 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true, amount: 0.2 }}
//                 transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
//                 className="group relative flex flex-col overflow-hidden rounded-3xl border border-gold-line/40 bg-ivory shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-line hover:shadow-xl"
//               >
//                 {/* Service Image */}
//                 <div className="h-56 w-full overflow-hidden bg-cream shrink-0">
//                   {s.image ? (
//                     <img
//                       src={imageUrl(s.image)}
//                       alt={s.title}
//                       className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//                     />
//                   ) : (
//                     <div className="flex h-full items-center justify-center bg-gradient-to-br from-cream to-gold-soft/40 text-charcoal/40">
//                       <span className="font-display text-lg">{s.category}</span>
//                     </div>
//                   )}
//                 </div>

//                 {/* Content Area */}
//                 <div className="flex flex-1 flex-col p-6">
//                   <span className="font-utility text-[10px] uppercase tracking-widest text-henna">
//                     {s.category}
//                   </span>
//                   <h3 className="mt-2 font-display text-xl text-charcoal sm:text-2xl">{s.title}</h3>
//                   <p className="mt-2 flex-1 font-sans text-sm leading-relaxed text-charcoal/70 line-clamp-2">
//                     {s.description}
//                   </p>

//                   {/* Price & Action */}
//                   <div className="mt-6 flex items-center justify-between border-t border-gold-line/30 pt-4">
//                     <div>
//                       <p className="font-display text-2xl text-henna">₹{s.price}</p>
//                       {s.duration && (
//                         <p className="font-utility text-[10px] uppercase tracking-wider text-charcoal/50">
//                           {s.duration}
//                         </p>
//                       )}
//                     </div>
//                     <Link
//                       to="/book"
//                       className="rounded-full bg-charcoal px-5 py-2.5 font-utility text-[11px] font-medium uppercase tracking-wider text-ivory shadow-sm transition-all duration-300 hover:bg-henna hover:shadow-md"
//                     >
//                       Book
//                     </Link>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }






import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiSparkles } from "react-icons/hi2";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import api, { imageUrl } from "../lib/axios";

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  // Pagination states
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalEntries, setTotalEntries] = useState(0);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    const queryParams = new URLSearchParams({
      page: page,
      pageSize: 6, // 6 items per page
    });

    api
      .get(`/services?${queryParams.toString()}`)
      .then(({ data }) => {
        if (isMounted) {
          if (data && Array.isArray(data.services)) {
            setServices(data.services);
            setTotalPages(data.totalPages || 1);
            setTotalEntries(data.totalEntries || data.services.length);
          } else if (Array.isArray(data)) {
            // Fallback for simple array response
            setServices(data.slice(0, 6));
            setTotalPages(Math.ceil(data.length / 6) || 1);
            setTotalEntries(data.length);
          }
        }
      })
      .catch((err) => {
        console.error("Failed to load services:", err);
        if (isMounted) setServices([]);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [page]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
      window.scrollTo({ top: 200, behavior: "smooth" });
    }
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-ivory via-cream/30 to-ivory py-16 lg:py-15">
      {/* Decorative background glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-gold-soft/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header Section */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-utility text-xs uppercase tracking-widest text-henna">
            Menu
          </span>
          <h1 className="mt-4 font-display text-4xl text-charcoal sm:text-5xl lg:text-6xl">
            Our Services
          </h1>
          <p className="mt-4 text-base leading-relaxed text-charcoal/70">
            Every service is priced transparently and booked at your convenience — from a quick party mehandi to a
            full bridal sitting.
          </p>
        </div>

        {/* Loading Skeleton */}
        {loading ? (
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-3xl border border-gold-line/30 bg-ivory/80 shadow-sm"
              >
                {/* Image Skeleton */}
                <div className="h-56 w-full animate-pulse bg-charcoal/10" />
                {/* Content Skeleton */}
                <div className="p-6 space-y-4">
                  <div className="h-3 w-16 animate-pulse rounded-md bg-charcoal/10" />
                  <div className="h-6 w-3/4 animate-pulse rounded-md bg-charcoal/10" />
                  <div className="space-y-2">
                    <div className="h-4 w-full animate-pulse rounded-md bg-charcoal/10" />
                    <div className="h-4 w-4/5 animate-pulse rounded-md bg-charcoal/10" />
                  </div>
                  <div className="flex items-center justify-between border-t border-gold-line/20 pt-4">
                    <div className="space-y-1">
                      <div className="h-6 w-16 animate-pulse rounded-md bg-charcoal/10" />
                      <div className="h-3 w-12 animate-pulse rounded-md bg-charcoal/10" />
                    </div>
                    <div className="h-9 w-20 animate-pulse rounded-full bg-charcoal/10" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : services.length === 0 ? (
          /* Empty State */
          <div className="mx-auto mt-16 max-w-md rounded-3xl border border-dashed border-gold-line p-10 text-center bg-ivory/50 backdrop-blur-sm">
            <HiSparkles className="mx-auto h-12 w-12 text-henna/40" />
            <p className="mt-4 font-display text-xl text-charcoal">No Services Found</p>
            <p className="mt-2 text-sm text-charcoal/60">
              No services are available at the moment.
            </p>
          </div>
        ) : (
          /* Services Grid */
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <motion.div
                key={s._id || i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-gold-line/40 bg-ivory shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-line hover:shadow-xl"
              >
                {/* Service Image */}
                <div className="h-56 w-full overflow-hidden bg-cream shrink-0">
                  {s.image ? (
                    <img
                      src={imageUrl(s.image)}
                      alt={s.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-cream to-gold-soft/40 text-charcoal/40">
                      <span className="font-display text-lg">{s.category}</span>
                    </div>
                  )}
                </div>

                {/* Content Area */}
                <div className="flex flex-1 flex-col p-6">
                  <span className="font-utility text-[10px] uppercase tracking-widest text-henna">
                    {s.category}
                  </span>
                  <h3 className="mt-2 font-display text-xl text-charcoal sm:text-2xl">{s.title}</h3>
                  <p className="mt-2 flex-1 font-sans text-sm leading-relaxed text-charcoal/70 line-clamp-2">
                    {s.description}
                  </p>

                  {/* Price & Action */}
                  <div className="mt-6 flex items-center justify-between border-t border-gold-line/30 pt-4">
                    <div>
                      <p className="font-display text-2xl text-henna">₹{s.price}</p>
                      {s.duration && (
                        <p className="font-utility text-[10px] uppercase tracking-wider text-charcoal/50">
                          {s.duration}
                        </p>
                      )}
                    </div>
                    <Link
                      to="/book"
                      className="rounded-full bg-charcoal px-5 py-2.5 font-utility text-[11px] font-medium uppercase tracking-wider text-ivory shadow-sm transition-all duration-300 hover:bg-henna hover:shadow-md"
                    >
                      Book
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Pagination Controls */}
        {!loading && totalPages > 1 && (
          <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <p className="font-utility text-xs text-charcoal/60">
              Showing Page <span className="font-semibold text-charcoal">{page}</span> of{" "}
              <span className="font-semibold text-charcoal">{totalPages}</span> ({totalEntries} total items)
            </p>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handlePageChange(page - 1)}
                disabled={page === 1}
                className="flex items-center gap-1 rounded-full border border-charcoal/15 px-4 py-2 font-utility text-xs uppercase tracking-wider text-charcoal transition hover:border-henna hover:text-henna disabled:pointer-events-none disabled:opacity-40"
              >
                <HiChevronLeft className="h-4 w-4" /> Previous
              </button>

              {/* Page Number Buttons */}
              <div className="flex items-center gap-1 px-2">
                {[...Array(totalPages)].map((_, idx) => {
                  const pageNum = idx + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => handlePageChange(pageNum)}
                      className={`h-8 w-8 rounded-full font-utility text-xs font-medium transition ${
                        page === pageNum
                          ? "bg-henna text-ivory shadow-xs"
                          : "text-charcoal/70 hover:bg-charcoal/10"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => handlePageChange(page + 1)}
                disabled={page === totalPages}
                className="flex items-center gap-1 rounded-full border border-charcoal/15 px-4 py-2 font-utility text-xs uppercase tracking-wider text-charcoal transition hover:border-henna hover:text-henna disabled:pointer-events-none disabled:opacity-40"
              >
                Next <HiChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}