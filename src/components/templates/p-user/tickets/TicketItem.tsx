import { ITicket } from "@/libs/types";
import { getTicketStatusConfig } from "@/utils/helper";
import Link from "next/link";
import React from "react";

function TicketItem({
  department,
  title,
  createdAt,
  index,
  _id,
  status,
}: ITicket) {
  const { label, className } = getTicketStatusConfig(status);
  return (
    <div className="p-4 border rounded-xl relative">
      <div
        className={`${className} rounded-tl-2xl font-Lalezar text-sm py-3 px-6 rounded-br-2xl absolute top-0 left-0`}
      >
        {label}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-10 text-sm">
        <div>
          <span>ردیف :</span>
          <span className="mr-1 text-stone-500">#{index}</span>
        </div>
        <div>
          <span>تاریخ:</span>
          <span className="mr-1 text-stone-500">
            {new Date(createdAt).toLocaleDateString("fa-IR", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
        </div>

        <div>
          <span>دپارتمان:</span>
          <span className="mr-1 text-stone-500">{department.title}</span>
        </div>
        <div className="flex items-center gap-x-2">
          <span>موضوع :</span>
          <span className="mr-1 text-stone-500">{title}</span>
        </div>
      </div>

      <div className="flex items-end justify-end">
        <Link
          href={`/p-user/tickets/${_id}`}
          className="px-8 py-2 bg-stone-800 rounded-xl text-white"
        >
          مشاهده تیکت
        </Link>
      </div>
    </div>
  );
}

export default TicketItem;
