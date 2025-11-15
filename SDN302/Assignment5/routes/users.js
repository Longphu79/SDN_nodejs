const express = require('express');
const router = express.Router();
const User = require('../models/User');

router.get('/users', async(req,res) => {
    res.json(User);
});

router.delete('/users/:userId', async(req,res) =>{
    const id = parseInt(req.params.id);
    const user = User.find(u => u.id === id);
    if(user === -1){
        return res.status(404).json({message:'user not found'});
    }
    const deletedU = User.splice(user,1);
    res.json({message: 'user deleted', deletedU});
});

