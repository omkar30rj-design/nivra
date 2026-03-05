import mongoose, { Schema, Document, Model } from "mongoose";

export interface IBurnoutLog extends Document {
  userId: string;
  riskScore: number;
  factors: { factor: string; value: number }[];
  date: Date;
}

const BurnoutLogSchema = new Schema<IBurnoutLog>(
  {
    userId:    { type: String, required: true, index: true },
    riskScore: { type: Number, min: 0, max: 100 },
    factors: [
      {
        factor: { type: String },
        value:  { type: Number },
      },
    ],
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const BurnoutLog: Model<IBurnoutLog> =
  mongoose.models.BurnoutLog ||
  mongoose.model<IBurnoutLog>("BurnoutLog", BurnoutLogSchema);

export default BurnoutLog;
