import jwt from 'jsonwebtoken';
import facultyModel from '../../modules/faculty.model.js';

export const authorization = async (req, res, next) => {
    try {

        let { authorization } = req.headers;

        if (!authorization) return res.status(401).json({ success: false, message: "token not found..." });

        authorization = authorization.split(" ")[1];

        const token = jwt.verify(authorization, process.env.SECRET_KEY);

        const id = token.id;

        const user = await facultyModel.findOne({ _id:id, isDeleted: false });

        if(!user) return res.status(404).json({ success: false, message: "user not found..." });

        req.user = user;
        next();

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error..." });
    }
};