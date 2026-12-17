const express = require("express");

const router = express.Router();

const {
    createApplication,
    getApplications,
    updateApplication,
    deleteApplication,
    getDashboardStats,
    getApplicationById
} = require("../controllers/applicationController");

const validateApplication = require("../middleware/applicationValidation");

router.get("/stats", getDashboardStats);
// Get all applications
router.get("/", getApplications);
// Create application
router.get("/:id", getApplicationById);
router.post("/", validateApplication, createApplication);
// Update an application
router.put("/:id", updateApplication);
// Delete an application
router.delete("/:id", deleteApplication);
module.exports = router;