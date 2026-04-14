export const segmentsOverlap = (existingSegment, requestedSegment) =>
  // Interval overlap keeps the seat reusable for non-overlapping route legs.
  existingSegment.sourceSequence < requestedSegment.destinationSequence &&
  requestedSegment.sourceSequence < existingSegment.destinationSequence;

export const isSeatFreeForSegment = (seat, requestedSegment, travelDate) =>
  seat.bookedSegments.every(
    (segment) =>
      segment.travelDate !== travelDate || !segmentsOverlap(segment, requestedSegment)
  );

const preferenceWeights = {
  window: ["window", "side-lower", "lower", "aisle", "middle", "upper", "side-upper"],
  lower: ["lower", "side-lower", "window", "aisle", "middle", "upper", "side-upper"],
  aisle: ["aisle", "window", "lower", "middle", "upper", "side-lower", "side-upper"],
  none: ["window", "lower", "aisle", "middle", "upper", "side-lower", "side-upper"],
};

export const rankSeatsForPreference = (seats, preference) => {
  const order = preferenceWeights[preference] || preferenceWeights.none;

  return [...seats].sort((a, b) => {
    const seatTypeDelta = order.indexOf(a.seatType) - order.indexOf(b.seatType);
    if (seatTypeDelta !== 0) {
      return seatTypeDelta;
    }

    const coachDelta = a.coach.localeCompare(b.coach);
    if (coachDelta !== 0) {
      return coachDelta;
    }

    return a.seatNumber.localeCompare(b.seatNumber, undefined, { numeric: true });
  });
};
