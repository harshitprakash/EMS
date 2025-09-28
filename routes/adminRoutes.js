const express = require("express");
const { deleteUser,userDetails, taskAsign,updateUser } = require("../controllers/adminController");
const { userMiddleware, adminRole } = require("../middleware/userMiddleware");
const{ taskValidator,updateValidator} = require("../validators/adminValidators/adminValidator");
const router = express.Router();

// RESTful way
router.delete("/users/:id", userMiddleware, adminRole, deleteUser);
router.post("/tasks",userMiddleware,adminRole,taskValidator,taskAsign);
router.get("/users",userMiddleware,adminRole,userDetails);
router.put("/users/:id",userMiddleware,adminRole,updateValidator,updateUser);
module.exports = router;
