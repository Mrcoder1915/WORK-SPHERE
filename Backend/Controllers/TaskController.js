const connection = require("../Config/connection")

const createTask = async (req, res) => {
  const {
    assigned_to,
    project_id,
    task_title,
    task_description,
    status = "pending",
    due_date
  } = req.body
  const user = req.user

  try {
    if (!assigned_to || !project_id || !task_title || !task_description || !status || !due_date) {
        return res
          .status(404)
          .json({ message: 'all field are required', success: false })
      }

    const createTaskQuery = `INSERT INTO task 
                                    (assigned_to, project_id, created_by, task_title, task_description, status, due_date)
                                VALUES
                                    (?,?,?,?,?,?,?)
                                `
    await connection(createTaskQuery, [
      assigned_to,
      project_id,
      user.user_id,
      task_title,
      task_description,
      status,
      due_date
    ])

    return res.status(201).json({ message: 'Task Created', success: true })
  } catch (error) {
    return res.status(500).json({ message: 'Internal server Error', error })
  }
}

const getTask = async (req, res) => {
  const {department} = req.query
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({ message: "Unauthorized", success: false });
    }

    let sql = "";
    let params = [];

if (user.role === "admin") {
  if (department === "all") {
    sql = `
      SELECT 
        t.*, 
        u.last_name,
        u.first_name,
        d.department_name
      FROM task t
      JOIN user u ON t.assigned_to = u.user_id
      JOIN department d ON d.department_id = u.department_id
      ORDER BY t.created_at DESC
    `;
    params = [];
  } else {
    sql = `
      SELECT 
        t.*, 
        u.last_name,
        u.first_name,
        d.department_name
      FROM task t
      JOIN user u ON t.assigned_to = u.user_id
      JOIN department d ON d.department_id = u.department_id
      WHERE d.department_name = ?
      ORDER BY t.created_at DESC
    `;
    params = [department];
  }
}

    else if (user.role === "manager") {
      sql = `
        SELECT 
          t.*, 
          u.last_name,
          u.first_name,
          d.department_name
        FROM task t
        JOIN user u ON t.assigned_to = u.user_id
        JOIN department d ON d.department_id = u.department_id
        WHERE u.department_id = ?
        ORDER BY t.created_at DESC
      `;
      params = [user.department_id];
    }

    else if (user.role === "employee") {
      sql = `
        SELECT 
          t.*, 
          u.last_name,
          u.first_name,
          d.department_name
        FROM task t
        JOIN user u ON t.assigned_to = u.user_id
        JOIN department d ON d.department_id = u.department_id
        WHERE t.assigned_to = ?
        ORDER BY t.created_at DESC
      `;
      params = [user.user_id];
    }

    else {
      return res.status(403).json({ message: "Access denied", success: false });
    }

    const tasks = await connection(sql, params);

    if (!tasks.length) {
      return res.status(200).json({ message: "No tasks found", success: false });
    }

    return res.status(200).json({ success: true, data: tasks });

  } catch (error) {
    return res.status(500).json({
      message: "Internal server Error",
      error: error.message,
    });
  }
};

const updateTask = async (req, res) => {
  const { task_id, status } = req.body;
  const { role, department_id } = req.user; 
  const user = req.user;
  console.log(user.user_id);
  
  if (!task_id || !status) {
    return res.status(400).json({ message: "Task ID and status are required" });
  }

  try {
    const task = await connection(
      `SELECT t.*, p.department_id 
       FROM task t
       JOIN project p ON t.project_id = p.project_id
       WHERE t.task_id = ?`,
      [task_id]
    );
    console.log("task", task);
    
    if (task?.length === 0) {
      return res.status(404).json({ message: "Task not found" });
    }


    if (role === 'manager' && task.department_id !== department_id) {
      return res.status(403).json({ message: "Managers can only update tasks in their department" });
    }

    if(role === "employee" && task[0].assigned_to !== user.user_id){
      return res.status(403).json({ message: "Employee can only update their own task" });
    }
  
     await connection(
      "UPDATE task SET status = ? WHERE task_id = ?",
      [status, task_id]
    );

    res.status(200).json({ message: "Task updated successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
    createTask,
    getTask,
    updateTask
}