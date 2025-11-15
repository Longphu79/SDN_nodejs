import { Router } from "express";
import { authRequired } from "../middleware/auth.js";
import { bookTicket, endTicket, getTickets, getTicketsByDate } from "../controllers/ticketController.js";

const router = Router();

router.use(authRequired);

router.post("/", bookTicket);          // 4.2
router.patch("/:id/end", endTicket);   // 4.3
router.get("/", getTickets);           // 4.4
router.get("/by-date", getTicketsByDate); // 4.5 ?start=YYYY-MM-DD&end=YYYY-MM-DD

export default router;
