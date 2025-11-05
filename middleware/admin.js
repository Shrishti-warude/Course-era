const jwt = require("jsonwebtoken");
const JWT_SECRET_admin = process.env.JWT_SECRET_admin;

function adminMiddleware(req , res , next){
    const token = req.headers.token;
    const decode = jwt.verify(token  , JWT_SECRET_admin); // verify kar ke id nikal lenga 
    if(decode){
        req.adminId = decode.id ; 
        next();
    }
    else{
        res.status(403).json({
            msg : " you are not signed in"
        })
    }
}

module.exports = {
    adminMiddleware
}