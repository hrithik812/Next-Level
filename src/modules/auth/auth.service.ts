import bcrypt from "bcryptjs";
import { pool } from "../../db";
import jwt from 'jsonwebtoken'
import config from "../../config";
import type { IUser } from "./auth.interface";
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
        email:user.rows[0].email
       }
       const accessToken=jwt.sign(jwtPayload,config.secret_key,{expiresIn:"1d"})
       delete user.rows[0].password

       //    return user
       return {accessToken,user:user.rows[0]};
}
const createUserIntoDB=async(payload:IUser)=>{

    const {name,password,email,role}=payload
    const hash=await bcrypt.hash(password,10);

    const result=await pool.query(`INSERT INTO users (name,email,password,role) values ($1,$2,$3,$4) RETURNING *`,[name,email,hash,role??'attendee'])
      
    delete result.rows[0].password;
    
    return result;

}
export const authService={
    loginUserIntoDB,
    createUserIntoDB
}