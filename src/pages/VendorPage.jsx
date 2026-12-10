
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Star,
  ShieldCheck,
  MapPin,
  CheckCircle2,
  BriefcaseBusiness,
  CalendarDays,
  Users,
  Award,
  SlidersHorizontal,
  ChevronDown,
  ArrowDownWideNarrow,
  IndianRupee,
  TrendingUp,
  RotateCcw,
} from 'lucide-react';

const serviceVendorNames = {
  Electrical: [
    'Arun', 'Karthik', 'Vijay', 'Surya', 'Praveen',
    'Dinesh', 'Vignesh', 'Suresh', 'Ramesh',
  ],
  Cleaning: [
    'Ganesh', 'Manoj', 'Vinoth', 'Ashok', 'Anand',
    'Bala', 'Chandru', 'Deepak', 'Gautham',
  ],
  Plumbing: [
    'Hari', 'Jagan', 'Kavin', 'Kishore', 'Kumar',
    'Lokesh', 'Madhan', 'Mahesh',
  ],
  Painting: [
    'Mohan', 'Naveen', 'Nithin', 'Prabhu',
    'Prakash', 'Prem', 'Rahul', 'Raj',
  ],
  Carpentry: [
    'Rajesh', 'Rakesh', 'Ravi', 'Rohit',
    'Santhosh', 'Saravanan', 'Sathish', 'Senthil',
  ],
  'Home Care': [
    'Shankar', 'Siva', 'Srikanth', 'Sudhakar',
    'Sundar', 'Tharun', 'Vasanth', 'Yuvaraj',
  ],
};

const categoryThemes = {
  Electrical: {
    color: '#D49A25',
    light: '#FFF0C9',
    text: '#805A12',
    soft: '#FFF8E8',
    border: '#F0DFB9',
    role: 'Electrical Specialist',
  },
  Cleaning: {
    color: '#279C91',
    light: '#DDF3EE',
    text: '#17675F',
    soft: '#EFF9F6',
    border: '#CDE8E1',
    role: 'Cleaning Professional',
  },
  Plumbing: {
    color: '#4385C5',
    light: '#E1EEFC',
    text: '#285A8B',
    soft: '#F0F6FD',
    border: '#D5E4F4',
    role: 'Plumbing Specialist',
  },
  Painting: {
    color: '#D77C50',
    light: '#F9E5D9',
    text: '#914B2D',
    soft: '#FEF3ED',
    border: '#F0D9CC',
    role: 'Painting Professional',
  },
  Carpentry: {
    color: '#9B7958',
    light: '#EDE1D3',
    text: '#705239',
    soft: '#F6F0E9',
    border: '#E7DACA',
    role: 'Carpentry Specialist',
  },
  'Home Care': {
    color: '#8A75B5',
    light: '#EAE3F5',
    text: '#5E4A88',
    soft: '#F5F1FA',
    border: '#E3D9F0',
    role: 'Home Maintenance Expert',
  },
};

const ratings = [
  '4.9', '4.8', '4.9', '4.7', '4.8',
  '4.9', '4.8', '4.9', '4.7', '4.8',
];

const experiences = [
  '8 years', '6 years', '7 years', '5 years', '9 years',
  '6 years', '8 years', '7 years', '5 years', '10 years',
];

const availability = [
  'Available today',
  'Available tomorrow',
  'Available today',
  'Available today',
  'Available tomorrow',
];

const sortOptions = [
  { value: 'recommended', label: 'Recommended', icon: SlidersHorizontal },
  { value: 'price-low', label: 'Price: Low to High', icon: IndianRupee },
  { value: 'price-high', label: 'Price: High to Low', icon: IndianRupee },
  { value: 'orders', label: 'Most Orders', icon: TrendingUp },
  { value: 'rating', label: 'Top Rated', icon: Star },
];

