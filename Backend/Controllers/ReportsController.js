const connection = require("../Config/connection")

const getReportSummary = async (req, res) => {
  const user = req.user; 
  const { role, department_id, user_id } = user;

  try {
    let taskQuery = "";
    let presentQuery = "";
    let overdueQuery = "";
    let params = [];

    if (role === "admin") {
      taskQuery = `
        SELECT COUNT(*) AS total_today 
        FROM task 
        WHERE DATE(created_at) = CURDATE()
      `;

      presentQuery = `
        SELECT COUNT(*) AS total_present 
        FROM attendance 
        WHERE DATE(date) = CURDATE() AND status = 'present'
      `;

      overdueQuery = `
        SELECT COUNT(*) AS overdue 
        FROM task
        WHERE due_date < CURDATE() AND status != 'completed'
      `;

    } else if (role === "manager") {
      taskQuery = `
        SELECT COUNT(*) AS total_today 
        FROM task t
        JOIN project p
        ON p.project_id = t.project_id
        WHERE DATE(t.created_at) = CURDATE() AND p.department_id = ?
      `;
      presentQuery = `
        SELECT COUNT(*) AS total_present 
        FROM attendance a
        JOIN user u
        ON u.user_id = a.user_id
        WHERE DATE(date) = CURDATE() AND u.department_id = ? AND a.status = 'present'
      `;
      overdueQuery = `
        SELECT COUNT(*) AS overdue 
        FROM task t
        JOIN project p
        ON p.project_id = t.project_id
        WHERE due_date < CURDATE() 
        AND t.status != 'completed'
        AND p.department_id = ?
      `;
      params = [department_id];

    } else if (role === "employee") {
      taskQuery = `
        SELECT COUNT(*) AS total_today 
        FROM task
        WHERE DATE(created_at) = CURDATE() AND created_by = ?
      `;
      presentQuery = `
        SELECT COUNT(*) AS total_present 
        FROM attendance 
        WHERE user_id = ? AND DATE(date) = CURDATE()
      `;
      overdueQuery = `
        SELECT COUNT(*) AS overdue 
        FROM task
        WHERE due_date < CURDATE() 
        AND status != 'completed'
        AND created_by = ?
      `;
      params = [user_id];
    }

    const todayTask = await connection(taskQuery, params);
    const present = await connection(presentQuery, params);
    const overdue = await connection(overdueQuery, params);
    
    const productivity = todayTask[0].total_today > 0 
      ? Math.round(
          ((todayTask[0].total_today - overdue[0].overdue) / todayTask[0].total_today) 
          * 100
        )
      : 0;

    return res.json({
      total_today_task: todayTask[0].total_today,
      total_present: present[0].total_present,
      overdue: overdue[0].overdue,
      productivity_score: productivity
    });

  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server Error" });
  }
};


const getTaskSummary = async (req, res) => {
  const user = req.user;
  const { role, department_id, user_id } = user;

  let whereClause = "";
  let params = [];

  // ROLE-BASED FILTER
  if (role === "Admin") {
    whereClause = "";
  } else if (role === "Manager") {
    whereClause = "WHERE department_id = ?";
    params.push(department_id);
  } else if (role === "Employee") {
    whereClause = "WHERE assigned_to = ?";
    params.push(user_id);
  }

  const sql = `
      SELECT 
        COALESCE(COUNT(*), 0) AS total_tasks,
        COALESCE(SUM(status = 'pending'), 0) AS pending_tasks,
        COALESCE(SUM(status = 'completed'), 0) AS completed_tasks,
        COALESCE( SUM(DATE(due_date) < CURDATE() AND status != 'completed'), 0) AS overdue_tasks
      FROM task
      ${whereClause}
  `;

  const result = await connection(sql, params)


 return res.status(201).json(result[0])
};



module.exports = {
    getReportSummary,
    getTaskSummary
}