const express = require("express");
const User = require("../models/User");
const Tasks = require("../models/Tasks");
const { validationResult } = require("express-validator");

exports.deleteUser = async(req,res)=>{
  
  try{
    const{ id } = req.params;
    const user = await User.findById(id);
    if(!user){
      return res.status(400).json({message:"user not found"});
    }
    await User .findByIdAndDelete(id);
      
      res.status(200).json({
        message:"User Delete successfully"
      });
  }
  catch{
    return res.status(500).json({message:"server Error",Error:err.message});
  }
}
// GET /users?page=1&limit=10
exports.userDetails = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1; // default page = 1
    const limit = parseInt(req.query.limit) || 10; // default limit = 10
    const skip = (page - 1) * limit;

    // Only fetch users with role "user"
    const users = await User.find({ role: "user" })
      .skip(skip)
      .limit(limit);

    const totalUsers = await User.countDocuments({ role: "user" });
    const totalPages = Math.ceil(totalUsers / limit);

    res.status(200).json({
      message: "Users fetched successfully",
      currentPage: page,
      totalPages,
      totalUsers,
      users,
    });
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};


//update users details
exports.updateUser = async(req,res)=>{
  try{
    const {designation,salary,role} = req.body;
    const user = await User.findOneAndUpdate(
      { _id: req.params.id},
      {
      designation,
      salary,
      role: role|| "user",
      updatedAt:Date.now(),
    },{new: true});
  if(!user)return res.status(404).json("User can't be updated")
  
  res.status(201).json({message:"User updated successfully",user});

  }
  catch(err){
    return res.status(500).json({message:"server error", error:err.message});
  }
};


exports.taskAsign= async(req,res)=>{
  const errors= validationResult(req);
     if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
  try{
    const {task, assignedTo,period,status}= req.body;
    const user =await User.findById(assignedTo);
    if(!user) return  res.status(404).json({message:"User Not found"});
    
    const  newTask = await Tasks.create({
      task,
      assignedTo,
      period,
      status: status||"pending",
      assignedBy: req.user._id
    });
    res.status(200).json({message:"Task assigned successfully",task: newTask});
  }
  catch(err){
    return res.status(500).json({message:"Server Error",Error:err.message});
  }
}