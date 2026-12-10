
import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Search,
  MapPin,
  Star,
  Clock3,
  X,
} from 'lucide-react';

import { categories, services } from './HomePage';

const defaultTheme = {
  color: '#315E50',
  light: '#DDE7D8',
  text: '#203B35',
};

export default function ServicesPage() {
  const navigate = useNavigate();
  const routeLocation = useLocation();

  const initialCategory = routeLocation.state?.category || 'All';
  const initialSearch = routeLocation.state?.search || '';
  const initialLocation = routeLocation.state?.location || 'Chennai';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [search, setSearch] = useState(initialSearch);
  const [location, setLocation] = useState(initialLocation);

  const activeTheme =
    categories.find((item) => item.name === selectedCategory) || defaultTheme;

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        service.category === selectedCategory;

      const matchesSearch =
        service.title.toLowerCase().includes(search.toLowerCase()) ||
        service.category.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, search]);

  const clearFilters = () => {
    setSelectedCategory('All');
    setSearch('');
  };

  return (
    <div
      className="min-h-screen bg-[#F7F6F0] text-[#203B35]"
      style={{
        '--accent': activeTheme.color,
        '--accent-light': activeTheme.light,
      }}
    >
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#E8E9E0] bg-[#F7F6F0]/95 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-[1380px] items-center justify-between px-6 py-5 lg:px-12">
          <button
            onClick={() => navigate('/')}
            className="text-[29px] font-black tracking-[-2px]"
          >
            serveon<span className="text-[#78977B]">.</span>
          </button>

          <div className="flex items-center gap-6 text-sm font-medium">
            <button
              onClick={() => navigate('/')}
              className="text-[#66766D] transition hover:text-[#315E50]"
            >
              Home
            </button>

            <span className="font-semibold text-[#315E50]">
              Explore Services
            </span>
          </div>

          <button
            onClick={() => navigate('/')}
            className="hidden items-center gap-2 text-sm font-semibold text-[#315E50] sm:flex"
          >
            <ArrowLeft size={16} />
            Back to home
          </button>
        </nav>
      </header>

      <main className="mx-auto max-w-[1380px] px-6 py-12 lg:px-12 lg:py-16">

        {/* Page heading */}
        <section className="mb-10">
          <p className="text-xs font-bold tracking-[2px] text-[#8A9B8B]">
            HANDPICKED FOR YOU
          </p>

          <div className="mt-3 flex flex-wrap items-end justify-between gap-5">
            <div>
              <h1 className="text-4xl font-semibold tracking-[-1.5px] sm:text-5xl">
                {selectedCategory === 'All'
                  ? 'Explore our services'
                  : `${selectedCategory} services`}
                <span style={{ color: activeTheme.color }}>.</span>
              </h1>

              <p className="mt-3 text-sm text-[#89948A]">
                Find the right professionals for your everyday needs.
              </p>
            </div>

            <div className="rounded-full px-4 py-2 text-xs font-semibold"
              style={{
                backgroundColor: activeTheme.light,
                color: activeTheme.text || activeTheme.color,
              }}
            >
              {filteredServices.length} services available
            </div>
          </div>
        </section>

        {/* Search and location */}
        <section className="mb-8 rounded-2xl border border-[#E7E9E1] bg-white p-3 shadow-[0_8px_30px_rgba(35,59,48,0.04)]">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex flex-1 items-center gap-3 px-3">
              <Search size={19} className="shrink-0 text-[#8A9A8E]" />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search for a service..."
                className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-[#A0AAA2]"
              />

              {search && (
                <button onClick={() => setSearch('')}>
                  <X size={17} className="text-[#8A9A8E]" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 border-t border-[#EDF0E9] px-3 sm:border-l sm:border-t-0">
              <MapPin size={18} className="text-[#82968A]" />

              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                aria-label="Location"
                className="w-32 bg-transparent py-3 text-sm font-medium outline-none"
              />
            </div>
          </div>
        </section>

        {/* Category filters */}
        <section className="mb-10">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setSelectedCategory('All')}
              className="rounded-full border px-5 py-3 text-xs font-bold transition"
              style={{
                backgroundColor:
                  selectedCategory === 'All' ? defaultTheme.color : 'white',
                color: selectedCategory === 'All' ? 'white' : '#68776D',
                borderColor:
                  selectedCategory === 'All' ? defaultTheme.color : '#E5E9E1',
              }}
            >
              All services
            </button>

            {categories.map((category) => {
              const active = selectedCategory === category.name;
              const Icon = category.icon;

              return (
                <button
                  key={category.name}
                  onClick={() => setSelectedCategory(category.name)}
                  className="flex items-center gap-2 rounded-full border px-5 py-3 text-xs font-bold transition"
                  style={{
                    backgroundColor: active ? category.light : 'white',
                    color: active ? category.text : '#68776D',
                    borderColor: active ? category.color : '#E5E9E1',
                  }}
                >
                  <Icon size={15} />
                  {category.name}
                </button>
              );
            })}
          </div>
        </section>

        {/* Results heading */}
        <section>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">
                {selectedCategory === 'All'
                  ? 'Popular services'
                  : `${selectedCategory} options`}
              </h2>
              <p className="mt-1 text-xs text-[#929C93]">
                Choose a service to find your professional.
              </p>
            </div>

            {(selectedCategory !== 'All' || search) && (
              <button
                onClick={clearFilters}
                className="text-xs font-bold text-[#315E50]"
              >
                Clear filters <X size={14} className="ml-1 inline" />
              </button>
            )}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.length > 0 ? (
              filteredServices.map((service) => {
                const categoryTheme =
                  categories.find(
                    (item) => item.name === service.category
                  ) || defaultTheme;

                return (
                  <article
                    key={service.title}
                    className="group overflow-hidden rounded-[24px] border border-[#E8EAE2] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="relative h-52 overflow-hidden bg-[#E8ECE4]">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />

                      <span
                        className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-2 text-[11px] font-semibold"
                        style={{ color: categoryTheme.color }}
                      >
                        {service.category}
                      </span>

                      <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white/95 px-3 py-2 text-xs font-bold">
                        <Star size={13} fill="#E9B44C" color="#E9B44C" />
                        {service.rating}
                      </span>
                    </div>

                    <div className="p-5">
                      <h3 className="text-lg font-bold">
                        {service.title}
                      </h3>

                      <p className="mt-2 text-xs text-[#929C93]">
                        {service.reviews}
                      </p>

                      <div className="mt-3 flex items-center gap-2 text-xs text-[#89958B]">
                        <Clock3 size={14} />
                        {service.duration}
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[#EDF0E9] pt-4">
                        <div>
                          <p className="text-[11px] text-[#929C93]">
                            Starting from
                          </p>
                          <p className="mt-1 text-xl font-bold">
                            {service.price}
                          </p>
                        </div>

                        <button
                          onClick={() =>
                            navigate('/vendors', {
                              state: {
                                service,
                                location,
                              },
                            })
                          }
                          className="rounded-full px-5 py-3 text-xs font-bold text-white transition hover:brightness-90"
                          style={{
                            backgroundColor: categoryTheme.color,
                          }}
                        >
                          Book now
                          <ArrowRight
                            size={14}
                            className="ml-1 inline"
                          />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })
            ) : (
              <div className="col-span-full rounded-2xl border border-dashed border-[#D9E2D7] bg-white p-12 text-center">
                <Search
                  className="mx-auto text-[#9BAA9D]"
                  size={30}
                />

                <h3 className="mt-4 font-bold">
                  No services found
                </h3>

                <p className="mt-2 text-sm text-[#929C93]">
                  Try another category or search term.
                </p>

                <button
                  onClick={clearFilters}
                  className="mt-4 text-sm font-bold text-[#315E50]"
                >
                  View all services
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-[#E6E9E0] bg-[#F1F2EA]">
        <div className="mx-auto flex max-w-[1380px] flex-col justify-between gap-5 px-6 py-10 sm:flex-row sm:items-center lg:px-12">
          <div>
            <h2 className="text-2xl font-black tracking-[-1.5px]">
              serveon<span className="text-[#8BA68B]">.</span>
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
