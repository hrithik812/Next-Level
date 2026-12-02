import bcrypt from "bcryptjs";
import { pool } from "../../db";
import jwt from 'jsonwebtoken'
import config from "../../config";
const loginUserIntoDB=async(payload:{email :string,password:string})=>{
       //Check if the user exists

       //Check if the password matches

       //Check the user is active
       
       //If pass all then generate jwt token

       const {email,password}=payload

       const user=await pool.query(`Select * from users where email=$1`,[email])

       console.log("User----",user);
       if(user.rowCount===0){
          throw new Error("User not found")
       }

       const matchPassword=await bcrypt.compare(password,user.rows[0].password)
       if(!matchPassword){
         throw new Error("Invalid credentials")

       }
         if(!user.rows[0].is_active){
         throw new Error("User is not active")

       }
       const jwtPayload={
        id:user.rows[0].id,
        name:user.rows[0].name,
        email:user.rows[0].email,
        role:user.rows[0].role
       }
       const accessToken=jwt.sign(jwtPayload,config.secret_key,{expiresIn:"1h"})
       const refreshToken=jwt.sign(jwtPayload,config.refresh_secret_key,{expiresIn:"10d"})

       delete user.rows[0].password

       //    return user
       return {accessToken,refreshToken,user:user.rows[0]};
}

const generateRefreshToken=async(refreshToken:string)=>{

        console.log("Refresh Token----",refreshToken);
      
        if(!refreshToken){
            throw new Error("Refresh token is required")
        }
        const decode=jwt.verify(refreshToken,config.refresh_secret_key) as JwtPayload
        const user=await pool.query(`Select * from users where email=$1`,[decode.email])

       if(user.rowCount===0){
          throw new Error("User not found")
       }
          if(!user.rows[0].is_active){
         throw new Error("User is not active")

       }
        const jwtPayload={
        id:user.rows[0].id,
        name:user.rows[0].name,
        email:user.rows[0].email,
        role:user.rows[0].role
       }
       const accessToken=jwt.sign(jwtPayload,config.secret_key,{expiresIn:"1h"})
       return {accessToken};
}
export const authService={
    loginUserIntoDB,
    generateRefreshToken
}