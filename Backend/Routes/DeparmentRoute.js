const express = require("express")
const router = express.Router()

const {createDepartment, getDepartment} = require("../Controllers/DepartmentController")
const checkRole = require("../MiddleWare/RoleMiddleware")
const authenticated = require("../MiddleWare/AuthMiddleware")

router.get("/getDepartment", authenticated, getDepartment)
router.post("/createDepartment", authenticated, checkRole(["admin", "manager"]), createDepartment)

module.exports = router