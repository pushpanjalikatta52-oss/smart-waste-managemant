
const WasteReport = require("../models/WasteReport");

// CREATE WASTE REPORT
const createReport = async (req, res) => {
    try {
        const { area, landmark, description, wasteType } = req.body;

        if (!area || !landmark || !description || !wasteType) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        if (description.trim().length < 10) {
            return res.status(400).json({
                message: "Description must contain at least 10 characters"
            });
        }

        const report = new WasteReport({
            area,
            landmark,
            description,
            wasteType,
            reportedBy: req.user._id
        });

        await report.save();

        res.status(201).json({
            message: "Waste report created successfully",
            report
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET MY REPORTS
const getMyReports = async (req, res) => {
    try {
        const reports = await WasteReport.find({
            reportedBy: req.user._id
        }).sort({ date: -1 });

        res.status(200).json(reports);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET ALL REPORTS (ADMIN)
const getAllReports = async (req, res) => {
    try {
        const { status } = req.query;

        const filter = {};

        if (status) {
            filter.status = status;
        }

        const reports = await WasteReport.find(filter)
            .populate("reportedBy", "name email")
            .sort({ date: -1 });

        res.status(200).json(reports);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// UPDATE REPORT
const updateReport = async (req, res) => {
    try {
        const report = await WasteReport.findById(req.params.id);

        if (!report) {
            return res.status(404).json({
                message: "Report not found"
            });
        }

        const isOwner = report.reportedBy.toString() === req.user._id.toString();

        if (req.user.role !== "admin" && !isOwner) {
            return res.status(403).json({
                message: "You cannot update this report"
            });
        }

        // Users can edit only reports still in Reported status
        if (req.user.role !== "admin" && report.status !== "Reported") {
            return res.status(400).json({
                message: "You can edit only Reported status reports"
            });
        }

        const { area, landmark, description, wasteType, status } = req.body;

        if (req.user.role === "admin") {
            if (status && !["Reported", "In Progress", "Collected"].includes(status)) {
                return res.status(400).json({
                    message: "Invalid report status"
                });
            }

            if (status) report.status = status;
        }

        if (area !== undefined) report.area = area;
        if (landmark !== undefined) report.landmark = landmark;
        if (description !== undefined) {
            if (description.trim().length < 10) {
                return res.status(400).json({
                    message: "Description must contain at least 10 characters"
                });
            }
            report.description = description;
        }
        if (wasteType !== undefined) report.wasteType = wasteType;

        await report.save();

        res.status(200).json({
            message: "Report updated successfully",
            report
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// DELETE REPORT
const deleteReport = async (req, res) => {
    try {
        const report = await WasteReport.findById(req.params.id);

        if (!report) {
            return res.status(404).json({
                message: "Report not found"
            });
        }

        const isOwner = report.reportedBy.toString() === req.user._id.toString();

        if (req.user.role !== "admin" && !isOwner) {
            return res.status(403).json({
                message: "You cannot delete this report"
            });
        }

        if (req.user.role !== "admin" && report.status !== "Reported") {
            return res.status(400).json({
                message: "You can delete only Reported status reports"
            });
        }

        await WasteReport.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Report deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// ADMIN DASHBOARD COUNTS
const getReportCounts = async (req, res) => {
    try {
        const counts = await WasteReport.aggregate([
            {
                $group: {
                    _id: "$status",
                    count: { $sum: 1 }
                }
            }
        ]);

        res.status(200).json({
            Reported: counts.find(item => item._id === "Reported")?.count || 0,
            "In Progress": counts.find(item => item._id === "In Progress")?.count || 0,
            Collected: counts.find(item => item._id === "Collected")?.count || 0
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createReport,
    getMyReports,
    getAllReports,
    updateReport,
    deleteReport,
    getReportCounts
};
