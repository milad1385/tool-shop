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
      status: "open",
      replyCount: 0,
    });

    revalidatePath("/p-admin/tickets");
    revalidatePath("/p-user/tickets");

    return { success: true, message: "تیکت با موفقیت ثبت شد" };
  } catch (error) {
    return { success: false, message: "خطا در ثبت تیکت" };
  }
}

