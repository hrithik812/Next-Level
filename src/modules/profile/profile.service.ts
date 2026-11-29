import { pool } from "../../db";
// import type { IUser } from "./user.interface";



const createProfileIntoDB=async(payload:any)=>{

    const {user_id,bio,address,phone,gender}=payload

    const user=await pool.query(`Select * From users where id=$1`,[user_id])

    if(user.rowCount===0){
        throw new Error("User no exist in the database")

    }else{

     const result=await pool.query(`INSERT INTO profile (user_id,bio,address,phone,gender) values ($1,$2,$3,$4,$5) RETURNING *`,[user_id,bio,address,phone,gender])
      
    
     return result; 
    }
 
 


}

// const getUSersFromDB=async()=>{


//     const result=await pool.query(`SELECT * FROM users`)
   
    
//     return result;
 


// }


// const getparticularUserFromDB=async(id:string)=>{


//     const result=await pool.query(`SELECT * FROM users where id=$1`,[id])
   
    
//     return result;
 


// }

// const updateParticularUserIntoDB=async(payload:Partial<IUser>,id:string)=>{

//        const {name,password,age,is_active}=payload
//        const result=await pool.query(`UPDATE users SET 
//        name=COALESCE($1,name),password=COALESCE($2,password),
//        age=COALESCE($3,age),is_active=COALESCE($4,is_active)
//        where id=$5 RETURNING *`,[name??null,password??null,age??null,is_active??null,id])

//        return result;
// }

// const deleteParticularUserFroDB=async(id:string)=>{


//       const result=await pool.query(`DELETE FROM users
//        where id=$1`,[id])     

    
//     return result;
 


// }

export const profileService={
createProfileIntoDB,
// getUSersFromDB,
// getparticularUserFromDB,
// updateParticularUserIntoDB,
// deleteParticularUserFroDB
}