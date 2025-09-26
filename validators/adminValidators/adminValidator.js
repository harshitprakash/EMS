
const { body } = require("express-validator");


exports.taskValidator=[
    body("task").notEmpty().withMessage("task is required"),
    body("assignedTo").notEmpty().isMongoId().withMessage("plz select the user you want to assign task"),
    body("period").notEmpty().withMessage("plz assign deadline"),
    body("status").optional().isIn(["pending", "completed", "in-progress"]),
];