const Equipment = require('../models/Equipment');

async function listEquipment(req,res) {
    const equipment = await Equipment.find();
    res.json(equipment);
}

async function createEquipment(req,res) {
    try{
    const {name, category, pricePerDay, depositFee, stockQuantity} = req.body || {};
    const equipment = await Equipment.create({name, category, pricePerDay, depositFee, stockQuantity});
    res.status(201).json(equipment);
    }catch(e){
        res.status(400),json({message: e.message});
    }
}

// export async function returnEquipment(req, res) {
//   try {
//     const equipment = await Equipment.findById(req.params.equipmentId);
//     if (!equipment) {
//       return res.status(404).json({ message: "Equipment lot not found!" });
//     }
//     res.json(equipment);
//   }catch (error) {
//      res.status(400).json({ message: error.message });
//   }
// } 

module.exports = {listEquipment, createEquipment};