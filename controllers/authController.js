const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { validationResult } = require("express-validator");

exports.login = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const { email, password } = req.body;

        // Use lowercase 'user' for the instance
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "Invalid Credentials" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid Credentials" });

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_REFRESH_TIME } // use options object
        );

        res.json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (err) {
        res.status(500).json({
            message: "Server error",
            err: err.message
        });
    }
};

exports.createUser= async(req,res)=>{
  const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
  try{
    const {name, email, password, designation, salary,role} = req.body;
    
    const existingUser = await User.findOne({email});
    if(existingUser)return res.status(400).json({message:"user already exist"});

    const hashedPassword = await bcrypt.hash(password,10);

    const user = await User.create({
      name,
      email,
      password:hashedPassword,
      designation,
      salary,
      role: role||"user",
    });
    res.status(200).json({
      message:"User created successfully",
      user:{_id:user._id,name:user.name,email:user.email,designation:user.designation,salary:user.salary,role:user.role},
    });
  }
  catch(err){
    res.status(500).json({
      message:"server Error",
      error:err.message||err
    });
  }
};

