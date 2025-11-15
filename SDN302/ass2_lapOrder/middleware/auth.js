const jwt = require('jsonwebtoken');

function authRequired(req, res, next){
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7): null;
    if(!token) return res.status(401).json({message: 'missing token'});
    try{
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();
    }catch{
        res.status(401).json({message: 'invalid token'});
    }
}

function requireRole(roles){
    return(req, res, next) => {
        if(!req.user) return res.status(401).json({message: 'Unauthenticated'});
        if(!roles.includes(req.user.role)) return res.status(403).json({message:'Forbidden'});
        next();
    };
}

module.exports = {authRequired, requireRole};