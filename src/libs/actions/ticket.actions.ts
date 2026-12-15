"use server";

import { auth } from "@/auth";
import connectDB from "@/configs/db";
import Department from "@/models/Department";
import ReplyTicket from "@/models/ReplyTicket";
import Ticket from "@/models/Ticket";
import {
  createReplySchema,
  createTicketSchema,
} from "@/validators/backend/ticket.validator";
import { revalidatePath } from "next/cache";
import { IActionState } from "../types";
import { checkAdminAccess } from "./admin.actions";

export async function createTicket(formData: FormData): Promise<IActionState> {
  try {
    await connectDB();

    const currentUser = await auth();
    if (!currentUser) {
      return { success: false, message: "ابتدا وارد حساب خود شوید" };
    }

    const parsed = createTicketSchema.safeParse({
      title: formData.get("title"),
      message: formData.get("message"),
      department: formData.get("department"),
      priority: formData.get("priority") ?? "",
    });

    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message ?? "اطلاعات نامعتبر است",
      };
    }

    const { title, message, department, priority } = parsed.data;

    const depExists = await Department.exists({ _id: department });
    if (!depExists) {
      return { success: false, message: "دپارتمان انتخابی یافت نشد" };
    }

    await Ticket.create({
      title,
      message,
      department,
      priority,
      creator: currentUser.user.id,
      status: "in_progress",
      replyCount: 0,
    });

    revalidatePath("/p-admin/tickets");
    revalidatePath("/p-user/tickets");

    return { success: true, message: "تیکت با موفقیت ثبت شد" };
  } catch (error) {
    return { success: false, message: "خطا در ثبت تیکت" };
  }
}

export async function createReply(formData: FormData): Promise<IActionState> {
  try {
    await connectDB();

    const currentUser = await auth();
    if (!currentUser) {
      return { success: false, message: "ابتدا وارد حساب خود شوید" };
    }

    const parsed = createReplySchema.safeParse({
      ticket: formData.get("ticket"),
      message: formData.get("message"),
    });

    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message ?? "اطلاعات نامعتبر است",
      };
    }

    const { ticket: ticketId, message } = parsed.data;

    const ticket = await Ticket.findById(ticketId);
    if (!ticket) {
      return { success: false, message: "تیکت یافت نشد" };
    }

    const adminCheck = await checkAdminAccess();
    const isAdmin = adminCheck.success;
    const isCreator =
      ticket.creator.toString() === currentUser.user.id.toString();

    if (!isAdmin && !isCreator) {
      return { success: false, message: "دسترسی به این تیکت ندارید" };
    }

    if (ticket.status === "closed") {
      return { success: false, message: "این تیکت بسته شده است" };
    }

    await ReplyTicket.create({
      ticket: ticketId,
      message,
      answerBy: currentUser.user.id,
      isAdmin,
    });

    let newStatus = ticket.status;
    if (isAdmin) {
      newStatus = "answered";
    } else if (ticket.status === "answered") {
      newStatus = "in_progress";
    }

    await Ticket.updateOne(
      { _id: ticketId },
      {
        $inc: { replyCount: 1 },
        $set: {
          lastReplyAt: new Date(),
          status: newStatus,
        },
      },
    );

    revalidatePath(`/p-user/tickets/${ticketId}`);
    revalidatePath("/p-admin/tickets");
    revalidatePath(`/p-admin/tickets/${ticketId}`);

    return { success: true, message: "پاسخ با موفقیت ثبت شد" };
  } catch (error) {
    console.error("createReply error:", error);
    return { success: false, message: "خطا در ثبت پاسخ" };
  }
}
