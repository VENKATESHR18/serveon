
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  UserRound,
  Star,
  Wrench,
  ClipboardCheck,
  MessageSquareText,
  History,
  LogOut,
  UserCircle,
  ChevronDown,
  X,
} from 'lucide-react';

/* ----------------------------------
   SERVICE THEMES
---------------------------------- */

const defaultTheme = {
  bg: '#DDE7D8',
  soft: '#F3F6F0',
  border: '#D6E2D1',
  accent: '#64866B',
  dark: '#315E50',
  button: '#315E50',
  hover: '#254B3F',
};

const serviceThemes = {
  Electrical: {
    bg: '#F9E8C5',
    soft: '#FFF8EA',
    border: '#F0DDB8',
    accent: '#C28A32',
    dark: '#8A5D1F',
    button: '#A87527',
    hover: '#895C20',
  },
  Cleaning: {
    bg: '#D6F0E8',
    soft: '#F0FAF6',
    border: '#C8E8DC',
    accent: '#4B9D85',
    dark: '#286D5B',
    button: '#347F6B',
    hover: '#286653',
  },
  Plumbing: {
    bg: '#DCEAF8',
    soft: '#F1F7FD',
    border: '#CDDFEF',
    accent: '#568DBD',
    dark: '#315F88',
    button: '#3E75A3',
    hover: '#315F88',
  },
  Painting: {
    bg: '#F8E0D5',
    soft: '#FFF5F0',
    border: '#F0D4C6',
    accent: '#C77C60',
    dark: '#95543E',
    button: '#AD674D',
    hover: '#92533D',
  },
  Carpentry: {
    bg: '#EDE2D1',
    soft: '#FAF6EF',
    border: '#E4D7C3',
    accent: '#A8875D',
    dark: '#765B3B',
    button: '#8C704C',
    hover: '#725A3D',
  },
  'Home Care': {
    bg: '#E9E1F7',
    soft: '#F7F3FC',
    border: '#DED3EF',
    accent: '#9276BC',
    dark: '#644B8D',
    button: '#7960A5',
    hover: '#624B8A',
  },
};

const serviceKeywords = {
  Electrical: [
    'electrical', 'electrician', 'wiring', 'fan repair',
    'light repair', 'switch', 'socket', 'ac repair',
    'ac service', 'air conditioner', 'appliance repair',
    'motor repair', 'inverter',
  ],
  Cleaning: [
    'cleaning', 'deep clean', 'house cleaning',
    'bathroom cleaning', 'kitchen cleaning',
    'sofa cleaning', 'carpet cleaning', 'sanitization',
  ],
  Plumbing: [
    'plumbing', 'plumber', 'pipe', 'tap repair',
    'leakage', 'water tank', 'drainage',
    'bathroom fitting', 'water heater',
  ],
  Painting: [
    'painting', 'painter', 'wall paint',
    'interior painting', 'exterior painting',
    'wall texture', 'whitewash',
  ],
  Carpentry: [
    'carpentry', 'carpenter', 'furniture',
    'woodwork', 'door repair', 'cupboard',
    'wardrobe', 'bed repair', 'shelf installation',
  ],
  'Home Care': [
    'home care', 'elder care', 'senior care',
    'baby care', 'nursing', 'patient care',
    'home assistance',
  ],
};

function getServiceTheme(service) {
  const serviceName =
    typeof service === 'string'
      ? service
      : service?.name || service?.title || '';

  const categoryName =
    typeof service === 'object' && service
      ? [
          service.category,
          service.categoryName,
          service.type,
          service.serviceCategory,
          serviceName,
        ]
          .filter(Boolean)
          .join(' ')
      : serviceName;

  const normalized = categoryName.toLowerCase();

  const matchedCategory = Object.keys(serviceThemes).find((category) => {
    if (normalized.includes(category.toLowerCase())) return true;

    return serviceKeywords[category]?.some((keyword) =>
      normalized.includes(keyword)
    );
  });

  return matchedCategory
    ? serviceThemes[matchedCategory]
    : defaultTheme;
}

