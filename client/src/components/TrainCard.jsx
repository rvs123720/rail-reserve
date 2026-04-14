import { Link, useLocation } from "react-router-dom";
import { formatCurrency, formatDuration } from "../utils/formatters";

const TrainCard = ({ train, query }) => {
  const location = useLocation();
  const queryString = new URLSearchParams({
    source: query.source,
    destination: query.destination,
    date: query.date,
  }).toString();

  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-600">
            {train.trainNumber}
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-900">{train.name}</h3>
          <p className="mt-2 text-sm text-slate-500">
            {train.source.stationName} ({train.source.stationCode}) to {train.destination.stationName} (
            {train.destination.stationCode})
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Departure</p>
            <p className="mt-1 font-semibold text-slate-900">{train.source.departure}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Duration</p>
            <p className="mt-1 font-semibold text-slate-900">{formatDuration(train.durationMinutes)}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Route Type</p>
            <p className="mt-1 font-semibold text-slate-900">
              {train.stopsCount === 0 ? "Direct" : `${train.stopsCount} stop${train.stopsCount > 1 ? "s" : ""}`}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-4 border-t border-slate-100 pt-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-3">
          {train.classes.map((coachClass) => (
            <div key={coachClass.code} className="rounded-2xl bg-brand-50 px-4 py-2 text-sm text-brand-900">
              {coachClass.name} from {formatCurrency(train.baseFare * coachClass.fareMultiplier)}
            </div>
          ))}
        </div>

        <Link
          className="inline-flex items-center justify-center rounded-2xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
          state={{ from: location.pathname + location.search }}
          to={`/trains/${train._id}?${queryString}`}
        >
          View Details
        </Link>
      </div>
    </article>
  );
};

export default TrainCard;
