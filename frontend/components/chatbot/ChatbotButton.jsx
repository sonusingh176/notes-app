"use client";

import { Bot } from "lucide-react";

/*
 * Small floating button shown at the bottom-right of the screen.
 * The parent component decides what should happen when it is clicked.
 */
export default function ChatbotButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open AI Assistant"
      className="fixed bottom-6 right-6 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-[#f97316] to-[#f59e0b] text-white shadow-[0_4px_25px_rgba(249,115,22,0.45)] transition hover:scale-105 hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:ring-offset-2 focus:ring-offset-[var(--bg-primary)]"
    >
      <Bot size={26} strokeWidth={2} />
    </button>
  );
}
