import Donation from "../models/Donation.js";

// Add a donation
export const addDonation = async (req, res) => {
  try {
    const { hospital, quantity } = req.body;

    const donation = await Donation.create({
      donor: req.user.id,
      hospital,
      quantity,
    });

    res.status(201).json(donation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all donations for logged-in user
export const getMyDonations = async (req, res) => {
  try {
    const donations = await Donation.find({ donor: req.user.id }).sort({ date: -1 });
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get donation statistics for logged-in user
export const getDonationStats = async (req, res) => {
  try {
    const donations = await Donation.find({ donor: req.user.id });
    const totalDonations = donations.length;
    const totalQuantity = donations.reduce((sum, d) => sum + d.quantity, 0);
    const livesSaved = totalQuantity / 350; // assuming 350ml saves 1 life

    res.json({ totalDonations, totalQuantity, livesSaved });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
