import "@/models/Ticket";
import "@/models/User";
import mongoose, { Document, Model, Schema } from "mongoose";

export interface IReply extends Document {
  ticket: mongoose.Types.ObjectId;
  message: string;
  answerBy: mongoose.Types.ObjectId;
  isAdmin: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const replySchema = new Schema<IReply>(
  {
    ticket: {
      type: Schema.Types.ObjectId,
      ref: "Ticket",
      required: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
    answerBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    isAdmin: {
      type: Boolean,
      default: false,
      required: true,
    },
  },
  { timestamps: true },
);

replySchema.index({ ticket: 1, createdAt: 1 });

const ReplyTicket: Model<IReply> =
  mongoose.models.ReplyTicket ||
  mongoose.model<IReply>("ReplyTicket", replySchema);

export default ReplyTicket;
