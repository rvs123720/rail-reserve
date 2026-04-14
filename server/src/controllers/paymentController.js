import Payment from "../models/Payment.js";
import { completeMockPayment } from "../services/bookingService.js";

export const mockCheckout = async (req, res) => {
  const { bookingId } = req.body;

  const payment = await Payment.findOne({ booking: bookingId });
  if (!payment) {
    return res.status(404).json({ message: "Payment intent not found." });
  }

  res.json(payment);
};

export const mockComplete = async (req, res) => {
  const booking = await completeMockPayment({
    paymentId: req.params.id,
    status: req.body.status,
  });

  res.json(booking);
};
