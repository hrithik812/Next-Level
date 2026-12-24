import express, { type Application, type Request, type Response } from "express"
import config from "./config";
import { pool } from "./db";
import { userRoute } from "./modules/users/user.route";
import { profileRoute } from "./modules/profile/profile.route";
import { authRoute } from "./modules/auth/auth.route";
const app :Application= express()




app.use(express.json()) //For json
app.use(express.text()) //For text
app.use(express.urlencoded({extended:true}))  

app.use((req, res, next) => {
  console.log('Time:', Date.now());
  next();
});

//For Form Data
app.use("/api/v1/users",userRoute)
app.use("/api/v1/profiles",profileRoute)
app.use("/api/v1/auth",authRoute)


export default app
//There are two type of software design pattern

// 1)MVC
// 2)Modular


// Four Problems hiding in SQL

// String SQL
// Raw SQL queries are just string to Typescript --No warning on mistakes
//Result.rows is any
//