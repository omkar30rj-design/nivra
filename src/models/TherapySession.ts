import mongoose, { Schema, Document, Model } from "mongoose";

export interface ITherapySession extends Document {
  userId: string;
  type: "breathing" | "eye" | "grounding" | "mood";
  durationSeconds: number;
  completedAt: Date;
}

const TherapySessionSchema = new Schema<ITherapySession>(
  {
    userId:          { type: String, required: true, index: true },
    type:            { type: String, enum: ["breathing", "eye", "grounding", "mood"], required: true },
    durationSeconds: { type: Number, default: 60 },
    completedAt:     { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const TherapySession: Model<ITherapySession> =
  mongoose.models.TherapySession ||
  mongoose.model<ITherapySession>("TherapySession", TherapySessionSchema);

export default TherapySession;
