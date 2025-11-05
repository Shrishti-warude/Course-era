// const express = require("express");
// const router = express.Router();  
// above 2 lines will do the same work as this one line given below 
 
 const {Router} = require("express")
 const {userModel, purchaseModel, courseModel} = require("../DB");
 const bcrypt = require("bcrypt");
 const {z} = require("zod")
 const jwt = require("jsonwebtoken");
 const JWT_SECRET_user =process.env.JWT_SECRET_user;

//  const {userMiddleware} = require("../Backend/middleware/user.js");
     const {userMiddleware} = require("../middleware/user.js");


const userRouter = Router();

userRouter.post("/signup" , async function(req , res){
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
   await userModel.create({
        email : email,
        password : password,
        firstName : firstName,
        lastName : lastName
    })
   }

   catch(e){
    res.json({
        msg:"user alreay exist",
    })
    errorthrown = true ; 
   }

   if(!errorthrown){
    res.json({
        msg : "you're signed up"
    })
   }

})

userRouter.post("/signin" , async function (req , res){
    const email = req.body.email;
    const password = req.body.password;

    const user = await userModel.findOne({
        email : email
    })
    console.log(user);
    if(!user){
        res.status(403).json({
            msg : " did'nt find the user"
        })
        return 
    }
    const comparePassword = bcrypt.compare(password , user.password);

    if(comparePassword){
        const token = jwt.sign({
            id : user._id.toString()
        }, JWT_SECRET_user);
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

userRouter.get("/purchases" ,userMiddleware, async function (req , res){

    const userId = req.userId;
   

    const purchases = await purchaseModel.find({
        userId,
       
    })

     res.json({
       purchases
    })
})




module.exports={
    userRouter : userRouter
}