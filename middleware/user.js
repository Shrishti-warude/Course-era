const jwt = require("jsonwebtoken");
const JWT_SECRET_user = process.env.JWT_SECRET_user;

function userMiddleware(req , res , next){
    const token = req.headers.token;
    const decode = jwt.verify(token  , JWT_SECRET_user);
    if(decode){
        req.userId = decode.id ;
        next();
    }
    else{
        res.status(403).json({
            msg : " you are not signed in"
        })
    }
}

module.exports = {
    userMiddleware
}