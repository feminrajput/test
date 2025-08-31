import mongoose from "mongoose";

const donationSchema = new mongoose.Schema({
  donor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  hospital: { type: String, required: true },
  date: { type: Date, default: Date.now },
  quantity: { type: Number, required: true }, // in ml
}, { timestamps: true });

export default mongoose.model("Donation", donationSchema);
