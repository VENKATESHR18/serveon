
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
  FileText,
  MessageSquareText,
  ChevronRight,
} from 'lucide-react';

const timeSlots = [
  {
    label: 'Morning',
    subtitle: '08 AM – 11 AM',
    times: ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM'],
  },
  {
    label: 'Afternoon',
    subtitle: '12 PM – 03 PM',
    times: ['12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM'],
  },
  {
    label: 'Evening',
    subtitle: '04 PM – 06 PM',
    times: ['04:00 PM', '05:00 PM', '06:00 PM'],
  },
];

const categoryThemes = {
  Electrical: {
    color: '#D49A25',
    light: '#FFF0C9',
    text: '#805A12',
    soft: '#FFFAEF',
    border: '#F0DFB9',
    background: '#FFFDF8',
  },
  Cleaning: {
    color: '#279C91',
    light: '#DDF3EE',
    text: '#17675F',
    soft: '#EFF9F6',
    border: '#CDE8E1',
    background: '#F8FDFB',
  },
  Plumbing: {
    color: '#4385C5',
    light: '#E1EEFC',
    text: '#285A8B',
    soft: '#F0F6FD',
    border: '#D5E4F4',
    background: '#F8FBFF',
  },
  Painting: {
    color: '#D77C50',
    light: '#F9E5D9',
    text: '#914B2D',
    soft: '#FEF3ED',
    border: '#F0D9CC',
    background: '#FFFAF7',
  },
  Carpentry: {
    color: '#9B7958',
    light: '#EDE1D3',
    text: '#705239',
    soft: '#F6F0E9',
    border: '#E7DACA',
    background: '#FCFAF7',
  },
  'Home Care': {
    color: '#8A75B5',
    light: '#EAE3F5',
    text: '#5E4A88',
    soft: '#F5F1FA',
    border: '#E3D9F0',
    background: '#FBF9FE',
  },
};

