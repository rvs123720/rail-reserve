import { Router } from "express";
import { mockCheckout, mockComplete } from "../controllers/paymentController.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.use(protect);
router.post("/mock-checkout", mockCheckout);
router.patch("/:id/mock-complete", mockComplete);

export default router;
