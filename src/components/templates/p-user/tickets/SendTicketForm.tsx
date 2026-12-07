"use client";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import SelectBox from "@/components/ui/SelectBox";
import { priority } from "@/constants/data";
import { createTicket } from "@/libs/actions/ticket.actions";
import {
  createTicketSchema,
  type CreateTicketFormInput,
} from "@/validators/backend/ticket.validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FaSpinner } from "react-icons/fa";

function SendTicketForm({ departments }) {
  const [selected, setSelected] = useState(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const {
    handleSubmit,
    register,
    formState: { errors },
    reset,
  } = useForm<CreateTicketFormInput>({
    resolver: zodResolver(createTicketSchema),
    defaultValues: {
      title: "",
      message: "",
      department: "",
      priority: "",
    },
  });

  const sendNewTicketHandler = (data: CreateTicketFormInput) => {
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("message", data.message);
    formData.append("department", data.department);
    formData.append("priority", String(data.priority));

    startTransition(async () => {
      const result = await createTicket(formData);

      if (result.success) {
        toast.success(result.message);
        reset();
        setSelected(null);
        router.push("/p-user/tickets");
      } else {
        toast.error(result.message);
      }
    });
  };

  const departmentsOption = departments.map((department) => ({
    label: department.title,
    value: department._id,
  }));

  return (
    <form
      onSubmit={handleSubmit(sendNewTicketHandler)}
      className="p-[18px] mt-6 space-y-6"
    >
      <SelectBox
        register={register}
        errors={errors}
        name="department"
        options={departmentsOption}
        title="دپارتمان"
        selected={selected}
        onSelected={setSelected}
      />

      <SelectBox
        register={register}
        errors={errors}
        name="priority"
        options={priority}
        title="اولویت"
      />

      <Input
        register={register}
        errors={errors}
        placeholder="موضوع تیکت را وارد کنید"
        name="title"
        type="text"
        label="موضوع تیکت"
        className="text-right"
      />

      <Input
        register={register}
        errors={errors}
        placeholder="متن تیکت را تعریف کنید"
        name="message"
        type="textarea"
        label="متن تیکت"
      />

      <div className="flex items-center justify-end">
        <Button
          className="!w-[150px] !h-[48px] flex-center disabled:bg-gray-800"
          disabled={isPending}
        >
          {isPending ? (
            <FaSpinner className="animate-spin h-5 w-5" />
          ) : (
            "ارسال تیکت"
          )}
        </Button>
      </div>
    </form>
  );
}

export default SendTicketForm;
