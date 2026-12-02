import express, { type Application, type NextFunction, type Request, type Response } from "express"
import config from "./config";
import { pool } from "./db";
import { userRoute } from "./modules/users/user.route";
import { profileRoute } from "./modules/profile/profile.route";
import { authRoute } from "./modules/auth/auth.route";
import logger from "./middleware/logger";
import globalErrorHandler from "./middleware/globalErrorHandler";
import cors from 'cors'
import cookieParser from 'cookie-parser'
const app :Application= express()




app.use(express.json()) //For json
app.use(express.text()) //For text
app.use(express.urlencoded({extended:true}))  
app.use(logger)
var corsOptions = {
  origin: ['http://localhost:3000'],
  optionsSuccessStatus: 200 // some legacy browsers (IE11, various SmartTVs) choke on 204
}


app.use(cors(corsOptions))

app.use(cookieParser())
//For Form Data
app.use("/api/v1/users",userRoute)
app.use("/api/v1/profiles",profileRoute)
app.use("/api/v1/auth",authRoute)
app.use(globalErrorHandler)

export default app
//There are two type of software design pattern

// 1)MVC
// 2)Modular
