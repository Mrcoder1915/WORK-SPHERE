const connection = require("../Config/connection")

const countData = async (req, res) => {
    try {
        const role = req.user.role;
        const deptId = req.user.department_id;
        const userId = req.user.user_id;

        let query = "";
        let params = [];

        if (role === "admin") {
            query = `
                SELECT 
                    (SELECT COUNT(*) FROM user WHERE role = 'employee') AS total_employee,

                    (SELECT COUNT(*) FROM project WHERE status != 'complete') AS projects_today,
                    (SELECT COUNT(*) FROM project WHERE status = 'complete') AS projects_complete,

                    (SELECT COUNT(*) FROM task WHERE DATE(created_at) = CURDATE()) AS tasks_today,
                    (SELECT COUNT(*) FROM task WHERE status = 'pending') AS pending_task
            `;
        }

        else if (role === "manager") {
            query = `
                SELECT
                    -- Employees under this manager's department
                    (SELECT COUNT(*) FROM user u 
                        WHERE u.role = 'employee' AND u.department_id = ?) AS total_employee,


                    -- Projects created by users in this department
                    (SELECT COUNT(*) FROM project 
                        WHERE department_id = ? AND status != 'complete'
                    ) AS projects_today,

                    (SELECT COUNT(*) FROM project p
                        JOIN user u ON u.user_id = p.created_by
                        WHERE u.department_id = ? AND p.status = 'complete'
                    ) AS projects_complete,


                    -- Tasks under projects created by users in this department
                    (SELECT COUNT(*) FROM task t
                        JOIN project p ON p.project_id = t.project_id
                        WHERE DATE(t.created_at) = CURDATE()
                        AND p.department_id = ?
                    ) AS tasks_today,

                    (SELECT COUNT(*) FROM task t
                        JOIN project p ON p.project_id = t.project_id
                        JOIN user u ON u.user_id = p.created_by
                        WHERE t.status = 'pending'
                        AND u.department_id = ?
                    ) AS pending_task
            `;
            params = [deptId, deptId, deptId, deptId, deptId];
        }

        else if (role === "employee") {
            query = `
                SELECT
                    1 AS total_employee,

                    (SELECT COUNT(*) FROM project WHERE department_id = ? AND status != 'complete') AS projects_today,
                    (SELECT COUNT(*) FROM project WHERE department_id = ? AND status = 'complete') AS projects_complete,

                    (SELECT COUNT(*) FROM task WHERE assigned_to = ? AND DATE(created_at) = CURDATE()) AS tasks_today,
                    (SELECT COUNT(*) FROM task WHERE assigned_to = ? AND status = 'pending') AS pending_task
            `;
            params = [deptId, deptId, userId, userId];
            console.log("employee dept id: ", deptId);
            
        }

        const result = await connection(query, params);
        console.log("employee: ", result);
        if (!result.length) {
            return res.status(404).json({ message: "No data found", success: false });
        }

        return res.status(200).json(result);

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
};



const activityLog = async (req, res) => {
    const { action} = req.body

    const user = req.user
    try {
        if(!action) return res.status(400).json({success: false})
        const insertLogQuery = ` INSERT INTO activity_log
                                    (user_id, action)    
                                VALUES
                                    (?,?)        
                                `
        await connection(insertLogQuery, [user.user_id, action])
        
        res.json({message: "new logs inserted", success: true})
    } catch (error) {
        return res.status(500).json({message: "Internal server error", error})
    }
}

const recentActivity = async (req, res) => {
    try {
        const role = req.user.role;
        const departmentId = req.user.department_id;

        let recentActivityQuery = `
            SELECT al.action
            FROM activity_log al
            JOIN user u ON u.user_id = al.user_id
            WHERE DATE(al.created_at) = CURDATE()
        `;

        let params = [];

        if (role === "manager" || role === "employee") {
            recentActivityQuery += ` AND u.department_id = ? `;
            params.push(departmentId);
        }

        recentActivityQuery += `
            ORDER BY al.created_at DESC
            LIMIT 3
        `;

        const result = await connection(recentActivityQuery, params);

        if ( result.length) {
            return res.status(200).json({ message: "No log yet" });
        }

        return res.json(result);

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
};


module.exports = {
    countData,
    activityLog,
    recentActivity
}