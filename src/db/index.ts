import { Pool } from "pg";
import config from "../config";

export const pool=new Pool({
  connectionString:config.connection_string
})

export const initDB=async()=>{
     try{
         await pool.query(`
          CREATE TABLE IF NOT EXISTS users(
          id SERIAL PRIMARY KEY,
          name VARCHAR(150) NOT NULL,
          email VARCHAR(150) UNIQUE NOT NULL,
          password VARCHAR(100) NOT NULL,
          role VARCHAR(50) DEFAULT 'attendee'
          CHECK (role IN ('attendee', 'organizer')),
          ,
          is_active BOOLEAN DEFAULT true,
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
         )
          
          `)
           await pool.query(`
          CREATE TABLE IF NOT EXISTS events(
          id SERIAL PRIMARY KEY,
           user_id INT UNIQUE REFERENCES users(id) ON DELETE CASCADE,
          title VARCHAR(255) NOT NULL , 
          description TEXT NOT NULL,
          category VARCHAR(100) NOT NULL,
          date TIMESTAMP NOT NULL,
          location VARCHAR(255) NOT NULL,
          total_seats INTEGER NO NULL,
          CHECK (total_seats>0),
          bio TEXT,
          address TEXT,
          phone VARCHAR(15),
          gender VARCHAR(15),
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
         )
          
          `)
         console.log('Database connected');
         
     }catch(error){
         console.log(error);
         
     }
}
