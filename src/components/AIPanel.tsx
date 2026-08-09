"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircleQuestion, Send, X, Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Msg {
  role: "user" | "assistant";
  text: string;
  sources?: { id: string; title: string }[];
}

export default function AIPanel({ noteId }: { noteId?: string | null }) {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, loading]);

  async function ask() {
    const q = question.trim();
    if (!q || loading) return;
    setMessages((m) => [...m, { role: "user", text: q }]);
    setQuestion("");
    setLoading(true);
    try {
      const res = await fetch("/api/ai/qa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, noteId: noteId || undefined })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed");
      setMessages((m) => [...m, { role: "assistant", text: data.answer, sources: data.sources }]);
    } catch (e: any) {
      setMessages((m) => [...m, { role: "assistant", text: `Error: ${e.message}` }]);
    } finally {
      setLoading(false);
    }
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 flex items-center gap-2 bg-synapse-500 hover:bg-synapse-400 text-ink-900 font-semibold text-sm px-4 py-3 rounded-full shadow-lg transition-colors z-20"
      >
        <MessageCircleQuestion size={16} />
        Ask your notes
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[520px] bg-ink-800 border border-ink-700 rounded-xl shadow-card flex flex-col z-20 overflow-hidden">
      <div className="px-4 py-3 border-b border-ink-700 flex items-center justify-between bg-ink-800/80">
        <span className="flex items-center gap-2 text-sm font-display font-semibold text-ink-50">
          <MessageCircleQuestion size={15} className="text-synapse-400" />
          Ask your notes
        </span>
        <button onClick={() => setOpen(false)} className="text-ink-300 hover:text-ink-50">
          <X size={16} />
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
        {messages.length === 0 && (
          <p className="text-xs text-ink-300 font-mono">
            {noteId
              ? "Ask a question about this note."
              : "Ask a question — I'll search across all your notes for context."}
          </p>
        )}
        {messages.map((m, i) => (
          <div
            key={i}
            className={`text-sm rounded-lg px-3 py-2 max-w-[90%] ${
              m.role === "user"
                ? "bg-ink-700 text-ink-50 ml-auto"
                : "bg-ink-900 text-ink-100 border border-ink-700"
            }`}
          >
            <div className="prose-note text-[13px]">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.text}</ReactMarkdown>
            </div>
            {m.sources && m.sources.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {m.sources.map((s) => (
                  <span
                    key={s.id}
                    className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-synapse-500/10 text-synapse-400"
                  >
                    {s.title}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-xs text-ink-300 font-mono">
            <Loader2 size={12} className="animate-spin" /> thinking...
          </div>
        )}
      </div>

      <div className="p-3 border-t border-ink-700 flex items-center gap-2">
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && ask()}
          placeholder="e.g. What is backprop?"
          className="flex-1 bg-ink-900 border border-ink-700 rounded-md px-3 py-2 text-sm text-ink-50 outline-none focus-visible:outline-synapse-500"
        />
        <button
          onClick={ask}
          disabled={loading}
          className="p-2 rounded-md bg-synapse-500 hover:bg-synapse-400 text-ink-900 disabled:opacity-50 transition-colors"
        >
          <Send size={15} />
        </button>
      </div>
    </div>
  );
}
