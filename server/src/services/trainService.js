import Seat from "../models/Seat.js";
import Train from "../models/Train.js";
import { getRouteWindow, matchesStopsFilter } from "../utils/route.js";
import { isSeatFreeForSegment } from "../utils/seat.js";

export const searchTrains = async ({ source, destination, date, stops }) => {
  const trains = await Train.find({ status: "active" }).lean();

  return trains
    .map((train) => {
      const routeWindow = getRouteWindow(train, source, destination);
      if (!routeWindow || !matchesStopsFilter(stops, routeWindow.stopsCount)) {
        return null;
      }

      return {
        _id: train._id,
        trainNumber: train.trainNumber,
        name: train.name,
        durationMinutes: train.durationMinutes,
        baseFare: train.baseFare,
        classes: train.classes,
        stopsCount: routeWindow.stopsCount,
        source: routeWindow.sourceStop,
        destination: routeWindow.destinationStop,
        routeSlice: routeWindow.routeSlice,
        travelDate: date,
      };
    })
    .filter(Boolean);
};

export const getTrainDetails = async (trainId, { source, destination, date }) => {
  const train = await Train.findById(trainId).lean();
  if (!train) {
    return null;
  }

  const routeWindow = getRouteWindow(train, source, destination);
  if (!routeWindow) {
    throw new Error("Selected route is not available for this train.");
  }

  const requestedSegment = {
    sourceSequence: routeWindow.sourceStop.sequence,
    destinationSequence: routeWindow.destinationStop.sequence,
  };

  const seats = await Seat.find({ train: trainId }).lean();
  const availability = train.classes.map((coachClass) => {
    const classSeats = seats.filter((seat) => seat.classCode === coachClass.code);
    const available = classSeats.filter((seat) =>
      isSeatFreeForSegment(seat, requestedSegment, date)
    ).length;

    return {
      ...coachClass,
      availableSeats: available,
    };
  });

  return {
    ...train,
    travelDate: date,
    routeWindow,
    availability,
  };
};
