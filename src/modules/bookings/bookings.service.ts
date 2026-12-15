import { pool } from "../../db";

import bcrypt from "bcryptjs";
import type { IBooking } from "./bookings.interface";
import type { Response } from "express";

const createBookingsIntoDB=async(req:Request,res:Response)=>{

   const {event_id,tickets_booked}=req.body as IBooking;

   console.log()
   const user_id=req.user?.id;
   const eventResponse=await pool.query(`Select * from events where id=$1`,[event_id]);

    if(eventResponse.rowCount===0){
    return res.status(404).json({
        success:false,
        message:'Event not found'
    })
    }
    const eventData=eventResponse.rows[0];
    
    if(Number(eventData.organizer_id)===Number(user_id)){
        return res.status(403).json({
        success:false,
        message:'Forbiddenen:You can not book your own events'
    })
    }
    if(new Date(eventData.date)<new Date()){
        return res.status(400).json({
        success:false,
        message:'Bad Request:You can not book past events'
    })
    }
    if(Number(eventData.available_seats)<Number(tickets_booked)){
        return res.status(400).json({
        success:false,
        message:'Bad Request:Insufficient seats!!'
    }) 
    }
    const totalPrice=Number(eventData.price)*Number(tickets_booked);

        await pool.query(
            `UPDATE events
             SET available_seats = available_seats - $1,
                 updated_at = NOW()
             WHERE id = $2`,
            [tickets_booked, event_id]
        );
    
    const result=await pool.query(`INSERT INTO bookings(event_id,attendee_id,tickets_booked,total_price,status,created_at,updated_at) values ($1,$2,$3,$4,$5,NOW(),NOW()) RETURNING *`,[event_id,user_id,tickets_booked,totalPrice,"confirmed"])
      
    
    return result;
 
}

const getBookingsFromDB=async(search?:string)=>{
    
    if(search && search.trim()){
    const result=await pool.query(`Select * from events where title ilike $1 OR description ilike $1 order by created_at desc`,[`%${search.trim()}%`])
    
    return result;
    }
    const result=await pool.query(`SELECT * FROM events order by created_at desc`)
   
    
    return result;
}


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
getBookingsFromDB,
//  getparticularEventFromDB,
// updateParticularEventIntoDB,
// deleteParticularUserFroDB
}