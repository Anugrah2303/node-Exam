import { body } from "express-validator";

const registerValidator = [

    body("name")
        .trim()
        .notEmpty()
        .withMessage("Name is required"),

    body("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Invalid email format"),

    body("password")
        .trim()
        .notEmpty()
        .withMessage("Password is required")
        .isLength({ min: 4 })
        .withMessage("Password must be at least 4 characters"),

    body("role")
        .optional()
        .isIn(["teacher", "HOD"])
        .withMessage("Role must be teacher or HOD"),

    body("department")
        .trim()
        .notEmpty()
        .withMessage("Department is required")
        .isIn(["IT", "CSE", "CE", "ME", "EE"])
        .withMessage("Invalid department")
];

export default registerValidator;