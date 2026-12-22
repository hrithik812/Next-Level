import type { Request, Response } from "express";
import { authService } from "./auth.service";

const loginUser=async(req:Request,res:Response)=>{
   
 
try{
   const result=await authService.loginUserIntoDB(req,res)
          res.status(200).json({
      success:true,
      message:"Login successful",
      data:result
     })
}catch(err:any){
       res.status(500).json({
      success:false,
      message:err?.message,
      error:err
     })
}
}
const signupUser=async(req:Request,res:Response)=>{


    try{

    const result=await authService.createUserIntoDB(req,res)

    res.status(200).json({
    success:true,
    message:'User Registered Successfully',
    data:result?.rows[0]
   })
    }catch(err:any){
     
    res.status(500).json({
    success:false,
    message:err.message,
    error:err
   })
      
    }
   
}

export const authController={
    loginUser,
    signupUser
}