
const { body, validationResult } = require("express-validator");

const validateApplication = [
    // Company validation
    body("company")
        .isString()
        .withMessage("Company name must be text")
        .trim()
        .notEmpty()
        .withMessage("Company name is required")
        .isLength({ max: 100 })
        .withMessage("Company name cannot exceed 100 characters"),

    // Role validation
    body("role")
        .isString()
        .withMessage("Job role must be text")
        .trim()
        .notEmpty()
        .withMessage("Job role is required")
        .isLength({ max: 100 })
        .withMessage("Job role cannot exceed 100 characters"),

    // Location validation
    body("location")
        .optional()
        .isString()
        .withMessage("Location must be text")
        .trim()
        .isLength({ max: 100 })
        .withMessage("Location cannot exceed 100 characters"),

    // Status validation
    body("status")
        .optional()
        .isString()
        .withMessage("Status must be text")
        .trim()
        .isIn(["Applied", "Interview", "Selected", "Rejected"])
        .withMessage("Invalid application status"),

    // Application date validation
    body("applicationDate")
        .optional()
        .isISO8601({ strict: true })
        .withMessage("Application date must be a valid ISO date"),

    // Notes validation
    body("notes")
        .optional()
        .isString()
        .withMessage("Notes must be text")
        .trim()
        .isLength({ max: 1000 })
        .withMessage("Notes cannot exceed 1000 characters"),

    // Handle validation errors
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
