import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineClock, HiOutlineComputerDesktop, HiAcademicCap, HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import api, { imageUrl } from "../lib/axios";
import CourseEnquiryModal from "../components/site/CourseEnquiryModal";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enquiryCourse, setEnquiryCourse] = useState(null);

  // Pagination states
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCourses, setTotalCourses] = useState(0);

  // Fetch paginated courses data whenever page changes
  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    api
      .get(`/courses?page=${page}&limit=6`)
      .then(({ data }) => {
        if (isMounted) {
          if (data && Array.isArray(data.courses)) {
            setCourses(data.courses);
            setTotalPages(data.pagination?.totalPages || 1);
            setTotalCourses(data.pagination?.totalCourses || data.courses.length);
          } else if (Array.isArray(data)) {
            // Fallback for simple array response
            setCourses(data.slice(0, 6));
            setTotalPages(Math.ceil(data.length / 6) || 1);
            setTotalCourses(data.length);
          }
        }
      })
      .catch(() => {
        if (isMounted) setCourses([]);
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
          <span className="font-utility text-xs uppercase tracking-widest text-henna">Learn With Us</span>
          <h1 className="mt-4 font-display text-4xl text-charcoal sm:text-5xl lg:text-6xl">
            Artistry Courses
          </h1>
          <p className="mt-4 text-base leading-relaxed text-charcoal/70">
            Structured, hands-on programs for anyone wanting to turn mehandi or nail art into a craft — or a career.
          </p>
        </div>

        {/* Loading Skeleton */}
        {loading ? (
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="flex flex-col overflow-hidden rounded-3xl border border-gold-line/30 bg-ivory/80 shadow-sm sm:flex-row"
              >
                <div className="h-48 w-full animate-pulse bg-charcoal/10 sm:h-auto sm:w-56 shrink-0" />
                <div className="flex flex-1 flex-col p-6 space-y-4">
                  <div className="h-6 w-3/4 animate-pulse rounded-md bg-charcoal/10" />
                  <div className="space-y-2 flex-1">
                    <div className="h-4 w-full animate-pulse rounded-md bg-charcoal/10" />
                    <div className="h-4 w-5/6 animate-pulse rounded-md bg-charcoal/10" />
                  </div>
                  <div className="flex gap-4 pt-2">
                    <div className="h-4 w-20 animate-pulse rounded-md bg-charcoal/10" />
                    <div className="h-4 w-20 animate-pulse rounded-md bg-charcoal/10" />
                  </div>
                  <div className="flex items-center justify-between border-t border-gold-line/20 pt-4">
                    <div className="h-7 w-20 animate-pulse rounded-md bg-charcoal/10" />
                    <div className="h-9 w-24 animate-pulse rounded-full bg-charcoal/10" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : courses.length === 0 ? (
          /* Empty State */
          <div className="mx-auto mt-16 max-w-md rounded-3xl border border-dashed border-gold-line p-10 text-center bg-ivory/50 backdrop-blur-sm">
            <HiAcademicCap className="mx-auto h-12 w-12 text-henna/40" />
            <p className="mt-4 font-display text-xl text-charcoal">No Courses Available</p>
            <p className="mt-2 text-sm text-charcoal/60">
              Courses will be listed here once added from the admin panel.
            </p>
          </div>
        ) : (
          /* Courses Cards Grid */
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {courses.map((c, i) => (
              <motion.div
                key={c._id || i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-gold-line/40 bg-ivory shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-line hover:shadow-xl sm:flex-row"
              >
                {/* Course Image */}
                <div className="relative h-52 w-full shrink-0 overflow-hidden bg-cream sm:h-auto sm:w-56">
                  {c.image ? (
                    <img
                      src={imageUrl(c.image)}
                      alt={c.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full min-h-[180px] items-center justify-center bg-gradient-to-br from-henna/80 to-charcoal text-ivory/60">
                      <span className="font-display text-lg">Course</span>
                    </div>
                  )}
                </div>

                {/* Course Content */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-display text-xl text-charcoal sm:text-2xl">{c.title}</h3>
                  <p className="mt-2 flex-1 font-sans text-sm leading-relaxed text-charcoal/70">
                    {c.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-4 text-xs font-utility text-charcoal/60">
                    {c.duration && (
                      <span className="flex items-center gap-1.5">
                        <HiOutlineClock className="h-4 w-4 text-henna" /> {c.duration}
                      </span>
                    )}
                    {c.mode && (
                      <span className="flex items-center gap-1.5">
                        <HiOutlineComputerDesktop className="h-4 w-4 text-henna" /> {c.mode}
                      </span>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="mt-6 flex items-center justify-between border-t border-gold-line/30 pt-4">
                    <div>
                      <span className="block text-[10px] font-utility uppercase tracking-widest text-charcoal/50">Fee</span>
                      <p className="font-display text-2xl text-henna">₹{c.price}</p>
                    </div>
                    <button
                      onClick={() => setEnquiryCourse(c)}
                      className="cursor-pointer rounded-full border border-henna/40 bg-ivory px-5 py-2.5 font-utility text-[11px] font-semibold uppercase tracking-wider text-henna shadow-sm transition-all duration-300 hover:border-henna hover:bg-henna hover:text-ivory hover:shadow-md"
                    >
                      Enquire Now
                    </button>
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
              <span className="font-semibold text-charcoal">{totalPages}</span> ({totalCourses} total courses)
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

      {enquiryCourse && (
        <CourseEnquiryModal course={enquiryCourse} onClose={() => setEnquiryCourse(null)} />
      )}
    </div>
  );
}