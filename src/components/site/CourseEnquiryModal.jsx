// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { HiXMark } from "react-icons/hi2";
// import toast from "react-hot-toast";
// import api from "../../lib/axios";
// import { useAuth } from "../../context/AuthContext";

// export default function CourseEnquiryModal({ course, onClose }) {
//   const { user } = useAuth();
//   const [form, setForm] = useState({
//     name: user?.name || "",
//     email: user?.email || "",
//     phone: user?.phone || "",
//     message: "",
//   });
//   const [submitting, setSubmitting] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!form.name || !form.email || !form.phone) {
//       toast.error("Please fill in name, email and phone");
//       return;
//     }
//     setSubmitting(true);
//     try {
//       await api.post("/course-enquiries", { course: course._id, ...form });
//       toast.success("Enquiry sent! We'll get back to you shortly.");
//       onClose();
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Could not send enquiry");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <AnimatePresence>
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/70 p-6"
//         onClick={onClose}
//       >
//         <motion.div
//           initial={{ scale: 0.94, opacity: 0 }}
//           animate={{ scale: 1, opacity: 1 }}
//           exit={{ scale: 0.94, opacity: 0 }}
//           onClick={(e) => e.stopPropagation()}
//           className="w-full max-w-md rounded-2xl border border-gold-line/50 bg-ivory p-7 shadow-2xl"
//         >
//           <div className="flex items-start justify-between">
//             <div>
//               <span className="font-utility text-[11px] uppercase tracking-wider text-henna">Course Enquiry</span>
//               <h3 className="mt-1 font-display text-xl text-charcoal">{course.title}</h3>
//             </div>
//             <button
//               onClick={onClose}
//               aria-label="Close"
//               className="rounded-full p-1.5 text-charcoal/50 transition hover:bg-cream hover:text-charcoal"
//             >
//               <HiXMark className="h-5 w-5" />
//             </button>
//           </div>

//           <form onSubmit={handleSubmit} className="mt-5 space-y-4">
//             <div>
//               <label className="font-utility text-[11px] uppercase tracking-wider text-charcoal/60">Name *</label>
//               <input
//                 value={form.name}
//                 onChange={(e) => setForm({ ...form, name: e.target.value })}
//                 className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-transparent px-4 py-2.5 text-sm outline-none transition focus:border-henna"
//                 placeholder="Your full name"
//               />
//             </div>
//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <label className="font-utility text-[11px] uppercase tracking-wider text-charcoal/60">Email *</label>
//                 <input
//                   type="email"
//                   value={form.email}
//                   onChange={(e) => setForm({ ...form, email: e.target.value })}
//                   className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-transparent px-4 py-2.5 text-sm outline-none transition focus:border-henna"
//                   placeholder="you@example.com"
//                 />
//               </div>
//               <div>
//                 <label className="font-utility text-[11px] uppercase tracking-wider text-charcoal/60">Phone *</label>
//                 <input
//                   value={form.phone}
//                   onChange={(e) => setForm({ ...form, phone: e.target.value })}
//                   className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-transparent px-4 py-2.5 text-sm outline-none transition focus:border-henna"
//                   placeholder="+91 00000 00000"
//                 />
//               </div>
//             </div>
//             <div>
//               <label className="font-utility text-[11px] uppercase tracking-wider text-charcoal/60">
//                 Message (optional)
//               </label>
//               <textarea
//                 rows={3}
//                 value={form.message}
//                 onChange={(e) => setForm({ ...form, message: e.target.value })}
//                 className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-transparent px-4 py-2.5 text-sm outline-none transition focus:border-henna"
//                 placeholder="Any questions about the course, batch timing, etc."
//               />
//             </div>
//             <button
//               type="submit"
//               disabled={submitting}
//               className="w-full rounded-full bg-henna py-3 font-utility text-[12px] uppercase tracking-wider text-ivory transition hover:bg-henna-dark disabled:opacity-60"
//             >
//               {submitting ? "Sending..." : "Send Enquiry"}
//             </button>
//           </form>
//         </motion.div>
//       </motion.div>
//     </AnimatePresence>
//   );
// }






import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiXMark, HiOutlinePhone, HiOutlineEnvelope, HiOutlineUser, HiOutlineChatBubbleBottomCenterText } from "react-icons/hi2";
import toast from "react-hot-toast";
import api from "../../lib/axios";
import { useAuth } from "../../context/AuthContext";

