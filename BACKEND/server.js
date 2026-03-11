require("dotenv").config();
const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");
const app=express();
const authRoutes=require("./routes/authRoutes");

const DB_URL=process.env.MONGO_URI;
const PORT=process.env.PORT;
app.use(express.json());
app.use("/api/auth",authRoutes);
app.use(cors());
app.get("/",(req,res)=>{
    res.send("Api running");
})

mongoose.connect(DB_URL).then(

    ()=>console.log("Mongo connected"));
app.listen(PORT,()=>{
    console.log(`Server running ${PORT}`);
})