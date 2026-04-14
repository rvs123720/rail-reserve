import { useNavigate } from "react-router-dom";
import SearchForm from "../components/SearchForm";

const HomePage = () => {
  const navigate = useNavigate();

  const handleSearch = (values) => {
    navigate(`/search?${new URLSearchParams(values).toString()}`);
  };

  return (
    <div>
      <section className="bg-hero-grid text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-24">
          <div>
            <p className="inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-medium backdrop-blur">
              Intelligent rail booking for modern travelers
            </p>
            <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
              Book trains with route-aware seats, real stop filters, and faster itinerary decisions.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-blue-50">
              Search direct and multi-stop options, review route timelines, pick seat preferences, and manage tickets
              from one professional dashboard.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                ["50+", "Seeded sample seats"],
                ["0-3", "Intermediate stop filters"],
                ["24x7", "Mock payment support"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur">
                  <p className="text-3xl font-semibold">{value}</p>
                  <p className="mt-2 text-sm text-blue-100">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] bg-white/10 p-2 backdrop-blur">
            <SearchForm onSearch={handleSearch} initialValues={{ source: "", destination: "", date: "" }} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Segment-aware booking",
              body: "Seat inventory stays usable for non-overlapping journeys across the same train route.",
            },
            {
              title: "Smart seat allocation",
              body: "Window, lower berth, and aisle preferences are ranked automatically before booking.",
            },
            {
              title: "Waitlist promotion",
              body: "Paid waitlisted passengers are auto-confirmed when compatible seats reopen.",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
              <h2 className="text-xl font-semibold text-slate-900">{item.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
