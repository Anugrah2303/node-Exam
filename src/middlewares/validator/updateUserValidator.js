import { body } from "express-validator";

const updateUserValidator = [

    body("name")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Name cannot be empty"),

    body("email")
        .optional()
        .trim()
        .isEmail()
        .withMessage("Invalid email format"),

    body("password")
        .optional()
        .trim()
        .isLength({ min: 4 })
        .withMessage("Password must be at least 4 characters"),

    body("newPassword")
        .optional()
        .trim()
        .isLength({ min: 4 })
        .withMessage("Password must be at least 4 characters"),

    body("role")
        .optional()
        .isIn(["teacher", "HOD"])
        .withMessage("Role must be Teacher or HOD"),

    body("department")
        .optional()
        .isIn(["IT", "CSE", "CE", "ME", "EE"])
        .withMessage("Invalid department")

];

export default updateUserValidator;

