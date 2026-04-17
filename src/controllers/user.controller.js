import facultyModel from "../modules/faculty.model.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import deleteData from "../utils/deleteData.js";
import fetchData from "../utils/fetchData.js";

export const registerModule = async (req, res) => {
    try {

        let faculty = await facultyModel.findOne({ email: req.body.email, isDeleted: false });

        if (faculty) return res.status(409).json({ success: false, message: "already exist..." });

        const exist = await facultyModel.findOne({ email: req.body.email, isDeleted: true });

        if (exist) {
            faculty = await facultyModel.findOneAndUpdate({ email: req.body.email, isDeleted: true }, { isDeleted: false }, { new: tue });
        } else {
            const password = await bcrypt.hash(req.body.password, 10);

            faculty = await facultyModel.create({
                ...req.body,
                password
            })
        }


        return res.status(201).json({ success: true, message: "Successfully register...", data: faculty });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error..." });
    }
};

export const logInModule = async (req, res) => {
    try {

        let faculty = await facultyModel.findOne({ email: req.body.email, isDeleted: false });

        if (!faculty) return res.status(404).json({ success: false, message: "not exist ..." });

        const isMatch = await bcrypt.compare(req.body.password, faculty.password);

        if (!isMatch) return res.status(400).json({ success: false, message: "password not match..." });

        const token = await jwt.sign({ id: faculty._id }, process.env.SECRET_KEY, { expiresIn: "1d" });

        return res.status(200).json({ success: true, message: "Successfully logged in...", token });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error..." });
    }
};

export const updateUserModule = async (req, res) => {
    try {

        const id = req.user._id;
        let { password } = req.user;
        console.log(password)

        if (req.body.password) {
            if (!req.body.newPassword) return res.status(400).json({ success: true, message: "new password not found..." });

            const isMatch = await bcrypt.compare(req.body.password, password);
            
            if (!isMatch) return res.status(400).json({ success: false, message: "password not match..." });

            password = await bcrypt.hash(req.body.newPassword, 10);
        }

        const data = await facultyModel.findOneAndUpdate({
            _id: id,
            isDeleted: false
        }, {
            ...req.body,
            password
        }, {
            new: true
        })

        return res.status(200).json({ success: true, message: "Successfully updated...", data });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error..." });
    }
};

export const deleteUserModule = async (req, res) => {
    try {

        const id = req.user._id.toString()
        console.log(id)
        const data = await deleteData(facultyModel, id);
        
        return res.status(data.status).json({ success: data.success, message: data.message });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error..." });
    }
};

export const fetchUserModule = async (req, res) => {
    try {
        
        const data = await fetchData(facultyModel, "name", req)

        return res.status(200).json({ success: true, message: "Successfully fetch...",data });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error..." });
    }
};