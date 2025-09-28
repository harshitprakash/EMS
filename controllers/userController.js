const express = require("express");
const User = require("../models/User");
const { validationResult } = require("express-validator");
const Task = require("../models/Tasks");

exports.userProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select(
      "name email role designation salary"
    );

    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json({ message: "User data", user });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.taskDetails = async(req,res)=>{
  try{
    const userId = req.user._id
    const tasks = await Task.find({assignedTo : userId})
    .sort({createdAt:-1}); 
  if(!tasks){
    return res.status(404).json({message:"task not found"});
  }
  res.status(200).json({tasks});
  }
  catch(err){
    res.status(500).json({message:"Server error", error:err.message});
  }

}


exports.userTask = async(req,res)=>{
  const errors= validationResult(req);
  if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
  try{
    const{id} = req.params;
    const {status} = req.body;

    const task = await Task.findByIdAndUpdate(id,{status},{new:true});
    if(!task){
      return res.status(404).json({message:"Task not found"});
    }
  res.status(200).json({message: "task updated successfully", task});

  }
  catch(err){
    res.status(500).json({message:"server error",error: err.message});
  }
}