export default function CourseEnquiryModal({ course, onClose }) {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  // Restricts phone input to strictly numbers and max 10 digits
  const handlePhoneChange = (e) => {
    const rawValue = e.target.value.replace(/\D/g, ""); // Remove non-numeric characters
    if (rawValue.length <= 10) {
      setForm({ ...form, phone: rawValue });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone) {
      toast.error("Please fill in name, email and phone number");
      return;
    }

    // Strict 10-digit validation check
    if (form.phone.length !== 10) {
      toast.error("Please enter a valid 10-digit phone number");
      return;
    }

    setSubmitting(true);
    try {
      await api.post("/course-enquiries", { course: course._id, ...form });
      toast.success("Enquiry sent! We'll get back to you shortly.");
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not send enquiry");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/50 p-4 backdrop-blur-xs sm:p-6"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 15 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-gold-line/40 bg-ivory p-6 shadow-2xl sm:p-8"
        >
          {/* Subtle Aesthetic Accent Bar */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-gold-soft via-henna to-gold-soft" />

          {/* Modal Header */}
          <div className="flex items-start justify-between gap-4 border-b border-gold-line/30 pb-5">
            <div>
              <span className="inline-block font-utility text-[10px] font-semibold uppercase tracking-widest text-henna bg-henna/10 px-3 py-1 rounded-full">
                Course Enquiry
              </span>
              <h3 className="mt-2 font-display text-2xl tracking-tight text-charcoal sm:text-3xl">
                {course.title}
              </h3>
            </div>
            <button
              onClick={onClose}
              aria-label="Close"
              className="rounded-full p-2 text-charcoal/40 transition-colors hover:bg-cream hover:text-charcoal focus:outline-none cursor-pointer"
            >
              <HiXMark className="h-6 w-6" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* Name Field */}
            <div>
              <label className="font-utility text-[10px] font-semibold uppercase tracking-wider text-charcoal/70">
                Full Name *
              </label>
              <div className="relative mt-1.5">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-charcoal/40">
                  <HiOutlineUser className="h-5 w-5" />
                </div>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-2xl border border-gold-line/60 bg-cream/30 py-3 pl-11 pr-4 text-sm text-charcoal placeholder-charcoal/40 outline-none transition-all duration-200 focus:border-henna focus:bg-ivory focus:ring-2 focus:ring-henna/15"
                  placeholder="John Doe"
                />
              </div>
            </div>

            {/* Email & Phone Fields */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="font-utility text-[10px] font-semibold uppercase tracking-wider text-charcoal/70">
                  Email Address *
                </label>
                <div className="relative mt-1.5">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-charcoal/40">
                    <HiOutlineEnvelope className="h-5 w-5" />
                  </div>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-2xl border border-gold-line/60 bg-cream/30 py-3 pl-11 pr-4 text-sm text-charcoal placeholder-charcoal/40 outline-none transition-all duration-200 focus:border-henna focus:bg-ivory focus:ring-2 focus:ring-henna/15"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="font-utility text-[10px] font-semibold uppercase tracking-wider text-charcoal/70">
                    Phone Number *
                  </label>
                  <span className="font-utility text-[9px] text-charcoal/40">
                    {form.phone.length}/10
                  </span>
                </div>
                <div className="relative mt-1.5">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-charcoal/40 font-medium text-xs">
                    +91
                  </div>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={form.phone}
                    onChange={handlePhoneChange}
                    className="w-full rounded-2xl border border-gold-line/60 bg-cream/30 py-3 pl-12 pr-4 text-sm tracking-wide text-charcoal placeholder-charcoal/40 outline-none transition-all duration-200 focus:border-henna focus:bg-ivory focus:ring-2 focus:ring-henna/15"
                    placeholder="9876543210"
                  />
                </div>
              </div>
            </div>

            {/* Message Field */}
            <div>
              <label className="font-utility text-[10px] font-semibold uppercase tracking-wider text-charcoal/70">
                Message (Optional)
              </label>
              <div className="relative mt-1.5">
                <div className="pointer-events-none absolute top-3.5 left-0 flex items-center pl-3.5 text-charcoal/40">
                  <HiOutlineChatBubbleBottomCenterText className="h-5 w-5" />
                </div>
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-2xl border border-gold-line/60 bg-cream/30 py-3 pl-11 pr-4 text-sm text-charcoal placeholder-charcoal/40 outline-none transition-all duration-200 focus:border-henna focus:bg-ivory focus:ring-2 focus:ring-henna/15"
                  placeholder="Ask about batch timings, fee structures, curriculum, etc."
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full transform rounded-full bg-henna py-3.5 font-utility text-[11px] font-semibold uppercase tracking-widest text-ivory shadow-lg shadow-henna/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-henna-dark active:translate-y-0 disabled:opacity-60 disabled:pointer-events-none"
              >
                {submitting ? "Sending Enquiry..." : "Send Enquiry"}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}