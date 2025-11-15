const Registration = require('../models/Registration');
const Event = require('../models/Event');

// POST /registrations (student)
exports.register = async (req, res) => {
  try {
    const { eventId } = req.body || {};
    if (!eventId) return res.status(400).json({ message: 'Missing eventId' });

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const current = await Registration.countDocuments({ eventId });
    if (current >= event.maxCapacity) {
      return res.status(409).json({ message: 'Event reached max capacity' });
    }

    const reg = await Registration.create({ studentId: req.user.id, eventId });

    // realtime notify
    const io = req.app.get('io');
    io.emit('registration:new', {
      id: reg._id,
      eventId: reg.eventId,
      studentId: reg.studentId,
      registrationDate: reg.registrationDate
    });

    res.status(201).json(reg);
  } catch (e) {
    // Duplicate key (đăng ký trùng)
    if (e.code === 11000) return res.status(409).json({ message: 'Already registered' });
    res.status(500).json({ message: e.message });
  }
};

// DELETE /registrations/:registrationId (student|admin)
exports.unregister = async (req, res) => {
  try {
    const reg = await Registration.findById(req.params.registrationId);
    if (!reg) return res.status(404).json({ message: 'Registration not found' });
    if (req.user.role !== 'admin' && String(reg.studentId) !== String(req.user.id)) {
      return res.status(403).json({ message: 'Not allowed' });
    }
    await reg.deleteOne();
    res.json({ message: 'Unregistered' });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

// GET /listRegistrations?page=&limit= (admin)
exports.list = async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page || '1', 10));
  const limit = Math.max(1, Math.min(100, parseInt(req.query.limit || '10', 10)));
  const skip = (page - 1) * limit;
  const total = await Registration.countDocuments();
  if (!total) return res.json({ message: 'No registrations' });
  const data = await Registration.find()
    .sort({ createdAt: -1 })
    .skip(skip).limit(limit)
    .populate('studentId', 'username role')
    .populate('eventId', 'title maxCapacity');
  res.json({ total, page, limit, data });
};

// GET /getRegistrationsByDate?start=YYYY-MM-DD&end=YYYY-MM-DD (admin)
exports.byDate = async (req, res) => {
  const { start, end } = req.query || {};
  if (!start || !end) return res.status(400).json({ message: 'Missing start/end' });
  const s = new Date(start), e = new Date(end);
  if (isNaN(s) || isNaN(e)) return res.status(400).json({ message: 'Invalid date format (YYYY-MM-DD)' });
  if (s >= e) return res.status(400).json({ message: 'Invalid date range' });

  const data = await Registration.find({ registrationDate: { $gte: s, $lt: e } })
    .populate('studentId', 'username role')
    .populate('eventId', 'title maxCapacity');
  if (!data.length) return res.json({ message: 'No registrations in range' });
  res.json(data);
};
