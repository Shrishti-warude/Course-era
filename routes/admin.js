const { Router } = require("express");
const { adminModel } = require("../DB.js");

const bcrypt = require("bcrypt");
 const {z} = require("zod")
 const jwt = require("jsonwebtoken");
const {JWT_SECRET_admin} = require("../config.js");

 const {adminMiddlewear} = require("../middlewear/admin.js");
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
       console.log(hashedpassword);
      await adminModel.create({
           email : email,
           password : password,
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
      const comparePassword = bcrypt.compare(password , admin.password);
  
      if(comparePassword){
          const token = jwt.sign({
              id :admin._id.toString()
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

adminRouter.post("/addCourse" ,adminMiddlewear, async function(req , res){
    const adminId = req.adminId;
     const { title , decription , imageURL , price} = req.body;

     await courseModel.create({
        title,
        decription,
        imageURL,
        price,
       creatorId : adminId
     })

     res.json({
        msg : "course created",
        courseId : course._id
     })
})

adminRouter.put("/courseUpdate" , function (req , res){
    res.json({
        msg:"course updated"
    })
})

adminRouter.get("/allCourses" , function(req , res){
    res.json({
        msg : "get all added courses"
    })
})

module.exports = {
    adminRouter : adminRouter
}