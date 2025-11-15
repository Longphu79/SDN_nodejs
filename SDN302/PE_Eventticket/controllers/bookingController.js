const Booking = require('../models/Booking');
const Event = require('../models/Event');

// POST /bookings (customer/admin)
async function createBooking(req, res) {
  try {
    const { eventId, quantity } = req.body || {};
    const qty = Number(quantity) || 0;
    if (!eventId || qty <= 0) return res.status(400).json({ message: 'Missing eventId/quantity' });

    // giảm seats atomically
    const event = await Event.findOneAndUpdate(
      { _id: eventId, availableSeats: { $gte: qty } },
      { $inc: { availableSeats: -qty } },
      { new: true }
    );
    if (!event) return res.status(409).json({ message: 'Not enough seats available.' });

    const totalCost = event.ticketPrice * qty;
    const booking = await Booking.create({
      userId: req.user.id,
      eventId,
      quantity: qty,
      totalCost,
      status: 'active',
      bookingDate: new Date()
    });
    res.status(201).json(booking);
  } catch (e) { res.status(500).json({ message: e.message }); }
}

// PATCH /bookings/:id/cancel
async function cancelBooking(req, res) {
  try {
    const booking = await Booking.findById(req.params.id).populate('eventId');
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    // RBAC: customer chỉ được hủy của chính mình
    if (req.user.role === 'customer' && String(booking.userId) !== String(req.user.id)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const now = new Date();
    if (now > booking.eventId.date) {
      return res.status(400).json({ message: 'Cannot cancel past events.' });
    }

    if (booking.status === 'cancelled') {
      return res.json({ message: 'Already cancelled' });
    }

    booking.status = 'cancelled';
    await booking.save();

    // hoàn lại seats
    await Event.findByIdAndUpdate(booking.eventId._id, { $inc: { availableSeats: booking.quantity } });

    res.json({ message: 'Cancelled' });
  } catch (e) { res.status(500).json({ message: e.message }); }
}

// GET /bookings
async function listBookings(req, res) {
  const filter = req.user.role === 'customer' ? { userId: req.user.id } : {};
  const data = await Booking.find(filter)
    .sort({ createdAt: -1 })
    .populate('userId', 'username role')
    .populate('eventId', 'name date location ticketPrice');
  res.json(data);
}

// GET /bookingsByDate?start=&end=
async function bookingsByDate(req, res) {
  const { start, end } = req.query || {};
  const s = new Date(start), e = new Date(end);
  if (!start || !end || isNaN(s) || isNaN(e) || s >= e) {
    return res.status(400).json({ message: 'Invalid date range' });
  }
  const filter = {
    bookingDate: { $gte: s, $lt: e }
  };
  if (req.user.role === 'customer') filter.userId = req.user.id;

  const data = await Booking.find(filter)
    .populate('userId', 'username role')
    .populate('eventId', 'name date location ticketPrice');
  res.json(data);
}

module.exports = { createBooking, cancelBooking, listBookings, bookingsByDate };
