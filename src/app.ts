import express, { type Application, type Request, type Response } from "express"
import config from "./config";
import { pool } from "./db";
import { userRoute } from "./modules/users/user.route";
import { profileRoute } from "./modules/profile/profile.route";
const app :Application= express()




app.use(express.json()) //For json
app.use(express.text()) //For text
app.use(express.urlencoded({extended:true}))  //For Form Data
app.use("/api/v1/users",userRoute)
app.use("/api/v1/profiles",profileRoute)


export default app
//There are two type of software design pattern

// 1)MVC
// 2)Modular
