const express = require("express")
const router = express.Router()

const {getReportSummary, getTaskSummary} = require("../Controllers/ReportsController")
const authenticated = require("../MiddleWare/AuthMiddleware")

router.get("/getReportSummary",authenticated , getReportSummary)
router.get("/getTaskSummary",authenticated , getTaskSummary)

module.exports = router