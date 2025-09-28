const express = require("express");
const router = express.Router();
const{userMiddleware, userRole}=require("../middleware/userMiddleware");
const{userProfile, userTask,taskDetails} = require("../controllers/userController");
const{taskValidator} = require("../validators/userValidator/userValidator");


//routes
router.get("/me",userMiddleware,userRole,userProfile);
router.put("/task/:id",userMiddleware,userRole,taskValidator,userTask);
router.get("/tasks",userMiddleware,userRole,taskDetails);


module.exports = router;