"use client";

import { NoteT } from "@/types";
import { Search, Plus, FileText } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface Props {
  notes: NoteT[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onCreate: () => void;
  query: string;
  onQueryChange: (q: string) => void;
}

export default function NoteList({
  notes,
  selectedId,
  onSelect,
  onCreate,
  query,
  onQueryChange
}: Props) {
  return (
    <div className="w-80 shrink-0 border-r border-ink-700 flex flex-col h-full">
      <div className="p-4 border-b border-ink-700 space-y-3">
        <div className="relative">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-300"
          />
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search notes..."
            className="w-full bg-ink-800 border border-ink-700 rounded-md pl-8 pr-3 py-2 text-sm text-ink-50 outline-none focus-visible:outline-synapse-500 font-mono"
          />
        </div>
        <button
          onClick={onCreate}
          className="w-full flex items-center justify-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-ink-900 font-semibold text-sm py-2 rounded-md transition-colors"
        >
          <Plus size={15} /> New note
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {notes.length === 0 ? (
          <div className="p-6 text-center text-ink-300 text-sm">
            <FileText size={22} className="mx-auto mb-2 opacity-50" />
            No notes yet. Start one.
          </div>
        ) : (
          notes.map((n) => (
            <button
              key={n.id}
              onClick={() => onSelect(n.id)}
              className={`w-full text-left px-4 py-3 border-b border-ink-700/60 transition-colors ${
                selectedId === n.id ? "bg-ink-700" : "hover:bg-ink-800"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display font-medium text-sm text-ink-50 truncate">
                  {n.title || "Untitled"}
                </h3>
                {n.folder && (
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0 mt-1.5"
                    style={{ backgroundColor: n.folder.color }}
                  />
                )}
              </div>
              <p className="text-xs text-ink-300 mt-1 line-clamp-2 font-body">
                {n.content?.slice(0, 120) || "Empty note"}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-[10px] font-mono text-ink-300">
                  {formatDistanceToNow(new Date(n.updatedAt), { addSuffix: true })}
                </span>
                {n.tags.slice(0, 3).map((t) => (
                  <span
                    key={t.id}
                    className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-synapse-500/10 text-synapse-400"
                  >
                    #{t.name}
                  </span>
                ))}
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
