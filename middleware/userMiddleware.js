const { decode } = require("jsonwebtoken");
const User = require("../models/User");
const jwt = require("jsonwebtoken");

exports.userMiddleware =async(req,res,next)=>{
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];
    if(!token) return res.status(401).json({message:"Unauthorized"});

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id);
        if(!user)return res.status(401).json({message:"unauthorized"});

       req.user = { _id: decoded.id, role: decoded.role };
        next();
    }
    catch(err){
        return res.status(403).json({message:"Invalid Token",err});
    }
};
exports.userRole = async(req,res,next)=>{
    if(req.user.role !== "user"){
        return res.status(403).json({message:"Access denied"});
    }
    next();
}
exports.adminRole = async(req,res,next)=>{
    if(req.user.role !== "admin"){
        return res.status(403).json({message:"Access denied"});
    }
    next();
};