function formatDate(dateString) {
  if (!dateString) return 'Not selected';

  const date = new Date(`${dateString}T00:00:00`);

  if (Number.isNaN(date.getTime())) return dateString;

  return date.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/* ----------------------------------
   HEADER
---------------------------------- */

function SiteNavbar({ navigate, user, onLogout }) {
  const [profileOpen, setProfileOpen] = useState(false);

  const getInitial = (name) =>
    name?.trim()?.charAt(0)?.toUpperCase() || 'U';

  const goTo = (path) => {
    setProfileOpen(false);
    navigate(path);
  };

  return (
    <header className="relative z-50 h-[68px] shrink-0 border-b border-[#E8E9E0] bg-[#F7F6F0]/95 backdrop-blur-md">
      <nav className="mx-auto flex h-full max-w-[1380px] items-center justify-between px-6 lg:px-12">

        <button
          onClick={() => goTo('/')}
          className="group text-[27px] font-black tracking-[-2px] text-[#203B35] transition"
        >
          serveon<span className="text-[#78977B] transition group-hover:text-[#315E50]">.</span>
        </button>

       
      </nav>
    </header>
  );
}

/* ----------------------------------
   REUSABLE DETAIL ITEM
---------------------------------- */

function DetailItem({ icon: Icon, label, value, theme }) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
        style={{ backgroundColor: theme.soft, color: theme.dark }}
      >
        <Icon size={17} />
      </div>

      <div className="min-w-0">
        <p className="text-[9px] font-bold tracking-[0.13em] text-[#9AA59A]">
          {label}
        </p>
        <p className="mt-1 break-words text-xs font-semibold leading-5 text-[#315044]">
          {value || 'Not selected'}
        </p>
      </div>
    </div>
  );
}

/* ----------------------------------
   MAIN PAGE
---------------------------------- */

