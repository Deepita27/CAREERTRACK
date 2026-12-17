const Application = require("../models/application");

// @desc    Create a new application
// @route   POST /api/applications
// @access  Public
// @desc    Get all applications
// @route   GET /api/applications
// @access  Public
// @desc    Get all applications with search, filter and sort
// @route   GET /api/applications
// @access  Public
const getApplications = async (req, res) => {
    try {
        const { search, status, sortBy, order } = req.query;

        // Build filter object
        const filter = {};

        // Search by company or role
        if (search) {
            const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

            filter.$or = [
                { company: { $regex: escapedSearch, $options: "i" } },
                { role: { $regex: escapedSearch, $options: "i" } }
            ];
        }

        // Filter by application status
        if (status) {
            const validStatuses = [
                "Applied",
                "Interview",
                "Selected",
                "Rejected"
            ];

            if (!validStatuses.includes(status)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid application status"
                });
            }

            filter.status = status;
        }

        // Sorting
        const allowedSortFields = [
            "createdAt",
            "applicationDate",
            "company"
        ];

        const sortField = allowedSortFields.includes(sortBy)
            ? sortBy
            : "createdAt";

        const sortOrder = order === "asc" ? 1 : -1;

        const applications = await Application.find(filter).sort({
            [sortField]: sortOrder
        });

        res.status(200).json({
            success: true,
            count: applications.length,
            data: applications
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve applications"
        });
    }
};
// @desc    Update an application
// @route   PUT /api/applications/:id
// @access  Public
const updateApplication = async (req, res) => {
    try {
        const allowedFields = [
            "company",
            "role",
            "location",
            "status",
            "applicationDate",
            "notes"
        ];

        const updates = {};

        // Accept only permitted fields
        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields provided for update"
            });
        }

        const application = await Application.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Application updated successfully",
            data: application
        });

    } catch (error) {
        if (error.name === "CastError" || error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Invalid application ID or application data"
            });
        }

        res.status(500).json({
            success: false,
            message: "Failed to update application"
        });
    }
};
// @desc    Delete an application
// @route   DELETE /api/applications/:id
// @access  Public
const deleteApplication = async (req, res) => {
    try {
        const application = await Application.findByIdAndDelete(
            req.params.id
        );

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Application deleted successfully",
            data: application
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid application ID"
            });
        }

        res.status(500).json({
            success: false,
            message: "Failed to delete application"
        });
    }
};

const createApplication = async (req, res) => {
    try {
        const {
            company,
            role,
            location,
            status,
            applicationDate,
            notes
        } = req.body;

        // Check required fields
        if (
            typeof company !== "string" ||
            !company.trim() ||
            typeof role !== "string" ||
            !role.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Company name and job role are required."
            });
        }

        // Create application
        const application = await Application.create({
            company,
            role,
            location,
            status,
            applicationDate,
            notes
        });

        return res.status(201).json({
            success: true,
            message: "Application created successfully.",
            data: application
        });

    } catch (error) {
        console.error("Create application error:", error);

        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid application data."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error while creating application."
        });
    }
};

const getDashboardStats = async (req, res) => {
    try {
        const total = await Application.countDocuments();

        const applied = await Application.countDocuments({
            status: "Applied"
        });

        const interview = await Application.countDocuments({
            status: "Interview"
        });

        const selected = await Application.countDocuments({
            status: "Selected"
        });

        const rejected = await Application.countDocuments({
            status: "Rejected"
        });

        res.status(200).json({
            success: true,
            data: {
                total,
                applied,
                interview,
                selected,
                rejected
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve dashboard statistics"
        });
    }
};
const getApplicationById = async (req, res) => {
    try {
        const application = await Application.findById(req.params.id);

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        res.status(200).json({
            success: true,
            data: application
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid application ID"
            });
        }

        res.status(500).json({
            success: false,
            message: "Failed to retrieve application"
        });
    }
};
module.exports = {
    createApplication,
    getApplications,
    updateApplication,
    deleteApplication,
    getDashboardStats,
    getApplicationById
};