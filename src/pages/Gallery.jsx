// import { useEffect, useMemo, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { HiX } from "react-icons/hi";
// import api, { imageUrl } from "../lib/axios";

// const categories = ["All", "Mehandi", "Nail Art", "Bridal", "Party", "Other"];

// export default function Gallery() {
//   const [items, setItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [active, setActive] = useState("All");
//   const [selected, setSelected] = useState(null);

//   useEffect(() => {
//     api
//       .get("/gallery")
//       .then(({ data }) => setItems(data.gallery))
//       .finally(() => setLoading(false));
//   }, []);

//   const filtered = useMemo(
//     () =>
//       active === "All" ? items : items.filter((i) => i.category === active),
//     [items, active],
//   );

//   return (
//     <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-15">
//        {/* Decorative background glow */}
//       <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-gold-soft/30 blur-3xl" />
//       {/* Header */}
//       <div className="text-center">
//         <span className="font-utility text-xs uppercase tracking-widest text-henna">
//           Portfolio
//         </span>
//         <h1 className="mt-3 font-display text-4xl text-charcoal sm:text-5xl">
//           Gallery
//         </h1>
//         <p className="mx-auto mt-4 max-w-xl text-charcoal/60">
//           A glimpse of recent bridal designs, nail art and everything in
//           between.
//         </p>
//       </div>

//       {/* Category Pills */}
//       <div className="mt-10 flex flex-wrap justify-center gap-2.5">
//         {categories.map((c) => (
//           <button
//             key={c}
//             onClick={() => setActive(c)}
//             className={`rounded-full border px-5 py-2 font-utility text-[11px] font-medium uppercase tracking-wider transition-all duration-300 ${
//               active === c
//                 ? "border-henna bg-henna text-ivory shadow-sm"
//                 : "border-charcoal/15 text-charcoal/60 hover:border-henna hover:text-henna"
//             }`}
//           >
//             {c}
//           </button>
//         ))}
//       </div>

//       {/* Gallery Grid */}
//       {loading ? (
//         // Uniform Skeleton Boxes (Controlled Height)
//         <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
//           {[...Array(6)].map((_, i) => (
//             <div
//               key={i}
//               className="h-72 w-full animate-pulse rounded-2xl bg-charcoal/10"
//             />
//           ))}
//         </div>
//       ) : filtered.length === 0 ? (
//         <div className="mt-16 flex flex-col items-center justify-center rounded-2xl border border-dashed border-charcoal/20 bg-charcoal/5 py-16 px-6 text-center">
//           <p className="text-base font-medium text-charcoal/70">No photos here yet</p>
//           <p className="mt-1 text-sm text-charcoal/50">
//             Check back soon, or add some from Admin &gt; Gallery.
//           </p>
//         </div>
//       ) : (
//         // Balanced Grid Layout (Clean Fixed Height Cards)
//         <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
//           {filtered.map((item, i) => (
//             <motion.button
//               key={item._id}
//               onClick={() => setSelected(item)}
//               initial={{ opacity: 0, y: 15 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, amount: 0.1 }}
//               transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
//               className="group relative h-88 w-full overflow-hidden rounded-2xl border border-gold-line/30 bg-cream shadow-sm hover:shadow-lg transition-all duration-300"
//             >
//               {item.image ? (
//                 <>
//                   <img
//                     src={imageUrl(item.image)}
//                     alt={item.title || "Gallery item"}
//                     loading="lazy"
//                     className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//                   />
//                   {/* Subtle bottom gradient gradient for aesthetic readability */}
//                   <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-4">
//                     {item.title && (
//                       <p className="font-display text-sm text-ivory tracking-wide">
//                         {item.title}
//                       </p>
//                     )}
//                   </div>
//                 </>
//               ) : (
//                 <div className="flex h-full w-full items-center justify-center bg-charcoal/5 text-charcoal/40">
//                   <span className="font-display text-xs uppercase tracking-widest">
//                     {item.category}
//                   </span>
//                 </div>
//               )}
//             </motion.button>
//           ))}
//         </div>
//       )}

//       {/* Lightbox Modal */}
//       <AnimatePresence>
//         {selected && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/90 p-4 sm:p-6 backdrop-blur-xs"
//             onClick={() => setSelected(null)}
//           >
//             <motion.div
//               initial={{ scale: 0.95, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.95, opacity: 0 }}
//               transition={{ duration: 0.2 }}
//               className="relative max-h-[85vh] max-w-3xl overflow-hidden rounded-2xl border border-gold-line/50 bg-charcoal/40"
//               onClick={(e) => e.stopPropagation()}
//             >
//               <button
//                 onClick={() => setSelected(null)}
//                 className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-charcoal/70 text-ivory transition-colors hover:bg-henna"
//                 aria-label="Close"
//               >
//                 <HiX className="h-5 w-5" />
//               </button>

