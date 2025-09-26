const express = require("express");

const{login, createUser} = require("../controllers/authController.js");
const{loginValidation, userValidation} = require("../validators/authValidator.js");

const { userMiddleware, adminRole } = require("../middleware/userMiddleware");
const router = express.Router();


router.post("/login", loginValidation, login);
router.post("/user/registration",userMiddleware,adminRole,userValidation,createUser);

module.exports = router;