function getToday() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function formatDate(dateString) {
  if (!dateString) return '';

  return new Date(`${dateString}T00:00:00`).toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function SchedulePage() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const service = state?.service;
  const vendor = state?.vendor;
  const location = state?.location || 'Chennai';

  const serviceName =
    typeof service === 'string'
      ? service
      : service?.name || service?.title || 'Home Service';

  const category =
    typeof service === 'object' ? service?.category : '';

  const vendorName =
    vendor?.name || vendor?.vendorName || 'Selected Professional';

  const vendorPrice =
    vendor?.price || vendor?.startingPrice || vendor?.charges || null;

  const colors = categoryThemes[category] || {
    color: '#527A5C',
    light: '#EAF1E8',
    text: '#315E50',
    soft: '#F0F4ED',
    border: '#E1E9DE',
    background: '#FCFDFB',
  };

  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [bookingNote, setBookingNote] = useState('');
  const [error, setError] = useState('');

  const handleContinue = () => {
    if (!selectedDate) {
      setError('Please select a booking date.');
      return;
    }

    if (!selectedTime) {
      setError('Please select a preferred time slot.');
      return;
    }

    navigate('/booking-summary', {
      state: {
        service,
        vendor,
        location,
        selectedDate,
        selectedTime,
        bookingNote: bookingNote.trim(),
      },
    });
  };

  return (
    <div
      className="min-h-screen text-[#203B35]"
      style={{ backgroundColor: '#F8F8F3' }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#E9EAE3] bg-[#F8F8F3]/95 backdrop-blur-xl">
        <nav className="mx-auto flex h-[76px] max-w-[1380px] items-center justify-between px-6 lg:px-12">
          <button
            onClick={() => navigate('/')}
            className="text-[27px] font-black tracking-[-2px] text-[#203B35]"
          >
            serveon<span style={{ color: colors.color }}>.</span>
          </button>

          <div className="flex items-center gap-2 rounded-full border border-[#E9EAE3] bg-white px-4 py-2.5 text-xs font-medium text-[#718078]">
            <MapPin size={14} style={{ color: colors.color }} />
            {location}
          </div>
        </nav>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-[1240px] px-5 py-8 lg:px-12 lg:py-10">

        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="mb-7 flex items-center gap-2 text-sm font-semibold text-[#839087] transition hover:text-[#315E50]"
        >
          <ArrowLeft size={16} />
          Back to vendors
        </button>

        {/* Heading */}
        <section className="mb-8">
          <div
            className="mb-4 inline-flex rounded-full px-3.5 py-1.5 text-[11px] font-bold"
            style={{
              backgroundColor: colors.light,
              color: colors.text,
            }}
          >
            {category || 'BOOKING DETAILS'}
          </div>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-bold tracking-[2px] text-[#91A094]">
                LET'S MAKE IT HAPPEN
              </p>

              <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-[40px]">
                Plan your visit
                <span style={{ color: colors.color }}>.</span>
              </h1>

              <p className="mt-3 max-w-lg text-sm leading-6 text-[#89958C]">
                Pick a date, choose a convenient time and tell us
                anything your professional should know.
              </p>
            </div>

            <div
              className="rounded-2xl border bg-white px-5 py-3.5"
              style={{ borderColor: colors.border }}
            >
              <p className="text-[10px] font-bold tracking-[1.3px] text-[#9AA49B]">
                YOUR PROFESSIONAL
              </p>

              <h3 className="mt-1.5 text-sm font-bold">
                {vendorName}
              </h3>

              <p
                className="mt-1 text-sm font-bold"
                style={{ color: colors.color }}
              >
                {serviceName}
              </p>
            </div>
          </div>
        </section>

        {/* Progress */}
        <div className="mb-9 flex flex-wrap items-center gap-2 text-[11px] font-semibold">
          {[
            { number: '01', label: 'Service', done: true },
            { number: '02', label: 'Vendor', done: true },
            { number: '03', label: 'Schedule', active: true },
            { number: '04', label: 'Confirm' },
          ].map((step, index) => (
            <div key={step.number} className="flex items-center gap-2">
              <div
                className="flex items-center gap-2 rounded-full px-3.5 py-2"
                style={{
                  backgroundColor: step.active
                    ? colors.light
                    : step.done
                      ? colors.color
                      : '#FFFFFF',
                  color: step.done
                    ? '#FFFFFF'
                    : step.active
                      ? colors.text
                      : '#A0AAA1',
                }}
              >
                {step.done ? (
                  <CheckCircle2 size={13} />
                ) : (
                  <span>{step.number}</span>
                )}

                {step.label}
              </div>

              {index !== 3 && (
                <ChevronRight
                  size={14}
                  className="text-[#C4CCC2]"
                />
              )}
            </div>
          ))}
        </div>

        <div className="grid items-start gap-7 lg:grid-cols-[1fr_340px]">

          {/* Left content */}
          <div className="space-y-5">

            {/* Selected service and professional */}
            <section
              className="overflow-hidden rounded-[20px] border bg-white"
              style={{ borderColor: colors.border }}
            >
              <div
                className="h-1 w-full"
                style={{ backgroundColor: colors.color }}
              />

              <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: colors.light,
                      color: colors.text,
                    }}
                  >
                    <Wrench size={19} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[10px] font-bold tracking-[1.3px] text-[#9AA49B]">
                      SELECTED SERVICE
                    </p>

                    <h2 className="mt-1 truncate text-sm font-bold text-[#354238]">
                      {serviceName}
                    </h2>
                  </div>
                </div>

                <div className="flex items-center gap-3 sm:border-l sm:border-[#EDF0EB] sm:pl-5">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: colors.light,
                      color: colors.text,
                    }}
                  >
                    <UserRound size={19} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[10px] font-bold tracking-[1.3px] text-[#9AA49B]">
                      YOUR PROFESSIONAL
                    </p>

                    <h2 className="mt-1 truncate text-sm font-bold text-[#354238]">
                      {vendorName}
                    </h2>

                    {vendor?.rating && (
                      <div className="mt-1 flex items-center gap-1 text-[10px] font-semibold text-[#9A854D]">
                        <Star size={11} fill="currentColor" />
                        {vendor.rating} rating
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* Date selection */}
            <section className="rounded-[20px] border border-[#E8E9E1] bg-white p-5 sm:p-7">
              <div className="mb-6 flex items-start gap-3">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: colors.light,
                    color: colors.text,
                  }}
                >
                  <CalendarDays size={19} />
                </div>

                <div>
                  <h2 className="text-base font-bold">
                    Select a date
                  </h2>

                  <p className="mt-1 text-xs text-[#96A096]">
                    When would you like the professional to visit?
                  </p>
                </div>
              </div>

              <div className="max-w-[360px]">
                <label
                  htmlFor="booking-date"
                  className="mb-2.5 block text-xs font-semibold text-[#526458]"
                >
                  Preferred booking date
                </label>

                <div
                  className="group relative flex min-h-[52px] w-full items-center rounded-xl border bg-[#FCFCF9] transition-all duration-200 focus-within:ring-2"
                  style={{
                    borderColor: selectedDate ? colors.color : '#E6E9E1',
                    '--tw-ring-color': colors.light,
                  }}
                >
                  <CalendarDays
                    size={17}
                    className="pointer-events-none absolute left-4 text-[#89958C] transition-colors"
                    style={{
                      color: selectedDate ? colors.color : undefined,
                    }}
                  />

                  <input
                    id="booking-date"
                    type="date"
                    min={getToday()}
                    value={selectedDate}
                    onChange={(e) => {
                      setSelectedDate(e.target.value);
                      setError('');
                    }}
                    className="h-[50px] w-full min-w-0 cursor-pointer rounded-xl bg-transparent pl-11 pr-3 text-sm font-medium text-[#354238] outline-none"
                  />
                </div>

                {selectedDate ? (
                  <div
                    className="mt-4 flex items-center gap-3 rounded-xl border px-3.5 py-3"
                    style={{
                      backgroundColor: colors.soft,
                      borderColor: colors.border,
                    }}
                  >
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: colors.light,
                        color: colors.text,
                      }}
                    >
                      <CheckCircle2 size={17} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[9px] font-bold tracking-[1px] text-[#96A096]">
                        SELECTED DATE
                      </p>

                      <p
                        className="mt-1 break-words text-xs font-semibold"
                        style={{ color: colors.text }}
                      >
                        {formatDate(selectedDate)}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="mt-2.5 text-[10px] text-[#A0A99F]">
                    Choose a date from today onwards.
                  </p>
                )}
              </div>
            </section>

            {/* Time selection */}
            <section className="rounded-[20px] border border-[#E8E9E1] bg-white p-5 sm:p-7">
              <div className="mb-7 flex items-start gap-3">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: colors.light,
                    color: colors.text,
                  }}
                >
                  <Clock3 size={19} />
                </div>

                <div>
                  <h2 className="text-base font-bold">
                    Choose a time slot
                  </h2>

                  <p className="mt-1 text-xs text-[#96A096]">
                    Select the time that suits your schedule.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {timeSlots.map((group) => (
                  <div key={group.label}>
                    <div className="mb-3 flex items-center justify-between">
                      <p className="text-xs font-bold text-[#526458]">
                        {group.label}
                      </p>

                      <p className="text-[10px] text-[#A0A99F]">
                        {group.subtitle}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {group.times.map((time) => {
                        const isSelected = selectedTime === time;

                        return (
                          <button
                            key={time}
                            type="button"
                            onClick={() => {
                              setSelectedTime(time);
                              setError('');
                            }}
                            className="flex items-center justify-center gap-2 rounded-xl border px-3 py-3.5 text-xs font-semibold transition duration-200 hover:-translate-y-0.5"
                            style={{
                              backgroundColor: isSelected
                                ? colors.light
                                : '#FFFFFF',
                              borderColor: isSelected
                                ? colors.color
                                : '#E8EAE3',
                              color: isSelected
                                ? colors.text
                                : '#718078',
                              boxShadow: isSelected
                                ? `0 0 0 1px ${colors.color}`
                                : 'none',
                            }}
                          >
                            {isSelected && (
                              <CheckCircle2 size={13} />
                            )}
                            {time}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {selectedTime && (
                <div
                  className="mt-6 flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold"
                  style={{
                    backgroundColor: colors.soft,
                    color: colors.text,
                  }}
                >
                  <Clock3 size={15} />
                  Selected time: {selectedTime}
                </div>
              )}
            </section>

            {/* Additional notes */}
            <section className="rounded-[20px] border border-[#E8E9E1] bg-white p-5 sm:p-7">
              <div className="mb-5 flex items-start gap-3">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: colors.light,
                    color: colors.text,
                  }}
                >
                  <MessageSquareText size={19} />
                </div>

                <div>
                  <h2 className="text-base font-bold">
                    Additional notes
                    <span className="ml-2 text-[10px] font-medium text-[#A2AAA0]">
                      OPTIONAL
                    </span>
                  </h2>

                  <p className="mt-1 text-xs leading-5 text-[#96A096]">
                    Let your professional know about any special
                    instructions before the visit.
                  </p>
                </div>
              </div>

              <div className="relative">
                <textarea
                  value={bookingNote}
                  onChange={(e) => setBookingNote(e.target.value.slice(0, 300))}
                  maxLength={300}
                  rows={4}
                  placeholder="Example: Please call me before arriving. The service area is on the first floor..."
                  className="w-full resize-none rounded-xl border border-[#E6E9E1] bg-[#FCFCF9] px-4 py-3.5 text-xs leading-6 text-[#354238] outline-none transition placeholder:text-[#B1B8AE] focus:ring-2"
                  style={{
                    '--tw-ring-color': colors.light,
                    borderColor: bookingNote ? colors.color : undefined,
                  }}
                />

                <div className="mt-2 flex items-center justify-between">
                  <p className="text-[10px] text-[#A0A99F]">
                    Share access details or specific requirements.
                  </p>

                  <span className="text-[10px] font-medium text-[#A0A99F]">
                    {bookingNote.length}/300
                  </span>
                </div>
              </div>
            </section>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-xs font-medium text-red-600">
                <ShieldCheck size={15} />
                {error}
              </div>
            )}

            {/* Continue */}
            <button
              type="button"
              onClick={handleContinue}
              className="group flex w-full items-center justify-between rounded-xl px-6 py-4 text-sm font-semibold text-white transition hover:brightness-95 active:scale-[0.99]"
              style={{ backgroundColor: colors.color }}
            >
              Continue to summary

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </div>

          {/* Right summary */}
          <aside className="space-y-5 lg:sticky lg:top-[100px]">
            <section className="overflow-hidden rounded-[20px] border border-[#E8E9E1] bg-white">
              <div
                className="px-5 py-5"
                style={{ backgroundColor: colors.light }}
              >
                <p
                  className="text-[10px] font-bold tracking-[1.7px]"
                  style={{ color: colors.text }}
                >
                  YOUR BOOKING
                </p>

                <h2 className="mt-2 text-xl font-bold text-[#203B35]">
                  Almost there!
                </h2>

                <p className="mt-1 text-xs text-[#718273]">
                  Your booking details at a glance.
                </p>
              </div>

              <div className="space-y-5 p-5">
                <div className="flex items-start gap-3">
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: colors.soft,
                      color: colors.text,
                    }}
                  >
                    <Wrench size={17} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[10px] text-[#9AA59A]">
                      Service
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {serviceName}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: colors.soft,
                      color: colors.text,
                    }}
                  >
                    <UserRound size={17} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[10px] text-[#9AA59A]">
                      Professional
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {vendorName}
                    </p>

                    {vendor?.rating && (
                      <div className="mt-1 flex items-center gap-1 text-[11px] text-[#9A854D]">
                        <Star size={12} fill="currentColor" />
                        {vendor.rating}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: colors.soft,
                      color: colors.text,
                    }}
                  >
                    <CalendarDays size={17} />
                  </div>

                  <div>
                    <p className="text-[10px] text-[#9AA59A]">
                      Date
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {selectedDate
                        ? formatDate(selectedDate)
                        : 'Not selected'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: colors.soft,
                      color: colors.text,
                    }}
                  >
                    <Clock3 size={17} />
                  </div>

                  <div>
                    <p className="text-[10px] text-[#9AA59A]">
                      Time
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {selectedTime || 'Not selected'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: colors.soft,
                      color: colors.text,
                    }}
                  >
                    <MapPin size={17} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[10px] text-[#9AA59A]">
                      Location
                    </p>
                    <p className="mt-1 break-words text-sm font-semibold">
                      {location}
                    </p>
                  </div>
                </div>

                {bookingNote.trim() && (
                  <div className="flex items-start gap-3">
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: colors.soft,
                        color: colors.text,
                      }}
                    >
                      <FileText size={17} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] text-[#9AA59A]">
                        Additional note
                      </p>
                      <p className="mt-1 break-words text-xs leading-5 text-[#526458]">
                        {bookingNote}
                      </p>
                    </div>
                  </div>
                )}

                {vendorPrice && (
                  <div className="border-t border-[#EDF0EB] pt-4">
                    <p className="text-[10px] font-bold tracking-[1.2px] text-[#9AA59A]">
                      STARTING PRICE
                    </p>

                    <p
                      className="mt-1 text-2xl font-bold"
                      style={{ color: colors.text }}
                    >
                      ₹{Number(vendorPrice).toLocaleString('en-IN')}
                    </p>

                    <p className="mt-1 text-[10px] text-[#A0A99F]">
                      Final charges may vary based on the service.
                    </p>
                  </div>
                )}
              </div>
            </section>

            {/* Booking note */}
            <div
              className="flex items-start gap-3 rounded-2xl border p-4"
              style={{
                backgroundColor: colors.soft,
                borderColor: colors.border,
              }}
            >
              <ShieldCheck
                size={19}
                className="mt-0.5 shrink-0"
                style={{ color: colors.color }}
              />

              <div>
                <h3 className="text-xs font-bold text-[#354238]">
                  A quick note
                </h3>

                <p className="mt-1 text-[11px] leading-5 text-[#7E8B80]">
                  Your selected date and time are preferences for this
                  demo booking. Actual availability will need confirmation
                  from the service professional.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-10 border-t border-[#E6E9E0] bg-[#F1F2EA]">
        <div className="mx-auto flex max-w-[1380px] flex-col gap-2 px-6 py-7 sm:flex-row sm:items-center sm:justify-between lg:px-12">
          <p className="text-xs font-semibold text-[#849087]">
            © 2026 SERVEON. All rights reserved.
          </p>

          <p className="text-[11px] text-[#A0A99F]">
            Your everyday service partner.
          </p>
        </div>
      </footer>
    </div>
  );
}
