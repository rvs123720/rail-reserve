import mongoose from "mongoose";

const passengerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    age: {
      type: Number,
      required: true,
    },
    gender: {
      type: String,
      required: true,
    },
    preference: {
      type: String,
      enum: ["window", "lower", "aisle", "none"],
      default: "none",
    },
    seatNumber: String,
    coach: String,
    seatType: String,
    status: {
      type: String,
      enum: ["held", "confirmed", "waitlisted", "cancelled"],
      default: "held",
    },
  },
  { _id: false }
);

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    train: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Train",
      required: true,
    },
    pnr: {
      type: String,
      required: true,
      unique: true,
    },
    travelDate: {
      type: String,
      required: true,
    },
    source: {
      type: String,
      required: true,
    },
    destination: {
      type: String,
      required: true,
    },
    sourceSequence: {
      type: Number,
      required: true,
    },
    destinationSequence: {
      type: Number,
      required: true,
    },
    classCode: {
      type: String,
      required: true,
    },
    passengers: {
      type: [passengerSchema],
      default: [],
    },
    fare: {
      baseFare: Number,
      totalFare: Number,
      passengerCount: Number,
    },
    status: {
      type: String,
      enum: ["payment_pending", "confirmed", "waitlisted", "payment_failed", "cancelled"],
      default: "payment_pending",
    },
    payment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Payment",
      default: null,
    },
    ticket: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ticket",
      default: null,
    },
    waitlistNumber: {
      type: Number,
      default: null,
    },
    paymentCompletedAt: {
      type: Date,
      default: null,
    },
    cancelledAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);
