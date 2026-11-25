import express, { type Application, type Request, type Response } from "express"
import { Pool } from "pg";
import config from "./config";
import { pool } from "./db";
const app :Application= express()




app.use(express.json()) //For json
app.use(express.text()) //For text
app.use(express.urlencoded({extended:true}))  //For Form Data







app.get('/', (req:Request, res:Response) => {
    console.log(req);
    
//   res.send('This is root route')
   res.status(200).json({
    success:true,
    message:'This is root route',
    author:'PH'
   })
})

app.post("/api/v1/users",async(req:Request,res:Response)=>{


    try{
      const {name,age,password,email}=req.body

    const result=await pool.query(`INSERT INTO users (name,email,password,age) values ($1,$2,$3,$4) RETURNING *`,[name,email,password,age])
      
    console.log("Result----",result);
    
    res.status(200).json({
    success:true,
    message:'User Created',
    data:result.rows[0]
   })
    }catch(err:any){
      
    res.status(500).json({
    success:false,
    message:err.message,
    error:err
   })
      
    }
   
})

app.get("/api/v1/users",async(req:Request,res:Response)=>{
    try{ 
      const result=await pool.query(`SELECT * FROM users`)
      console.log("Result----",result);
      res.status(200).json({
      success:true,
      message:'User Fetched',
      data:result.rows
     })

    }catch(err:any){
      res.status(500).json({
      success:false,
      message:err?.message,
      error:err
     })
    }


})
app.get("/api/v1/users/:id",async(req:Request,res:Response)=>{
    try{ 
      const {id}=req.params;
      const result=await pool.query(`SELECT * FROM users where id=$1`,[id])
      if(result?.rowCount==0){
       return res.status(200).json({
       success:false,
       message:'No User Fetched',
     })
      }
      res.status(200).json({
      success:true,
      message:'User Fetched',
      data:result.rows[0]
     })

    }catch(err:any){
      res.status(500).json({
      success:false,
      message:err?.message,
      error:err
     })
    }
})


app.put("/api/v1/users/:id",async(req:Request,res:Response)=>{
    try{ 
      const {id}=req.params;
      const {name,age,password,is_active}=req.body;
      
      const result=await pool.query(`Update users set name=COALESCE($1,name),age=COALESCE($2,age),password=COALESCE($3,password),is_active=COALESCE($4,is_active),updated_at=NOW() where id=$5 RETURNING *`,[name ?? null,age??null,password??null,is_active??null,id],)

      if(result?.rowCount==0){
       return res.status(200).json({
       success:false,
       message:'No User Found',
     })
      }
      
      res.status(200).json({
      success:true,
      message:'User Updated successfully',
      data:result.rows[0]
     })

    }catch(err:any){
      res.status(500).json({
      success:false,
      message:err?.message,
      error:err
     })
    }
})

export default app
//What is a design pattern?
// Design Pattern
// To organize codebase in a samrtest way is called design pattern
// There are two type of software design pattern-MVC and modular pattern

// Modular Pattern Benefits
// Scalability
// Maintability
// Better Refactoring
// Efficient Development
 
// Rules & Principles of Modular Pattern

// DRY
// Fat Model & Thin Controller
// Fat Model:Schema,Business Logic,Model  
// Thin Controller:Request/Response handle jotota somvhob paatla
// Interface->Schema->Model->DB Query->
// Modular Pattern student folder should consists of
// student.interface.ts
// student.route.ts
// student.model.ts
// student.controller.ts
// student.service.ts
