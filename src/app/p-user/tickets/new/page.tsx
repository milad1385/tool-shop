import React from "react";
import Container from "@/components/modules/p-user/Container";
import Title from "@/components/modules/p-user/Title";
import SendTicketForm from "@/components/templates/p-user/tickets/SendTicketForm";
import { getDepartments } from "@/services/departments.service";

async function page() {
  const departments = await getDepartments();
  return (
    <Container>
      <Title content="ارسال تیکت جدید" />
      <SendTicketForm departments={departments} />
    </Container>
  );
}

export default page;
