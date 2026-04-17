import { Router } from "express";
import { logInModule, registerModule } from "../controllers/user.controller.js";
import registerValidator from "../middlewares/validator/registerValidator.js";
import loginValidator from "../middlewares/validator/logInValidator.js";
import userRouter from "./user.route.js";
import attendanceRouter from "./attendance.route.js";

const router = Router();

router.post('/register', registerValidator, registerModule);

router.post('/log-in', loginValidator, logInModule);

router.use('/user', userRouter);

router.use('/attendance', attendanceRouter)

export default router;