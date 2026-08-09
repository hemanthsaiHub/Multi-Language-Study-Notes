"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { NoteT, FolderT } from "@/types";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Sparkles,
  Trash2,
  Eye,
  Pencil,
  Tag as TagIcon,
  Layers,
  Loader2,
  Zap
} from "lucide-react";

interface Props {
  note: NoteT;
  folders: FolderT[];
  onChange: (patch: Partial<NoteT> & { tagNames?: string[] }) => void;
  onDelete: () => void;
  onFlashcardsGenerated: () => void;
}

export default function NoteEditor({
  note,
  folders,
  onChange,
  onDelete,
  onFlashcardsGenerated
}: Props) {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [mode, setMode] = useState<"edit" | "preview">("edit");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState(note.tags.map((t) => t.name));
  const [summarizing, setSummarizing] = useState(false);
  const [generatingCards, setGeneratingCards] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    setTitle(note.title);
    setContent(note.content);
    setTags(note.tags.map((t) => t.name));
    setMode("edit");
    setAiError(null);
  }, [note.id]);

  const save = useCallback(
    (patch: Partial<NoteT> & { tagNames?: string[] }) => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => onChange(patch), 500);
    },
    [onChange]
  );

  function handleTitleChange(v: string) {
    setTitle(v);
    save({ title: v });
  }
  function handleContentChange(v: string) {
    setContent(v);
    save({ content: v });
  }
  function addTag() {
    const t = tagInput.trim().toLowerCase();
    if (t && !tags.includes(t)) {
      const next = [...tags, t];
      setTags(next);
      onChange({ tagNames: next });
    }
    setTagInput("");
  }
  function removeTag(t: string) {
    const next = tags.filter((x) => x !== t);
    setTags(next);
    onChange({ tagNames: next });
  }

  async function summarize() {
    setSummarizing(true);
    setAiError(null);
    try {
      const res = await fetch("/api/ai/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ noteId: note.id })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Summarize failed");
      onChange({ summary: data.summary });
    } catch (e: any) {
      setAiError(e.message);
    } finally {
      setSummarizing(false);
    }
  }

  async function generateFlashcards() {
    setGeneratingCards(true);
    setAiError(null);
    try {
      const res = await fetch("/api/ai/flashcards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ noteId: note.id })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Flashcard generation failed");
      onFlashcardsGenerated();
    } catch (e: any) {
      setAiError(e.message);
    } finally {
      setGeneratingCards(false);
    }
  }

  return (
    <div className="flex-1 flex flex-col h-full min-w-0">
      <div className="border-b border-ink-700 px-6 py-4 flex items-start justify-between gap-4">
        <input
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="Untitled note"
          className="text-xl font-display font-bold bg-transparent outline-none text-ink-50 flex-1 min-w-0"
        />
        <div className="flex items-center gap-2 shrink-0">
          <select
            value={note.folderId ?? ""}
            onChange={(e) => onChange({ folderId: e.target.value || null })}
            className="bg-ink-800 border border-ink-700 rounded-md text-xs px-2 py-1.5 text-ink-300 outline-none font-mono"
          >
            <option value="">No topic</option>
            {folders.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
          <button
            onClick={() => setMode(mode === "edit" ? "preview" : "edit")}
            className="p-2 rounded-md text-ink-300 hover:text-ink-50 hover:bg-ink-800 transition-colors"
            title={mode === "edit" ? "Preview" : "Edit"}
          >
            {mode === "edit" ? <Eye size={16} /> : <Pencil size={16} />}
          </button>
          <button
            onClick={onDelete}
            className="p-2 rounded-md text-ink-300 hover:text-red-400 hover:bg-ink-800 transition-colors"
            title="Delete note"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="px-6 py-2 border-b border-ink-700 flex items-center gap-2 flex-wrap">
        <TagIcon size={13} className="text-ink-300" />
        {tags.map((t) => (
          <button
            key={t}
            onClick={() => removeTag(t)}
            className="text-[11px] font-mono px-2 py-0.5 rounded bg-synapse-500/10 text-synapse-400 hover:bg-synapse-500/20 transition-colors"
          >
            #{t} ×
          </button>
        ))}
        <input
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTag()}
          placeholder="add tag..."
          className="text-[11px] font-mono bg-transparent outline-none text-ink-300 placeholder:text-ink-500 w-24"
        />
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-5 bg-rule-lines">
        {mode === "edit" ? (
          <textarea
            value={content}
            onChange={(e) => handleContentChange(e.target.value)}
            placeholder="Write in markdown... headings, lists, code blocks all supported."
            className="w-full h-full min-h-[400px] bg-transparent outline-none resize-none font-body text-[15px] leading-7 text-ink-100 placeholder:text-ink-500"
          />
        ) : (
          <div className="prose-note max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {content || "*Nothing to preview yet.*"}
            </ReactMarkdown>
          </div>
        )}
      </div>

      <div className="border-t border-ink-700 px-6 py-3 flex items-center gap-3">
        <button
          onClick={summarize}
          disabled={summarizing}
          className="flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-md bg-ink-800 hover:bg-ink-700 text-amber-400 transition-colors disabled:opacity-50"
        >
          {summarizing ? <Loader2 size={13} className="animate-spin" /> : <Sparkles size={13} />}
          Summarize
        </button>
        <button
          onClick={generateFlashcards}
          disabled={generatingCards}
          className="flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-md bg-ink-800 hover:bg-ink-700 text-leaf-400 transition-colors disabled:opacity-50"
        >
          {generatingCards ? <Loader2 size={13} className="animate-spin" /> : <Zap size={13} />}
          Generate flashcards
        </button>
        {aiError && <span className="text-xs text-red-400 font-mono">{aiError}</span>}
      </div>

      {note.summary && (
        <div className="border-t border-ink-700 px-6 py-4 bg-ink-800/40">
          <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-amber-400 font-mono mb-2">
            <Layers size={11} /> AI summary
          </div>
          <div className="prose-note text-sm">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{note.summary}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
}