export default function VendorPage() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const [sortBy, setSortBy] = useState('recommended');

  const service = state?.service;
  const location = state?.location || 'Chennai';

  if (!service) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F6F0] px-6 text-center text-[#203B35]">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8EDE2] text-[#557C60]">
          <Users size={28} />
        </div>

        <h2 className="mt-5 text-2xl font-bold">
          No service selected
        </h2>

        <p className="mt-2 text-sm text-[#829087]">
          Please select a service before choosing a vendor.
        </p>

        <button
          onClick={() => navigate('/')}
          className="mt-6 rounded-full bg-[#315E50] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#254B40]"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const colors = categoryThemes[service.category] || {
    color: '#657D88',
    light: '#E5EEF1',
    text: '#405D69',
    soft: '#F1F6F7',
    border: '#DCE7EA',
    role: 'Service Professional',
  };

  const basePrice =
    Number(String(service.price || '').replace(/[^\d]/g, '')) || 499;

  const selectedNames = serviceVendorNames[service.category] || [];

  const vendors = selectedNames.map((name, index) => ({
    id: index + 1,
    name,
    role: colors.role,
    rating: ratings[index % ratings.length],
    reviews: 80 + ((index * 17) % 150),
    experience: experiences[index % experiences.length],
    jobs: 150 + ((index * 37) % 500),
    price: basePrice + ((index % 5) * 50),
    available: availability[index % availability.length],
  }));

  const sortedVendors = [...vendors].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'orders':
        return b.jobs - a.jobs;
      case 'rating':
        return Number(b.rating) - Number(a.rating);
      default:
        return a.id - b.id;
    }
  });

  const chooseVendor = (vendor) => {
    navigate('/schedule', {
      state: {
        service,
        vendor,
        location,
      },
    });
  };

  const activeSort = sortOptions.find(
    (option) => option.value === sortBy
  );

  return (
    <div className="min-h-screen bg-[#F8F8F3] text-[#203B35]">

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#E9EAE3] bg-[#F8F8F3]/95 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-[1380px] items-center justify-between px-6 py-4 lg:px-12">
          <button
            onClick={() => navigate('/')}
            className="text-[27px] font-black tracking-[-2px]"
          >
            serveon<span style={{ color: colors.color }}>.</span>
          </button>

          <div className="flex items-center gap-2 rounded-full border border-[#E9EAE3] bg-white px-4 py-2 text-xs font-medium text-[#718078]">
            <MapPin size={14} style={{ color: colors.color }} />
            {location}
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-[1240px] px-5 py-8 lg:px-12 lg:py-10">

        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="mb-7 flex items-center gap-2 text-sm font-semibold text-[#839087] transition hover:text-[#315E50]"
        >
          <ArrowLeft size={16} />
          Back to services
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
            {service.category}
          </div>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-bold tracking-[2px] text-[#91A094]">
                YOUR HOME, IN GOOD HANDS
              </p>

              <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-[40px]">
                Find your professional
                <span style={{ color: colors.color }}>.</span>
              </h1>

              <p className="mt-3 max-w-lg text-sm leading-6 text-[#89958C]">
                Discover skilled professionals and choose the right
                expert for your everyday service needs.
              </p>
            </div>

            <div className="rounded-2xl border bg-white px-5 py-3.5" style={{ borderColor: colors.border }}>
              <p className="text-[10px] font-bold tracking-[1.3px] text-[#9AA49B]">
                SELECTED SERVICE
              </p>

              <h3 className="mt-1.5 text-sm font-bold">
                {service.title}
              </h3>

              <p className="mt-1 text-sm font-bold" style={{ color: colors.color }}>
                Starting from {service.price}
              </p>
            </div>
          </div>
        </section>

        {/* Progress */}
        <div className="mb-9 flex flex-wrap items-center gap-2 text-[11px] font-semibold">
          <span
            className="flex items-center gap-1.5 rounded-full px-3.5 py-2 text-white"
            style={{ backgroundColor: colors.color }}
          >
            <CheckCircle2 size={13} />
            1. Service
          </span>

          <span className="h-px w-5 bg-[#D8DED5]" />

          <span
            className="rounded-full px-3.5 py-2"
            style={{ backgroundColor: colors.light, color: colors.text }}
          >
            2. Choose vendor
          </span>

          <span className="h-px w-5 bg-[#D8DED5]" />

          <span className="rounded-full bg-white px-3.5 py-2 text-[#A0AAA1]">
            3. Schedule
          </span>

          <span className="h-px w-5 bg-[#D8DED5]" />

          <span className="rounded-full bg-white px-3.5 py-2 text-[#A0AAA1]">
            4. Confirm
          </span>
        </div>

        {/* Professionals */}
        <section>
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-bold tracking-[1.8px] text-[#9AA49B]">
                EXPLORE YOUR OPTIONS
              </p>

              <h2 className="mt-1.5 text-xl font-semibold">
                Available professionals
              </h2>

              <p className="mt-1 text-xs text-[#929C93]">
                {vendors.length} professionals serving {location}
              </p>
            </div>
          </div>

          {/* Redesigned filter toolbar */}
          <div className="mb-6 rounded-2xl border border-[#EAE5D9] bg-[#FFFDF8] p-3.5 shadow-[0_4px_18px_rgba(70,59,37,0.035)] sm:p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2EEE4] text-[#786A51]">
                  <SlidersHorizontal size={17} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#354238]">
                    Refine your results
                  </h3>
                  <p className="mt-0.5 text-[11px] text-[#9A978B]">
                    Arrange professionals by your preference
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="hidden text-[11px] font-semibold text-[#9A978B] sm:block">
                  SORT BY
                </span>

                <div className="relative min-w-0 flex-1 sm:w-[225px] sm:flex-none">
                  <div className="pointer-events-none absolute left-3.5 top-1/2 z-10 -translate-y-1/2 text-[#897B60]">
                    {activeSort && <activeSort.icon size={15} />}
                  </div>

                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort professionals"
                    className="h-11 w-full cursor-pointer appearance-none rounded-xl border border-[#E8E1D3] bg-white pl-10 pr-10 text-xs font-bold text-[#354238] outline-none transition hover:border-[#C9BDA7] focus:border-[#A89572] focus:ring-2 focus:ring-[#E9E0CF]"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#897B60]"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setSortBy('recommended')}
                  disabled={sortBy === 'recommended'}
                  className="flex h-11 items-center justify-center gap-2 rounded-xl border border-[#E8E1D3] bg-white px-3.5 text-xs font-semibold text-[#827761] transition hover:border-[#C9BDA7] hover:bg-[#F8F4EA] disabled:cursor-default disabled:opacity-40"
                  title="Reset sorting"
                >
                  <RotateCcw size={14} />
                  <span className="hidden sm:inline">Reset</span>
                </button>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-[#F0EBE1] pt-3">
              <p className="text-[11px] text-[#999487]">
                Showing <span className="font-bold text-[#4C574B]">{sortedVendors.length}</span> professionals
              </p>

              <p className="flex items-center gap-1.5 text-[10px] font-medium text-[#9A978B]">
                <ArrowDownWideNarrow size={13} />
                {activeSort?.label}
              </p>
            </div>
          </div>

          {/* Vendor cards - fixed cream background */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {sortedVendors.map((vendor, index) => (
              <article
                key={vendor.id}
                className="group relative overflow-hidden rounded-[18px] border border-[#EEE7D9] bg-[#FFFDF7] transition-all duration-300 hover:-translate-y-1 hover:border-[#DED2BE] hover:shadow-[0_14px_32px_rgba(77,64,42,0.09)]"
              >
                {/* Top accent */}
                <div
                  className="h-[3px] w-full"
                  style={{ backgroundColor: colors.color }}
                />

                <div className="p-5">

                  {/* Name and verification */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p
                        className="text-[10px] font-medium tracking-wide"
                        style={{ color: colors.color }}
                      >
                        PROFESSIONAL {String(index + 1).padStart(2, '0')}
                      </p>

                      <h3 className="mt-1.5 text-[19px] font-bold tracking-tight text-[#203B35]">
                        {vendor.name}
                      </h3>

                      <p className="mt-1 text-[11px] text-[#929083]">
                        {vendor.role}
                      </p>
                    </div>

                    <span
                      className="flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 text-[9px] font-bold"
                      style={{
                        backgroundColor: colors.light,
                        color: colors.text,
                      }}
                    >
                      <ShieldCheck size={11} />
                      Verified
                    </span>
                  </div>

                  {/* Rating */}
                  <div className="mt-4 flex items-center justify-between rounded-xl bg-[#F5F0E5] px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <Star size={15} fill="#E9B44C" color="#E9B44C" />

                      <span className="text-sm font-bold text-[#40564A]">
                        {vendor.rating}
                      </span>

                      <span className="text-[10px] text-[#929083]">
                        / 5 rating
                      </span>
                    </div>

                    <span className="text-[10px] font-medium text-[#827F72]">
                      {vendor.reviews} reviews
                    </span>
                  </div>

                  {/* Details */}
                  <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-[11px] text-[#929083]">
                        <BriefcaseBusiness size={14} />
                        Experience
                      </span>

                      <span className="text-xs font-semibold text-[#40564A]">
                        {vendor.experience}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-[11px] text-[#929083]">
                        <Award size={14} />
                        Completed jobs
                      </span>

                      <span className="text-xs font-semibold text-[#40564A]">
                        {vendor.jobs}+
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-[11px] text-[#929083]">
                        <CalendarDays size={14} />
                        Availability
                      </span>

                      <span
                        className="rounded-full px-2.5 py-1 text-[10px] font-semibold"
                        style={{
                          backgroundColor: colors.light,
                          color: colors.text,
                        }}
                      >
                        {vendor.available === 'Available today'
                          ? 'Today'
                          : 'Tomorrow'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-[11px] text-[#929083]">
                        <MapPin size={14} />
                        Service location
                      </span>

                      <span className="text-xs font-semibold text-[#40564A]">
                        {location}
                      </span>
                    </div>
                  </div>

                  {/* Bottom action */}
                  <div className="mt-5 flex items-end justify-between border-t border-[#EEE7D9] pt-4">
                    <div>
                      <p className="text-[9px] font-bold tracking-[1.1px] text-[#929083]">
                        STARTING PRICE
                      </p>

                      <p className="mt-1 text-[23px] font-bold tracking-tight text-[#554A37]">
                        ₹{vendor.price.toLocaleString('en-IN')}
                      </p>
                    </div>

                    <button
                      onClick={() => chooseVendor(vendor)}
                      aria-label={`Choose ${vendor.name}`}
                      className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-all duration-300 group-hover:scale-105"
                      style={{ backgroundColor: colors.color }}
                    >
                      <ArrowUpRight size={19} />
                    </button>
                  </div>

                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Trust note */}
        <div
          className="mt-8 flex items-start gap-3 rounded-2xl border p-4"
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
            <h3 className="text-xs font-bold">
              Choose with confidence
            </h3>

            <p className="mt-1 text-[11px] leading-5 text-[#7E8B80]">
              Review professional ratings, experience and pricing
              before selecting your service expert.
            </p>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="mt-10 border-t border-[#E6E9E0] bg-[#F1F2EA]">
        <div className="mx-auto max-w-[1380px] px-6 py-7 lg:px-12">
          <p className="text-xs text-[#849087]">
            © 2026 SERVEON. All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  );
}
