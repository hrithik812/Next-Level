import type { Request, Response } from "express";
import { pool } from "../../db";
import { bookingsService } from "./bookings.service";
import type { IBooking } from "./bookings.interface";

const createBookingEvent=async(req:Request,res:Response)=>{


    try{
    const result=await bookingsService.createBookingsIntoDB(req,res)
    
    return res.status(200).json({
    success:true,
    message:'Tickets booked successfully',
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





const getBookingEvents=async(req:Request, res:Response) => {
     try{
       const result=await bookingsService.getBookingsFromDB(req?.user?.id)

    const data = result?.rows.map((booking:IBooking) => ({
    id: booking.id,
    event: {
        id: booking.event_id,
        title: booking.title,
        date: booking.date,
        location: booking.location
    },
    tickets_booked: booking.tickets_booked,
    total_price: booking.total_price,
    status: booking.status,
    created_at: booking.created_at
    }));

       res.status(200).json({
       success:true,
       message:'Bookings retreived successfully',
       data:data
       })

     }catch(err:any){
      res.status(500).json({
      success:false,
      message:err.message,
      error:err
     })
    }
}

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

const cancelBookingEvent=async(req:Request,res:Response)=>{
  

  try{ 
      const {id}=req.params;
     
      const userID=req?.user?.id
      const result=await bookingsService.cancelBookingFroDB(id as string,res,userID as string)
            

      res.status(200).json({
      success:true,
      message:'Booking cancelled successfully',
      data:result?.rows[0]
     })

    }catch(err:any){
      res.status(500).json({
      success:false,
      message:err?.message,
      error:err
     })
    }

}

export const bookingsController={
    createBookingEvent,
    getBookingEvents,
    cancelBookingEvent,
}


