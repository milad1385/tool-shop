import React from "react";
import TicketItem from "./TicketItem";
import { ITicketList } from "@/libs/types";

function TicketList({ tickets }: ITicketList) {
  return (
    <div className="space-y-4">
      {tickets.map((ticket, index) => (
        <TicketItem {...ticket} index={index + 1} key={ticket._id} />
      ))}
    </div>
  );
}

export default TicketList;
