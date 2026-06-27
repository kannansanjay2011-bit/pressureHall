import type { ChatMessage } from "@/types/rehearsal";

type MessageBubbleProps = {
  message: ChatMessage;
};

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const isSystem = message.role === "system";

  if (isSystem) {
    return (
      <div className="mx-auto max-w-md px-4 py-1 text-center font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ink-faint">
        {message.content}
      </div>
    );
  }

  return (
    <div className={`flex flex-col gap-1.5 ${isUser ? "items-end" : "items-start"}`}>
      <span className="label px-1 text-[0.62rem]">{isUser ? "You" : "Them"}</span>
      <div
        className={`max-w-[88%] px-4 py-3 text-[15px] leading-7 sm:max-w-[80%] ${
          isUser
            ? "rounded-2xl rounded-br-sm bg-slate text-paper"
            : "rounded-2xl rounded-bl-sm border border-hairline bg-raised text-ink"
        }`}
      >
        {message.content}
      </div>
    </div>
  );
}
