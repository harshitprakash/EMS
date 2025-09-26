const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  task: { type: String, required: true },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  assignedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  period: { type: String },
  status: { type: String, default: "pending" },
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);
