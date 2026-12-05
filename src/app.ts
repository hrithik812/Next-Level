import express, { type Application, type Request, type Response } from "express"
import config from "./config";
import { pool } from "./db";
import { userRoute } from "./modules/users/user.route";
import { profileRoute } from "./modules/profile/profile.route";
import { authRoute } from "./modules/auth/auth.route";
import logger from "./middleware/logger";
import { eventsRoute } from "./modules/events/events.route";
import auth from "./middleware/auth";
const app :Application= express()




app.use(express.json()) //For json
app.use(express.text()) //For text
app.use(express.urlencoded({extended:true}))  
app.use(logger)

//For User Route
app.use("/api/v1/users",userRoute)
app.use("/api/v1/profiles",profileRoute)
app.use("/api/v1/auth",authRoute)
//For Event Route

app.use("/api/v1/events",eventsRoute)

export default app

