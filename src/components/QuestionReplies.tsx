import { Check } from "lucide-react";
import type { QuestionReply } from "../../shared/types";
import SearchText from "./SearchText";

export default function QuestionReplies({ replies, query }: {
  replies: QuestionReply[];
  query: string;
}) {
  return (
    <div className="question-replies" role="group" aria-label="历史问答">
      {replies.map(({ question, answer }, index) => (
        <dl className="question-reply" key={index}>
          <dt>AI 提问</dt>
          <dd className="question-reply-question"><SearchText text={question} query={query} /></dd>
          <dt>你的回答</dt>
          <dd className="question-reply-answer">
            {answer && <Check size={16} aria-hidden="true" />}
            <span><SearchText text={answer || "未作答"} query={query} /></span>
          </dd>
        </dl>
      ))}
    </div>
  );
}
