
const express = require("express");
const router = express.Router();

const {
    createReport,
    getMyReports,
    getAllReports,
    updateReport,
    deleteReport,
    getReportCounts
} = require("../controllers/reportController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

// USER ROUTES
router.post("/", protect, createReport);

router.get("/my-reports", protect, getMyReports);

// ADMIN ROUTES
router.get("/all", protect, adminOnly, getAllReports);

router.get("/counts", protect, adminOnly, getReportCounts);

// UPDATE REPORT
router.put("/:id", protect, updateReport);

// DELETE REPORT
router.delete("/:id", protect, deleteReport);

module.exports = router;
