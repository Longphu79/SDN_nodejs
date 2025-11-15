import { Router }  from "express";
import { authRequired, requireRole } from "../middleware/auth.js";
import { createLot, getLots, updateLot, deleteLot, getLotById } from "../controllers/parkingLotController.js";

const router = Router();

// Admin CRUD bãi đỗ
router.post("/", authRequired, requireRole("admin"), createLot);
router.get("/", authRequired, getLots);
router.get("/:id", authRequired, getLotById);
router.put("/:id", authRequired, requireRole("admin"), updateLot);
router.delete("/:id", authRequired, requireRole("admin"), deleteLot);

export default router;
