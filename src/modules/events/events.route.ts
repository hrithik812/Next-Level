import { Router} from "express";
import { eventsController } from './events.controller';
import auth from "../../middleware/auth";

const router=Router()


//api/v1/events
router.post("/",auth,eventsController.createEvents)
router.get("/",auth,eventsController.getEvents)
// router.get("/:id",eventsController.getParticularEvent)
// router.put("/:id",eventsController.updateParticularEventIntoDB)
// router.delete("/:id",eventsController.deleteParticularEventFromDB)




export const eventsRoute=router