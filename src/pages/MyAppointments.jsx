import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiStar } from "react-icons/hi2";
import toast from "react-hot-toast";
import api from "../lib/axios";

const statusStyles = {
  pending: "bg-gold-soft/50 text-henna",
  confirmed: "bg-henna/10 text-henna",
  completed: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-600",
};

function ReviewModal({ appointment, onClose, onSubmitted }) {
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async () => {
    if (!feedback.trim()) {
      toast.error("Please share a few words of feedback");
      return;
    }
    setSubmitting(true);
    try {
      await api.post("/reviews", { appointmentId: appointment._id, rating, feedback });
      toast.success("Thank you for your review!");
      onSubmitted(appointment._id);
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not submit review");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/70 p-6"
      onClick={onClose}
    >
      
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.94, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-gold-line/50 bg-ivory p-7 shadow-2xl"
      >
        <h3 className="font-display text-xl text-charcoal">Rate your experience</h3>
        <p className="mt-1 text-sm text-charcoal/50">{appointment.service?.title}</p>

        <div className="mt-5 flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} onClick={() => setRating(n)} aria-label={`${n} stars`}>
              <HiStar className={`h-8 w-8 transition ${n <= rating ? "text-gold" : "text-charcoal/15"}`} />
            </button>
          ))}
        </div>

        <textarea
          rows={4}
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="How was your experience?"
          className="mt-4 w-full rounded-xl border border-charcoal/15 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-henna"
        />

        <div className="mt-5 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 rounded-full border border-charcoal/15 py-3 font-utility text-[11px] uppercase tracking-wider text-charcoal/60"
          >
            Cancel
          </button>
          <button
            onClick={submit}
            disabled={submitting}
            className="flex-1 rounded-full bg-henna py-3 font-utility text-[11px] uppercase tracking-wider text-ivory disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Submit Review"}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewTarget, setReviewTarget] = useState(null);

  const load = () => {
    api
      .get("/appointments/my")
      .then(({ data }) => setAppointments(data.appointments))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const markReviewed = (id) => {
    setAppointments((prev) => prev.map((a) => (a._id === id ? { ...a, hasReview: true } : a)));
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-16 lg:px-10 lg:py-24">
       {/* Decorative background glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-gold-soft/30 blur-3xl" />
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-utility text-xs uppercase tracking-widest text-henna">Your Bookings</span>
          <h1 className="mt-2 font-display text-4xl text-charcoal">My Appointments</h1>
        </div>
        <Link
          to="/book"
          className="rounded-full bg-henna px-6 py-3 font-utility text-[12px] uppercase tracking-wider text-ivory"
        >
          Book New
        </Link>
      </div>

      {loading ? (
        <div className="mt-16 flex justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-henna border-t-transparent" />
        </div>
      ) : appointments.length === 0 ? (
        <div className="mt-16 rounded-2xl border border-dashed border-gold-line/50 py-16 text-center text-charcoal/50">
          You haven't booked an appointment yet.
        </div>
      ) : (
        <div className="mt-10 space-y-4">
          {appointments.map((a) => (
            <motion.div
              key={a._id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col gap-4 rounded-2xl border border-gold-line/40 bg-ivory p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-display text-lg text-charcoal">{a.service?.title || "Service"}</p>
                <p className="mt-1 text-sm text-charcoal/60">
                  {new Date(a.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} · {a.timeSlot}
                </p>
                {a.notes && <p className="mt-1 text-xs text-charcoal/40">Note: {a.notes}</p>}
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`font-utility rounded-full px-4 py-1.5 text-[10px] uppercase tracking-wider ${statusStyles[a.status]}`}
                >
                  {a.status}
                </span>
                {a.status === "completed" && !a.hasReview && (
                  <button
                    onClick={() => setReviewTarget(a)}
                    className="rounded-full border border-henna/40 px-4 py-2 font-utility text-[11px] uppercase tracking-wider text-henna hover:bg-henna hover:text-ivory"
                  >
                    Leave Review
                  </button>
                )}
                {a.hasReview && <span className="text-xs text-charcoal/40">Reviewed ✓</span>}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {reviewTarget && (
          <ReviewModal appointment={reviewTarget} onClose={() => setReviewTarget(null)} onSubmitted={markReviewed} />
        )}
      </AnimatePresence>
    </div>
  );
}
