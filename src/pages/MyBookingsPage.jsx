
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPin,
  Wrench,
  CheckCircle2,
  Trash2,
  Plus,
  ClipboardList,
  Droplets,
  Zap,
  Sparkles,
  Paintbrush,
  Hammer,
  House,
  X,
  MoreHorizontal,
} from 'lucide-react';

/* ----------------------------------
   BOOKING HELPERS
---------------------------------- */

const getId = (booking) => booking.bookingId || booking.id;

const getServiceName = (booking) => {
  if (typeof booking.service === 'string') return booking.service;

  return (
    booking.service?.name ||
    booking.service?.title ||
    booking.serviceName ||
    'Home Service'
  );
};

const getVendorName = (booking) => {
  if (typeof booking.vendor === 'string') return booking.vendor;

  return (
    booking.vendor?.name ||
    booking.vendor?.vendorName ||
    'Service Professional'
  );
};

const getPrice = (booking) => {
  const price =
    booking.estimatedPrice ??
    booking.vendor?.price ??
    booking.price ??
    booking.vendorPrice;

  if (price === undefined || price === null || price === '') {
    return 'Not available';
  }

  const numeric = Number(String(price).replace(/[^\d.]/g, ''));

  return Number.isNaN(numeric)
    ? String(price)
    : `₹${numeric.toLocaleString('en-IN')}`;
};

const getStatus = (booking) => {
  const saved = String(booking.status || '').toLowerCase().trim();

  if (saved === 'cancelled' || saved === 'canceled') return 'Cancelled';
  if (saved === 'completed') return 'Completed';
  if (saved === 'in progress' || saved === 'in-progress') return 'In Progress';

  const dateValue = booking.selectedDate || booking.date;

  if (dateValue) {
    const date = new Date(dateValue);
    const today = new Date();

    if (!Number.isNaN(date.getTime())) {
      date.setHours(0, 0, 0, 0);
      today.setHours(0, 0, 0, 0);

      if (date < today) return 'Completed';
    }
  }

  return 'Booked';
};

