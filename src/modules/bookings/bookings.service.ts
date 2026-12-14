import { pool } from "../../db";

import bcrypt from "bcryptjs";
import type { IBooking } from "./bookings.interface";
import type { Response } from "express";

const createBookingsIntoDB=async(req:Request,res:Response)=>{

   const {event_id,tickets_booked}=req.body as IBooking;

   const user_id=req.user?.id;
   const eventResponse=await pool.query(`Select * from events where id=$1`,[event_id]);

    if(eventResponse.rowCount===0){
    return res.status(404).json({
        success:false,
        message:'Event not found'
    })
    }
    const eventData=eventResponse.rows[0];
    
    if(eventData.organizer_id===user_id){
        return res.status(403).json({
        success:false,
        message:'Forbiddenen:You can not book your own events'
    })
    }
    

    // const result=await pool.query(`INSERT INTO bookings(event_id,tickets_booked) values ($1,$2) RETURNING *`,[event_id,tickets_booked])
      
    
    // return result;
 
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

export const bookingsService={
createBookingsIntoDB,
// getEventsFromDB,
//  getparticularEventFromDB,
// updateParticularEventIntoDB,
// deleteParticularUserFroDB
}