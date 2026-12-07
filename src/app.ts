import express, { type Application, type Request, type Response } from "express"
import { authRoute } from "./modules/auth/auth.route";
import logger from "./middleware/logger";
import { eventsRoute } from "./modules/events/events.route";
import auth from "./middleware/auth";
import { bookingRoute } from "./modules/bookings/bookings.route";
import globalErrorHandler from "./middleware/globalErrorHandler";
import cors from "cors";
const app :Application= express()

const corsOptions = {
  origin: ['http://localhosst:3000'],
  optionsSuccessStatus: 200 // some legacy browsers (IE11, various SmartTVs) choke on 204
}

app.use(cors(corsOptions))
app.use(express.json()) //For json
app.use(express.text()) //For text
app.use(express.urlencoded({extended:true}))  
app.use(logger)
app.use(globalErrorHandler)
//For User Route
app.use("/api/v1/auth",authRoute)
//For Event Route

app.use("/api/v1/events",eventsRoute)

//For Booking Route
app.use("/api/v1/bookings",bookingRoute)

export default app

