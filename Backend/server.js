const express = require("express")
const cors = require("cors")
const cookieParser = require("cookie-parser")

const app = express()
app.use(cookieParser())
app.use(express.json())
app.use(cors({origin: ["http://localhost:8100"], credentials: true}))

const authRoute = require("./Routes/AuthRoute")
const projectRoute = require("./Routes/ProjectRoute")
const dashboardRoute = require("./Routes/DashboardRoute")
const taskRoute = require("./Routes/TaskRoute")
const employeeRoute = require("./Routes/EmployeeRoute")
const deparmentRoute = require("./Routes/DeparmentRoute")
const reportRoute = require("./Routes/ReportRoute")

app.use("/api/", authRoute)
app.use("/api/", projectRoute)
app.use("/api/", dashboardRoute)
app.use("/api/", taskRoute)
app.use("/api/", employeeRoute)
app.use("/api/", deparmentRoute)
app.use("/api/", reportRoute)

app.listen(3000, () => {
    console.log("listening on port 3000");
})