import mongoose from "mongoose";
const ticketSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  parkingLotId: { type: mongoose.Schema.Types.ObjectId, ref: "ParkingLot", required: true },
  startTime: { type: Date, required: true },
  durationHours: { type: Number, required: true, min: 1 },
  status: { type: String, enum: ["active", "completed"], default: "active" },
  bookedAt: { type: Date, default: Date.now },
  totalFee: { type: Number, default: 0 }
});
export default mongoose.model("Ticket", ticketSchema);
