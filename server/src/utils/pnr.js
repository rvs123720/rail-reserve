import Booking from "../models/Booking.js";

export const generateUniquePnr = async () => {
  let pnr = "";
  let exists = true;

  while (exists) {
    const now = new Date();
    pnr = `${now.toISOString().slice(2, 10).replace(/-/g, "")}${Math.floor(1000 + Math.random() * 9000)}`;
    exists = await Booking.exists({ pnr });
  }

  return pnr;
};
