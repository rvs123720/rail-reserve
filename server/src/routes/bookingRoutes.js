import { Router } from "express";
import { cancel, create, getByPnr, myBookings, quote } from "../controllers/bookingController.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.use(protect);
router.post("/quote", quote);
router.post("/", create);
router.get("/me", myBookings);
router.get("/:pnr", getByPnr);
router.patch("/:id/cancel", cancel);

export default router;
