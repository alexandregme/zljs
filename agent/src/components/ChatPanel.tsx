import { useState, useRef, useEffect } from "react";
import type { Message } from "../hooks/useAgent";

const SUGGESTED_PROMPTS = [
  "A simple contact card with name, email and phone",
  "A pricing card with 3 tiers",
  "A navbar with logo and 3 links",
];

interface ChatPanelProps {
  messages: Message[];
  isStreaming: boolean;
  onSend: (message: string) => void;
}

export const ChatPanel = ({
  messages,
  isStreaming,
  onSend,
}: ChatPanelProps) => {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isStreaming) return;
    onSend(input.trim());
    setInput("");
  };

  const handleSuggestedPrompt = (prompt: string) => {
    if (isStreaming) return;
    onSend(prompt);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <aside className="flex flex-col w-[420px] min-w-[320px] border-r border-zl-border bg-zl-surface">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.length === 0 && (
          <div className="space-y-4 pt-8">
            <div className="text-center">
              <h2 className="text-lg font-semibold text-zl-text mb-1">
                What do you want to build?
              </h2>
              <p className="text-sm text-zl-text-soft">
                Describe a UI and I'll generate it for you.
              </p>
            </div>
            <div className="space-y-2 pt-4">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handleSuggestedPrompt(prompt)}
                  className="w-full text-left px-4 py-3 text-sm text-zl-text bg-zl-surface-muted rounded-md border border-zl-border hover:bg-zl-surface-hover transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zl-primary"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div
            key={i}
            className={`px-4 py-3 rounded-md text-sm leading-relaxed ${
              msg.role === "user"
                ? "bg-zl-primary-bg text-zl-primary-on ml-8"
                : "bg-zl-surface-muted text-zl-text mr-4"
            }`}
          >
            <div className="whitespace-pre-wrap">{msg.displayContent}</div>
          </div>
        ))}

        {isStreaming && messages[messages.length - 1]?.role !== "assistant" && (
          <div className="px-4 py-3 bg-zl-surface-muted rounded-md mr-4">
            <div className="flex items-center gap-2 text-sm text-zl-text-soft">
              <span className="inline-block w-1.5 h-1.5 bg-zl-primary rounded-full animate-pulse" />
              Generating...
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-zl-border">
        <div className="flex gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe the UI you want..."
            disabled={isStreaming}
            rows={2}
            className="flex-1 px-3 py-2 bg-zl-surface border border-zl-border-strong rounded-md text-sm text-zl-text placeholder:text-zl-muted resize-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zl-primary disabled:bg-zl-surface-muted disabled:cursor-not-allowed"
          />
          <button
            type="submit"
            disabled={isStreaming || !input.trim()}
            className="self-end px-4 py-2 bg-zl-primary-bg text-zl-primary-on text-sm font-medium rounded-md hover:bg-zl-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zl-primary"
          >
            Send
          </button>
        </div>
      </form>
    </aside>
  );
};
