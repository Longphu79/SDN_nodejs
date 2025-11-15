const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

async function login(req, res){
    const {username, password} = req.body || {};
    if(!username || !password) return res.status(400).json({message: 'Missing username/password'});
    const user = await User.findOne({username});
    if(!user) return res.status(401).json({message: 'Invalid username'});
    const checkPassword = await bcrypt.compare(password, user.password);
    if(!checkPassword) return res.status(401).json({message: 'Invalid password'});
    const token = jwt.sign({ id: user._id, username: user.username, role: user.role}, 
        process.env.JWT_SECRET, {expiresIn: '1d'});
    res.json({ token, user: {id: user._id, username:user.username, role:user.role}});    
}

async function register(req, res){
    try{
        const {username, password, role} = req.body || {};
        if(!username || !password) return res.status(401).json({message: 'Missing username/ password'});
        const existed = await User.findOne({username});
        if(existed) return res.status(409).json({message: 'Username already exists'});
        const hash = await bcrypt.hash(password, 10);
        const user = await User.create({username, password: hash, role: role || 'customer'});
        res.status(201).json({id: user._id, username: user.username});
    }catch(e){
        res.status(500).json({message: e.message});
    }
}


module.exports= {login, register};