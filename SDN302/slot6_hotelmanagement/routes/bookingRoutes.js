const r=require('express').Router(),c=require('../controllers/bookingController');
r.post('/bookings',c.create);
r.delete('/bookings/:id',c.cancel);
r.get('/bookings',c.list);
r.get('/bookingsByDate',c.byDate);
module.exports=r;