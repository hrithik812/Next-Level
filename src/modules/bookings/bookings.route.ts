import { Router} from "express";
import auth from "../../middleware/auth";
import { bookingsController } from "./bookings.controller";

const router=Router()


//api/v1/events
router.post("/",bookingsController.createBookingEvent)
// router.get("/",auth,eventsController.getEvents)
// router.get("/:id",eventsController.getParticularEvent)
// router.put("/:id",eventsController.updateParticularEventIntoDB)
// router.delete("/:id",eventsController.deleteParticularEventFromDB)




export const bookingRoute=router