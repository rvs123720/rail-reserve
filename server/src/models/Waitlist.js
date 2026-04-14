import mongoose from "mongoose";

const waitlistSchema = new mongoose.Schema(
  {
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booking",
      required: true,
    },
    train: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Train",
      required: true,
    },
    travelDate: {
      type: String,
      required: true,
    },
    classCode: {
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
    waitlistNumber: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "confirmed", "cancelled"],
      default: "active",
    },
    promotedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Waitlist", waitlistSchema);