const formatDate = (value) => {
  if (!value) return 'Date not available';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

/* ----------------------------------
   CATEGORY STYLES
---------------------------------- */

const serviceThemes = {
  Electrical: {
    iconBg: '#FFF4DF',
    icon: '#B98232',
    accent: '#B98232',
    label: 'Electrical',
    Icon: Zap,
  },
  Cleaning: {
    iconBg: '#EAF5EE',
    icon: '#4B947B',
    accent: '#4B947B',
    label: 'Cleaning',
    Icon: Sparkles,
  },
  Plumbing: {
    iconBg: '#EAF3FC',
    icon: '#568DBD',
    accent: '#568DBD',
    label: 'Plumbing',
    Icon: Droplets,
  },
  Painting: {
    iconBg: '#FCEFE9',
    icon: '#C77C60',
    accent: '#C77C60',
    label: 'Painting',
    Icon: Paintbrush,
  },
  Carpentry: {
    iconBg: '#F4EFE5',
    icon: '#A8875D',
    accent: '#A8875D',
    label: 'Carpentry',
    Icon: Hammer,
  },
  'Home Care': {
    iconBg: '#F1ECF8',
    icon: '#9276BC',
    accent: '#9276BC',
    label: 'Home Care',
    Icon: House,
  },
};

const getServiceTheme = (booking) => {
  const serviceName = getServiceName(booking);

  const category =
    booking.category ||
    booking.serviceCategory ||
    booking.service?.category ||
    booking.vendor?.category ||
    '';

  const normalizedCategory = String(category).toLowerCase();

  const categoryMatch = Object.keys(serviceThemes).find((key) =>
    normalizedCategory.includes(key.toLowerCase())
  );

  if (categoryMatch) return serviceThemes[categoryMatch];

  const searchText = `${category} ${serviceName}`.toLowerCase();

  const mappings = [
    {
      theme: 'Electrical',
      keywords: ['electrical', 'electric', 'wiring', 'switch', 'fan', 'light', 'power', 'socket'],
    },
    {
      theme: 'Cleaning',
      keywords: ['cleaning', 'deep clean', 'sofa', 'bathroom clean', 'kitchen clean', 'dusting'],
    },
    {
      theme: 'Plumbing',
      keywords: ['plumbing', 'plumber', 'pipe', 'leak', 'tap', 'faucet', 'drain', 'water', 'flush', 'wash basin', 'toilet repair', 'tank'],
    },
    {
      theme: 'Painting',
      keywords: ['painting', 'painter', 'paint', 'wall colour', 'wall color'],
    },
    {
      theme: 'Carpentry',
      keywords: ['carpentry', 'carpenter', 'wood', 'furniture', 'door', 'cabinet', 'shelf', 'bed repair'],
    },
    {
      theme: 'Home Care',
      keywords: ['home care', 'pest', 'ac service', 'air conditioner', 'appliance', 'maintenance', 'refrigerator', 'washing machine'],
    },
  ];

  const matched = mappings.find((item) =>
    item.keywords.some((keyword) => searchText.includes(keyword))
  );

  return matched
    ? serviceThemes[matched.theme]
    : {
        iconBg: '#EAF0E5',
        icon: '#64866B',
        accent: '#64866B',
        label: 'Home Service',
        Icon: Wrench,
      };
};

/* ----------------------------------
   STATUS
---------------------------------- */

function StatusBadge({ status }) {
  const styles = {
    Booked: 'bg-[#EAF3E9] text-[#4D7653]',
    'In Progress': 'bg-[#FFF3DF] text-[#A97932]',
    Completed: 'bg-[#EEF2EE] text-[#64796A]',
    Cancelled: 'bg-[#FCEDE9] text-[#B65D50]',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-semibold ${styles[status] || styles.Booked}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

/* ----------------------------------
   NAVBAR
---------------------------------- */

function SiteNavbar() {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 border-b border-[#E8E9E0] bg-[#F7F6F0]/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-[72px] max-w-[1380px] items-center justify-between px-6 lg:px-12">
        <button
          onClick={() => navigate('/')}
          aria-label="Go to homepage"
          className="text-[29px] font-black tracking-[-2px] text-[#203B35] transition hover:opacity-75"
        >
          serveon<span className="text-[#78977B]">.</span>
        </button>

        <span className="hidden text-[10px] font-medium tracking-wide text-[#89948A] sm:block">
          Your service history
        </span>
      </nav>
    </header>
  );
}

/* ----------------------------------
   BOOKING CARD
---------------------------------- */

function BookingCard({ booking, onCancel, onDelete }) {
  const bookingId = getId(booking);
  const status = getStatus(booking);
  const theme = getServiceTheme(booking);
  const ServiceIcon = theme.Icon;

  const isActive = status === 'Booked' || status === 'In Progress';

  return (
    <article className="group rounded-[20px] border border-[#E8EAE3] bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D5E1D5] hover:shadow-[0_12px_30px_rgba(32,59,53,0.07)] sm:p-6">
      {/* TOP SECTION */}

      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3.5">
          <div
            className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[15px]"
            style={{
              backgroundColor: theme.iconBg,
              color: theme.icon,
            }}
          >
            <ServiceIcon size={21} strokeWidth={1.8} />
          </div>

          <div className="min-w-0">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <span
                className="text-[9px] font-bold uppercase tracking-[1.4px]"
                style={{ color: theme.accent }}
              >
                {theme.label}
              </span>
              <span className="h-1 w-1 rounded-full bg-[#CDD4CC]" />
              <span className="text-[9px] text-[#9AA39A]">
                {bookingId || 'Booking'}
              </span>
            </div>

            <h3 className="truncate text-[15px] font-semibold tracking-[-0.3px] text-[#203B35] sm:text-[16px]">
              {getServiceName(booking)}
            </h3>

            <p className="mt-1 truncate text-[11px] text-[#89948A]">
              {getVendorName(booking)}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-2">
          <StatusBadge status={status} />
          <p className="text-[15px] font-bold tracking-tight text-[#315E50]">
            {getPrice(booking)}
          </p>
        </div>
      </div>

      {/* DIVIDER */}

      <div className="my-5 h-px bg-[#EEF0EA]" />

      {/* BOOKING DETAILS */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F5F7F2] text-[#78917F]">
            <CalendarDays size={15} />
          </div>
          <div className="min-w-0">
            <p className="text-[9px] font-medium text-[#9AA39A]">Date</p>
            <p className="mt-0.5 truncate text-[11px] font-semibold text-[#405B4B]">
              {formatDate(booking.selectedDate || booking.date)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F5F7F2] text-[#78917F]">
            <Clock3 size={15} />
          </div>
          <div className="min-w-0">
            <p className="text-[9px] font-medium text-[#9AA39A]">Time</p>
            <p className="mt-0.5 truncate text-[11px] font-semibold text-[#405B4B]">
              {booking.selectedTime || booking.time || 'Not selected'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F5F7F2] text-[#78917F]">
            <MapPin size={15} />
          </div>
          <div className="min-w-0">
            <p className="text-[9px] font-medium text-[#9AA39A]">Location</p>
            <p className="mt-0.5 truncate text-[11px] font-semibold text-[#405B4B]">
              {booking.location || 'Not available'}
            </p>
          </div>
        </div>
      </div>

      {/* BOTTOM ACTION AREA */}

      <div className="mt-5 flex items-center justify-between border-t border-[#EEF0EA] pt-4">
        <p className="text-[9px] text-[#A0A99F]">
          Booking reference <span className="ml-1 font-semibold text-[#748477]">{bookingId || 'N/A'}</span>
        </p>

        {isActive ? (
          <button
            onClick={() => onCancel(bookingId)}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[10px] font-semibold text-[#B65D50] transition hover:bg-[#FCEDE9]"
          >
            <X size={13} />
            Cancel booking
          </button>
        ) : status === 'Cancelled' ? (
          <button
            onClick={() => onDelete(bookingId)}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[10px] font-semibold text-[#B65D50] transition hover:bg-[#FCEDE9]"
          >
            <Trash2 size={13} />
            Delete booking
          </button>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#64866B]">
            <CheckCircle2 size={14} />
            Service completed
          </span>
        )}
      </div>
    </article>
  );
}

/* ----------------------------------
   MY BOOKINGS PAGE
---------------------------------- */

export default function MyBookingsPage() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const isLoggedIn =
      localStorage.getItem('serveonLoggedIn') === 'true';

    if (!isLoggedIn) {
      navigate('/login', {
        replace: true,
        state: {
          mode: 'login',
          returnTo: '/my-bookings',
        },
      });

      return;
    }

    try {
      const saved = JSON.parse(
        localStorage.getItem('serveonBookings') || '[]'
      );

      setBookings(Array.isArray(saved) ? saved : []);
    } catch {
      setBookings([]);
    }

    setAuthChecked(true);
  }, [navigate]);

  const updateBookings = (updated) => {
    setBookings(updated);
    localStorage.setItem('serveonBookings', JSON.stringify(updated));
  };

  const cancelBooking = (bookingId) => {
    const updated = bookings.filter(
      (booking) => String(getId(booking)) !== String(bookingId)
    );

    updateBookings(updated);
  };

  const deleteBooking = (bookingId) => {
    const updated = bookings.filter(
      (booking) => String(getId(booking)) !== String(bookingId)
    );

    updateBookings(updated);
  };

  if (!authChecked) return null;

  const activeCount = bookings.filter((booking) => {
    const status = getStatus(booking);
    return status === 'Booked' || status === 'In Progress';
  }).length;

  const completedCount = bookings.filter(
    (booking) => getStatus(booking) === 'Completed'
  ).length;

  return (
    <div className="min-h-screen bg-[#F7F6F0] text-[#203B35]">
      <SiteNavbar />

      <main className="mx-auto max-w-[1380px] px-6 pb-16 pt-9 sm:px-8 lg:px-12 lg:pt-12">

        {/* PAGE HEADING */}

        <div className="mb-9">
          <button
            onClick={() => navigate('/')}
            className="mb-7 inline-flex items-center gap-2 text-[11px] font-medium text-[#849087] transition hover:text-[#315E50]"
          >
            <ArrowLeft size={14} />
            Back to home
          </button>

          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[2.5px] text-[#829781]">
                Your service activity
              </p>

              <h1 className="mt-2 text-[34px] font-semibold tracking-[-1.8px] sm:text-[40px]">
                My bookings<span className="text-[#64866B]">.</span>
              </h1>

              <p className="mt-2 text-[12px] text-[#89948A]">
                All your home services, organised in one place.
              </p>
            </div>

            <button
              onClick={() => navigate('/services')}
              className="inline-flex items-center gap-2 rounded-full bg-[#315E50] px-5 py-3 text-[11px] font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#254B3F] hover:shadow-md"
            >
              <Plus size={14} />
              Book a service
            </button>
          </div>
        </div>

        {/* OVERVIEW */}

        {bookings.length > 0 && (
          <div className="mb-8 grid grid-cols-3 gap-3 sm:gap-4">
            <div className="rounded-[16px] border border-[#E8EAE3] bg-white p-3.5 sm:p-5">
              <p className="text-[9px] font-medium text-[#929B91] sm:text-[10px]">
                Total bookings
              </p>
              <p className="mt-2 text-[23px] font-semibold tracking-tight text-[#315E50] sm:text-[27px]">
                {bookings.length}
              </p>
            </div>

            <div className="rounded-[16px] border border-[#E8EAE3] bg-white p-3.5 sm:p-5">
              <p className="text-[9px] font-medium text-[#929B91] sm:text-[10px]">
                Active bookings
              </p>
              <p className="mt-2 text-[23px] font-semibold tracking-tight text-[#64866B] sm:text-[27px]">
                {activeCount}
              </p>
            </div>

            <div className="rounded-[16px] border border-[#E8EAE3] bg-white p-3.5 sm:p-5">
              <p className="text-[9px] font-medium text-[#929B91] sm:text-[10px]">
                Completed
              </p>
              <p className="mt-2 text-[23px] font-semibold tracking-tight text-[#526B59] sm:text-[27px]">
                {completedCount}
              </p>
            </div>
          </div>
        )}

        {/* BOOKINGS LIST */}

        <div>
          {bookings.length > 0 ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between px-1">
                <h2 className="text-[13px] font-semibold text-[#315E50]">
                  Your appointments
                </h2>
                <span className="text-[10px] text-[#929B91]">
                  {bookings.length} {bookings.length === 1 ? 'booking' : 'bookings'}
                </span>
              </div>

              {bookings.map((booking, index) => (
                <BookingCard
                  key={getId(booking) || index}
                  booking={booking}
                  onCancel={cancelBooking}
                  onDelete={deleteBooking}
                />
              ))}
            </div>
          ) : (

            /* EMPTY STATE */

            <div className="rounded-[24px] border border-[#E8EAE2] bg-white px-5 py-16 text-center sm:py-20">
              <div className="mx-auto flex h-[68px] w-[68px] items-center justify-center rounded-[22px] bg-[#EAF0E5] text-[#64866B]">
                <ClipboardList size={28} strokeWidth={1.6} />
              </div>

              <h3 className="mt-5 text-[19px] font-semibold tracking-tight text-[#315E50]">
                No bookings yet
              </h3>

              <p className="mx-auto mt-2 max-w-[300px] text-[11px] leading-5 text-[#929B91]">
                Your service bookings will appear here once you book a professional.
              </p>

              <button
                onClick={() => navigate('/services')}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#315E50] px-6 py-3 text-[11px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#254B3F]"
              >
                Explore services
                <ArrowRight size={14} />
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
