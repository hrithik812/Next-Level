import { pool } from "../../db";
import type { IUser } from "./user.interface";

import bcrypt from "bcryptjs";

const createUserIntoDB=async(payload:IUser)=>{

    const {name,age,password,email,role}=payload
    const hash=await bcrypt.hash(password,10);

    const result=await pool.query(`INSERT INTO users (name,email,password,age,role) values ($1,$2,$3,$4,COALESCE($5,'user')) RETURNING *`,[name,email,hash,age,role])
      
    delete result.rows[0].password;
    console.log(hash);
    
    return result;
 


}

const getUSersFromDB=async()=>{


    const result=await pool.query(`SELECT * FROM users`)
   
    
    return result;
 


}


const getparticularUserFromDB=async(id:string)=>{


    const result=await pool.query(`SELECT * FROM users where id=$1`,[id])
   
    
    return result;
 


}

const updateParticularUserIntoDB=async(payload:Partial<IUser>,id:string)=>{

       const {name,password,age,is_active}=payload
       const result=await pool.query(`UPDATE users SET 
       name=COALESCE($1,name),password=COALESCE($2,password),
       age=COALESCE($3,age),is_active=COALESCE($4,is_active)
       where id=$5 RETURNING *`,[name??null,password??null,age??null,is_active??null,id])

       return result;
}

const deleteParticularUserFroDB=async(id:string)=>{


      const result=await pool.query(`DELETE FROM users
       where id=$1`,[id])     

    
    return result;
 


}

export const userService={
createUserIntoDB,
getUSersFromDB,
getparticularUserFromDB,
updateParticularUserIntoDB,
deleteParticularUserFroDB
}
