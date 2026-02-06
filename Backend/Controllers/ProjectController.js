const connection = require('../Config/connection')

const createProject = async (req, res) => {
  const {
    project_name,
    project_description,
    start_date,
    end_date,
    department_id
  } = req.body;

  try {
    if (
      !project_name ||
      !project_description ||
      !start_date ||
      !end_date ||
      !department_id
    ) {
      return res
        .status(401)
        .json({ message: 'All fields are required', success: false });
    }

    const userRole = req.user.role;             
    const userDept = req.user.department_id;    
    const userid = req.user.user_id

    if (userRole === "manager" && userDept !== department_id) {
      return res.status(403).json({
        message: "Managers can only create projects for their own department",
        success: false
      });
    }

    const query = `
      INSERT INTO project 
        (project_name, project_description, start_date, end_date, created_by, department_id)
      VALUES (?,?,?,?,?,?)
    `;

    await connection(query, [
      project_name,
      project_description,
      start_date,
      end_date,
      userid,
      department_id,
    ]);

    return res.status(201).json({ message: 'Project Created', success: true });
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error', error });
  }
};


const getProjects = async (req, res) => {
  const {department_name} = req.query
  try {
    const user = req.user;
    const { role, department_id, user_id } = user;

    let whereClause = '';
    const params = [];

    if (role === 'manager' || role === 'employee') {
      whereClause = 'WHERE p.department_id = ?';
      params.push(department_id);
    }else{
      if(department_name == "all"){
        whereClause = ''
      }else{
        whereClause = 'WHERE d.department_id = ?'
        params.push(department_name)
      }
    }
    

    const sql = `
      SELECT 
        project_id,
        project_name,
        project_description,
        p.department_id,
        start_date,
        end_date,
        status,
        created_by,
        created_at,
        d.department_name
      FROM project p
      JOIN department d
      ON d.department_id = p.department_id
      ${whereClause}
      ORDER BY p.created_at DESC
    `;

    const result = await connection(sql, params);

    res.status(200).json({ projects: result });
  } catch (error) {
    console.error('Get Projects Error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
}

const updateProject = async (req, res) => {
  const { project_id, status } = req.body;
  const { role, department_id } = req.user; 

  console.log(project_id, status);
  

  if (!project_id || !status) {
    return res.status(400).json({ message: "project ID and status are required" });
  }

  try {
    const project = await connection(
      "SELECT * FROM project WHERE project_id = ?",
      [project_id]
    );

    if (project?.length === 0) {
      return res.status(404).json({ message: "Project not found" });
    }


    if (role === 'manager' && project.department_id !== department_id) {
      return res.status(403).json({ message: "Managers can only update project in their department" });
    }
  
     await connection(
      "UPDATE project SET status = ? WHERE project_id = ?",
      [status, project_id]
    );

    res.status(200).json({ message: "project updated successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const attendanceTimeIn = async (req, res) => {
  const { user_id, status, time_in } = req.body

  try {
    if ((!status, time_in)) return res.status(400).json({ success: false })

    const sql = `SELECT time_in FROM attendance WHERE user_id = ? AND date = CURDATE()`
    const result = await connection(sql, [user_id])

    if (result && result.time_in != null)
      return res.json({ message: 'already' })

    const insertAttendanceQuery = `INSERT INTO attendance
                                        (user_id, status, time_in)
                                       VALUES
                                        (?,?,?)
                                      `
    await connection(insertAttendanceQuery, [user_id, status, time_in])

    return res.status(201).json({ success: true })
  } catch (error) {
    return res.status(500).json({ message: 'Internal server Error', error })
  }
}

module.exports = {
  createProject,
  getProjects,
  updateProject
}
