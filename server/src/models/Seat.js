import mongoose from "mongoose";

const bookedSegmentSchema = new mongoose.Schema(
  {
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booking",
      required: true,
    },
    travelDate: {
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
    passengerName: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["held", "confirmed"],
      default: "held",
    },
  },
  { _id: false }
);

const seatSchema = new mongoose.Schema(
  {
    train: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Train",
      required: true,
    },
    classCode: {
      type: String,
      required: true,
    },
    coach: {
      type: String,
      required: true,
    },
    seatNumber: {
      type: String,
      required: true,
    },
    seatType: {
      type: String,
      enum: ["window", "aisle", "lower", "middle", "upper", "side-lower", "side-upper"],
      required: true,
    },
    bookedSegments: {
      type: [bookedSegmentSchema],
      default: [],
    },
  },
  { timestamps: true }
);

seatSchema.index({ train: 1, classCode: 1, coach: 1, seatNumber: 1 }, { unique: true });

export default mongoose.model("Seat", seatSchema);
