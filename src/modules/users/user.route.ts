import { Router} from "express";
import { userController } from './user.controller';
import { profileController } from "../profile/profile.controller";
import auth from "../../middleware/auth";

const router=Router()


//api/v1/users
router.post("/",userController.createUser)
router.get("/",auth,userController.getUsers)
router.get("/:id",userController.getParticularUser)
router.put("/:id",userController.updateParticularUserIntoDB)
router.delete("/:id",userController.deleteParticularUserFromDB)
//api/v1/profiles
router.post("/",profileController.createProfile)



export const userRoute=router