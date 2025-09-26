const express = require("express");
const { deleteUser, taskAsign } = require("../controllers/adminController");
const { userMiddleware, adminRole } = require("../middleware/userMiddleware");
const{ taskValidator} = require("../validators/adminValidators/adminValidator");
const router = express.Router();

// RESTful way
router.delete("/users/:id", userMiddleware, adminRole, deleteUser);
router.post("/tasks",userMiddleware,adminRole,taskValidator,taskAsign);
module.exports = router;
