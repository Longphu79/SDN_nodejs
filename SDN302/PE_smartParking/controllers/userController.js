import User from '../models/User.js';
import Ticket from '../models/Ticket.js';

export async function listUsers(req, res) {
  try {
    const users = await User.find().select('_id username createdAt');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
} 

export async function deleteUser(req, res) {
  try {
    const id  = req.params.userId;
  // check active tickets
  const active = await Ticket.exists({ userId: id, status: "active" });
  if (active) {
    return res.status(400).json({ message: "Cannot delete user with active parking tickets." });
  }
  await User.findByIdAndDelete(id);
  res.json({ message: "User deleted" });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
} 