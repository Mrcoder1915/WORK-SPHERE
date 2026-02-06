const jwt = require("jsonwebtoken")
require("dotenv").config()

const authenticated = (req, res, next) => {
    // const token = req.cookies.accessToken
    const header = req.headers['authorization']
   
    if(!header) return res.status(401).json({message:'Unauthorize'})

    const token = header && header.split(" ")[1]

    if(!token) return res.status(401).json('Unauthorize')

    jwt.verify(token, process.env.SECRET_KEY, (err, result) => {
        console.log("result: ", result);
        
        if(err){
            return res.status(401).json('invalid Token')
        }

        req.user = result
        next()  
    })

}

module.exports = authenticated