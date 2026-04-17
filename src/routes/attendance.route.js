import { Router } from "express";
import { authorization } from "../middlewares/Auth/authorization.js";
import { getTodayAttendanceModule, markAttendanceModule } from "../controllers/attendance.controller.js";
import authentication from "../middlewares/Auth/authentication.js";

const attendanceRouter = Router();

attendanceRouter.post('/mark-attendance', authorization, markAttendanceModule)

attendanceRouter.get('/today-attendance', authorization, authentication('HOD'), getTodayAttendanceModule)

export default attendanceRouter;