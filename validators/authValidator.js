const { body } = require("express-validator");

// For login
exports.loginValidation = [
    body("email").isEmail().withMessage("Enter valid email"),
    body("password").isLength({ min: 8 }).withMessage("Password must be 8 characters long")
];

// For user registration
exports.userValidation = [
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Enter valid email"),
    body("password").isLength({ min: 8 }).withMessage("Password must be 8 characters long")
];
