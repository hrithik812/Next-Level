import { Router } from "express";
import { authController } from "./auth.controller";
import validateRequest from '../../middleware/validateRequest';
import { createAuthValidationSchema } from "./auth.validation";



const router=Router();

//api/v1/auth/login
router.post("/login",authController.loginUser)
router.post("/signup",validateRequest(createAuthValidationSchema),authController.signupUser)
export const authRoute=router