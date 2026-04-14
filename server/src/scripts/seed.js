import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import { connectDatabase } from "../config/db.js";
import { stationSeed, trainSeed } from "../data/seedData.js";
import Booking from "../models/Booking.js";
import Payment from "../models/Payment.js";
import Seat from "../models/Seat.js";
import Station from "../models/Station.js";
import Ticket from "../models/Ticket.js";
import Train from "../models/Train.js";
import User from "../models/User.js";
import Waitlist from "../models/Waitlist.js";

dotenv.config();

const seatTypes = ["window", "aisle", "lower", "middle", "upper", "side-lower", "side-upper"];

const buildSeatsForClass = (trainId, coachClass) => {
  const seatCount = coachClass.totalSeats;
  const seats = [];
  const coachCount = Math.max(1, Math.ceil(seatCount / 6));

  for (let coachIndex = 0; coachIndex < coachCount; coachIndex += 1) {
    const coachLabel = `${coachClass.code}${coachIndex + 1}`;
    for (let seatIndex = 0; seatIndex < 6 && seats.length < seatCount; seatIndex += 1) {
      seats.push({
        train: trainId,
        classCode: coachClass.code,
        coach: coachLabel,
        seatNumber: `${coachLabel}-${seatIndex + 1}`,
        seatType: seatTypes[seatIndex % seatTypes.length],
      });
    }
  }

  return seats;
};

const seed = async () => {
  await connectDatabase(process.env.MONGODB_URI);

  await Promise.all([
    User.deleteMany({}),
    Station.deleteMany({}),
    Train.deleteMany({}),
    Seat.deleteMany({}),
    Booking.deleteMany({}),
    Ticket.deleteMany({}),
    Payment.deleteMany({}),
    Waitlist.deleteMany({}),
  ]);

  const stations = await Station.insertMany(stationSeed);
  const stationMap = new Map(stations.map((station) => [station.code, station]));

  const preparedTrains = trainSeed.map((train) => ({
    ...train,
    route: train.route.map((stop) => ({
      ...stop,
      station: stationMap.get(stop.stationCode)._id,
      stationName: stationMap.get(stop.stationCode).name,
    })),
  }));

  const trains = await Train.insertMany(preparedTrains);

  const seats = trains.flatMap((train) =>
    train.classes.flatMap((coachClass) => buildSeatsForClass(train._id, coachClass))
  );

  await Seat.insertMany(seats);

  const password = await bcrypt.hash("Password123!", 10);
  await User.insertMany([
    { name: "Aarav Sharma", email: "aarav@example.com", password, role: "user" },
    { name: "Priya Mehta", email: "priya@example.com", password, role: "user" },
    { name: "System Admin", email: "admin@railway.com", password, role: "admin" },
  ]);

  console.log("Seed completed successfully.");
  process.exit(0);
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
