import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import api from "../api/client";
import Loader from "../components/Loader";
import { formatCurrency } from "../utils/formatters";

const blankPassenger = {
  name: "",
  age: "",
  gender: "Male",
  preference: "none",
};

const BookingPage = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [train, setTrain] = useState(null);
  const [passengers, setPassengers] = useState([{ ...blankPassenger }]);
  const [quote, setQuote] = useState(null);
  const [booking, setBooking] = useState(null);
  const [paymentMode, setPaymentMode] = useState("success");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const query = useMemo(
    () => ({
      source: searchParams.get("source") || "",
      destination: searchParams.get("destination") || "",
      date: searchParams.get("date") || "",
      classCode: searchParams.get("classCode") || "SL",
    }),
    [searchParams]
  );

  useEffect(() => {
    const loadTrain = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/trains/${id}`, {
          params: {
            source: query.source,
            destination: query.destination,
            date: query.date,
          },
        });
        setTrain(data);
      } finally {
        setLoading(false);
      }
    };

    loadTrain();
  }, [id, query]);

  useEffect(() => {
    const loadQuote = async () => {
      if (!passengers.every((passenger) => passenger.name && passenger.age)) {
        return;
      }

      const { data } = await api.post("/bookings/quote", {
        trainId: id,
        source: query.source,
        destination: query.destination,
        classCode: query.classCode,
        passengers: passengers.map((passenger) => ({ ...passenger, age: Number(passenger.age) })),
        date: query.date,
      });
      setQuote(data);
    };

    loadQuote();
  }, [id, passengers, query]);

  const updatePassenger = (index, field, value) => {
    setPassengers((current) =>
      current.map((passenger, passengerIndex) =>
        passengerIndex === index ? { ...passenger, [field]: value } : passenger
      )
    );
  };

  const addPassenger = () => setPassengers((current) => [...current, { ...blankPassenger }]);

  const handleBooking = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const bookingResponse = await api.post("/bookings", {
        trainId: id,
        source: query.source,
        destination: query.destination,
        travelDate: query.date,
        classCode: query.classCode,
        passengers: passengers.map((passenger) => ({ ...passenger, age: Number(passenger.age) })),
      });

      const createdBooking = bookingResponse.data;
      await api.post("/payments/mock-checkout", { bookingId: createdBooking._id });
      const { data } = await api.patch(`/payments/${createdBooking.payment._id}/mock-complete`, {
        status: paymentMode,
      });
      setBooking(data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to complete the booking.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <Loader label="Preparing your booking..." />;
  }

  if (booking) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft">
          <p className="text-sm uppercase tracking-[0.24em] text-brand-600">Booking Completed</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900">
            {booking.status === "confirmed" ? "Your journey is confirmed." : "Your booking has been recorded."}
          </h1>
          <p className="mt-4 text-slate-600">
            PNR {booking.pnr} · Payment {booking.payment?.status} · Status {booking.status}
          </p>
          <div className="mt-6 rounded-2xl bg-slate-50 p-5">
            {booking.passengers.map((passenger) => (
              <p key={passenger.name} className="text-sm text-slate-700">
                {passenger.name}: {passenger.seatNumber ? `${passenger.coach} / ${passenger.seatNumber}` : "Waitlisted"}
              </p>
            ))}
          </div>
          <button
            className="mt-6 rounded-2xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white"
            onClick={() => navigate("/dashboard")}
          >
            View dashboard
          </button>
        </div>
      </div>
    );
  }

  const selectedClass = train?.availability?.find((coachClass) => coachClass.code === query.classCode);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <form className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft" onSubmit={handleBooking}>
          <h1 className="text-3xl font-semibold text-slate-900">Passenger details</h1>
          <p className="mt-2 text-sm text-slate-500">
            {train.name} · {query.source} to {query.destination} · {query.date}
          </p>

          <div className="mt-8 space-y-5">
            {passengers.map((passenger, index) => (
              <div key={index} className="rounded-3xl bg-slate-50 p-5">
                <div className="grid gap-4 md:grid-cols-2">
                  <input
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-brand-400"
                    onChange={(event) => updatePassenger(index, "name", event.target.value)}
                    placeholder="Passenger name"
                    required
                    value={passenger.name}
                  />
                  <input
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-brand-400"
                    min="1"
                    onChange={(event) => updatePassenger(index, "age", event.target.value)}
                    placeholder="Age"
                    required
                    type="number"
                    value={passenger.age}
                  />
                  <select
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-brand-400"
                    onChange={(event) => updatePassenger(index, "gender", event.target.value)}
                    value={passenger.gender}
                  >
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                  <select
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-brand-400"
                    onChange={(event) => updatePassenger(index, "preference", event.target.value)}
                    value={passenger.preference}
                  >
                    <option value="none">No preference</option>
                    <option value="window">Window</option>
                    <option value="lower">Lower berth</option>
                    <option value="aisle">Aisle</option>
                  </select>
                </div>
              </div>
            ))}
          </div>

          <button
            className="mt-5 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700"
            onClick={addPassenger}
            type="button"
          >
            Add passenger
          </button>

          <div className="mt-8 rounded-3xl bg-brand-50 p-5">
            <p className="text-sm font-semibold text-brand-900">Mock payment</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {["success", "failed"].map((status) => (
                <button
                  key={status}
                  className={`rounded-full px-4 py-2 text-sm font-medium ${
                    paymentMode === status ? "bg-brand-600 text-white" : "bg-white text-slate-600"
                  }`}
                  onClick={() => setPaymentMode(status)}
                  type="button"
                >
                  Simulate {status}
                </button>
              ))}
            </div>
          </div>

          {error && <p className="mt-5 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-600">{error}</p>}

          <button
            className="mt-8 w-full rounded-2xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:opacity-70"
            disabled={submitting}
            type="submit"
          >
            {submitting ? "Processing..." : "Confirm booking"}
          </button>
        </form>

        <aside className="space-y-6">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
            <h2 className="text-2xl font-semibold text-slate-900">Trip summary</h2>
            <p className="mt-4 text-sm text-slate-500">
              {train.name} ({train.trainNumber})
            </p>
            <div className="mt-5 space-y-3 text-sm text-slate-600">
              <div className="flex items-center justify-between">
                <span>Route</span>
                <span>
                  {query.source} to {query.destination}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Class</span>
                <span>{selectedClass?.name || query.classCode}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Available seats</span>
                <span>{selectedClass?.availableSeats ?? "--"}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Total fare</span>
                <span className="font-semibold text-brand-700">
                  {formatCurrency(quote?.fare?.totalFare || 0)}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default BookingPage;
