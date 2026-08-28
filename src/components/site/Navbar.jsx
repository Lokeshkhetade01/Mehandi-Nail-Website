import { useEffect, useState, useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import { HiOutlineUserCircle } from "react-icons/hi2";
import { useAuth } from "../../context/AuthContext";

const navLinks = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Gallery", to: "/gallery" },
  { label: "Courses", to: "/courses" },
  { label: "Reviews", to: "/reviews" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-ivory/90 shadow-[0_1px_0_0_#d9bd83] backdrop-blur-md" : "bg-ivory/60 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="font-display text-2xl font-semibold text-henna">Mayuri Artistry</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `font-utility text-[13px] uppercase tracking-wider transition-colors ${
                    isActive ? "text-henna" : "text-charcoal/70 hover:text-henna"
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/book"
            className="rounded-full bg-henna px-5 py-2.5 font-utility text-[12px] uppercase tracking-wider text-ivory shadow-sm transition hover:bg-henna-dark"
          >
            Book Now
          </Link>

          {!user ? (
            <Link
              to="/login"
              className="rounded-full border border-henna/30 px-5 py-2.5 font-utility text-[12px] uppercase tracking-wider text-henna transition hover:bg-henna/5"
            >
              Login / Register
            </Link>
          ) : (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="flex items-center gap-2 rounded-full border border-henna/30 px-4 py-2 text-henna transition hover:bg-henna/5"
              >
                <HiOutlineUserCircle className="h-5 w-5" />
                <span className="font-utility text-[12px] uppercase tracking-wider">{user.name.split(" ")[0]}</span>
              </button>
              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-3 w-52 overflow-hidden rounded-2xl border border-gold-line/60 bg-ivory shadow-xl"
                  >
                    <Link
                      to="/my-appointments"
                      onClick={() => setMenuOpen(false)}
                      className="block px-5 py-3 text-sm text-charcoal hover:bg-cream"
                    >
                      My Appointments
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="block w-full px-5 py-3 text-left text-sm text-henna hover:bg-cream"
                    >
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-full p-2 text-charcoal lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <HiX className="h-7 w-7" /> : <HiMenu className="h-7 w-7" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-gold-line/50 bg-ivory lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-4">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-3 font-utility text-sm uppercase tracking-wider ${
                        isActive ? "bg-cream text-henna" : "text-charcoal/80"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
              <li className="mt-2 flex flex-col gap-2">
                <Link
                  to="/book"
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-henna px-5 py-3 text-center font-utility text-[12px] uppercase tracking-wider text-ivory"
                >
                  Book Now
                </Link>
                {!user ? (
                  <Link
                    to="/login"
                    onClick={() => setOpen(false)}
                    className="rounded-full border border-henna/30 px-5 py-3 text-center font-utility text-[12px] uppercase tracking-wider text-henna"
                  >
                    Login / Register
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/my-appointments"
                      onClick={() => setOpen(false)}
                      className="rounded-full border border-henna/30 px-5 py-3 text-center font-utility text-[12px] uppercase tracking-wider text-henna"
                    >
                      My Appointments
                    </Link>
                    <button
                      onClick={() => {
                        setOpen(false);
                        handleLogout();
                      }}
                      className="rounded-full bg-cream px-5 py-3 text-center font-utility text-[12px] uppercase tracking-wider text-henna"
                    >
                      Logout
                    </button>
                  </>
                )}
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
