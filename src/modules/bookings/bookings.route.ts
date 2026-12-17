import { Router} from "express";
import auth from "../../middleware/auth";
import { bookingsController } from "./bookings.controller";
import authorizeRole from "../../middleware/authorizeRole";

const router=Router()


//api/v1/events
router.post("/",auth,authorizeRole("attendee","organizer"),bookingsController.createBookingEvent)
router.get("/",auth,bookingsController.getBookingEvents)

router.patch("/:id/cancel",auth,bookingsController.cancelBookingEvent)




export const bookingRoute=router