import express from "express";
import { addDonation, getMyDonations, getDonationStats } from "../controllers/donationController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// POST: Add new donation
router.post("/", protect, addDonation);

// GET: Fetch my donations
router.get("/", protect, getMyDonations);

// GET: Fetch donation stats
router.get("/stats", protect, getDonationStats);

export default router;
