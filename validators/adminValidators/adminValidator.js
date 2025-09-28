
const { body } = require("express-validator");


exports.taskValidator=[
    body("task").notEmpty().withMessage("task is required"),
    body("assignedTo").notEmpty().isMongoId().withMessage("plz select the user you want to assign task"),
    body("period").notEmpty().withMessage("plz assign deadline"),
];

exports.updateValidator=[
    body("designation").notEmpty().withMessage("Please enter the designation"),
    body("salary").notEmpty().isNumeric().withMessage("salary should in numbers and can not be empty"),
    body("role").optional().isIn(["user","admin"]).withMessage("Must select user or admin"),
];