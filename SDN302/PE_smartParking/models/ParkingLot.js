import mongoose from "mongoose";
const parkingLotSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  totalSlots: { type: Number, required: true, min: 0 },
  availableSlots: { type: Number, required: true, min: 0 },
  pricePerHour: { type: Number, required: true, min: 0 },
  createdAt: { type: Date, default: Date.now }
});
export default mongoose.model("ParkingLot", parkingLotSchema);
