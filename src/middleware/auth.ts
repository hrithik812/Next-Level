import type { NextFunction, Request, Response } from "express";
import jwt from 'jsonwebtoken'
import config from "../config";
import { pool } from "../db";
const auth=async(req:Request,res:Response,next:NextFunction)=>{
    // console.log('This is protected route');
    // next();
    //1->check if the token exists
    // 2->Verify yhem
    // 3->Check if the user exists
    // 4->Check if the user is active
    const token=req.headers.authorization
    if(!token){
        res.status(401).json({
      success:false,
      message:'Unauthorized access!!',
    })}

    const decode=jwt.verify(token,config.secret_key) as JwtPayload

    
    const user=await pool.query(`Select * from users where email=$1`,[decode.email])
    
    
    if(!user.rowCount){
         res.status(404).json({
      success:false,
      message:'User not found',
    })
    }
      if(!user.rows[0].is_active){
         res.status(403).json({
      success:false,
      message:'Forbidden result',
    })
    }

    req.user=decode;
    console.log("Request----",req);
    
    // next();
    
}
export default auth