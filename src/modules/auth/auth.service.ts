import bcrypt from "bcryptjs";
import { pool } from "../../db";
import jwt from 'jsonwebtoken'
import config from "../../config";
import type { IUser } from "./auth.interface";
import type { Request, Response } from "express";
const loginUserIntoDB=async(req:Request,res:Response)=>{
       //Check if the user exists

       //Check if the password matches

       //Check the user is active
       
       //If pass all then generate jwt token

       const {email,password}=req.body

       const user=await pool.query(`Select * from users where email=$1`,[email])

       if(Number(user.rowCount===0)){
        return  res.status(401).json({
        success:false,
        message:'Invalid email or password'  
        })
       }

       const matchPassword=await bcrypt.compare(password,user.rows[0].password)
       if(!matchPassword){
        return  res.status(401).json({
        success:false,
        message:'Invalid email or password'  
        })
       }
       const jwtPayload={
        id:user.rows[0].id,
        name:user.rows[0].name,
        email:user.rows[0].email
       }
       const accessToken=jwt.sign(jwtPayload,config.secret_key,{expiresIn:"7d"})
       delete user.rows[0].password

    return {accessToken,user:user.rows[0]};
}
const createUserIntoDB=async(req:Request,res:Response)=>{

    const {name,password,email,role}=req.body
    const hash=await bcrypt.hash(password,10);

    const emailExists=await pool.query(`Select * from users where email=$1`,[email])

    if(Number(emailExists?.rowCount)>0){
        return  res.status(409).json({
        success:false,
        message:'Email already registered'  
        })
    }
    const result=await pool.query(`INSERT INTO users (name,email,password,role) values ($1,$2,$3,$4) RETURNING *`,[name,email,hash,role??'attendee'])
      
    delete result.rows[0].password;
    
    return result;

}
export const authService={
    loginUserIntoDB,
    createUserIntoDB
}