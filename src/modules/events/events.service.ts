import { pool } from "../../db";

import bcrypt from "bcryptjs";
import type { IEvents } from "./events.interface";
import type { Request, Response } from "express";

const createEventsIntoDB=async(payload:IEvents,organizer_id:number)=>{

    const {title,description,category,date,location,total_seats,price}=payload
    const available_seats=total_seats;
    const result=await pool.query(`INSERT INTO events (title,description,category,date,location,total_seats,available_seats,price,organizer_id) values ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,[title,description,category,date,location,total_seats,available_seats,price,organizer_id])
      
    delete result.rows[0].password;
    
    return result;
 


}

const getEventsFromDB=async(search?:string)=>{
    if(search && search.trim()){
    
    const result=await pool.query(`Select * from events where title ilike $1 OR description ilike $1 order by created_at desc`,[`%${search.trim()}%`])
    
    return result;
    }
    const result=await pool.query(`SELECT * FROM events order by created_at desc`)
   
    
    return result;
}


const getparticularEventFromDB=async(id:string)=>{
   if (!id || isNaN(Number(id)) || Number(id) <= 0) {
    throw new Error("Invalid event ID");
   }

    const result=await pool.query(`SELECT * FROM events inner join users on events.organizer_id=users.id where events.id=$1`,[id])
   
    if(result.rowCount===0){
       throw new Error("Event not found");
    }
    delete result.rows[0].password;

    
    return result;
 


}
const UPDATABLE_FIELDS = [
  "title",
  "description",
  "category",
  "date",
  "location",
  "total_seats",
  "price",
] as const;
const updateParticularEventIntoDB=async(req:Request,res:Response)=>{

       const {id}=req.params;
       const user=req.user;
        const providedEntries = UPDATABLE_FIELDS.filter(
        (field) => req.body[field] !== undefined
        );

        if (providedEntries.length === 0) {
        return res.status(400).json({
            success: false,
            message: "At least one updatable field is required",
        });
        }
       const{title,description,category,date,location,total_seats,price}=req.body
       let available_seats;
       const result=await pool.query(`select * from  events where id=$1`,[id])
       console.log("Result---",result);
        if(!result?.rowCount){
        return  res.status(404).json({
        success:false,
        message:'No event found'  
         })
        }
        const eventData=result?.rows[0]
        if(Number(eventData.organizer_id)!==Number(id)){
        return  res.status(403).json({
        success:false,
        message:'Not allowed to update this event'  
         })
        } 
        if(total_seats){
            available_seats=eventData.available_seats+(total_seats-eventData.total_seats)
        }

       const update=await pool.query(`Select * from bookings`)
       const updateResult=await pool.query(`UPDATE users SET 
       title=COALESCE($1,title),description=COALESCE($2,description),
       category=COALESCE($3,category),date=COALESCE($4,date),location=COALESCE($5,location),total_seats=COALESCE($6,location),
       avaiable_seats=COALESCE($8,avaiable_seats)
       price=COALESCE($7,price)
       where id=$8 RETURNING *`,[title??null,description??null,category??null,date??null,location??null,total_seats??null,price??null,id])

       return updateResult;
}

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