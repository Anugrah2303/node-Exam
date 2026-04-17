import attendanceModel from "../modules/attendance.model.js";

export const markAttendanceModule = async (req, res) => {
    try {

        const { facultyId, status } = req.body;

        const today = new Date().toISOString().split("T")[0];

        const exist = await attendanceModel.findOne({
            faculty: facultyId,
            date: today
        });

        if (exist) return res.status(409).json({ success: false, message: "Attendance already marked today" });

        let data = await attendanceModel.create({
            faculty: facultyId,
            status,
            date: today
        });

        data = await attendanceModel.findOne({
            faculty: facultyId,
            status,
            // date: today
        }).populate({
            path: 'faculty',
            select: 'name'
        });

        return res.status(201).json({ success: true, message: "Attendance marked", data });

    } catch (error) {
        console.log(error);
        return res.status(500).json({success: false,message: "Server Error"});
    }
};

export const getTodayAttendanceModule = async (req, res) => {
    try {

        const today = new Date().toISOString().split("T")[0];

        const data = await attendanceModel.find({
            date: today
        }).populate("faculty");

        return res.status(200).json({success: true,message: "Today's attendance fetched",data});

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};