"use client";
import Input from "@/components/ui/Input";
import { createReply } from "@/libs/actions/ticket.actions";
import { ISendAnswerToTicket } from "@/libs/types";
import {
  AnswerTicketType,
  sendAnswerToTicketSchema,
} from "@/validators/frontend/tickets/ticket.validator";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

function SendAnswerToTicket({ ticketId, isAdmin }: ISendAnswerToTicket) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(sendAnswerToTicketSchema),
  });

  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const sendTicketAnswer = async (data: AnswerTicketType) => {
    const formData = new FormData();
    formData.append("message", data.content);
    formData.append("ticket", ticketId);
    formData.append("isAdmin", JSON.stringify(isAdmin));

    startTransition(async () => {
      const result = await createReply(formData);

      if (result.success) {
        toast.success(result.message);
        reset();
        router.push("/p-user/tickets");
      } else {
        toast.error(result.message);
      }
    });
  };
  return (
    <form
      onSubmit={handleSubmit(sendTicketAnswer)}
      id="reply-ticket"
      className="mt-10"
    >
      <Input
        register={register}
        errors={errors}
        label="متن پاسخ تیکت"
        name="content"
        disable={isPending}
        type="textarea"
        placeholder="متن پاسخ خود را بنویسید ..."
      />
      <div className="flex gap-x-2 justify-end mt-2.5">
        <button className="bg-amber-500 px-4 py-2 text-white rounded-md">
          ارسال
        </button>
      </div>
    </form>
  );
}

export default SendAnswerToTicket;
