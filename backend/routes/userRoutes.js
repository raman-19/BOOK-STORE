const express = require('express')
const router= express.Router()
const User = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");
const { authenticateToken} = require("./userAuth")

// signup

router.post("/signup",async(req,res)=>{
    try{
        const {username,email,password,address}= req.body;

        // check username length is more than three 
        if(username.length < 4){
            return res.status(400).json({message:"Username length should be greater than 3"})
        }

        // CHECK USER IS ALREDY EXISTS 
        const existingUsername = await User.findOne({username:username});
        if(existingUsername){
            return res.status(400).json({message:"Username alredy exists"})
        }

        // CHECK email alredy exits
        const existingEmail = await User.findOne({email:email})
        if(existingEmail){
            return res.status(400).json({message:"Email is alredy exists"})
        }
        // CHECK PASSWORD LENGTH 
        if(password.length < 6){
            return res.status(400).json({message:"Password length should be greaterr than 6" })
        }

        const hashPassword = await bcrypt.hash(password,10)

        const newUser =new User({
            username:username,
            email:email,
            password:hashPassword,
            address:address
        });
        await newUser.save();
        return res.status(200).json({message:"Signup Successfully"})


    }catch(error){
        console.log(error)
        res.status(500).json({Message:"Internal server error"})
    }
})

// SIgin 

router.post("/sign-in",async(req,res)=>{
    try{
        const {username,password}=req.body;
        const existingUser=await User.findOne({username});
        if(!existingUser){
            res.status(400).json({message:"Invalid credentials"})
        }
         bcrypt.compare(password, existingUser.password, (err, data) => {
            if (data) {
                const authClaim = {
                    id: existingUser._id.toString(),
                    name: existingUser.username,
                    role: existingUser.role
                };



                const token = jwt.sign(authClaim, "bookStore1223", {
                    expiresIn: "30d"
                });
                res.status(200).json({ id: existingUser.id, role: existingUser.role, token: token });

            } else {
                res.status(400).json({ message: "Invalid Credentials" });
            }
        })
    }
    catch(err){
        console.log(err);
        res.status(500).json({message:"Internal server error"});
    }
})

router.get("/get-user-information",authenticateToken , async(req,res)=>{
    try{
        const {id} = req.user;
        console.log(req.user);
        const data = await User.findById(id).select('-password');
        return res.status(200).json(data);
    }catch(err){
        console.log(err);
        res.status(500).json({message:"Internal server error"});

        
    }
})

// put 

router.put("/update-address",authenticateToken,async(req,res)=>{
    try{
        const {id}=req.user;
        const {address}=req.body;
        await User.findByIdAndUpdate(id,{address:address});
        return res.status(200).json({message:"Address updated successfully"});
    }catch(error){
        res.status(500).json({message:"Internal server error"})
    }
})

module.exports=router;