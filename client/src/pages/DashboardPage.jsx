import { useEffect, useState } from "react";
import api from "../api/client";
import BookingSummaryCard from "../components/BookingSummaryCard";
import Loader from "../components/Loader";

const DashboardPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadBookings = async () => {
    setLoading(true);
    try {
      const response = await api.get("/bookings/me");
      setData(response.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleCancel = async (bookingId) => {
    await api.patch(`/bookings/${bookingId}/cancel`);
    await loadBookings();
  };

  if (loading) {
    return <Loader label="Loading your dashboard..." />;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] bg-gradient-to-r from-brand-900 to-brand-600 p-8 text-white shadow-soft">
        <h1 className="text-4xl font-semibold">Your booking dashboard</h1>
        <p className="mt-3 text-blue-100">Track confirmed journeys, payment results, waitlist status, and cancellations.</p>
      </div>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold text-slate-900">Active bookings</h2>
        <div className="mt-5 space-y-5">
          {data.grouped.upcoming.length ? (
            data.grouped.upcoming.map((booking) => (
              <BookingSummaryCard booking={booking} key={booking._id} onCancel={handleCancel} />
            ))
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
              No active reservations yet.
            </div>
          )}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-slate-900">History</h2>
        <div className="mt-5 space-y-5">
          {data.grouped.history.length ? (
            data.grouped.history.map((booking) => (
              <BookingSummaryCard booking={booking} key={booking._id} onCancel={handleCancel} />
            ))
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
              Cancelled and failed bookings will appear here.
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
