import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../api/client";
import Loader from "../components/Loader";
import SearchForm from "../components/SearchForm";
import TrainCard from "../components/TrainCard";

const stopOptions = [
  { label: "All routes", value: "all" },
  { label: "Direct", value: "direct" },
  { label: "1 stop", value: "1" },
  { label: "2 stops", value: "2" },
  { label: "3 stops", value: "3" },
];

const SearchResultsPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stops, setStops] = useState(searchParams.get("stops") || "all");

  const query = {
    source: searchParams.get("source") || "",
    destination: searchParams.get("destination") || "",
    date: searchParams.get("date") || "",
  };

  useEffect(() => {
    const loadTrains = async () => {
      setLoading(true);
      try {
        const { data } = await api.get("/trains/search", {
          params: { ...query, stops },
        });
        setTrains(data);
      } finally {
        setLoading(false);
      }
    };

    if (query.source && query.destination && query.date) {
      loadTrains();
    }
  }, [query.source, query.destination, query.date, stops]);

  const handleSearch = (values) => {
    navigate(`/search?${new URLSearchParams({ ...values, stops }).toString()}`);
  };

  if (!query.source || !query.destination || !query.date) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <SearchForm onSearch={handleSearch} initialValues={query} compact />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] bg-gradient-to-r from-brand-900 to-brand-600 p-8 text-white shadow-soft">
        <h1 className="text-3xl font-semibold">Find the best train for your journey</h1>
        <p className="mt-2 text-blue-100">
          Reviewing {query.source} to {query.destination} on {query.date}
        </p>
        <div className="mt-6">
          <SearchForm onSearch={handleSearch} initialValues={query} compact />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        {stopOptions.map((option) => (
          <button
            key={option.value}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              stops === option.value ? "bg-brand-600 text-white" : "bg-white text-slate-600 shadow-soft"
            }`}
            onClick={() => setStops(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-6">
        {loading ? (
          <Loader label="Finding train options..." />
        ) : trains.length ? (
          trains.map((train) => <TrainCard key={train._id} query={query} train={train} />)
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500">
            No trains matched this route and stop filter. Try a different date or stop count.
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResultsPage;
