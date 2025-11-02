const {Router} = require("express")
const courseRouter = Router();


    courseRouter.post("/purchase" , function(req,res){
         res.json({
        msg : "purchase course"
    })
})

courseRouter.post("/courses" , function(req , res){
     res.json({
        msg : "all courses "
    })
})


module.exports={
    courseRouter : courseRouter
}