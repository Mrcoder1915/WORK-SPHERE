const express = require("express")
const route = express.Router()

const {getaALLEmployees, createEmployee} = require("../Controllers/EmployeeController")
const authenticated = require("../MiddleWare/AuthMiddleware")
const checkRole = require("../MiddleWare/RoleMiddleware")

route.get("/getAllEmployee", authenticated, checkRole(["admin", "manager"]), getaALLEmployees)
route.post("/createEmployee", authenticated, checkRole(["admin", "manager"]), createEmployee)

module.exports = route