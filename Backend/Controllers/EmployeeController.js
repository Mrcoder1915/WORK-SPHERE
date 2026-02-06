const connection = require("../Config/connection")
const bcrypt = require("bcryptjs");

const getaALLEmployees = async (req, res) => {
    const {department_name = "all"} = req.query
    const user = req.user

    try {
        let sql = `SELECT first_name, last_name, job_title, email, user_name, role
                                   FROM user
                                   WHERE user_id != ?
                                  `
        let params  = []
        if(user.role == "admin"){
            if(department_name == "all"){
                sql = `SELECT 
                    u.first_name, 
                    u.last_name, 
                    u.job_title, 
                    u.email, 
                    u.user_name, 
                    u.role,
                    COUNT(t.task_id) AS task_count,
                    u.user_id
                FROM user u
                JOIN department d ON d.department_id = u.department_id
                LEFT JOIN task t ON t.assigned_to = u.user_id
                WHERE u.user_id != ? 
                GROUP BY 
                    u.user_id, 
                    u.first_name, 
                    u.last_name, 
                    u.job_title, 
                    u.email, 
                    u.user_name, 
                    u.role
                ORDER BY u.last_name ASC`
                params = [user.user_id]
            }else{
                sql = `SELECT 
                    u.first_name, 
                    u.last_name, 
                    u.job_title, 
                    u.email, 
                    u.user_name, 
                    u.role,
                    COUNT(t.task_id) AS task_count
                FROM user u
                LEFT JOIN department d ON d.department_id = u.department_id
                LEFT JOIN task t ON t.assigned_to = u.user_id
                WHERE u.user_id != ? 
                AND d.department_name = ?
                GROUP BY 
                    u.user_id, 
                    u.first_name, 
                    u.last_name, 
                    u.job_title, 
                    u.email, 
                    u.user_name, 
                    u.role
                ORDER BY u.last_name ASC`
                params = [user.user_id, department_name]
            }

        }else{
                sql = `SELECT 
                    u.first_name, 
                    u.last_name, 
                    u.job_title, 
                    u.email, 
                    u.user_name, 
                    u.role,
                    COUNT(t.task_id) AS task_count
                FROM user u
                JOIN department d ON d.department_id = u.department_id
                LEFT JOIN task t ON t.assigned_to = u.user_id
                WHERE u.user_id != ? 
                AND u.department_id = ? 
                GROUP BY 
                    u.user_id, 
                    u.first_name, 
                    u.last_name, 
                    u.job_title, 
                    u.email, 
                    u.user_name, 
                    u.role
                ORDER BY u.last_name ASC`

                params = [user.user_id, user.department_id]
        }
        const result = await connection(sql, params)
        if(!result.length) return res.status(200).json({message: "no employess", success: true, data: []})

        res.json({data:result})
    } catch (error) {
        
    }
}


const createEmployee = async (req, res) => {
  try {
    const authUser = req.user; 

    if (authUser.role === "employee") {
      return res.status(403).json({ message: "Employees cannot create accounts." });
    }

    if (authUser.role === "manager") {
  
        if (req.body.role !== "employee") {
            return res.status(403).json({ message: "Managers can only create employee accounts." });
        }

        if (req.body.department_id !== authUser.department_id) {
            return res.status(403).json({ message: "Managers can only create employees in their own department." });
        }
    }

    const {
      department_id,
      first_name,
      last_name,
      user_name,
      email,
      password,
      role
    } = req.body;

    if (!department_id || !first_name || !last_name || !user_name || !email || !password || !role) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const emailExists = await connection(`SELECT email FROM user WHERE email=?`, [email]);
    if (emailExists.length > 0) {
      return res.status(409).json({ message: "Email already exists." });
    }

    const userExists = await connection(`SELECT user_name FROM user WHERE user_name=?`, [user_name]);
    if (userExists.length > 0) {
      return res.status(409).json({ message: "Username already exists." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await connection(
      `INSERT INTO user (
        department_id, first_name, last_name, user_name, email, password, role
      ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        department_id,
        first_name,
        last_name,
        user_name,
        email,
        hashedPassword,
        role
      ]
    );

    return res.status(201).json({ message: "Employee created successfully!" });

  } catch (error) {
    console.error("Create Employee Error:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

module.exports = {
    getaALLEmployees,
    createEmployee
}