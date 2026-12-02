import type { Request, Response } from "express";
import { authService } from "./auth.service";

const loginUser=async(req:Request,res:Response)=>{
   
 
try{
   const result=await authService.loginUserIntoDB(req.body)

   const {refreshToken}=result;

        res.cookie("refreshToken",refreshToken,{
            secure:false,
            httpOnly:true,
            sameSite:"lax",
            // maxAge:""//none,strict ,lax
            path:"/",
            domain:"localhost"
        })
          res.status(200).json({
      success:true,
      message:"User logged in successfully",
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
const generateToken=async(req:Request,res:Response)=>{
 
try{
   
   const result=await authService.generateRefreshToken(req.cookies.refreshToken)
      

 
      res.status(200).json({
      success:true,
      message:"Access Token generated successfully",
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

export const authController={
    loginUser,
    generateToken
}