export default function BookingSummaryPage() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const service = state?.service;
  const vendor = state?.vendor;
  const location = state?.location;
  const selectedDate = state?.selectedDate;
  const selectedTime = state?.selectedTime;
  const bookingNote = state?.bookingNote || '';

  const serviceName =
    typeof service === 'string'
      ? service
      : service?.name || service?.title || 'Home Service';

  const vendorName =
    vendor?.name || vendor?.vendorName || 'Selected Professional';

  const vendorPrice =
    vendor?.price || vendor?.startingPrice || vendor?.charges || null;

  const theme = getServiceTheme(service);

  const [confirmed, setConfirmed] = useState(false);
  const [bookingId, setBookingId] = useState('');

  const [user, setUser] = useState(() => {
    try {
      const isLoggedIn = localStorage.getItem('serveonLoggedIn');
      const savedUser = localStorage.getItem('serveonUser');

      return isLoggedIn === 'true' && savedUser
        ? JSON.parse(savedUser)
        : null;
    } catch {
      return null;
    }
  });

  const handleLogout = () => {
    localStorage.removeItem('serveonLoggedIn');
    setUser(null);
    navigate('/');
  };

  const handleLoginRequired = () => {
    navigate('/login', {
      state: {
        from: '/booking-summary',
        bookingState: {
          service,
          vendor,
          location,
          selectedDate,
          selectedTime,
          bookingNote,
        },
      },
    });
  };

  const handleConfirm = () => {
    const isLoggedIn =
      localStorage.getItem('serveonLoggedIn') === 'true';

    if (!isLoggedIn || !user) {
      handleLoginRequired();
      return;
    }

    const id = `SRV${Date.now().toString().slice(-8)}`;

    const booking = {
      bookingId: id,
      service: serviceName,
      vendor,
      location,
      selectedDate,
      selectedTime,
      bookingNote,
      price: vendorPrice,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };

    let existingBookings = [];

    try {
      existingBookings = JSON.parse(
        localStorage.getItem('serveonBookings') || '[]'
      );

      if (!Array.isArray(existingBookings)) {
        existingBookings = [];
      }
    } catch {
      existingBookings = [];
    }

    localStorage.setItem(
      'serveonBookings',
      JSON.stringify([booking, ...existingBookings])
    );

    setBookingId(id);
    setConfirmed(true);
  };

  /* ----------------------------------
     CONFIRMATION TICKET
  ---------------------------------- */

  if (confirmed) {
    return (
      <div className="flex h-[100dvh] flex-col overflow-hidden bg-[#F7F6F0] text-[#203B35]">
        <SiteNavbar
          navigate={navigate}
          user={user}
          onLogout={handleLogout}
        />

        <main className="flex min-h-0 flex-1 items-center justify-center overflow-hidden px-4 py-3">
          <div className="w-full max-w-[450px]">

            <div className="mb-3 text-center">
              <div
                className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm"
                style={{ backgroundColor: theme.bg, color: theme.dark }}
              >
                <CheckCircle2 size={25} />
              </div>

              <h1 className="mt-2 text-xl font-bold tracking-tight">
                Booking confirmed!
              </h1>

              <p className="mt-1 text-[11px] text-[#89958B]">
                Your service ticket is ready.
              </p>
            </div>

            <div className="overflow-hidden rounded-[22px] border border-[#EBEEE7] bg-white shadow-[0_16px_45px_rgba(32,59,53,0.10)]">

              <div
                className="relative overflow-hidden px-5 py-4"
                style={{ backgroundColor: theme.bg }}
              >
                <div className="absolute -right-8 -top-12 h-36 w-36 rounded-full bg-white/30" />
                <div className="absolute -bottom-16 right-20 h-32 w-32 rounded-full bg-white/20" />

                <div className="relative flex items-center justify-between">
                  <div>
                    <p
                      className="text-[9px] font-bold tracking-[0.2em]"
                      style={{ color: theme.dark }}
                    >
                      SERVEON.
                    </p>

                    <h2 className="mt-1.5 text-lg font-bold tracking-tight">
                      SERVICE TICKET
                    </h2>

                    <p
                      className="mt-1 text-[9px]"
                      style={{ color: theme.dark }}
                    >
                      Your everyday service partner
                    </p>
                  </div>

                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm"
                    style={{ color: theme.dark }}
                  >
                    <CheckCircle2 size={24} />
                  </div>
                </div>

                <div className="relative mt-4 flex items-center justify-between">
                  <span
                    className="rounded-full bg-white/90 px-3 py-1.5 text-[9px] font-bold tracking-wide"
                    style={{ color: theme.dark }}
                  >
                    <span className="mr-1">●</span> CONFIRMED
                  </span>

                  <span
                    className="text-[9px] font-bold tracking-wider"
                    style={{ color: theme.dark }}
                  >
                    BOOKING RECEIPT
                  </span>
                </div>
              </div>

              <div className="px-5 py-4">
                <p className="text-[9px] font-bold tracking-[0.16em] text-[#9AA59A]">
                  BOOKING REFERENCE
                </p>

                <div className="mt-1 flex items-center justify-between gap-3">
                  <h3
                    className="text-[23px] font-bold tracking-[0.04em]"
                    style={{ color: theme.dark }}
                  >
                    {bookingId}
                  </h3>

                  <span
                    className="rounded-lg px-2.5 py-1.5 text-[9px] font-bold"
                    style={{ backgroundColor: theme.soft, color: theme.dark }}
                  >
                    #{bookingId.slice(-4)}
                  </span>
                </div>

                <div className="my-3 border-t-2 border-dashed border-[#E5EBE2]" />

                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: theme.bg, color: theme.dark }}
                  >
                    <Wrench size={18} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[9px] font-bold tracking-wider text-[#9AA59A]">
                      SERVICE BOOKED
                    </p>
                    <p className="mt-1 text-xs font-bold">
                      {serviceName}
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
                  <DetailItem
                    icon={UserRound}
                    label="PROFESSIONAL"
                    value={vendorName}
                    theme={theme}
                  />

                  <DetailItem
                    icon={CalendarDays}
                    label="BOOKING DATE"
                    value={formatDate(selectedDate)}
                    theme={theme}
                  />

                  <DetailItem
                    icon={Clock3}
                    label="TIME SLOT"
                    value={selectedTime}
                    theme={theme}
                  />

                  <DetailItem
                    icon={ShieldCheck}
                    label="ESTIMATED PRICE"
                    value={vendorPrice || 'To be confirmed'}
                    theme={theme}
                  />

                  {location && (
                    <div className="col-span-2">
                      <DetailItem
                        icon={MapPin}
                        label="SERVICE LOCATION"
                        value={location}
                        theme={theme}
                      />
                    </div>
                  )}

                  {bookingNote && (
                    <div className="col-span-2">
                      <DetailItem
                        icon={MessageSquareText}
                        label="ADDITIONAL NOTES"
                        value={bookingNote}
                        theme={theme}
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="relative flex items-center">
                <div className="-ml-3 h-6 w-6 shrink-0 rounded-full bg-[#F7F6F0]" />
                <div className="flex-1 border-t-2 border-dashed border-[#E5EBE2]" />
                <div className="-mr-3 h-6 w-6 shrink-0 rounded-full bg-[#F7F6F0]" />
              </div>

              <div className="px-5 py-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[9px] font-semibold tracking-wider text-[#9AA59A]">
                      BOOKING STATUS
                    </p>
                    <p
                      className="mt-1 text-[10px] font-bold"
                      style={{ color: theme.dark }}
                    >
                      Successfully created
                    </p>
                  </div>

                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-xl"
                    style={{ backgroundColor: theme.bg, color: theme.dark }}
                  >
                    <ShieldCheck size={19} />
                  </div>
                </div>

                <button
                  onClick={() => navigate('/my-bookings')}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
                  style={{ backgroundColor: theme.button }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = theme.hover;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = theme.button;
                  }}
                >
                  Track my booking
                  <ArrowRight size={15} />
                </button>

                <button
                  onClick={() => navigate('/')}
                  className="mt-1.5 w-full rounded-xl py-2 text-[10px] font-semibold text-[#89958B] transition hover:bg-[#F5F7F2] hover:text-[#315E50]"
                >
                  Back to home
                </button>
              </div>
            </div>

            <p className="mt-2 text-center text-[9px] font-semibold tracking-wide text-[#A0AAA0]">
              THANK YOU FOR CHOOSING SERVEON.
            </p>
          </div>
        </main>
      </div>
    );
  }

  /* ----------------------------------
     BOOKING SUMMARY
  ---------------------------------- */

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden bg-[#F7F6F0] text-[#203B35]">
      <SiteNavbar
        navigate={navigate}
        user={user}
        onLogout={handleLogout}
      />

      <main className="mx-auto flex min-h-0 w-full max-w-[1380px] flex-1 flex-col overflow-hidden px-5 py-4 sm:px-7 sm:py-5 lg:px-12 lg:py-6">

        <button
          onClick={() =>
            navigate('/schedule', {
              state: {
                service,
                vendor,
                location,
                selectedDate,
                selectedTime,
                bookingNote,
              },
            })
          }
          className="mb-3 flex shrink-0 items-center gap-2 self-start rounded-lg py-1 text-xs font-semibold text-[#87948A] transition hover:translate-x-[-2px] hover:text-[#315E50]"
        >
          <ArrowLeft size={16} />
          Back to schedule
        </button>

        <div className="mb-4 shrink-0">
          <p
            className="mb-1.5 text-[10px] font-bold tracking-[0.2em]"
            style={{ color: theme.accent }}
          >
            FINAL STEP · 04 OF 04
          </p>

          <h1 className="text-[29px] font-bold tracking-[-0.05em] sm:text-[35px]">
            Review your booking
          </h1>

          <p className="mt-1 text-xs text-[#89958B]">
            One last check before your service is booked.
          </p>
        </div>

        {/* PROGRESS */}

        <div className="mb-4 flex shrink-0 items-center rounded-2xl border border-[#E5EBE2] bg-[#FFFDF7] px-3 py-3 shadow-[0_3px_12px_rgba(32,59,53,0.025)] sm:px-6">
          {[
            ['01', 'Service'],
            ['02', 'Vendor'],
            ['03', 'Schedule'],
            ['04', 'Confirm'],
          ].map(([number, label], index) => (
            <div
              key={number}
              className="flex flex-1 items-center gap-2 sm:gap-3"
            >
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold shadow-sm"
                style={
                  index === 3
                    ? {
                        backgroundColor: theme.button,
                        color: '#fff',
                      }
                    : {
                        backgroundColor: theme.bg,
                        color: theme.dark,
                      }
                }
              >
                {index === 3 ? <CheckCircle2 size={16} /> : number}
              </div>

              <span
                className={`hidden text-[11px] font-semibold sm:block ${
                  index === 3 ? 'text-[#203B35]' : 'text-[#89958B]'
                }`}
              >
                {label}
              </span>

              {index !== 3 && (
                <div className="h-px flex-1 bg-[#E3EAE0]" />
              )}
            </div>
          ))}
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-1 items-start gap-4 overflow-hidden lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-5">

          {/* BOOKING DETAILS */}

          <section className="min-h-0 overflow-hidden rounded-[22px] border border-[#E5EBE2] bg-[#FFFDF7] shadow-[0_5px_20px_rgba(32,59,53,0.035)]">

            <div
              className="flex items-center gap-3 border-b px-5 py-3.5 sm:px-6"
              style={{ borderColor: theme.border }}
            >
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ backgroundColor: theme.bg, color: theme.dark }}
              >
                <ClipboardCheck size={20} />
              </div>

              <div>
                <h2 className="text-sm font-bold">Booking details</h2>
                <p className="mt-0.5 text-[10px] text-[#96A096]">
                  Your selected service information
                </p>
              </div>

              <span
                className="ml-auto rounded-full px-3 py-1 text-[9px] font-bold"
                style={{ backgroundColor: theme.soft, color: theme.dark }}
              >
                REVIEW
              </span>
            </div>

            <div className="space-y-3.5 p-5 sm:p-6">

              {/* SERVICE */}

              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: theme.soft, color: theme.dark }}
                >
                  <Wrench size={18} />
                </div>

                <div className="min-w-0">
                  <p className="text-[9px] font-bold tracking-[0.13em] text-[#9AA59A]">
                    SELECTED SERVICE
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#315044]">
                    {serviceName}
                  </p>
                </div>
              </div>

              <div className="h-px bg-[#EDF0EB]" />

              {/* VENDOR */}

              <div className="flex items-center gap-3">
                {vendor?.image || vendor?.profileImage ? (
                  <img
                    src={vendor.image || vendor.profileImage}
                    alt={vendorName}
                    className="h-12 w-12 shrink-0 rounded-2xl border border-[#EDF0EB] object-cover"
                  />
                ) : (
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: theme.bg, color: theme.dark }}
                  >
                    <UserRound size={21} />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <p className="text-[9px] font-bold tracking-[0.13em] text-[#9AA59A]">
                    SELECTED PROFESSIONAL
                  </p>

                  <p className="mt-1 truncate text-sm font-bold text-[#315044]">
                    {vendorName}
                  </p>

                  {vendor?.rating && (
                    <div className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-[#AA8A47]">
                      <Star size={11} fill="currentColor" />
                      {vendor.rating}
                    </div>
                  )}
                </div>

                <span
                  className="rounded-full px-3 py-1.5 text-[9px] font-bold"
                  style={{ backgroundColor: theme.bg, color: theme.dark }}
                >
                  Selected
                </span>
              </div>

              <div className="h-px bg-[#EDF0EB]" />

              {/* DATE AND TIME */}

              <div className="grid gap-4 sm:grid-cols-2">
                <DetailItem
                  icon={CalendarDays}
                  label="BOOKING DATE"
                  value={formatDate(selectedDate)}
                  theme={theme}
                />

                <DetailItem
                  icon={Clock3}
                  label="TIME SLOT"
                  value={selectedTime}
                  theme={theme}
                />
              </div>

              {/* LOCATION */}

              {location && (
                <>
                  <div className="h-px bg-[#EDF0EB]" />

                  <DetailItem
                    icon={MapPin}
                    label="SERVICE LOCATION"
                    value={location}
                    theme={theme}
                  />
                </>
              )}

              {/* NOTES */}

              {bookingNote && (
                <>
                  <div className="h-px bg-[#EDF0EB]" />

                  <DetailItem
                    icon={MessageSquareText}
                    label="ADDITIONAL INSTRUCTIONS"
                    value={bookingNote}
                    theme={theme}
                  />
                </>
              )}
            </div>
          </section>

          {/* PRICE AND CONFIRMATION */}

          <aside className="space-y-4">

            {/* PRICE CARD */}

            <section className="rounded-[22px] border border-[#E5EBE2] bg-[#FFFDF7] p-5 shadow-[0_5px_20px_rgba(32,59,53,0.035)]">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold">Price details</h2>
                  <p className="mt-1 text-[10px] text-[#9AA59A]">
                    Estimated service charges
                  </p>
                </div>

                <div
                  className="flex h-9 w-9 items-center justify-center rounded-xl"
                  style={{ backgroundColor: theme.bg, color: theme.dark }}
                >
                  <ClipboardCheck size={17} />
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 text-xs">
                <span className="text-[#89958B]">
                  Service starting price
                </span>

                <span className="font-semibold text-[#203B35]">
                  {vendorPrice || 'To be confirmed'}
                </span>
              </div>

              <div className="my-4 h-px bg-[#EDF0EB]" />

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-bold">
                  Estimated total
                </span>

                <span
                  className="text-xl font-bold tracking-tight"
                  style={{ color: theme.dark }}
                >
                  {vendorPrice || 'To be confirmed'}
                </span>
              </div>

              <p className="mt-3 rounded-xl px-3 py-2.5 text-[10px] leading-4 text-[#89958B]"
                style={{ backgroundColor: theme.soft }}
              >
                Final charges may vary depending on the actual work required.
              </p>
            </section>

            {/* CONFIRMATION CARD */}

            <section
              className="rounded-[22px] border p-5 shadow-[0_5px_20px_rgba(32,59,53,0.035)]"
              style={{
                borderColor: theme.border,
                backgroundColor: theme.soft,
              }}
            >
              <div className="flex items-start gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm"
                  style={{ color: theme.dark }}
                >
                  <ShieldCheck size={20} />
                </div>

                <div>
                  <h2
                    className="text-sm font-bold"
                    style={{ color: theme.dark }}
                  >
                    {user ? 'Ready to confirm?' : 'Login required'}
                  </h2>

                  <p className="mt-1 text-[10px] leading-4 text-[#718273]">
                    {user
                      ? 'Your details look good. Confirm your service booking to finish.'
                      : 'Log in to your SERVEON account before confirming this booking.'}
                  </p>
                </div>
              </div>

              <button
                onClick={user ? handleConfirm : handleLoginRequired}
                className="mt-4 flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-xs font-bold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
                style={{ backgroundColor: theme.button }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = theme.hover;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = theme.button;
                }}
              >
                {user ? 'Confirm booking' : 'Log in to confirm'}
                <ArrowRight size={17} />
              </button>

              {!user && (
                <p className="mt-2.5 text-center text-[9px] font-semibold text-[#A47750]">
                  Booking is available only for logged-in users.
                </p>
              )}

              {user && (
                <p className="mt-2.5 text-center text-[9px] text-[#89958B]">
                  No online payment is collected in this demo.
                </p>
              )}
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
}
