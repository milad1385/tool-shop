import Container from "@/components/modules/p-user/Container";
import Title from "@/components/modules/p-user/Title";
import AnswerList from "@/components/templates/p-user/tickets/AnswerList";
import { IPage } from "@/libs/types";
import { getTicketDetails } from "@/services/ticket.service";
import { notFound } from "next/navigation";
import React from "react";

async function page({ params }: IPage) {
  const { id } = await params;
  const ticketDetails = await getTicketDetails(id);

  if (!ticketDetails) {
    notFound();
  }

  return (
    <Container>
      <Title isBack content={ticketDetails?.title} />
      <AnswerList messages={ticketDetails} />
    </Container>
  );
}

export default page;
