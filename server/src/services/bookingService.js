import Booking from "../models/Booking.js";
import Payment from "../models/Payment.js";
import Seat from "../models/Seat.js";
import Ticket from "../models/Ticket.js";
import Train from "../models/Train.js";
import Waitlist from "../models/Waitlist.js";
import { generateTransactionId } from "../utils/payment.js";
import { generateUniquePnr } from "../utils/pnr.js";
import { getRouteWindow } from "../utils/route.js";
import { isSeatFreeForSegment, rankSeatsForPreference } from "../utils/seat.js";

const buildFare = (train, classCode, passengerCount) => {
  const coachClass = train.classes.find((item) => item.code === classCode);
  if (!coachClass) {
    throw new Error("Requested class is not available on this train.");
  }

  const baseFare = Math.round(train.baseFare * coachClass.fareMultiplier);
  return {
    baseFare,
    passengerCount,
    totalFare: baseFare * passengerCount,
  };
};

const buildRequestedSegment = (train, source, destination) => {
  const routeWindow = getRouteWindow(train, source, destination);
  if (!routeWindow) {
    throw new Error("Source and destination are invalid for this train.");
  }

  return {
    routeWindow,
    requestedSegment: {
      sourceSequence: routeWindow.sourceStop.sequence,
      destinationSequence: routeWindow.destinationStop.sequence,
    },
  };
};

const allocateSeats = async ({ trainId, classCode, passengers, travelDate, requestedSegment, bookingId }) => {
  const seats = await Seat.find({ train: trainId, classCode }).sort({ coach: 1, seatNumber: 1 });
  const freeSeats = seats.filter((seat) => isSeatFreeForSegment(seat, requestedSegment, travelDate));

  if (freeSeats.length < passengers.length) {
    return null;
  }

  const remaining = [...freeSeats];
  const assigned = [];

  for (const passenger of passengers) {
    const ranked = rankSeatsForPreference(remaining, passenger.preference || "none");
    const selectedSeat = ranked[0];

    assigned.push({
      passengerName: passenger.name,
      seatId: selectedSeat._id,
      seatNumber: selectedSeat.seatNumber,
      coach: selectedSeat.coach,
      seatType: selectedSeat.seatType,
    });

    const index = remaining.findIndex((seat) => String(seat._id) === String(selectedSeat._id));
    remaining.splice(index, 1);
  }

  for (const seatAssignment of assigned) {
    await Seat.findByIdAndUpdate(seatAssignment.seatId, {
      $push: {
        bookedSegments: {
          booking: bookingId,
          travelDate,
          sourceSequence: requestedSegment.sourceSequence,
          destinationSequence: requestedSegment.destinationSequence,
          passengerName: seatAssignment.passengerName,
          status: "held",
        },
      },
    });
  }

  return assigned;
};

const releaseSeatSegments = async (bookingId) => {
  await Seat.updateMany(
    { "bookedSegments.booking": bookingId },
    { $pull: { bookedSegments: { booking: bookingId } } }
  );
};

const confirmSeatSegments = async (bookingId) => {
  const seats = await Seat.find({ "bookedSegments.booking": bookingId });

  for (const seat of seats) {
    seat.bookedSegments = seat.bookedSegments.map((segment) =>
      String(segment.booking) === String(bookingId) ? { ...segment.toObject(), status: "confirmed" } : segment
    );
    await seat.save();
  }
};

const createTicket = async (booking, train) =>
  Ticket.create({
    booking: booking._id,
    user: booking.user,
    train: train._id,
    pnr: booking.pnr,
    snapshot: {
      trainNumber: train.trainNumber,
      trainName: train.name,
      travelDate: booking.travelDate,
      source: booking.source,
      destination: booking.destination,
      classCode: booking.classCode,
      passengers: booking.passengers,
      fare: booking.fare,
    },
  });

const getNextWaitlistNumber = async (trainId, travelDate, classCode) => {
  const lastEntry = await Waitlist.findOne({ train: trainId, travelDate, classCode }).sort({ waitlistNumber: -1 });
  return lastEntry ? lastEntry.waitlistNumber + 1 : 1;
};

export const getBookingQuote = async ({ trainId, source, destination, classCode, passengers, date }) => {
  const train = await Train.findById(trainId).lean();
  if (!train) {
    throw new Error("Train not found.");
  }

  const { requestedSegment } = buildRequestedSegment(train, source, destination);
  const fare = buildFare(train, classCode, passengers.length);
  const seats = await Seat.find({ train: trainId, classCode }).lean();
  const freeSeats = seats.filter((seat) => isSeatFreeForSegment(seat, requestedSegment, date));

  return {
    fare,
    availability: {
      totalSeats: seats.length,
      availableSeats: freeSeats.length,
      willWaitlist: freeSeats.length < passengers.length,
    },
  };
};

