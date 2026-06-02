"use client";

import { useEffect, useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send } from "lucide-react";

import { useAuthStore } from "@/store/useAuthStore";
import { useMessages, useSendMessage } from "@/hooks/user/useChat";
import { socket } from "@/lib/socket";

interface ChatDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  receiver: any;
}

export default function ChatDialog({
  open,
  onOpenChange,
  receiver,
}: ChatDialogProps) {
  const { user } = useAuthStore();

  const [message, setMessage] = useState("");
  const [chatMessages, setChatMessages] = useState<any[]>([]);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  const { data } = useMessages(receiver?._id || "");
  const { mutate, isPending } = useSendMessage();

  // INITIAL LOAD

  useEffect(() => {
    if (data?.messages) {
      setChatMessages(data.messages);
    }
  }, [data]);

  // JOIN SOCKET

  useEffect(() => {
    if (!user?._id) return;

    socket.emit("join", user._id);
  }, [user]);

  // RECEIVE MESSAGE

  useEffect(() => {
    const handleReceiveMessage = (newMessage: any) => {
      setChatMessages((prev) => {
        const exists = prev.some(
          (msg) => msg._id === newMessage._id
        );

        if (exists) return prev;

        return [...prev, newMessage];
      });
    };

    socket.on("receive-message", handleReceiveMessage);

    return () => {
      socket.off("receive-message", handleReceiveMessage);
    };
  }, []);

  // AUTO SCROLL

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [chatMessages]);

  const handleSend = () => {
    if (!message.trim()) return;

    mutate(
      {
        receiver: receiver._id,
        message,
        messageType: "text",
      },
      {
        onSuccess: () => {
          setMessage("");
        },
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl overflow-hidden rounded-3xl p-0">
        <DialogHeader className="border-b px-6 py-4">
          <DialogTitle className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={receiver?.image} />

              <AvatarFallback>
                {receiver?.name?.charAt(0)}
              </AvatarFallback>
            </Avatar>

            <div className="flex flex-col">
              <span className="text-lg font-semibold">
                {receiver?.name}
              </span>

              <span className="text-sm text-muted-foreground">
                Chat conversation
              </span>
            </div>
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="h-125 px-6 py-4">
          <div className="flex flex-col gap-4">
            {chatMessages.map((msg: any) => {
              const senderId =
                typeof msg.sender === "string"
                  ? msg.sender
                  : msg.sender?._id;

              const isMine = senderId === user?._id;

              return (
                <div
                  key={msg._id}
                  className={`flex ${
                    isMine ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm ${
                      isMine
                        ? "bg-[#4338CA] text-white"
                        : "bg-muted"
                    }`}
                  >
                    {msg.message}
                  </div>
                </div>
              );
            })}

            <div ref={bottomRef} />
          </div>
        </ScrollArea>

        <div className="flex items-center gap-3 border-t p-4">
          <Input
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSend();
              }
            }}
          />

          <Button
            onClick={handleSend}
            disabled={isPending}
            className="rounded-xl bg-[#4338CA]"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}