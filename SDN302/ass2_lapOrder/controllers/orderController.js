const Order = require('../models/Order');
const Laptop = require('../models/Laptop');

// POST /orders  (dùng userId từ JWT)
async function createOrder(req, res) {
  try {
    const { laptopId, quantity } = req.body || {};
    const qty = Number(quantity) || 0;
    if (!laptopId || qty <= 0) return res.status(400).json({ message: 'Missing laptopId/quantity' });

    // Giảm stock atomically: chỉ giảm khi đủ hàng
    const updatedLaptop = await Laptop.findOneAndUpdate(
      { _id: laptopId, stockQuantity: { $gte: qty } },
      { $inc: { stockQuantity: -qty } },
      { new: true }
    );
    if (!updatedLaptop) return res.status(409).json({ message: 'Insufficient stock' });

    const order = await Order.create({
      userId: req.user.id,
      laptopId,
      quantity: qty,
      orderDate: new Date()
    });

    res.status(201).json(order);
  } catch (e) { res.status(500).json({ message: e.message }); }
}

// GET /orders  (trả kèm user & laptop)
async function listOrders(_req, res) {
  const data = await Order.find()
    .sort({ createdAt: -1 })
    .populate('userId', 'username')
    .populate('laptopId', 'name brand price');
  res.json(data);
}

// GET /ordersByDate?start=YYYY-MM-DD&end=YYYY-MM-DD
async function ordersByDate(req, res) {
  const { start, end } = req.query || {};
  if (!start || !end) return res.status(400).json({ message: 'Missing start/end' });
  const s = new Date(start), e = new Date(end);
  if (isNaN(s) || isNaN(e)) return res.status(400).json({ message: 'Invalid date format (YYYY-MM-DD)' });
  if (s >= e) return res.status(400).json({ message: 'Invalid date range' });

  const data = await Order.find({ orderDate: { $gte: s, $lt: e } })
    .populate('userId', 'username')
    .populate('laptopId', 'name brand price');
  res.json(data);
}

module.exports = { createOrder, listOrders, ordersByDate };
