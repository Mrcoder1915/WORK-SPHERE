const connection = require("../Config/connection")

const createDepartment = async (req, res) => {
  const { department_name, department_description } = req.body

  try {
    if (!department_name)
      return res
        .status(400)
        .json({ message: 'deparment name required to fill', success: false })

    const insertDepartmentQuery = `INSERT INTO department
                                        (department_name, department_description)
                                       VALUES
                                        (?,?)      
                                      `
    await connection(insertDepartmentQuery, [
      department_name,
      department_description || null
    ])

    return res
      .status(201)
      .json({ message: 'Department Created', success: true })
  } catch (error) {
    return res.status(500).json({ message: 'Internal server Error', error: error.message })
  }
}

const getDepartment = async (req, res) => {
  try {
    const user = req.user; 

    if (!user) {
      return res.status(401).json({ message: "Unauthorized", success: false });
    }

    let sql = "";
    let params = [];

    if (user.role === "admin") {
      sql = "SELECT * FROM department";
    } else if (user.role === "manager") {
      sql = "SELECT * FROM department WHERE department_id = ?";
      params = [user.department_id];  
    } else {
      return res.status(403).json({ message: "Access denied", success: false });
    }

    const result = await connection(sql, params);

    return res.status(200).json({
      success: true,
      data: result,
    });

  } catch (error) {
    return res.status(500).json({
      message: "Internal server Error",
      error: error.message,
    });
  }
};


module.exports = {
    createDepartment,
    getDepartment
}