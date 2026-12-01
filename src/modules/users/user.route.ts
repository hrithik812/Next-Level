import { Router} from "express";
import { userController } from './user.controller';
import { profileController } from "../profile/profile.controller";
import auth from "../../middleware/auth";
import { USER_ROLE } from "../../types";

const router=Router()


//api/v1/users
router.post("/",userController.createUser)
router.get("/",auth(USER_ROLE.admin,USER_ROLE.agent,USER_ROLE.user),userController.getUsers)
router.get("/:id",auth(USER_ROLE.admin,USER_ROLE.agent,USER_ROLE.user),userController.getParticularUser)
router.put("/:id",auth(USER_ROLE.admin,USER_ROLE.user),userController.updateParticularUserIntoDB)
router.delete("/:id",userController.deleteParticularUserFromDB)
//api/v1/profiles
router.post("/",profileController.createProfile)



export const userRoute=router