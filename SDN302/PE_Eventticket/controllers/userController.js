const User = require('../models/User');
const Booking = require('../models/Booking');

async function listUsers(_req, res) {
  const users = await User.find().select('_id username role createdAt');
  res.json(users);
}

async function deleteUser(req, res) {
  const { id } = req.params;
  const active = await Booking.exists({ userId: id, status: 'active' });
  if (active) return res.status(400).json({ message: 'Cannot delete users with active bookings.' });
  const u = await User.findByIdAndDelete(id);
  if (!u) return res.status(404).json({ message: 'User not found' });
  res.json({ message: 'User deleted' });
}

module.exports = { listUsers, deleteUser };
