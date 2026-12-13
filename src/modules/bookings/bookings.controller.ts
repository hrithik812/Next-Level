import type { Request, Response } from "express";
import { pool } from "../../db";
import { eventsService } from "./bookings.service";

const createBookingEvent=async(req:Request,res:Response)=>{


    try{
    console.log("Request Body----",req.user);

    const result=await eventsService.createEventsIntoDB(req.body,req.user?.id)

    res.status(200).json({
    success:true,
    message:'Event created successfully',
    data:result?.rows[0]
   })
    }catch(err:any){
      
    res.status(500).json({
    success:false,
    message:err.message,
    error:err
   })
    }
}





// const getEvents=async(req:Request, res:Response) => {
//      try{
//        const result=await eventsService.getEventsFromDB()

//        res.status(200).json({
//        success:true,
//        message:'Users fetched successfully',
//        data:result.rows
//        })

//      }catch(err:any){
//       res.status(500).json({
//       success:false,
//      message:err.message,
//       error:err

//      })
//     }
// }

// const getUserBookingEvents=async(req:Request, res:Response) => {
//      try{
//        const {id}=req.params
//        const result=await eventsService.getparticularEventFromDB(id as string)

//        res.status(200).json({
//        success:true,
//        message:'Event fetched successfully',
//        data:result.rows
//        })

//      }catch(err:any){
//           if (err.message === "Invalid event ID") {
//       return res.status(400).json({
//         success: false,
//         message: err.message
//       });
//     }

//     if (err.message === "Event not found") {
//       return res.status(404).json({
//         success: false,
//         message: err.message
//       });
//     }



//       res.status(500).json({
//       success:false,
//      message:err.message,
//       error:err

//      })
//     }
// }
// const updateParticularEventIntoDB=async(req:Request, res:Response) => {
//      try{
//        const {id}=req.params
//        const result=await eventsService.updateParticularEventIntoDB(req.body,id as string)

//       res.status(200).json({
//       success:true,
//       message:'User Updated Successfully',
//       data:result.rows[0]
//       })
//      }catch(err:any){
//        res.status(500).json({
//       success:false,
//       message:err?.message,
//       error:err
//      })
//     }
// }

// const deleteBookingEvent=async(req:Request,res:Response)=>{
  

//   try{ 
//       const {id}=req.params;
//       const result=await eventsService.deleteParticularUserFroDB(id as string)

       
//        if(!result?.rowCount){
//         return  res.status(200).json({
//       success:false,
//       message:'No user found'  
//        })
//       }

//       res.status(200).json({
//       success:true,
//       message:'User Deleted Successfully',
//       data:result.rows[0]
//      })

//     }catch(err:any){
//       res.status(500).json({
//       success:false,
//       message:err?.message,
//       error:err
//      })
//     }

// }

export const bookingsController={
    createBookingEvent,
    // getUserBookingEvents,
    // deleteBookingEvent,
}


