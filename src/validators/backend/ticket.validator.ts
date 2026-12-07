import { z } from "zod";

const objectId = z.string().regex(/^[0-9a-fA-F]{24}$/, "شناسه نامعتبر است");

export const createTicketSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "عنوان حداقل ۳ کاراکتر باشد")
    .max(150, "عنوان حداکثر ۱۵۰ کاراکتر باشد"),
  message: z
    .string()
    .trim()
    .min(5, "متن تیکت حداقل ۵ کاراکتر باشد")
    .max(5000, "متن تیکت حداکثر ۵۰۰۰ کاراکتر باشد"),
  department: objectId,
  priority: z
    .string()
    .min(1, "اولویت الزامی است")
    .pipe(z.coerce.number().int().min(0).max(5)),
});

export const createReplySchema = z.object({
  ticket: objectId,
  message: z
    .string()
    .trim()
    .min(1, "متن پاسخ نمی‌تواند خالی باشد")
    .max(5000, "متن پاسخ حداکثر ۵۰۰۰ کاراکتر باشد"),
});


export type CreateTicketInput = z.infer<typeof createTicketSchema>;
export type CreateReplyInput = z.infer<typeof createReplySchema>;

export type CreateTicketFormInput = z.input<typeof createTicketSchema>;
export type CreateReplyFormInput = z.input<typeof createReplySchema>;