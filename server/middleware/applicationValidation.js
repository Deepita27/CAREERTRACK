const { body, validationResult } = require("express-validator");

const validateApplication = [
    body("company")
        .trim()
        .notEmpty()
        .withMessage("Company name is required")
        .isLength({ max: 100 })
        .withMessage("Company name cannot exceed 100 characters"),

    body("role")
        .trim()
        .notEmpty()
        .withMessage("Job role is required")
        .isLength({ max: 100 })
        .withMessage("Job role cannot exceed 100 characters"),

    body("location")
        .optional()
        .isString()
        .withMessage("Location must be text")
        .isLength({ max: 100 })
        .withMessage("Location cannot exceed 100 characters"),

    body("status")
        .optional()
        .isIn(["Applied", "Interview", "Selected", "Rejected"])
        .withMessage("Invalid application status"),

    body("notes")
        .optional()
        .isString()
        .withMessage("Notes must be text")
        .isLength({ max: 1000 })
        .withMessage("Notes cannot exceed 1000 characters"),

    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        next();
    }
];

module.exports = validateApplication;