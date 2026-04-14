export const getRouteWindow = (train, sourceCode, destinationCode) => {
  const sourceIndex = train.route.findIndex((stop) => stop.stationCode === sourceCode);
  const destinationIndex = train.route.findIndex((stop) => stop.stationCode === destinationCode);

  if (sourceIndex === -1 || destinationIndex === -1 || destinationIndex <= sourceIndex) {
    return null;
  }

  const sourceStop = train.route[sourceIndex];
  const destinationStop = train.route[destinationIndex];

  return {
    sourceIndex,
    destinationIndex,
    sourceStop,
    destinationStop,
    stopsCount: destinationIndex - sourceIndex - 1,
    routeSlice: train.route.slice(sourceIndex, destinationIndex + 1),
  };
};

export const matchesStopsFilter = (stopsFilter, stopsCount) => {
  if (!stopsFilter || stopsFilter === "all") {
    return true;
  }

  if (stopsFilter === "direct") {
    return stopsCount === 0;
  }

  const parsed = Number(stopsFilter);
  return Number.isInteger(parsed) ? stopsCount === parsed : true;
};
