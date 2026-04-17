import mongoose from "mongoose";

const facultySchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    department: {
        type: String,
        enum: ['IT', 'CSE', 'CE', 'ME', 'EE'],
        required: true
    },
    role: {
        type: String,
        enum: ['teacher', 'HOD'],
        default: "teacher"
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true,
    versionKey: false
});

const facultyModel = mongoose.model("Faculty", facultySchema);

export default facultyModel;