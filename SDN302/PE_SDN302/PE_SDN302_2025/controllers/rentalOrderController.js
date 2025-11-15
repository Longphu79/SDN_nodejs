const User = require('../models/User');
const Equipment = require('../models/Equipment');
const RentalOrder = require('../models/RentalOrder');

async function getAllRentals(req, res) {
    try {
    const rental = await RentalOrder.find().sort({ createdAt: -1 });
    res.json(rental);
  }catch (error) {
     res.status(400).json({ message: error.message });
  }
}

async function createRentals(res, req) {
    try{
        const {equipmentId, startDate, endDate, quantity} = req.body || {};
        const rental = await RentalOrder.create({equipmentId, startDate, endDate, quantity});
        res.status(200).json(rental);
    } catch (err){
        res.status(400),json({message: err.message});
    }
}

async function searchRentalByDate(req, res) {
  const { start, end } = req.query;
  const s = new Date(start);
  const e = new Date(end);

  if (isNaN(s) || isNaN(e) || s > e) {
    return res.status(400).json({ message: "Invalid date range." });
  }

  const dateFilter = { bookedAt: { $gte: s, $lte: e } };
  const rentals = await Ticket.find({ dateFilter}).sort({ bookedAt: -1 });
  res.json(rentals);
}

module.exports = {getAllRentals, createRentals, searchRentalByDate}

