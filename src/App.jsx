
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import VendorPage from './pages/VendorPage';
import LoginPage from './pages/LoginPage';
import SchedulePage from './pages/SchedulePage';
import BookingSummaryPage from './pages/BookingSummaryPage';
import MyBookingsPage from './pages/MyBookingsPage';
import MyProfilePage from './pages/MyProfilePage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/vendors" element={<VendorPage />} />
        <Route path="/schedule" element={<SchedulePage />} />
        <Route path="/booking-summary" element={<BookingSummaryPage />} />
        <Route path="/my-bookings" element={<MyBookingsPage />} />
        <Route path="/my-profile" element={<MyProfilePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
