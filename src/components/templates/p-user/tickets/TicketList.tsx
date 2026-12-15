import React from "react";
import TicketItem from "./TicketItem";
import { ITicketList } from "@/libs/types";
import EmptyState from "@/components/modules/main/EmptyState";
import { FaTicket } from "react-icons/fa6";

function TicketList({ tickets }: ITicketList) {
  return (
    <div className="space-y-4">
      {tickets.length ? (
        tickets.map((ticket, index) => (
          <TicketItem {...ticket} index={index + 1} key={ticket._id} />
        ))
      ) : (
        <EmptyState
          actionText="ایجاد تیکت جدید"
          actionLink="/p-user/tickets/new"
          description="هیچ تیکتی تاکنون توسط شما ثبت نشده است."
          icon={<FaTicket className="text-base md:text-2xl" />}
        />
      )}
    </div>
  );
}

export default TicketList;
