import User from "../models/user.models.js";

import bcrypt from "bcrypt";

import jwt from "jsonwebtoken"




export const register = async(req,res)=>{
      
    try {
         
        const {name,email,password,role} = req.body ;

        if(!name || !email || !password || !role){
              
              return res.json({message:"All field is required"});

        }

        const findUser = await User.findOne({email});

        if(findUser){
             
            return res.json({message:"User already register login now"});

        }
      
        const hashespassword = await bcrypt.hash(password,10);


        const user = await User.create({
             name,
             email,
             password:hashespassword,
             role
        })

        await user.save();

        res.status(200).json({message:"user register successfully",user});

        
    } catch (error) {
        
        console.log(error)
    }
}


export const login = async(req,res)=>{
      
    try {

        const {email,password} = req.body ;

        if(!email || !password){
              
            return res.json({message:"Email and passwqord is required"});

        }

        const user = await User.findOne({email});

        if(!user){
             
            return res.json({message:"User is not register !"});

        }

        const isMatch = await bcrypt.compare(password,user.password);

        if(!isMatch){
             return res.json({message:"Password is not correct"});

        }

        const accessToken = jwt.sign({id:user._id,
            role:user.role
        },process.env.ACCESS_JWT_SECRET,{expiresIn:"15m"})



        const refreshToken =  jwt.sign({id:user._id,role:user.role},process.env.REFRESH_JWT_SECRET,{expiresIn:"7d"})

        res.cookie("refreshToken",refreshToken,{
             httpOnly:true,
             secure:false,
             sameSite:"lax",
             maxAge: 7 * 24 * 60 * 60 * 1000 
        })
      

        res.status(200).json({
             accessToken,
             user:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role
             }
        })

        
    } catch (error) {
       
         console.log(error)
    }

    
}



export const refreshToken = async(req,res)=>{
      
    try {

        const token = req.cookies.refreshToken ;

        if(!token){
              
            return res.status(401).json({message:"No refresh token is provided"});

        }

        const decoded = jwt.verify(token,process.env.REFRESH_JWT_SECRET);
      //  console.log(decoded);

        const user = await User.findById(decoded.id) ;

        if(!user){
             return res.status(404).json({message:"User not found"});

        }

        const newAccessToken = jwt.sign({id:user._id,role:user.role},process.env.ACCESS_JWT_SECRET,{expiresIn:"15m"});

        res.status(200).json({
            accessToken :newAccessToken,
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role
            }
        })
        
    } catch (error) {
        
        console.log("Error refreshing token",error);

        return res.status(500).json({message:"Server error"});

    }
}


export const logout = (req,res)=>{
      
    try {

        res.clearCookie("refreshToken",{
              httpOnly:true,
                secure:false,
             sameSite:"lax",
             maxAge: 7 * 24 * 60 * 60 * 1000 
        })

        res.status(200).json({message:"Logged out successfully"});

        
    } catch (error) {
        
        res.status(500).json({message:"Server error"})
    }
}


