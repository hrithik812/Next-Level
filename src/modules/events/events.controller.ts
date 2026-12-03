import type { Request, Response } from "express";
import { pool } from "../../db";
import { userService } from "./user.service";

const createEvents=async(req:Request,res:Response)=>{


    try{

    const result=await userService.createUserIntoDB(req.body)

    res.status(200).json({
    success:true,
    message:'User Created',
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





const getEvents=async(req:Request, res:Response) => {
     try{
       const result=await userService.getUSersFromDB()

       res.status(200).json({
       success:true,
       message:'Users fetched successfully',
       data:result.rows
       })

     }catch(err:any){
      res.status(500).json({
      success:false,
     message:err.message,
      error:err

     })
    }
}

const getParticularEvent=async(req:Request, res:Response) => {
     try{
       const {id}=req.params
       const result=await userService.getparticularUserFromDB(id as string)

       res.status(200).json({
       success:true,
       message:'Users fetched successfully',
       data:result.rows
       })

     }catch(err:any){
      res.status(500).json({
      success:false,
     message:err.message,
      error:err

     })
    }
}
const updateParticularEventIntoDB=async(req:Request, res:Response) => {
     try{
       const {id}=req.params
       const result=await userService.updateParticularUserIntoDB(req.body,id as string)

      res.status(200).json({
      success:true,
      message:'User Updated Successfully',
      data:result.rows[0]
      })
     }catch(err:any){
       res.status(500).json({
      success:false,
      message:err?.message,
      error:err
     })
    }
}

const deleteParticularEventFromDB=async(req:Request,res:Response)=>{
  

  try{ 
      const {id}=req.params;
      const result=await userService.deleteParticularUserFroDB(id as string)

       
       if(!result?.rowCount){
        return  res.status(200).json({
      success:false,
      message:'No user found'  
       })
      }

      res.status(200).json({
      success:true,
      message:'User Deleted Successfully',
      data:result.rows[0]
     })

    }catch(err:any){
      res.status(500).json({
      success:false,
      message:err?.message,
      error:err
     })
    }

}

export const eventsController={
    createEvents,
    getEvents,
    getParticularEvent,
    updateParticularEventIntoDB,
    deleteParticularEventFromDB
}


