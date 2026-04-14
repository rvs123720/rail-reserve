import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams, useParams } from "react-router-dom";
import api from "../api/client";
import Loader from "../components/Loader";
import { formatCurrency, formatDuration } from "../utils/formatters";

const TrainDetailsPage = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [train, setTrain] = useState(null);
  const [loading, setLoading] = useState(true);

  const query = useMemo(
    () => ({
      source: searchParams.get("source") || "",
      destination: searchParams.get("destination") || "",
      date: searchParams.get("date") || "",
    }),
    [searchParams]
  );

  useEffect(() => {
    const loadTrain = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/trains/${id}`, { params: query });
        setTrain(data);
      } finally {
        setLoading(false);
      }
    };

    loadTrain();
  }, [id, query]);

  if (loading) {
    return <Loader label="Loading train details..." />;
  }

  if (!train) {
    return null;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] bg-gradient-to-r from-brand-900 to-brand-600 p-8 text-white shadow-soft">
        <p className="text-sm uppercase tracking-[0.24em] text-blue-100">{train.trainNumber}</p>
        <h1 className="mt-3 text-4xl font-semibold">{train.name}</h1>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          <div className="rounded-2xl bg-white/10 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.2em] text-blue-100">Source</p>
            <p className="mt-1 font-semibold">{train.routeWindow.sourceStop.stationName}</p>
          </div>
          <div className="rounded-2xl bg-white/10 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.2em] text-blue-100">Destination</p>
            <p className="mt-1 font-semibold">{train.routeWindow.destinationStop.stationName}</p>
          </div>
          <div className="rounded-2xl bg-white/10 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.2em] text-blue-100">Duration</p>
            <p className="mt-1 font-semibold">{formatDuration(train.durationMinutes)}</p>
          </div>
          <div className="rounded-2xl bg-white/10 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.2em] text-blue-100">Stops</p>
            <p className="mt-1 font-semibold">
              {train.routeWindow.stopsCount === 0 ? "Direct" : `${train.routeWindow.stopsCount} stop(s)`}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-2xl font-semibold text-slate-900">Route timeline</h2>
          <div className="mt-6 space-y-5">
            {train.routeWindow.routeSlice.map((stop, index) => (
              <div key={`${stop.stationCode}-${stop.sequence}`} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="h-4 w-4 rounded-full bg-brand-600" />
                  {index !== train.routeWindow.routeSlice.length - 1 && <div className="mt-2 h-full w-px bg-brand-100" />}
                </div>
                <div className="flex-1 rounded-2xl bg-slate-50 px-4 py-4">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {stop.stationName} ({stop.stationCode})
                      </p>
                      <p className="text-xs text-slate-500">Sequence {stop.sequence}</p>
                    </div>
                    <div className="text-sm text-slate-600">
                      <span>Arr: {stop.arrival || "--:--"}</span>
                      <span className="mx-2">|</span>
                      <span>Dep: {stop.departure || "--:--"}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
            <h2 className="text-2xl font-semibold text-slate-900">Seat availability</h2>
            <div className="mt-5 space-y-4">
              {train.availability.map((coachClass) => (
                <div key={coachClass.code} className="rounded-2xl bg-slate-50 px-4 py-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-slate-900">{coachClass.name}</p>
                      <p className="text-sm text-slate-500">{coachClass.availableSeats} seats available</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-slate-500">Fare</p>
                      <p className="font-semibold text-brand-700">
                        {formatCurrency(train.baseFare * coachClass.fareMultiplier)}
                      </p>
                    </div>
                  </div>
                  <button
                    className="mt-4 w-full rounded-2xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
                    onClick={() =>
                      navigate(
                        `/book/${train._id}?${new URLSearchParams({
                          ...query,
                          classCode: coachClass.code,
                        }).toString()}`
                      )
                    }
                  >
                    Continue with {coachClass.code}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <Link
            className="inline-flex rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-200 hover:text-brand-600"
            to={`/search?${new URLSearchParams(query).toString()}`}
          >
            Back to search results
          </Link>
        </aside>
      </div>
    </div>
  );
};

export default TrainDetailsPage;
