const express = require("express")
const router = express.Router()

const {createProject, getProjects, updateProject} = require("../Controllers/ProjectController")
const authenticated = require("../MiddleWare/AuthMiddleware")
const checkRole = require("../MiddleWare/RoleMiddleware")

router.post("/createProject", authenticated, checkRole(["admin", "manager"]), createProject)
router.post("/updateProject", authenticated, checkRole(["admin", "manager"]), updateProject)
router.get("/getProjects", authenticated, getProjects)

module.exports = router