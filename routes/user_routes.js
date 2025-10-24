import { Router } from "express";
import { createUser, deleteUser, getUser, updateUser } from "../controller/userApi_controller.js";

import { userSchema } from "../validator/userValidator.js";
import { validate } from "../middlewares/validate.js";


const router = Router();
router
    .route("/")
    .get(getUser)
    .post(validate(userSchema), createUser)
router.put('/:id', validate(userSchema), updateUser)
router.delete("/:id", deleteUser)

export default router
