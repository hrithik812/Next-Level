import { Router} from "express";
import { eventsController } from './events.controller';
import auth from "../../middleware/auth";
import authorizeRole from "../../middleware/authorizeRole";
import validateRequest from "../../middleware/validateRequest";
import { createEventValidationSchema } from "./events.validation";

const router=Router()


//api/v1/events
router.post("/",auth,authorizeRole("organizer"),validateRequest(createEventValidationSchema),eventsController.createEvents)
router.get("/",auth,eventsController.getEvents)
router.get("/:id",auth,eventsController.getParticularEvent)
router.patch('/:id',auth,authorizeRole("organizer"),eventsController.updateParticularEventIntoDB)


export const eventsRoute=router