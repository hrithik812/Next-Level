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
          role VARCHAR(50) NOT NULL DEFAULT 'attendee'
          CHECK (role IN ('attendee', 'organizer')),
          is_active BOOLEAN DEFAULT true,
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
         )
          
          `)
          await pool.query(`
          CREATE TABLE IF NOT EXISTS events(
          id SERIAL PRIMARY KEY,
          organizer_id INT NOT NULL  REFERENCES users(id) ON DELETE CASCADE,
          title VARCHAR(255) NOT NULL, 
          description TEXT NOT NULL,
          category VARCHAR(100) NOT NULL,
          date TIMESTAMP NOT NULL,
          location VARCHAR(255) NOT NULL,
          total_seats INT NOT NULL
          CHECK (total_seats>0),
          available_seats INT NOT NULL
          CHECK (
           available_seats >= 0
           AND available_seats <= total_seats
         ),
          price NUMERIC(10, 2) NOT NULL
          CHECK (price >= 0),
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
         )
          `)
          await pool.query(`
          CREATE TABLE IF NOT EXISTS bookings(
          id SERIAL PRIMARY KEY,
          event_id INT NOT NULL references events(id) ON DELETE CASCADE,
          attendee_id INT UNIQUE references users(id) ON DELETE CASCADE,
          tickets_booked INT NOT NULL,
          CHECK (tickets_booked>0),
          total_price NUMERIC(10, 2) NOT NULL
          CHECK (total_price >= 0),
          status VARCHAR(50) DEFAULT 'cancelled'
          CHECK (status IN ('cancelled', 'confirmed')),
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
         )
          `)
         console.log('Database connected');
         
     }catch(error){
         console.log(error);
         
     }
}
