import mongoose from "mongoose";

const attendanceSchema = mongoose.Schema({
    faculty: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Faculty",
        required: true
    },
    status: {
        type: String,
        enum: ["present", "absent"],
        required: true
    },
    date: {
        type: Date,
        required: true
    }
}, {
    timestamps: true,
    versionKey: false
});

const attendanceModel = mongoose.model("Attendance", attendanceSchema);

export default attendanceModel;