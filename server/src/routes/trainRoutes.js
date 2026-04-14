import { Router } from "express";
import { details, listStations, search } from "../controllers/trainController.js";

const router = Router();

router.get("/stations", listStations);
router.get("/search", search);
router.get("/:id", details);

export default router;
