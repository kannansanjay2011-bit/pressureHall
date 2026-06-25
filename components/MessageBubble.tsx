import type { ChatMessage } from "@/types/rehearsal";

type MessageBubbleProps = {
  message: ChatMessage;
};

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const isSystem = message.role === "system";

  if (isSystem) {
    return (
      <div className="mx-auto max-w-md rounded-full border border-white/10 bg-white/[0.055] px-4 py-2 text-center text-xs text-mist/60">
        {message.content}
      </div>
    );
  }

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[82%] rounded-3xl px-4 py-3 text-sm leading-6 shadow-sm sm:max-w-[72%] ${
          isUser
            ? "rounded-br-md bg-gradient-to-br from-violet to-pulse text-white"
            : "rounded-bl-md border border-white/10 bg-white/[0.075] text-mist/86"
        }`}
      >
        {message.content}
      </div>
    </div>
  );
}
