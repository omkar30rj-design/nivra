import mongoose, { Schema, Document, Model } from "mongoose";

export interface IMood extends Document {
  userId: string;
  emoji: { e: string; label: string; val: number } | null;
  color: string;
  energy: number;
  timestamp: Date;
}

const MoodSchema = new Schema<IMood>(
  {
    userId: { type: String, required: true, index: true },
    emoji: {
      type: { e: String, label: String, val: Number },
      default: null,
    },
    color:     { type: String, default: "#7C6EFA" },
    energy:    { type: Number, min: 0, max: 100, default: 50 },
    timestamp: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const Mood: Model<IMood> =
  mongoose.models.Mood || mongoose.model<IMood>("Mood", MoodSchema);

export default Mood;
