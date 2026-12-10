
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import {
  ArrowRight,
  Search,
  MapPin,
  Star,
  ShieldCheck,
  Clock3,
  Zap,
  Sparkles,
  Droplets,
  Paintbrush,
  Wrench,
  Home,
  CheckCircle2,
  Menu,
  X,
  ArrowUpRight,
  UserRound,
  CalendarCheck,
  History,
  LogOut,
} from 'lucide-react';

export const categories = [
  {
    name: 'Electrical',
    subtitle: 'Power & repairs',
    icon: Zap,
    color: '#D99B21',
    light: '#FFF5D9',
    text: '#76500D',
  },
  {
    name: 'Cleaning',
    subtitle: 'Freshen your space',
    icon: Sparkles,
    color: '#279C91',
    light: '#E3F5F1',
    text: '#17675F',
  },
  {
    name: 'Plumbing',
    subtitle: 'Fix leaks & more',
    icon: Droplets,
    color: '#4385C5',
    light: '#E8F1FB',
    text: '#285A8B',
  },
  {
    name: 'Painting',
    subtitle: 'Give walls new life',
    icon: Paintbrush,
    color: '#D77C50',
    light: '#FBECE4',
    text: '#914B2D',
  },
  {
    name: 'Carpentry',
    subtitle: 'Furniture & woodwork',
    icon: Wrench,
    color: '#9B7958',
    light: '#F2EAE1',
    text: '#705239',
  },
  {
    name: 'Home Care',
    subtitle: 'Complete home support',
    icon: Home,
    color: '#8A75B5',
    light: '#F0ECF8',
    text: '#5E4A88',
  },
];

export const services = [
  {
    title: 'Electrical Installation',
    category: 'Electrical',
    rating: '4.8',
    reviews: '186 reviews',
    price: '₹499',
    duration: '1–2 hours',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=700',
  },
  {
    title: 'Fan & Light Repair',
    category: 'Electrical',
    rating: '4.9',
    reviews: '124 reviews',
    price: '₹299',
    duration: '1 hour',
    image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=700',
  },
  {
    title: 'Home Deep Cleaning',
    category: 'Cleaning',
    rating: '4.9',
    reviews: '240 reviews',
    price: '₹799',
    duration: '2–3 hours',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=700',
  },
  {
    title: 'Kitchen Cleaning',
    category: 'Cleaning',
    rating: '4.8',
    reviews: '168 reviews',
    price: '₹599',
    duration: '1–2 hours',
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=700',
  },
  {
    title: 'Bathroom Plumbing',
    category: 'Plumbing',
    rating: '4.9',
    reviews: '152 reviews',
    price: '₹399',
    duration: '1 hour',
    image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=700',
  },
  {
    title: 'Pipe & Leak Repair',
    category: 'Plumbing',
    rating: '4.8',
    reviews: '118 reviews',
    price: '₹349',
    duration: '1–2 hours',
    image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=700',
  },
  {
    title: 'Interior Wall Painting',
    category: 'Painting',
    rating: '4.9',
    reviews: '132 reviews',
    price: '₹1,499',
    duration: '1 day',
    image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=700',
  },
  {
    title: 'Wall Touch-up',
    category: 'Painting',
    rating: '4.8',
    reviews: '96 reviews',
    price: '₹699',
    duration: '2–3 hours',
    image: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=700',
  },
  {
    title: 'Furniture Assembly',
    category: 'Carpentry',
    rating: '4.8',
    reviews: '145 reviews',
    price: '₹499',
    duration: '1–2 hours',
    image: 'https://images.unsplash.com/photo-1538688423619-a81d3f23454b?w=700',
  },
  {
    title: 'Door & Cabinet Repair',
    category: 'Carpentry',
    rating: '4.9',
    reviews: '108 reviews',
    price: '₹399',
    duration: '1 hour',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700',
  },
  {
    title: 'AC Maintenance',
    category: 'Home Care',
    rating: '4.9',
    reviews: '176 reviews',
    price: '₹599',
    duration: '1–2 hours',
    image: 'https://www.aerocooljaipur.in/technician.png',
  },
  {
    title: 'Home Maintenance',
    category: 'Home Care',
    rating: '4.8',
    reviews: '114 reviews',
    price: '₹799',
    duration: '2–3 hours',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700',
  },
];

