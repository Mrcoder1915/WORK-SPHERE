const express = require("express")
const router = express.Router()

const {createTask, getTask, updateTask} = require("../Controllers/TaskController")
const authenticated = require("../MiddleWare/AuthMiddleware")
const checkRole = require("../MiddleWare/RoleMiddleware")

router.post("/createTask", authenticated, checkRole(["admin", "manager"]), createTask)
router.get("/getTask", authenticated, getTask)
router.post("/updateTask", authenticated,  updateTask)

module.exports = router