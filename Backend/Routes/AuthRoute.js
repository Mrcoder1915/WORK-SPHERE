const express = require("express")
const router = express.Router()

const {Login, Logout, refresh, authMe} = require("../Controllers/authController")
const authenticated = require("../MiddleWare/AuthMiddleware")

router.post("/Login", Login)
router.post("/Logout", Logout)
router.post("/refresh", refresh)
router.get("/authMe", authenticated, authMe)

module.exports = router