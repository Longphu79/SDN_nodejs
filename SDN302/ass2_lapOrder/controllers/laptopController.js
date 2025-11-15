const Laptop = require('../models/Laptop');

async function listLaptop(req,res) {
    const laptop = await Laptop.find();
    res.json(laptop);
}

async function createLaptop(req,res) {
    try{
    const {name, brand, price, stockQuantity} = req.body || {};
    const laptop = await Laptop.create({name, brand, price, stockQuantity});
    res.status(201).json(laptop);
    }catch(e){
        res.status(400),json({message: e.message});
    }
}

module.exports = {listLaptop, createLaptop};