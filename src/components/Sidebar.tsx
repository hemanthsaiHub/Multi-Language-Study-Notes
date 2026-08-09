"use client";

import { useState } from "react";
import { FolderT } from "@/types";
import { Plus, BookOpen, Layers, Brain } from "lucide-react";

interface Props {
  folders: FolderT[];
  selectedFolderId: string | null;
  onSelectFolder: (id: string | null) => void;
  onCreateFolder: (name: string) => void;
  view: "notes" | "review";
  onChangeView: (v: "notes" | "review") => void;
  dueCount: number;
}

const PALETTE = ["#E8A33D", "#5EC8D8", "#6FCF97", "#D97757", "#9B8AFB", "#F0779A"];

export default function Sidebar({
  folders,
  selectedFolderId,
  onSelectFolder,
  onCreateFolder,
  view,
  onChangeView,
  dueCount
}: Props) {
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");

  function submit() {
    if (name.trim()) onCreateFolder(name.trim());
    setName("");
    setAdding(false);
  }

  return (
    <aside className="w-64 shrink-0 border-r border-ink-700 bg-ink-800/60 flex flex-col h-full">
      <div className="px-5 pt-6 pb-4 border-b border-ink-700">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-500" />
          <h1 className="font-display font-bold text-lg tracking-tight text-ink-50">
            Notebook
          </h1>
        </div>
        <p className="text-xs text-ink-300 mt-1 font-mono">field notes on ai</p>
      </div>

      <nav className="px-3 pt-4 space-y-1">
        <button
          onClick={() => onChangeView("notes")}
          className={`w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors ${
            view === "notes"
              ? "bg-ink-700 text-ink-50"
              : "text-ink-300 hover:bg-ink-700/50 hover:text-ink-50"
          }`}
        >
          <BookOpen size={15} />
          All notes
        </button>
        <button
          onClick={() => onChangeView("review")}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm transition-colors ${
            view === "review"
              ? "bg-ink-700 text-ink-50"
              : "text-ink-300 hover:bg-ink-700/50 hover:text-ink-50"
          }`}
        >
          <span className="flex items-center gap-2">
            <Brain size={15} />
            Review
          </span>
          {dueCount > 0 && (
            <span className="text-[11px] font-mono bg-leaf-500/20 text-leaf-400 rounded-full px-2 py-0.5">
              {dueCount}
            </span>
          )}
        </button>
      </nav>

      <div className="px-5 pt-6 pb-2 flex items-center justify-between">
        <span className="text-[11px] uppercase tracking-wider text-ink-300 font-mono flex items-center gap-1.5">
          <Layers size={12} /> Topics
        </span>
        <button
          onClick={() => setAdding(true)}
          className="text-ink-300 hover:text-amber-400 transition-colors"
          aria-label="Add topic"
        >
          <Plus size={14} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-0.5">
        <button
          onClick={() => onSelectFolder(null)}
          className={`w-full text-left px-3 py-1.5 rounded-md text-sm transition-colors ${
            selectedFolderId === null && view === "notes"
              ? "bg-ink-700 text-ink-50"
              : "text-ink-300 hover:bg-ink-700/50 hover:text-ink-50"
          }`}
        >
          Everything
        </button>
        {folders.map((f) => (
          <button
            key={f.id}
            onClick={() => onSelectFolder(f.id)}
            className={`w-full flex items-center justify-between px-3 py-1.5 rounded-md text-sm transition-colors group ${
              selectedFolderId === f.id && view === "notes"
                ? "bg-ink-700 text-ink-50"
                : "text-ink-300 hover:bg-ink-700/50 hover:text-ink-50"
            }`}
          >
            <span className="flex items-center gap-2 truncate">
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: f.color }}
              />
              <span className="truncate">{f.name}</span>
            </span>
            <span className="text-[11px] font-mono text-ink-300 opacity-0 group-hover:opacity-100">
              {f._count?.notes ?? 0}
            </span>
          </button>
        ))}

        {adding && (
          <div className="px-3 py-1.5">
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") submit();
                if (e.key === "Escape") setAdding(false);
              }}
              onBlur={submit}
              placeholder="Topic name..."
              className="w-full bg-ink-900 border border-ink-700 rounded-md px-2 py-1 text-sm text-ink-50 outline-none focus-visible:outline-synapse-500"
            />
          </div>
        )}
      </div>

      <div
        className="mx-4 mb-4 h-1 rounded-full opacity-60"
        style={{
          background: `linear-gradient(90deg, ${PALETTE.join(",")})`
        }}
      />
    </aside>
  );
}
