const checkRole = (roles) => {
    return (req, res, next) => {
        if(!req.user) return res.status(404).json({message: "User not Found"})
        
        if(!roles.includes(req.user.role)) return res.status(401).json({message: "Unauthorize"})

        next()
    }
}

module.exports = checkRole