import Button from "@/components/ui/Button";
import Link from "next/link";
import React from "react";
import { FaTicket } from "react-icons/fa6";

function TicketCloseStatus() {
  return (
    <div className="bg-red-600/30 border-2 border-red-600 text-red-600 space-y-4 px-4 py-16 rounded-2xl flex-center flex-col mt-5">
      <div className="bg-red-600/80 text-white size-20 rounded-full flex-center border-4 border-red-600">
        <FaTicket className="text-lg md:text-3xl" />
      </div>
      <h2 className="text-base md:text-xl font-bold"> تیکت بسته می باشد</h2>
      <Link href={`/p-user/tickets`}>
        <Button className="!w-[200px]">بازگشت به تیکت ها</Button>
      </Link>
    </div>
  );
}

export default TicketCloseStatus;
