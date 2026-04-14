import { useState } from "react";
import api from "../api/client";
import { formatCurrency, prettifyStatus } from "../utils/formatters";

const TicketPage = () => {
  const [pnr, setPnr] = useState("");
  const [ticket, setTicket] = useState(null);
  const [error, setError] = useState("");

  const handleLookup = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const { data } = await api.get(`/bookings/${pnr}`);
      setTicket(data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Ticket could not be found.");
      setTicket(null);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft">
        <h1 className="text-3xl font-semibold text-slate-900">PNR Ticket Lookup</h1>
        <p className="mt-2 text-sm text-slate-500">Enter your PNR to review seats, status, and payment details.</p>

        <form className="mt-6 flex flex-col gap-3 sm:flex-row" onSubmit={handleLookup}>
          <input
            className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-brand-400"
            onChange={(event) => setPnr(event.target.value)}
            placeholder="Enter PNR"
            value={pnr}
          />
          <button className="rounded-2xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white" type="submit">
            Lookup
          </button>
        </form>

        {error && <p className="mt-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-600">{error}</p>}

        {ticket && (
          <div className="mt-8 rounded-[2rem] bg-slate-50 p-6">
            <p className="text-sm uppercase tracking-[0.24em] text-brand-600">PNR {ticket.pnr}</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900">
              {ticket.train?.name} ({ticket.train?.trainNumber})
            </h2>
            <p className="mt-2 text-slate-600">
              {ticket.source} to {ticket.destination} · {ticket.travelDate}
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl bg-white p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Booking status</p>
                <p className="mt-2 font-semibold text-slate-900">{prettifyStatus(ticket.status)}</p>
              </div>
              <div className="rounded-2xl bg-white p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Payment</p>
                <p className="mt-2 font-semibold text-slate-900">{prettifyStatus(ticket.payment?.status || "pending")}</p>
              </div>
              <div className="rounded-2xl bg-white p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Fare</p>
                <p className="mt-2 font-semibold text-slate-900">{formatCurrency(ticket.fare?.totalFare)}</p>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {ticket.passengers.map((passenger) => (
                <div key={passenger.name} className="rounded-2xl bg-white p-4 text-sm">
                  <p className="font-semibold text-slate-900">{passenger.name}</p>
                  <p className="text-slate-500">
                    {passenger.seatNumber ? `${passenger.coach} / ${passenger.seatNumber}` : "Seat pending"} ·{" "}
                    {prettifyStatus(passenger.status)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TicketPage;