export const createBooking = async ({ userId, trainId, source, destination, travelDate, classCode, passengers }) => {
  const train = await Train.findById(trainId);
  if (!train) {
    throw new Error("Train not found.");
  }

  const { requestedSegment } = buildRequestedSegment(train, source, destination);
  const fare = buildFare(train, classCode, passengers.length);
  const pnr = await generateUniquePnr();

  let booking = await Booking.create({
    user: userId,
    train: trainId,
    pnr,
    travelDate,
    source,
    destination,
    sourceSequence: requestedSegment.sourceSequence,
    destinationSequence: requestedSegment.destinationSequence,
    classCode,
    passengers: passengers.map((passenger) => ({
      ...passenger,
      status: "held",
    })),
    fare,
    status: "payment_pending",
  });

  const assignedSeats = await allocateSeats({
    trainId,
    classCode,
    passengers,
    travelDate,
    requestedSegment,
    bookingId: booking._id,
  });

  if (assignedSeats) {
    booking.passengers = booking.passengers.map((passenger, index) => ({
      ...passenger.toObject(),
      seatNumber: assignedSeats[index].seatNumber,
      coach: assignedSeats[index].coach,
      seatType: assignedSeats[index].seatType,
      status: "held",
    }));
  } else {
    const waitlistNumber = await getNextWaitlistNumber(trainId, travelDate, classCode);
    booking.status = "waitlisted";
    booking.waitlistNumber = waitlistNumber;
    booking.passengers = booking.passengers.map((passenger) => ({
      ...passenger.toObject(),
      status: "waitlisted",
    }));

    await Waitlist.create({
      booking: booking._id,
      train: trainId,
      travelDate,
      classCode,
      source,
      destination,
      sourceSequence: requestedSegment.sourceSequence,
      destinationSequence: requestedSegment.destinationSequence,
      waitlistNumber,
    });
  }

  await booking.save();

  const payment = await Payment.create({
    booking: booking._id,
    amount: fare.totalFare,
    transactionId: generateTransactionId(),
    status: "pending",
  });

  booking.payment = payment._id;
  await booking.save();

  return Booking.findById(booking._id).populate("train payment");
};

export const promoteWaitlistIfPossible = async ({ trainId, travelDate, classCode }) => {
  // Promotion is intentionally sequential so the earliest paid waitlist entry gets first access.
  const waitlistEntries = await Waitlist.find({
    train: trainId,
    travelDate,
    classCode,
    status: "active",
  })
    .sort({ waitlistNumber: 1 })
    .populate({
      path: "booking",
      populate: [{ path: "payment" }, { path: "train" }],
    });

  for (const entry of waitlistEntries) {
    const booking = entry.booking;
    if (!booking || !booking.payment || booking.payment.status !== "success") {
      continue;
    }

    const assignedSeats = await allocateSeats({
      trainId,
      classCode,
      passengers: booking.passengers,
      travelDate,
      requestedSegment: {
        sourceSequence: booking.sourceSequence,
        destinationSequence: booking.destinationSequence,
      },
      bookingId: booking._id,
    });

    if (!assignedSeats) {
      continue;
    }

    booking.status = "confirmed";
    booking.waitlistNumber = null;
    booking.passengers = booking.passengers.map((passenger, index) => ({
      ...passenger.toObject(),
      seatNumber: assignedSeats[index].seatNumber,
      coach: assignedSeats[index].coach,
      seatType: assignedSeats[index].seatType,
      status: "confirmed",
    }));
    booking.paymentCompletedAt = booking.paymentCompletedAt || new Date();
    await booking.save();
    await confirmSeatSegments(booking._id);

    const ticket = await createTicket(booking, booking.train);
    booking.ticket = ticket._id;
    await booking.save();

    entry.status = "confirmed";
    entry.promotedAt = new Date();
    await entry.save();
  }
};

export const completeMockPayment = async ({ paymentId, status }) => {
  const payment = await Payment.findById(paymentId);
  if (!payment) {
    throw new Error("Payment not found.");
  }

  const booking = await Booking.findById(payment.booking).populate("train");
  if (!booking) {
    throw new Error("Booking not found for payment.");
  }

  if (!["success", "failed"].includes(status)) {
    throw new Error("Invalid mock payment status.");
  }

  payment.status = status;
  await payment.save();

  if (status === "failed") {
    booking.status = "payment_failed";
    booking.passengers = booking.passengers.map((passenger) => ({
      ...passenger.toObject(),
      status: "cancelled",
    }));
    await booking.save();
    await releaseSeatSegments(booking._id);

    if (booking.waitlistNumber) {
      await Waitlist.findOneAndUpdate({ booking: booking._id }, { status: "cancelled" });
    }

    return Booking.findById(booking._id).populate("train payment ticket");
  }

  booking.paymentCompletedAt = new Date();

  if (booking.waitlistNumber) {
    booking.status = "waitlisted";
    await booking.save();
    return Booking.findById(booking._id).populate("train payment ticket");
  }

  booking.status = "confirmed";
  booking.passengers = booking.passengers.map((passenger) => ({
    ...passenger.toObject(),
    status: "confirmed",
  }));
  await booking.save();
  await confirmSeatSegments(booking._id);

  const ticket = await createTicket(booking, booking.train);
  booking.ticket = ticket._id;
  await booking.save();

  return Booking.findById(booking._id).populate("train payment ticket");
};

export const cancelBooking = async ({ bookingId, userId }) => {
  const booking = await Booking.findOne({ _id: bookingId, user: userId }).populate("payment train ticket");
  if (!booking) {
    throw new Error("Booking not found.");
  }

  if (booking.status === "cancelled") {
    throw new Error("Booking has already been cancelled.");
  }

  await releaseSeatSegments(booking._id);

  if (booking.payment && booking.payment.status === "success") {
    booking.payment.status = "refunded";
    await booking.payment.save();
  }

  if (booking.ticket) {
    booking.ticket.status = "cancelled";
    await booking.ticket.save();
  }

  if (booking.waitlistNumber) {
    await Waitlist.findOneAndUpdate({ booking: booking._id }, { status: "cancelled" });
  }

  booking.status = "cancelled";
  booking.cancelledAt = new Date();
  booking.passengers = booking.passengers.map((passenger) => ({
    ...passenger.toObject(),
    status: "cancelled",
  }));
  await booking.save();

  await promoteWaitlistIfPossible({
    trainId: booking.train._id,
    travelDate: booking.travelDate,
    classCode: booking.classCode,
  });

  return Booking.findById(booking._id).populate("train payment ticket");
};
