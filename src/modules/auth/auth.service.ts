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
          throw new Error("Invalid credentials")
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
       const accessToken=jwt.sign(jwtPayload,config.secret_key,{expiresIn:"1d"})
       delete user.rows[0].password

       //    return user
       return {accessToken,user:user.rows[0]};
}

export const authService={
    loginUserIntoDB
}