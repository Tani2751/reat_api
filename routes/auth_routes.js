import Router from "express";
import { loginUser } from "../controller/auth_controller.js";
import { validate } from "../middlewares/validate.js";
import { loginSchema } from "../validator/loginValidator.js";

const router = Router();


router.post('/login', validate(loginSchema), loginUser)


export default router