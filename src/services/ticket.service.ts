import { auth } from "@/auth";
import connectToDB from "@/configs/db";
import { IGetUserTicketsStats } from "@/libs/types";
import Ticket from "@/models/Ticket";

export const getUserTicketStats = async (): Promise<IGetUserTicketsStats> => {
  try {
    await connectToDB();
    const session = await auth();
    if (!session.user) {
      throw new Error("Please login :)");
    }
    const totalCount = await Ticket.countDocuments({
      user: session.user.id,
    });

    const pendingCount = await Ticket.countDocuments({
      user: session.user.id,
      status: "in_progress",
    });

    const answeredCount = await Ticket.countDocuments({
      user: session.user.id,
      status: "answered",
    });

    const closedCount = await Ticket.countDocuments({
      user: session.user.id,
      status: "closed",
    });

    return { answeredCount, pendingCount, totalCount, closedCount };
  } catch (error) {
    throw new Error(error?.message);
  }
};
