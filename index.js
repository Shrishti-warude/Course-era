const express = require("express");
require ('dotenv'),config();

const {userRouter} = require("./routes/user");
const {courseRouter} = require("./routes/course");
const {adminRouter} = require("./routes/admin");

const { userModel , adminModel, purchaseModel , courseModel} = require("./DB");

const mongoose = require("mongoose");
mongoose.connect("mongodb+srv://ShrishtiWarude:weOHbttnOdQ8wusi@cluster0.8msrjgs.mongodb.net/CourseSellingApp")

const app = express();
app.use(express.json());
 
app.use("/user" , userRouter);
app.use("/course" , courseRouter);
app.use("/admin" , adminRouter );

// userRoute(app);
// courseRoute(app);

app.listen(3000);