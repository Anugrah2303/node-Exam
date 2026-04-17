import { connect } from "mongoose";

export const connectDB = async () => {
    try {
        await connect(process.env.DB_PATH);
        console.log('db connected successfully...');
    } catch (error) {
        console.log("DB Error:", error);
    }
};