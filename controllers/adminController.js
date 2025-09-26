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