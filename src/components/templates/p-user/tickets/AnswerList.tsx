import { IAnswerList } from "@/libs/types";
import AnswerBox from "./AnswerBox";
import SendAnswerToTicket from "./SendAnswerToTicket";
import TicketCloseStatus from "./TicketCloseStatus";

function AnswerList({ messages } : IAnswerList) {
  return (
    <>
      <div className="space-y-4">
        <AnswerBox
          body={messages.message}
          creator={messages.creator.fullname}
          createdAt={messages.createdAt}
          isFromUserPanel={true}
        />
        {messages?.replies?.map((reply) => (
          <AnswerBox
            body={reply.message}
            creator={reply.answerBy.fullname}
            createdAt={reply.createdAt}
            isFromUserPanel={!reply.isAdmin ? true : false}
            key={reply._id}
          />
        ))}
      </div>
      {messages.status !== "closed" ? (
        <SendAnswerToTicket isAdmin={false} ticketId={messages._id} />
      ) : (
        <TicketCloseStatus />
      )}
    </>
  );
}

export default AnswerList;
