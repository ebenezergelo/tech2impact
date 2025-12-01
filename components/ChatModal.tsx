"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog";
import { ChatInterface } from "@/components/ChatInterface";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

export function ChatModal() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-black text-white shadow-2xl hover:scale-105 transition-all z-50"
          size="icon"
        >
          <MessageCircle className="h-8 w-8" />
          <span className="sr-only">Open Financial Coach</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-[100vw] sm:max-w-[100vw] w-screen h-[100dvh] p-0 border-none bg-white shadow-none [&>button]:hidden rounded-none m-0 top-0 left-0 translate-x-0 translate-y-0 flex flex-col overflow-hidden">
        <DialogTitle className="sr-only">Financial Coach Chat</DialogTitle>
        <ChatInterface onClose={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
