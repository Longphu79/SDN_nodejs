const Booking = require('../models/Bookings');
const Room = require('../models/Rooms');
const User = require('../models/Users');

async function isRoomBusy(roomId, inDate, outDate) {
  return !!(await Booking.findOne({
    roomId,
    status: { $ne: 'cancelled' },
    checkInDate: { $lt: outDate },
    checkOutDate: { $gt: inDate }
  }).lean());
}

// POST /bookings
exports.create = async (req, res) => {
  try {
    const { customerId, roomId, checkInDate, checkOutDate } = req.body;
    const inDate = new Date(checkInDate);
    const outDate = new Date(checkOutDate);

    if (inDate >= outDate) {
      return res.status(400).json({ msg: 'checkIn must be earlier than checkOut' });
    }
    if (await isRoomBusy(roomId, inDate, outDate)) {
      return res.status(409).json({ msg: 'Room busy' });
    }

    const booking = await Booking.create({ customerId, roomId, checkInDate: inDate, checkOutDate: outDate });
    res.status(201).json(booking);
  } catch (e) {
    console.error('CREATE ERROR:', e);
    res.status(500).json({ msg: e.message });
  }
};

// DELETE /bookings/:id
exports.cancel = async (req, res) => {
  const b = await Booking.findById(req.params.id);
  if (!b) return res.status(404).json({ msg: 'Not found' });
  if (new Date() >= b.checkInDate) return res.status(400).json({ msg: 'Too late to cancel' });
  b.status = 'cancelled';
  await b.save();
  res.json({ msg: 'Cancelled' });
};

// GET /bookings?page=&limit=
exports.list = async (req, res) => {
  const page = +req.query.page || 1, limit = +req.query.limit || 10;
  const data = await Booking.find()
    .skip((page - 1) * limit)
    .limit(limit)
    .populate('customerId roomId');
  if (!data.length) return res.json({ msg: 'No bookings' });
  res.json({ page, limit, data });
};

// GET /bookingsByDate?start&end
exports.byDate = async (req, res) => {
  const s = new Date(req.query.start), e = new Date(req.query.end);
  if (s >= e) return res.status(400).json({ msg: 'Invalid range' });
  const data = await Booking.find({ checkInDate: { $gte: s, $lt: e } }).populate('customerId roomId');
  if (!data.length) return res.json({ msg: 'No bookings in range' });
  res.json(data);
};
