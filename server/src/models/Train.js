import mongoose from "mongoose";

const routeStopSchema = new mongoose.Schema(
  {
    station: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Station",
      required: true,
    },
    stationCode: {
      type: String,
      required: true,
      uppercase: true,
    },
    stationName: {
      type: String,
      required: true,
    },
    arrival: {
      type: String,
      default: null,
    },
    departure: {
      type: String,
      default: null,
    },
    dayOffset: {
      type: Number,
      default: 0,
    },
    sequence: {
      type: Number,
      required: true,
    },
  },
  { _id: false }
);

const classSummarySchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    fareMultiplier: {
      type: Number,
      required: true,
      default: 1,
    },
    totalSeats: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  { _id: false }
);

const trainSchema = new mongoose.Schema(
  {
    trainNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    baseFare: {
      type: Number,
      required: true,
      default: 500,
    },
    operatingDays: {
      type: [String],
      default: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    },
    route: {
      type: [routeStopSchema],
      default: [],
    },
    classes: {
      type: [classSummarySchema],
      default: [],
    },
    durationMinutes: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Train", trainSchema);
