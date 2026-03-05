import mongoose, { Schema, Document, Model } from "mongoose";

export interface IFutureMessage extends Document {
  userId: string;
  content: string;
  mood: string;
  createdAt: Date;
}

const FutureMessageSchema = new Schema<IFutureMessage>(
  {
    userId:  { type: String, required: true, index: true },
    content: { type: String, required: true, maxlength: 2000 },
    mood:    { type: String, default: "Calm" },
  },
  { timestamps: true }
);

const FutureMessage: Model<IFutureMessage> =
  mongoose.models.FutureMessage ||
  mongoose.model<IFutureMessage>("FutureMessage", FutureMessageSchema);

export default FutureMessage;