//               <img
//                 src={imageUrl(selected.image)}
//                 alt={selected.title}
//                 className="max-h-[80vh] w-full object-contain"
//               />

//               {selected.title && (
//                 <p className="bg-ivory px-5 py-3 font-display text-sm text-charcoal">
//                   {selected.title}
//                 </p>
//               )}
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }





import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiX, HiChevronLeft, HiChevronRight } from "react-icons/hi";
import api, { imageUrl } from "../lib/axios";

const categories = ["All", "Mehandi", "Nail Art", "Bridal", "Party", "Other"];

export default function Gallery() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selected, setSelected] = useState(null);

  // Pagination states
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalEntries, setTotalEntries] = useState(0);

  // Fetch paginated gallery data whenever page or active category changes
  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    const queryParams = new URLSearchParams({
      page: page,
      pageSize: 6,
    });

    if (activeCategory !== "All") {
      queryParams.append("category", activeCategory);
    }

    api
      .get(`/gallery?${queryParams.toString()}`)
      .then(({ data }) => {
        if (isMounted) {
          // Supports structured paginated API response format
          if (data && Array.isArray(data.gallery)) {
            setItems(data.gallery);
            setTotalPages(data.totalPages || 1);
            setTotalEntries(data.totalEntries || data.gallery.length);
          } else if (Array.isArray(data)) {
            // Fallback for simple array response
            setItems(data.slice(0, 6));
            setTotalPages(Math.ceil(data.length / 6) || 1);
            setTotalEntries(data.length);
          }
        }
      })
      .catch((err) => {
        console.error("Failed to load gallery items:", err);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [page, activeCategory]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setPage(1); // Reset to page 1 on category filter switch
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
      window.scrollTo({ top: 200, behavior: "smooth" });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-15">
      {/* Decorative background glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-gold-soft/30 blur-3xl" />

      {/* Header */}
      <div className="text-center">
        <span className="font-utility text-xs uppercase tracking-widest text-henna">
          Portfolio
        </span>
        <h1 className="mt-3 font-display text-4xl text-charcoal sm:text-5xl">
          Gallery
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-charcoal/60">
          A glimpse of recent bridal designs, nail art and everything in
          between.
        </p>
      </div>

      {/* Category Pills */}
      <div className="mt-10 flex flex-wrap justify-center gap-2.5">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => handleCategoryChange(c)}
            className={`rounded-full border px-5 py-2 font-utility text-[11px] font-medium uppercase tracking-wider transition-all duration-300 ${
              activeCategory === c
                ? "border-henna bg-henna text-ivory shadow-sm"
                : "border-charcoal/15 text-charcoal/60 hover:border-henna hover:text-henna"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      {loading ? (
        // Skeleton Loader (6 Fixed Items)
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="h-88 w-full animate-pulse rounded-2xl bg-charcoal/10"
            />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="mt-16 flex flex-col items-center justify-center rounded-2xl border border-dashed border-charcoal/20 bg-charcoal/5 py-16 px-6 text-center">
          <p className="text-base font-medium text-charcoal/70">
            No photos here yet
          </p>
          <p className="mt-1 text-sm text-charcoal/50">
            Check back soon, or add some from Admin &gt; Gallery.
          </p>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <motion.button
              key={item._id}
              onClick={() => setSelected(item)}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
              className="group relative h-88 w-full overflow-hidden rounded-2xl border border-gold-line/30 bg-cream shadow-sm hover:shadow-lg transition-all duration-300"
            >
              {item.image ? (
                <>
                  <img
                    src={imageUrl(item.image)}
                    alt={item.title || "Gallery item"}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Bottom overlay title gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-4">
                    {item.title && (
                      <p className="font-display text-sm text-ivory tracking-wide">
                        {item.title}
                      </p>
                    )}
                  </div>
                </>
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-charcoal/5 text-charcoal/40">
                  <span className="font-display text-xs uppercase tracking-widest">
                    {item.category}
                  </span>
                </div>
              )}
            </motion.button>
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

            {/* Page Buttons */}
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

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/90 p-4 sm:p-6 backdrop-blur-xs"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative max-h-[85vh] max-w-3xl overflow-hidden rounded-2xl border border-gold-line/50 bg-charcoal/40"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-charcoal/70 text-ivory transition-colors hover:bg-henna"
                aria-label="Close"
              >
                <HiX className="h-5 w-5" />
              </button>

              <img
                src={imageUrl(selected.image)}
                alt={selected.title || "Selected design"}
                className="max-h-[80vh] w-full object-contain"
              />

              {selected.title && (
                <p className="bg-ivory px-5 py-3 font-display text-sm text-charcoal">
                  {selected.title}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}