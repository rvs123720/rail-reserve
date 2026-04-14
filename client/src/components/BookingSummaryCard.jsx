import { formatCurrency, prettifyStatus } from "../utils/formatters";

const statusStyles = {
  confirmed: "bg-emerald-50 text-emerald-700",
  payment_pending: "bg-amber-50 text-amber-700",
  waitlisted: "bg-orange-50 text-orange-700",
  cancelled: "bg-rose-50 text-rose-700",
  payment_failed: "bg-rose-50 text-rose-700",
};

const BookingSummaryCard = ({ booking, onCancel }) => (
  <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft">
    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.24em] text-brand-600">PNR {booking.pnr}</p>
        <h3 className="mt-2 text-xl font-semibold text-slate-900">
          {booking.train?.name} ({booking.train?.trainNumber})
        </h3>
        <p className="mt-2 text-sm text-slate-500">
          {booking.source} to {booking.destination} on {booking.travelDate}
        </p>
      </div>
      <span className={`rounded-full px-4 py-2 text-xs font-semibold ${statusStyles[booking.status] || "bg-slate-100 text-slate-700"}`}>
        {prettifyStatus(booking.status)}
      </span>
    </div>

    <div className="mt-5 grid gap-3 md:grid-cols-3">
      <div className="rounded-2xl bg-slate-50 px-4 py-3">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Class</p>
        <p className="mt-1 font-semibold text-slate-900">{booking.classCode}</p>
      </div>
      <div className="rounded-2xl bg-slate-50 px-4 py-3">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Passengers</p>
        <p className="mt-1 font-semibold text-slate-900">{booking.passengers?.length}</p>
      </div>
      <div className="rounded-2xl bg-slate-50 px-4 py-3">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Amount</p>
        <p className="mt-1 font-semibold text-slate-900">{formatCurrency(booking.fare?.totalFare)}</p>
      </div>
    </div>

    <div className="mt-5 flex flex-wrap gap-3">
      {booking.passengers?.map((passenger) => (
        <div key={passenger.name} className="rounded-2xl border border-slate-200 px-4 py-3 text-sm">
          <p className="font-semibold text-slate-900">{passenger.name}</p>
          <p className="text-slate-500">
            {passenger.seatNumber ? `${passenger.coach} / ${passenger.seatNumber}` : "Awaiting seat"} ·{" "}
            {prettifyStatus(passenger.status)}
          </p>
        </div>
      ))}
    </div>

    {booking.waitlistNumber && (
      <p className="mt-4 text-sm font-medium text-orange-600">Waitlist number: WL{booking.waitlistNumber}</p>
    )}

    {["confirmed", "waitlisted", "payment_pending"].includes(booking.status) && (
      <button
        className="mt-5 rounded-2xl border border-rose-200 px-4 py-3 text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
        onClick={() => onCancel(booking._id)}
      >
        Cancel Booking
      </button>
    )}
  </article>
);

export default BookingSummaryCard;
