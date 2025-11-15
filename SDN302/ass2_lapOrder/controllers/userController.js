const User = require('../models/User');
const Order = require('../models/Order');

async function listUsers(req, res){
    const user = await User.find().select('_id username createdAt');
    res.json(user);
}

async function deleteUser(req, res){
    const {userId} = req.params;
    const hasOrders = await Order.exists({userId});
    if(hasOrders) return res.status(400).json({message: 'cannot delete user with existing orders.'});
    const deleteUser = await User.findByIdAndDelete(userId);
    if(!deleteUser) return res.status(404).json({message:'user not found!'});
    res.json({message:'User deleted'});
}
module.exports = {listUsers, deleteUser};