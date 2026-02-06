const express = require("express")
const router = express.Router()

const {activityLog, countData, recentActivity} = require("../Controllers/DashBoardController")
const authenticated = require("../MiddleWare/AuthMiddleware")

router.get("/countData", authenticated, countData)
router.get("/recentActivity", authenticated, recentActivity)
router.post("/insertLogs", authenticated, activityLog)

module.exports = router