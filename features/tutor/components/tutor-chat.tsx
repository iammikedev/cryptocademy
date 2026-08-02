"use client";

import { Bot, Send, User } from "lucide-react";
import { type FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { CURRICULUM_ANSWERS, findCurriculumAnswer } from "@/features/tutor/data/curriculum-answers";
import { DisclaimerBanner } from "@/shared/components/disclaimer-banner";
import { cn } from "@/lib/utils";

const FALLBACK_ANSWER =
  "I only answer curriculum topics — try asking about risk, BOS, or liquidation.";

interface TutorMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
}

let messageIdCounter = 0;
function nextMessageId(): string {
  messageIdCounter += 1;
  return `tutor-msg-${messageIdCounter}`;
}

const INITIAL_MESSAGES: TutorMessage[] = [
  {
    id: nextMessageId(),
    role: "assistant",
    text:
      "Hi! I answer questions about the curriculum — risk, process, market structure, and mechanics " +
      "like liquidation. Ask me about a concept, or try one of the topics below.",
  },
];

/**
 * Client-only chat UI that matches keywords against `CURRICULUM_ANSWERS`. This never calls a
 * model — every response is a canned, curriculum-bound answer. It never gives trade entries or
 * price predictions, by construction.
 */
export function TutorChat() {
  const [messages, setMessages] = useState<TutorMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");

  function respondTo(question: string) {
    const trimmed = question.trim();
    if (!trimmed) return;

    const match = findCurriculumAnswer(trimmed);
    setMessages((current) => [
      ...current,
      { id: nextMessageId(), role: "user", text: trimmed },
      { id: nextMessageId(), role: "assistant", text: match ? match.answer : FALLBACK_ANSWER },
    ]);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    respondTo(input);
    setInput("");
  }

  return (
    <div className="flex flex-col gap-4">
      <DisclaimerBanner />

      <Card>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex items-start gap-2",
                  message.role === "user" && "flex-row-reverse text-right",
                )}
              >
                <div
                  className={cn(
                    "flex size-7 shrink-0 items-center justify-center rounded-full",
                    message.role === "assistant"
                      ? "bg-secondary text-secondary-foreground"
                      : "bg-primary text-primary-foreground",
                  )}
                >
                  {message.role === "assistant" ? (
                    <Bot className="size-4" aria-hidden="true" />
                  ) : (
                    <User className="size-4" aria-hidden="true" />
                  )}
                </div>
                <p
                  className={cn(
                    "max-w-md rounded-md px-3 py-2 text-sm",
                    message.role === "assistant"
                      ? "bg-muted text-foreground"
                      : "bg-primary/10 text-foreground",
                  )}
                >
                  {message.text}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {CURRICULUM_ANSWERS.map((entry) => (
              <Button
                key={entry.id}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => respondTo(entry.exampleQuestion)}
              >
                {entry.topic}
              </Button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about risk, BOS, liquidation..."
              aria-label="Ask the tutor a curriculum question"
            />
            <Button type="submit" size="icon" aria-label="Send">
              <Send className="size-4" aria-hidden="true" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
