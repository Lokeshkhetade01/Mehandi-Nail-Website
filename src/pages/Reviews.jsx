import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiStar, HiCheckBadge, HiChatBubbleLeftRight } from "react-icons/hi2";
import { Link } from "react-router-dom";
import api from "../lib/axios";
import { useAuth } from "../context/AuthContext";

function Stars({ rating, size = "h-4 w-4" }) {
  return (
    <div className="flex gap-0.5 text-gold">
      {[1, 2, 3, 4, 5].map((n) => (
        <HiStar key={n} className={`${size} ${n <= rating ? "opacity-100" : "opacity-20"}`} />
      ))}
    </div>
  );
}

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    api
      .get("/reviews")
      .then(({ data }) => setReviews(data.reviews || []))
      .catch(() => setReviews([]))
      .finally(() => setLoading(false));
  }, []);

  const totalReviews = reviews.length;
  const avg = totalReviews
    ? (reviews.reduce((a, r) => a + r.rating, 0) / totalReviews).toFixed(1)
    : null;

  // Calculate rating distributions
  const counts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => Math.round(r.rating) === star).length,
  }));

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-ivory via-cream/30 to-ivory py-16 lg:py-15">
      {/* Decorative background glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-gold-soft/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        
        {/* Header Section */}
        <div className="mx-auto max-w-2xl text-center">
        <span className="font-utility text-xs uppercase tracking-widest text-henna">Client Reviews</span>
          <h1 className="mt-4 font-display text-4xl text-charcoal sm:text-5xl lg:text-6xl">
            Words of Appreciation
          </h1>
          <p className="mt-4 text-base leading-relaxed text-charcoal/70">
            Every line of henna and detail of art is crafted with care. Here is what our verified clients have to say about their moments with us.
          </p>
        </div>

        {/* Rating Breakdown & Summary Card */}
        {totalReviews > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto mt-10 max-w-3xl rounded-3xl border border-gold-line/50 bg-ivory/80 p-6 shadow-xl backdrop-blur-md sm:p-8"
          >
            <div className="grid gap-6 sm:grid-cols-12 sm:items-center">
              {/* Overall Score */}
              <div className="flex flex-col items-center justify-center sm:col-span-5 sm:border-r sm:border-gold-line/30 sm:pr-6">
                <p className="font-display text-5xl text-charcoal sm:text-6xl">{avg}</p>
                <div className="mt-2">
                  <Stars rating={Math.round(Number(avg))} size="h-5 w-5" />
                </div>
                <p className="font-utility mt-2 text-xs uppercase tracking-wider text-charcoal/60">
                  Based on {totalReviews} {totalReviews === 1 ? "Review" : "Reviews"}
                </p>
              </div>

              {/* Breakdown Progress Bars */}
              <div className="space-y-2 sm:col-span-7">
                {counts.map(({ star, count }) => {
                  const percentage = totalReviews ? (count / totalReviews) * 100 : 0;
                  return (
                    <div key={star} className="flex items-center gap-3 text-xs">
                      <span className="w-12 font-medium text-charcoal/80">{star} Stars</span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-cream">
                        <div
                          className="h-full rounded-full bg-henna transition-all duration-700"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="w-8 text-right font-utility text-charcoal/50">{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {!user && (
          <p className="mt-6 text-center font-utility text-xs uppercase tracking-wider text-charcoal/60">
            Had an appointment with us?{" "}
            <Link to="/login" className="text-henna underline decoration-gold-line underline-offset-4 hover:text-henna-dark">
              Log in
            </Link>{" "}
            to leave your review.
          </p>
        )}

        {/* Loading Skeleton */}
        {loading ? (
          <div className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-48 w-full animate-pulse rounded-3xl bg-charcoal/10" />
            ))}
          </div>
        ) : reviews.length === 0 ? (
          /* Empty State */
          <div className="mx-auto mt-16 max-w-md rounded-3xl border border-dashed border-gold-line p-10 text-center">
            <HiChatBubbleLeftRight className="mx-auto h-12 w-12 text-henna/40" />
            <p className="mt-4 font-display text-xl text-charcoal">No reviews yet</p>
            <p className="mt-2 text-sm text-charcoal/60">
              Be the first to share your experience after completing an appointment!
            </p>
          </div>
        ) : (
          /* Reviews Masonry Grid */
          <div className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
            {reviews.map((r, i) => {
              const nameInitial = r.user?.name ? r.user.name.charAt(0).toUpperCase() : "C";
              return (
                <motion.div
                  key={r._id || i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: (i % 6) * 0.08 }}
                  className="group relative break-inside-avoid overflow-hidden rounded-3xl border border-gold-line/40 bg-ivory p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-line hover:shadow-xl"
                >
                  {/* Subtle Decorative Quote Icon */}
                  <span className="pointer-events-none absolute -right-2 -top-4 font-display text-8xl text-gold-soft/20 transition-colors group-hover:text-gold-soft/40">
                    “
                  </span>

                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <Stars rating={r.rating} />
                    </div>

                    <p className="mt-4 font-sans text-sm leading-relaxed text-charcoal/80">
                      "{r.feedback}"
                    </p>

                    <div className="mt-6 flex items-center gap-3 border-t border-gold-line/30 pt-4">
                      {/* Avatar Circle */}
                      <div className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-line/60 bg-cream text-sm font-semibold text-henna shadow-inner">
                        {nameInitial}
                      </div>
                      <div className="flex-1 overflow-hidden">
                        <p className="font-display text-sm text-charcoal truncate">
                          {r.user?.name || "Client"}
                        </p>
                        {r.service?.title && (
                          <p className="font-utility text-[10px] uppercase tracking-widest text-henna/80 truncate">
                            {r.service.title}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}