const theme = {
  color: '#315E50',
  light: '#DDE7D8',
  text: '#203B35',
};

export default function HomePage() {
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('Chennai');
  const [mobileMenu, setMobileMenu] = useState(false);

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

  const activeTheme = theme;

  const scrollToSection = (id) => {
    setMobileMenu(false);

    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  const openServices = (category = 'All', searchTerm = '') => {
    setMobileMenu(false);

    navigate('/services', {
      state: {
        category,
        search: searchTerm,
        location,
      },
    });
  };

  const openLogin = () => {
    setMobileMenu(false);
    navigate('/login');
  };

  const handleLogout = () => {
    localStorage.removeItem('serveonLoggedIn');
    setUser(null);
    setMobileMenu(false);
    navigate('/');
  };

  const getInitial = (name) => {
    return name?.trim()?.charAt(0)?.toUpperCase() || 'U';
  };

  const handleSearch = (e) => {
    e.preventDefault();
    openServices('All', search);
  };

  return (
    <div
      className="min-h-screen bg-[#F7F6F0] text-[#203B35] transition-colors duration-500"
      style={{
        '--accent': activeTheme.color,
        '--accent-light': activeTheme.light,
      }}
    >
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-[#E8E9E0]/80 bg-[#F7F6F0]/90 backdrop-blur-xl shadow-[0_4px_20px_rgba(32,59,53,0.025)]">
        <nav className="mx-auto grid max-w-[1380px] grid-cols-[1fr_auto_1fr] items-center px-6 py-4 lg:px-12">
          <div className="flex justify-self-start">
            <button
              onClick={() => {
                setMobileMenu(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group text-[29px] font-black tracking-[-2px] text-[#203B35] transition duration-300 hover:scale-[1.03]"
            >
              serveon
              <span className="text-[#78977B] transition-colors group-hover:text-[#315E50]">
                .
              </span>
            </button>
          </div>

          <div className="hidden items-center justify-center gap-9 whitespace-nowrap text-sm font-medium text-[#66766D] md:flex">
            <button
              onClick={() =>
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }
              className="group relative py-2 font-semibold text-[#315E50]"
            >
              Home
              <span className="absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-[#78977B]" />
            </button>

            <button
              onClick={() => scrollToSection('categories')}
              className="group relative py-2 transition hover:text-[#315E50]"
            >
              Categories
              <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-[#78977B] transition-all duration-300 group-hover:w-full" />
            </button>

            <button
              onClick={() => openServices()}
              className="group relative py-2 transition hover:text-[#315E50]"
            >
              Explore Services
              <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-[#78977B] transition-all duration-300 group-hover:w-full" />
            </button>

            <button
              onClick={() => scrollToSection('about')}
              className="group relative py-2 transition hover:text-[#315E50]"
            >
              About us
              <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-[#78977B] transition-all duration-300 group-hover:w-full" />
            </button>
          </div>

          <div className="hidden items-center justify-self-end md:flex">
            {!user ? (
              <button
                onClick={openLogin}
                className="group flex items-center gap-1 rounded-full border border-[#DCE5D9] bg-white/60 px-5 py-2.5 text-sm font-semibold text-[#315E50] transition-all duration-300 hover:border-[#315E50] hover:bg-[#315E50] hover:text-white hover:shadow-md"
              >
                Log in
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>
            ) : (
              <div className="relative group">
                <button
                  type="button"
                  aria-label="Open account menu"
                  aria-haspopup="true"
                  className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-[#DDE7D8] text-base font-bold text-[#315E50] shadow-sm ring-1 ring-[#D7E3D4] transition-all duration-300 hover:scale-105 hover:bg-[#CFDECB] hover:shadow-md"
                >
                  {getInitial(user.name)}
                </button>

                <div className="invisible absolute right-0 top-full z-50 w-60 translate-y-3 pt-3 opacity-0 transition-all duration-300 ease-out group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <div className="overflow-hidden rounded-[20px] border border-[#EAECE5] bg-white p-2 shadow-[0_18px_50px_rgba(32,59,53,0.15)]">
                    <div className="mb-1 flex items-center gap-3 border-b border-[#EEF0EA] px-3 py-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DDE7D8] font-bold text-[#315E50]">
                        {getInitial(user.name)}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[#203B35]">
                          {user.name}
                        </p>
                        <p className="mt-1 truncate text-xs text-[#929C93]">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => navigate('/my-profile')}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#52665A] transition-all duration-200 hover:translate-x-1 hover:bg-[#F1F5EF] hover:text-[#315E50]"
                    >
                      <UserRound size={17} />
                      Profile
                    </button>

                    <button
                      onClick={() => navigate('/my-bookings')}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#52665A] transition-all duration-200 hover:translate-x-1 hover:bg-[#F1F5EF] hover:text-[#315E50]"
                    >
                      <CalendarCheck size={17} />
                      My Bookings
                    </button>

                    <div className="my-1 border-t border-[#EEF0EA]" />

                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#C45B50] transition-all duration-200 hover:translate-x-1 hover:bg-[#FFF2EF]"
                    >
                      <LogOut size={17} />
                      Log out
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E9E1] bg-white/70 text-[#315E50] transition-all duration-300 hover:border-[#315E50] hover:bg-[#E8EFE5] md:hidden justify-self-end"
            aria-label="Toggle menu"
            aria-expanded={mobileMenu}
          >
            <span className="transition-transform duration-300">
              {mobileMenu ? <X size={21} /> : <Menu size={21} />}
            </span>
          </button>
        </nav>

        <div
          className={`grid overflow-hidden border-t border-[#E8E9E0] bg-[#F7F6F0] transition-all duration-300 ease-in-out md:hidden ${
            mobileMenu
              ? 'grid-rows-[1fr] opacity-100'
              : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="px-6 py-5">
              <div className="flex flex-col gap-1 text-sm font-medium text-[#52665A]">
                <button
                  onClick={() => {
                    setMobileMenu(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="flex items-center justify-between rounded-xl bg-[#E8EFE5] px-4 py-3.5 font-semibold text-[#315E50]"
                >
                  Home
                  <ArrowRight size={16} />
                </button>

                <button
                  onClick={() => scrollToSection('categories')}
                  className="rounded-xl px-4 py-3.5 text-left transition hover:bg-white hover:text-[#315E50]"
                >
                  Categories
                </button>

                <button
                  onClick={() => openServices()}
                  className="rounded-xl px-4 py-3.5 text-left transition hover:bg-white hover:text-[#315E50]"
                >
                  Explore Services
                </button>

                <button
                  onClick={() => scrollToSection('about')}
                  className="rounded-xl px-4 py-3.5 text-left transition hover:bg-white hover:text-[#315E50]"
                >
                  About us
                </button>

                <div className="mt-3 border-t border-[#E5E9E1] pt-4">
                  {!user ? (
                    <button
                      onClick={openLogin}
                      className="flex w-full items-center justify-between rounded-xl bg-[#315E50] px-4 py-3.5 font-semibold text-white transition hover:bg-[#203B35]"
                    >
                      <span className="flex items-center gap-2">
                        Log in
                        <ArrowUpRight size={16} />
                      </span>
                      <ArrowRight size={16} />
                    </button>
                  ) : (
                    <div>
                      <div className="mb-4 flex items-center gap-3 rounded-2xl border border-[#E5EAE1] bg-white p-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#DDE7D8] text-base font-bold text-[#315E50]">
                          {getInitial(user.name)}
                        </span>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-[#315E50]">
                            {user.name}
                          </p>
                          <p className="mt-1 truncate text-xs text-[#929C93]">
                            {user.email}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1">
                        <button
                          onClick={() => {
                            setMobileMenu(false);
                            navigate('/my-profile');
                          }}
                          className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-left transition hover:bg-white hover:text-[#315E50]"
                        >
                          <UserRound size={17} />
                          Profile
                        </button>

                        <button
                          onClick={() => {
                            setMobileMenu(false);
                            navigate('/my-bookings');
                          }}
                          className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-left transition hover:bg-white hover:text-[#315E50]"
                        >
                          <CalendarCheck size={17} />
                          My Bookings
                        </button>

                        <button
                          onClick={() => {
                            setMobileMenu(false);
                            navigate('/history');
                          }}
                          className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-left transition hover:bg-white hover:text-[#315E50]"
                        >
                          <History size={17} />
                          History
                        </button>

                        <button
                          onClick={handleLogout}
                          className="mt-2 flex items-center gap-3 rounded-xl border-t border-[#EEF0EA] px-4 py-3.5 pt-5 text-left font-semibold text-[#C15E50] transition hover:bg-[#FFF2EF]"
                        >
                          <LogOut size={17} />
                          Log out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1380px] px-6 lg:px-12">
        {/* Hero */}
        <section className="grid items-center gap-12 py-14 lg:grid-cols-[1fr_0.95fr] lg:py-24">
          <div>
            <p className="mb-7 text-xs font-bold tracking-[2px] text-[#557363]">
              YOUR EVERYDAY SERVICE PARTNER
            </p>

            <h1 className="max-w-[650px] text-[46px] font-semibold leading-[1.08] tracking-[-2.8px] sm:text-6xl lg:text-[72px]">
              Life gets easier when
              <span
                className="block"
                style={{ color: activeTheme.color }}
              >
                the right help
              </span>
              is just a click away.
            </h1>

            <p className="mt-7 max-w-[480px] text-base leading-8 text-[#7C8980]">
              Discover trusted professionals for all your home needs.
              Book quality services without the hassle.
            </p>

            
{/* Clean Minimal Search Bar */}
<form onSubmit={(e) => {
  e.preventDefault();
  openServices('All', search);
}} className="mt-9 w-full">
  <div className="flex flex-col gap-2 rounded-2xl border border-[#E3E8DF] bg-white p-2 shadow-[0_8px_30px_rgba(32,59,53,0.06)] transition-all duration-300 focus-within:border-[#91AB94] focus-within:shadow-[0_10px_35px_rgba(49,94,80,0.12)] sm:flex-row sm:items-center">

    {/* Service input */}
    <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
      <Search
        size={20}
        strokeWidth={1.8}
        className="shrink-0 text-[#78917F]"
      />

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search for a service..."
        className="w-full min-w-0 bg-transparent py-3.5 text-sm text-[#203B35] outline-none placeholder:text-[#A1AAA1]"
      />
    </div>

    {/* Divider */}
    <div className="mx-3 h-px bg-[#EAEDE7] sm:mx-0 sm:h-9 sm:w-px" />

    {/* Location input */}
    <div className="flex items-center gap-2 px-3 sm:w-[145px]">
      <MapPin
        size={18}
        strokeWidth={1.8}
        className="shrink-0 text-[#78917F]"
      />

      <input
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        placeholder="Location"
        aria-label="Location"
        className="w-full min-w-0 bg-transparent py-3.5 text-sm text-[#203B35] outline-none placeholder:text-[#A1AAA1]"
      />
    </div>

    {/* Search button */}
    <button
      type="submit"
      className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#315E50] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#254B3F] active:scale-[0.98]"
    >
      Search
      <ArrowRight size={16} />
    </button>
  </div>
</form>


            <div className="mt-7 flex flex-wrap items-center gap-5 text-xs text-[#87958B]">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#6D9B7B]" />
                Verified professionals
              </span>

              <span className="flex items-center gap-2">
                <ShieldCheck size={15} className="text-[#6D9B7B]" />
                Trusted bookings
              </span>
            </div>
          </div>

          {/* Hero image */}
          <div className="relative">
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#E4EBDD] blur-2xl" />

            <div className="relative overflow-hidden rounded-[34px] bg-[#E6EADF]">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1100"
                alt="Beautiful modern home interior"
                className="h-[390px] w-full object-cover sm:h-[510px]"
              />

              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/50 bg-white/90 p-4 shadow-lg backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#89958C]">
                      YOUR HOME, OUR PRIORITY
                    </p>
                    <h3 className="mt-1 text-lg font-semibold">
                      A little help goes a long way.
                    </h3>
                  </div>

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#DDE7D8] text-[#315E50]">
                    <Home size={23} />
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -left-5 top-12 hidden rounded-2xl bg-white p-4 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5EFE3] text-[#315E50]">
                  <Star size={19} fill="currentColor" />
                </div>

                <div>
                  <p className="font-bold">4.9/5</p>
                  <p className="text-xs text-[#8A978E]">Customer rating</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section id="categories" className="scroll-mt-28 py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[2px] text-[#8A9B8B]">
                WHAT DO YOU NEED?
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Explore by category
                <span className="text-[#8BA68B">.</span>
              </h2>

              <p className="mt-3 text-sm text-[#89948A]">
                Find the right expert for every task.
              </p>
            </div>

            <button
              onClick={() => openServices()}
              className="text-sm font-semibold text-[#315E50]"
            >
              View all services
              <ArrowRight size={15} className="ml-1 inline" />
            </button>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <button
                  key={category.name}
                  onClick={() => openServices(category.name)}
                  className="group rounded-[22px] border border-[#E8EAE1] bg-white p-5 text-left transition duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <div
                    className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl transition group-hover:scale-110"
                    style={{
                      backgroundColor: category.light,
                      color: category.color,
                    }}
                  >
                    <Icon size={23} />
                  </div>

                  <h3 className="text-sm font-bold">{category.name}</h3>

                  <p className="mt-2 text-[11px] text-[#909A91]">
                    {category.subtitle}
                  </p>

                  <ArrowUpRight
                    size={16}
                    className="mt-4"
                    style={{ color: category.color }}
                  />
                </button>
              );
            })}
          </div>
        </section>

        {/* Why Serveon */}
        <section
          id="about"
          className="my-16 scroll-mt-28 rounded-[30px] bg-[#E8EDE2] px-7 py-12 sm:px-12 lg:py-16"
        >
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <p className="text-xs font-bold tracking-[2px] text-[#718A76]">
                THE SERVEON PROMISE
              </p>

              <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight">
                Less searching.
                <span className="block text-[#557C60]">More living.</span>
              </h2>

              <p className="mt-5 max-w-md text-sm leading-7 text-[#718078]">
                We make finding and booking everyday home services simple,
                convenient and stress-free.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  icon: ShieldCheck,
                  title: 'Verified experts',
                  desc: 'Discover trusted service professionals.',
                },
                {
                  icon: Clock3,
                  title: 'Easy scheduling',
                  desc: 'Choose a time that works for you.',
                },
                {
                  icon: CheckCircle2,
                  title: 'Simple booking',
                  desc: 'Keep your bookings organised.',
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="rounded-2xl bg-white p-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F0E5] text-[#557C60]">
                      <Icon size={21} />
                    </div>

                    <h3 className="mt-5 text-sm font-bold">{item.title}</h3>

                    <p className="mt-2 text-xs leading-6 text-[#89958B]">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-[#E6E9E0] bg-[#F1F2EA]">
        <div className="mx-auto flex max-w-[1380px] flex-col justify-between gap-5 px-6 py-10 sm:flex-row sm:items-center lg:px-12">
          <div>
            <h2 className="text-2xl font-black tracking-[-1.5px]">
              serveon<span className="text-[#8BA68B">.</span>
            </h2>

            <p className="mt-2 text-xs text-[#849087]">
              Making everyday services simpler.
            </p>
          </div>

          <p className="text-xs text-[#849087]">
            © 2026 SERVEON. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
