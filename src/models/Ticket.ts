import "@/models/Department";
import "@/models/User";
import mongoose, { Document, Model, Schema } from "mongoose";

export type TicketStatus = "open" | "in_progress" | "answered" | "closed";

export interface ITicket extends Document {
  title: string;
  message: string;
  department: mongoose.Types.ObjectId;
  priority: number;
  creator: mongoose.Types.ObjectId;
  status: TicketStatus;
  replyCount: number;
  lastReplyAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

const ticketSchema = new Schema<ITicket>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
    department: {
      type: Schema.Types.ObjectId,
      ref: "Department",
      required: true,
      index: true,
    },
    priority: {
      type: Number,
      default: 0,
      required: true,
    },
    creator: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ["open", "in_progress", "answered", "closed"],
      default: "open",
      required: true,
      index: true,
    },
    replyCount: {
      type: Number,
      default: 0,
      required: true,
    },
    lastReplyAt: {
      type: Date,
    },
  },
  { timestamps: true },
);

ticketSchema.index({ status: 1, createdAt: -1 });
ticketSchema.index({ department: 1, status: 1, createdAt: -1 });
ticketSchema.index({ creator: 1, createdAt: -1 });

const Ticket: Model<ITicket> =
  mongoose.models.Ticket || mongoose.model<ITicket>("Ticket", ticketSchema);

export default Ticket;
