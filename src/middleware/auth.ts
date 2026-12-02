import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from 'jsonwebtoken'
import config from "../config";
import { pool } from "../db";
import type { Role } from "../types";


const auth=(...roles:Role[])=>{
  return async(req:Request,res:Response,next:NextFunction)=>{
      console.log("Roles----",roles);
      try{
 const token=req.headers.authorization
    if(!token){
       return res.status(401).json({
      success:false,
      message:'Unauthorized access!!',
    })}

    const decode=jwt.verify(token,config.secret_key) as JwtPayload

    
    const user=await pool.query(`Select * from users where email=$1`,[decode.email])
    
    
    if(!user.rowCount){
       return  res.status(404).json({
      success:false,
      message:'User not found',
    })
    }
      if(!user.rows[0].is_active){
      return   res.status(403).json({
      success:false,
      message:'Forbidden result',
    })
    }
  //role=["admin","agent","user"]

    if(roles.length && !roles.includes(user.rows[0].role)){
     return res.status(401).json({
      success:false,
      message:'Unauthorized Access',
    })
    }
    req.user=decode;
    
    next();
      }catch(err:any){
        next(err)
      }
    // console.log('This is protected route');
    // next();
    //1->check if the token exists
    // 2->Verify yhem
    // 3->Check if the user exists
    // 4->Check if the user is active
   
    
}
}


export default auth