import Station from "../models/Station.js";
import { getTrainDetails, searchTrains } from "../services/trainService.js";

export const listStations = async (req, res) => {
  const stations = await Station.find().sort({ city: 1, code: 1 });
  res.json(stations);
};

export const search = async (req, res) => {
  const { source, destination, date, stops = "all" } = req.query;

  if (!source || !destination || !date) {
    res.status(400);
    throw new Error("Source, destination, and date are required.");
  }

  const trains = await searchTrains({ source, destination, date, stops });
  res.json(trains);
};

export const details = async (req, res) => {
  const { source, destination, date } = req.query;

  if (!source || !destination || !date) {
    res.status(400);
    throw new Error("Source, destination, and date are required.");
  }

  const train = await getTrainDetails(req.params.id, { source, destination, date });
  if (!train) {
    return res.status(404).json({ message: "Train not found." });
  }

  res.json(train);
};
