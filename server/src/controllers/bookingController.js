import Booking from "../models/Booking.js";
import { cancelBooking, createBooking, getBookingQuote } from "../services/bookingService.js";

export const quote = async (req, res) => {
  const result = await getBookingQuote(req.body);
  res.json(result);
};

export const create = async (req, res) => {
  const { trainId, source, destination, travelDate, classCode, passengers } = req.body;

  if (!trainId || !source || !destination || !travelDate || !classCode || !passengers?.length) {
    res.status(400);
    throw new Error("Incomplete booking request.");
  }

  const booking = await createBooking({
    userId: req.user._id,
    trainId,
    source,
    destination,
    travelDate,
    classCode,
    passengers,
  });

  res.status(201).json(booking);
};

export const myBookings = async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id })
    .populate("train payment ticket")
    .sort({ createdAt: -1 });

  const grouped = {
    upcoming: bookings.filter((booking) => ["confirmed", "payment_pending", "waitlisted"].includes(booking.status)),
    history: bookings.filter((booking) => ["cancelled", "payment_failed"].includes(booking.status)),
  };

  res.json({ bookings, grouped });
};

export const getByPnr = async (req, res) => {
  const booking = await Booking.findOne({ pnr: req.params.pnr, user: req.user._id }).populate(
    "train payment ticket"
  );

  if (!booking) {
    return res.status(404).json({ message: "Booking not found." });
  }

  res.json(booking);
};

export const cancel = async (req, res) => {
  const booking = await cancelBooking({
    bookingId: req.params.id,
    userId: req.user._id,
  });

  res.json(booking);
};
