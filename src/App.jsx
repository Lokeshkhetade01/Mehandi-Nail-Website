import { Routes, Route } from "react-router-dom";
import Navbar from "./components/site/Navbar";
import Footer from "./components/site/Footer";
import ProtectedRoute from "./components/site/ProtectedRoute";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Courses from "./pages/Courses";
import Reviews from "./pages/Reviews";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BookAppointment from "./pages/BookAppointment";
import MyAppointments from "./pages/MyAppointments";
import NotFound from "./pages/NotFound";

function SiteLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SiteLayout><Home /></SiteLayout>} />
      <Route path="/about" element={<SiteLayout><About /></SiteLayout>} />
      <Route path="/services" element={<SiteLayout><Services /></SiteLayout>} />
      <Route path="/gallery" element={<SiteLayout><Gallery /></SiteLayout>} />
      <Route path="/courses" element={<SiteLayout><Courses /></SiteLayout>} />
      <Route path="/reviews" element={<SiteLayout><Reviews /></SiteLayout>} />
      <Route path="/contact" element={<SiteLayout><Contact /></SiteLayout>} />
      <Route path="/login" element={<SiteLayout><Login /></SiteLayout>} />
      <Route path="/register" element={<SiteLayout><Register /></SiteLayout>} />
      <Route
        path="/book"
        element={
          <SiteLayout>
            <ProtectedRoute>
              <BookAppointment />
            </ProtectedRoute>
          </SiteLayout>
        }
      />
      <Route
        path="/my-appointments"
        element={
          <SiteLayout>
            <ProtectedRoute>
              <MyAppointments />
            </ProtectedRoute>
          </SiteLayout>
        }
      />
      <Route path="*" element={<SiteLayout><NotFound /></SiteLayout>} />
    </Routes>
  );
}
