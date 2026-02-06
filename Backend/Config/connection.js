const mySql = require("mysql2/promise")
require("dotenv").config()

const Config = {
    host: process.env.HOST,
    user: process.env.USER,
    password: process.env.PASSWORD,
    database: process.env.DATABASE
}

const db = mySql.createPool(Config)

module.exports = async (query, params = []) => {
    try {
        const [row] = await db.query(query,params)
        return row
    } catch (error) {
        console.error(error);
    }
    
}