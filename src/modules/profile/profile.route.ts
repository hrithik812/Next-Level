import {Router} from 'express';
import { profileController } from './profile.controller';
const router=Router()

 router.post("/",profileController.createProfile)
// router.get("/",userController.getUsers)
// router.get("/:id",userController.getParticularUser)
// router.put("/:id",userController.updateParticularUserIntoDB)
// router.delete("/:id",userController.deleteParticularUserFromDB)



export const profileRoute=router