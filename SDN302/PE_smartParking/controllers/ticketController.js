import Ticket from "../models/Ticket.js";
import ParkingLot from "../models/ParkingLot.js";
import User from "../models/User.js";

export async function bookTicket(req, res) {
  try {
    const { userId, parkingLotId, startTime, durationHours } = req.body;
    const lot = await ParkingLot.findById(parkingLotId);
    if (!lot) return res.status(404).json({ message: "Parking lot not found" });

    if (lot.availableSlots <= 0) return res.status(400).json({ message: "No available parking slots." });

    lot.availableSlots -= 1;
    await lot.save();

    const ticket = await Ticket.create({
      userId,
      parkingLotId,
      startTime: new Date(startTime),
      durationHours: Number(durationHours),
      status: "active",
      bookedAt: new Date()
    });

    res.status(201).json(ticket);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
}

export async function endTicket(req, res) {
  try {
    const userId = req.params.userId;
    const ticket = await Ticket.findById(userId).populate("parkingLotId");
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });

    // Quyền: admin hoặc chủ vé (driver của chính mình)
    if (req.user.role !== "admin" && String(ticket.userId) !== String(req.user.userId)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    if (ticket.status === "completed") {
      return res.status(400).json({ message: "Ticket already completed" });
    }

    const lot = await ParkingLot.findById(ticket.parkingLotId._id);
    lot.availableSlots += 1;
    await lot.save();

    const totalFee = Number(ticket.parkingLotId.pricePerHour) * Number(ticket.durationHours);

    ticket.status = "completed";
    ticket.totalFee = totalFee;
    await ticket.save();

    res.json({ message: "Session ended", ticket });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
}

export async function getTickets(req, res) {
  const filter = req.user.role === "admin" ? {} : { userId: req.user.userId };
  const tickets = await Ticket.find(filter).sort({ bookedAt: -1 });
  res.json(tickets);
}

export async function getTicketsByDate(req, res) {
  const { start, end } = req.query;
  const s = new Date(start);
  const e = new Date(end);

  if (isNaN(s) || isNaN(e) || s > e) {
    return res.status(400).json({ message: "Invalid date range." });
  }

  const dateFilter = { bookedAt: { $gte: s, $lte: e } };
  const roleFilter = req.user.role === "admin" ? {} : { userId: req.user.userId };

  const tickets = await Ticket.find({ dateFilter, roleFilter }).sort({ bookedAt: -1 });
  res.json(tickets);
}