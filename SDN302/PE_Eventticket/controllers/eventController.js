const Event = require('../models/Event');

// GET /events (ai cũng xem được)
async function listEvents(_req, res) {
  const events = await Event.find().sort({ date: 1 });
  res.json(events);
}

// POST /events (admin tạo sự kiện)
async function createEvent(req, res) {
  try {
    const { name, date, location, ticketPrice, totalSeats } = req.body || {};
    const availableSeats = totalSeats;
    const event = await Event.create({ name, date, location, ticketPrice, totalSeats, availableSeats });
    res.status(201).json(event);
  } catch (e) { res.status(400).json({ message: e.message }); }
}

module.exports = { listEvents, createEvent };
