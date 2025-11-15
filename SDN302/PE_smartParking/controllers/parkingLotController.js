import ParkingLot from "../models/ParkingLot.js";


export async function createLot(req, res) {
  try {
    const { name, location, totalSlots, availableSlots, pricePerHour} = req.body;
    const parkinglot = await ParkingLot.create({ name, location, totalSlots,availableSlots,pricePerHour });
    res.status(201).json(parkinglot);
  }catch (error) {
    res.status(400).json({ message: error.message });
  }
} 

export async function getLots(req, res) {
  try {
    const parkinglot = await ParkingLot.find().sort({ createdAt: -1 });
    res.json(parkinglot);
  }catch (error) {
     res.status(400).json({ message: error.message });
  }
} 

export async function getLotById(req, res) {
  try {
    const parkinglot = await ParkingLot.findById(req.params.parkingLotId);
    if (!parkinglot) {
      return res.status(404).json({ message: "Parking lot not found" });
    }
    res.json(parkinglot);
  }catch (error) {
     res.status(400).json({ message: error.message });
  }
} 

export async function updateLot(req, res) {
  try {
    const parkinglot = await ParkingLot.findByIdAndUpdate(req.params.parkingLotId);
    if (!parkinglot) {
      return res.status(404).json({ message: "Parking lot not found" });
    }
    res.json(parkinglot);
  }catch (error) {
     res.status(400).json({ message: error.message });
  }
} 

export async function deleteLot(req, res) {
  try {
    const parkinglot = await ParkingLot.findByIdAndDelete(req.params.parkingLotId);
    if (!parkinglot) {
      return res.status(404).json({ message: "Parking lot not found" });
    }
    res.json(parkinglot);
  }catch (error) {
     res.status(400).json({ message: error.message });
  }
} 