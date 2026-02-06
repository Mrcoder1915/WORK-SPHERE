const jwt = require("jsonwebtoken")
require("dotenv").config()

const generateAccessToken = (payload) => {
   return jwt.sign(payload, process.env.SECRET_KEY, {expiresIn: "15m"})
}

const generateRefreshToken = (payload) => {
   return jwt.sign(payload, process.env.SECRET_KEY, {expiresIn: "7d"})
}

module.exports = {
    generateAccessToken,
    generateRefreshToken
}