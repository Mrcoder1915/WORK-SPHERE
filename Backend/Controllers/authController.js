const connection = require("../Config/connection.js")
const token = require("../Lib/GenerateToken/Tokens.js")
const jwt = require("jsonwebtoken")
const {generateAccessToken} = require("../Lib/GenerateToken/Tokens.js")

const Login = async (req, res) => {
    const {email, password} = req.body
    try {
         if(!email || !password) return res.status(404).json("invalid Email or password ")

        const query = `SELECT Password, user_id, user_name, role, department_id FROM user WHERE Email = ? `
        const results = await connection(query, [email])
        
        const result = results[0]
        console.log("Loginresult: ", result);
        
        if(results.length === 0) return res.status(404).json("no user Found")

        if(result.Password != password) return res.status(400).json("invalid Email or password")
        
        const accessToken = token.generateAccessToken({
            user_name: result.user_name, user_id: result.user_id, role: result.role, department_id: result.department_id
        })
        const refreshToken = token.generateRefreshToken({
            user_name: result.user_name, user_id: result.user_id, role: result.role, department_id: result.department_id
        })

        res.cookie("refreshToken", refreshToken, {httpOnly: true , secure: true, sameSite: "strict", maxAge: 7 * 24 * 60 * 60 * 1000})
        res.status(200).json({
            accessToken,
            user: {
                user_id : result.user_id,
                user_name: result.user_name,
                user_role: result.role
            }
        })
        
    } catch (error) {
        res.status(500).json("internal server Error: ", error)
        console.log(error);
        
    }
   
}

const Logout =async (req, res) => {
    res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        path: "/",
    })
    res.clearCookie("accessToken", {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        path: "/",
    })
    return res.status(200).json("Logout success")
}

const refresh = async  (req,res) => {
    const refreshToken = req.cookies.refreshToken

    if(!refreshToken) return res.status(401).json("Unauthorize")

    jwt.verify(refreshToken, process.env.SECRET_KEY, (error, result) => {
        if(error) return res.status(401).json("invalid token")
        
        const newToken = generateAccessToken({user_name: result.user_name, user_id: result.user_id, role: result.role, department_id: result.department_id})
        console.log("refresh call");
        
        return res.status(200).json({accessToken: newToken})
    })
}

const authMe = async (req, res) => {
    if(req.user){
        console.log("authme: ",req.user);
        
        return res.status(200).json(
            req.user
        )
    }
     return res.status(401).json({ error: "Unauthorized" });
}

module.exports = {
    Login,
    Logout,
    refresh,
    authMe
}

