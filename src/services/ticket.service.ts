import { auth } from "@/auth";
import connectToDB from "@/configs/db";
import { IGetUserTicketsStats, ITicket, ITicketDetails } from "@/libs/types";
import ReplyTicket from "@/models/ReplyTicket";
import Ticket from "@/models/Ticket";
import { normalizeData } from "@/utils/helper";
import { isValidObjectId } from "mongoose";
import { redirect } from "next/navigation";

export const getUserTicketStats = async (): Promise<IGetUserTicketsStats> => {
  try {
    await connectToDB();
    const session = await auth();
    if (!session.user) {
      throw new Error("Please login :)");
    }
    const totalCount = await Ticket.countDocuments({
      creator: session.user.id,
    });

    const pendingCount = await Ticket.countDocuments({
      creator: session.user.id,
      status: { $in: ["open", "in_progress"] },
    });

    const answeredCount = await Ticket.countDocuments({
      creator: session.user.id,
      status: "answered",
    });

    const closedCount = await Ticket.countDocuments({
      creator: session.user.id,
      status: "closed",
    });

    return { answeredCount, pendingCount, totalCount, closedCount };
  } catch (error) {
    throw new Error(error?.message);
  }
};

export const getUserTickets = async (
  status: string = "all",
): Promise<ITicket[]> => {
  try {
    await connectToDB();
    const session = await auth();
    if (!session.user) {
      throw new Error("Please login :)");
    }

    let filters: any = { creator: session.user.id };

    if (status !== "all") {
      filters.status = status;
    }

    const tickets = await Ticket.find(filters).populate(
      "department",
      "title description",
    );

    return normalizeData(tickets);
  } catch (error) {
    throw new Error(error?.message);
  }
};

export const getTicketDetails = async (
  ticketId: string,
): Promise<ITicketDetails> => {
  try {
    if (!isValidObjectId(ticketId)) {
      return null;
    }

    await connectToDB();

    const session = await auth();

    if (!session.user) {
      redirect("/auth/login");
    }

    const ticket = await Ticket.findOne(
      { _id: ticketId },
      "title message creator status",
    )
      .populate("department", "title")
      .populate("creator", "fullname username")
      .lean();

    const ticketReplies = await ReplyTicket.find({ ticket: ticketId })
      .populate("answerBy", "fullname username")
      .lean();

    let finalData = {
      ...ticket,
      replies: ticketReplies,
    };

    return normalizeData(finalData);
  } catch (error) {
    throw new Error(error?.message);
  }
};
