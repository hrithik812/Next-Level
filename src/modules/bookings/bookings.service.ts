import { pool } from "../../db";

import bcrypt from "bcryptjs";
import type { IBooking } from "./bookings.interface";

const createEventsIntoDB=async(payload:IBooking,organizer_id:number)=>{

    const {title,description,category,date,location,total_seats,price}=payload
    const available_seats=total_seats;
    const result=await pool.query(`INSERT INTO events (title,description,category,date,location,total_seats,available_seats,price,organizer_id) values ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,[title,description,category,date,location,total_seats,available_seats,price,organizer_id])
      
    delete result.rows[0].password;
    
    return result;
 


}

// const getEventsFromDB=async(search?:string)=>{
    
//     if(search && search.trim()){
//     const result=await pool.query(`Select * from events where title ilike $1 OR description ilike $1 order by created_at desc`,[`%${search.trim()}%`])
    
//     return result;
//     }
//     const result=await pool.query(`SELECT * FROM events order by created_at desc`)
   
    
//     return result;
// }


// const getparticularEventFromDB=async(id:string)=>{
//    if (!id || isNaN(Number(id)) || Number(id) <= 0) {
//     throw new Error("Invalid event ID");
//    }

//     const result=await pool.query(`SELECT * FROM events inner join users on events.organizer_id=users.id where events.id=$1`,[id])
   
//     if(result.rowCount===0){
//        throw new Error("Event not found");
//     }
//     delete result.rows[0].password;

    
//     return result;
 


// }

// const updateParticularEventIntoDB=async(payload:Partial<IEvents>,id:string)=>{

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

export const eventsService={
createEventsIntoDB,
getEventsFromDB,
 getparticularEventFromDB,
updateParticularEventIntoDB,
// deleteParticularUserFroDB
}