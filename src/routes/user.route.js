import { Router } from "express";
import { authorization } from "../middlewares/Auth/authorization.js";
import { deleteUserModule, fetchUserModule, updateUserModule } from "../controllers/user.controller.js";
import updateUserValidator from "../middlewares/validator/updateUserValidator.js";
import authentication from "../middlewares/Auth/authentication.js";

const userRouter = Router();

userRouter.put('/update-user', authorization, updateUserValidator, updateUserModule);

userRouter.delete('/delete-user', authorization, deleteUserModule);

userRouter.get('/fetch-user', authorization, authentication('HOD'), fetchUserModule);

export default userRouter;