const {Router} = require("express")
const courseRouter = Router();
 const {userMiddleware} = require("../middleware/user.js"); 
 const { purchaseModel, courseModel} = require("../DB");

courseRouter.post("/purchases" , userMiddleware, async function (req , res){

    const userId = req.userId;
    const courseId = req.body.courseId;

    await purchaseModel.create({
        userId,
        courseId
    })

     res.json({
        msg : "Successfully purchased a course"
    })
})

courseRouter.get("/allCourses", async function(req , res){
    const courses = await courseModel.find({});

    res.json({
        courses
    })
})



module.exports={
    courseRouter : courseRouter
}