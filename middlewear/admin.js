const jwt = require("jsonwebtoken");
const {JWT_SECRET_admin} = require("../config.js");

function adminMiddlewear(req , res , next){
    const token = req.headers.token;
    const decode = jwt.verify(token  , JWT_SECRET_admin);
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
    adminMiddlewear
}