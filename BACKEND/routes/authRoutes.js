const express=require("express");
const bcrypt=require("bcrypt");
const router=express.Router();
const User=require("../models/User");

const jwt=require("jsonwebtoken");
router.post("/register",async(req,res)=>{
    const{username,email,password}=req.body;

    const hashedPassword=await bcrypt.hash(password);
    const user=new User({
        username,
        email,
        password:hashedPassword
    });
    await user.save();
    res.json({message:"User Registered"});
})
router.post("/login",async(req,res)=>{
    const{email,password}=req.body;
    const user=await User.findOne({email});
    if(!user){
        return res.json({message:"Please Register"});
    }
    const isMatch=await bcrypt.compare(password,user.password);
    if(!isMatch){
        return res.json({message:"Invalid"});
    }

    const token=jwt.sign(
        {id:user._id},
        SECRET,
        {expiresIn:"1h"}
    )
    res.json({token});
});
module.exports=router;