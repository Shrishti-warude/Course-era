const { Router } = require("express");
const { adminModel, courseModel } = require("../DB.js");

const bcrypt = require("bcrypt");
 const {z} = require("zod")
 const jwt = require("jsonwebtoken");
const JWT_SECRET_admin = process.env.JWT_SECRET_admin;

 const {adminMiddleware} = require("../middleware/admin.js");
const course = require("./course.js");

const adminRouter = Router();

adminRouter.post("/signup" , async function(req , res){
    const requireBody = z.object({
       email : z.string().min(5).max(50),
       password : z.string().min(5).max(50).regex(/[A-Z]/ , {msg : "Password must have an upper case characrter"}).regex(/[a-z]/ ,
            {msg : "Password must have an lower case character"}).regex(/[!@#$%^&*()<>,.?:"]/ , {msg : "password must have an unique character"}),
       firstName : z.string().min(5).max(50),
       lastName : z.string().min(5).max(50)
      }) 
   
      const parseData = requireBody.safeParse(req.body);
   
      if(!parseData.success){
       res.json({
           msg : "parsed data is incorrect",
           error : parseData.error
       })
       return
      }
   
   //    const email = req.body.email;
   //    const password = req.body.password;
   //    const firstName = req.body.firstName;
   //    const lastName = req.body.lastName;
   
        const { email , password , firstName , lastName } = req.body;
   
      let errorthrown = false;
      try{const hashedpassword =await bcrypt.hash(password , 5);
        console.log("Hashed password :- ");
       console.log(hashedpassword);
      await adminModel.create({
           email : email,
           password : hashedpassword,
           firstName : firstName,
           lastName : lastName
       })
      }
   
      catch(e){
       res.json({
           msg:"admin alreay exist",
       })
       errorthrown = true ; 
      }
   
      if(!errorthrown){
       res.json({
           msg : "you're signed up"
       })
      }
   
   })

adminRouter.post("/signin" , async function(req,res){
     const email = req.body.email;
      const password = req.body.password;
  
      const admin = await adminModel.findOne({
          email : email
      })
      console.log(admin);
      if(!admin){
          res.status(403).json({
              msg : " did'nt find the admin"
          })
          return 
      }
      const comparePassword = await bcrypt.compare(password , admin.password);
  
      if(comparePassword){
          const token = jwt.sign({
      id :admin._id // admin variable me jo email ke sath pura object aya he usme se _id  ek id nam ke variable me chala jayengqa
          }, JWT_SECRET_admin);
          res.json({
              token : token
          })
      }
      else{
          res.json({
              msg : " Incorrect credential"
          })
      }
})

adminRouter.post("/addCourse" ,adminMiddleware, async function(req , res){
    const adminId = req.adminId;
     const { title , description , imageURL , price} = req.body;

    
     const course =  await courseModel.create({
        title,
        description,
        imageURL,
        price,
       creatorId : adminId
     })
     
     res.json({
        msg : "course created",
        courseId : course._id
     })
})

adminRouter.put("/courseUpdate" ,adminMiddleware, async function (req , res){
   const adminId = req.adminId;
     const { title , description , imageURL , price , courseId} = req.body;

     const course = await courseModel.updateOne({
       _id : courseId,
       creatorId : adminId
     } , {
         title,
        description,
        imageURL,
        price,
       creatorId : adminId
     })

     res.json({
        msg : "course updated",
        // courseId : course._id
     })
})

adminRouter.get("/allCourses", adminMiddleware,async function(req , res){
    const adminId = req.adminId;

    const courses = await courseModel.find({
        creatorId : adminId
    })
    res.json({
        msg : "get all added courses",
        courses
    })
})

module.exports = {
    adminRouter : adminRouter
}