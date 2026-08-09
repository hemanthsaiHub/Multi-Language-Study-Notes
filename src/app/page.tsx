"use client";

import { useEffect, useState, useCallback } from "react";
import Sidebar from "@/components/Sidebar";
import NoteList from "@/components/NoteList";
import NoteEditor from "@/components/NoteEditor";
import FlashcardReview from "@/components/FlashcardReview";
import AIPanel from "@/components/AIPanel";
import { NoteT, FolderT, FlashcardT } from "@/types";
import { FileText } from "lucide-react";

export default function Home() {
  const [folders, setFolders] = useState<FolderT[]>([]);
  const [notes, setNotes] = useState<NoteT[]>([]);
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"notes" | "review">("notes");
  const [dueCards, setDueCards] = useState<FlashcardT[]>([]);
  const [loading, setLoading] = useState(true);

  const loadFolders = useCallback(async () => {
    const res = await fetch("/api/folders");
    setFolders(await res.json());
  }, []);

  const loadNotes = useCallback(async () => {
    const params = new URLSearchParams();
    if (selectedFolderId) params.set("folderId", selectedFolderId);
    if (query) params.set("q", query);
    const res = await fetch(`/api/notes?${params.toString()}`);
    setNotes(await res.json());
  }, [selectedFolderId, query]);

  const loadDueCards = useCallback(async () => {
    const res = await fetch("/api/flashcards?due=true");
    setDueCards(await res.json());
  }, []);

  useEffect(() => {
    (async () => {
      setLoading(true);
      await Promise.all([loadFolders(), loadNotes(), loadDueCards()]);
      setLoading(false);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    loadNotes();
  }, [selectedFolderId, query, loadNotes]);

  const selectedNote = notes.find((n) => n.id === selectedNoteId) ?? null;

  async function createFolder(name: string) {
    const res = await fetch("/api/folders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name })
    });
    if (res.ok) loadFolders();
  }

  async function createNote() {
    const res = await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Untitled note",
        content: "",
        folderId: selectedFolderId
      })
    });
    const note = await res.json();
    await loadNotes();
    await loadFolders();
    setSelectedNoteId(note.id);
    setView("notes");
  }

  async function updateNote(patch: Partial<NoteT> & { tagNames?: string[] }) {
    if (!selectedNoteId) return;
    const { tagNames, ...rest } = patch;
    const body = tagNames !== undefined ? { ...rest, tags: tagNames } : rest;
    const res = await fetch(`/api/notes/${selectedNoteId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const updated = await res.json();
    setNotes((prev) => prev.map((n) => (n.id === updated.id ? updated : n)));
    if (patch.folderId !== undefined) loadFolders();
  }

  async function deleteNote() {
    if (!selectedNoteId) return;
    await fetch(`/api/notes/${selectedNoteId}`, { method: "DELETE" });
    setSelectedNoteId(null);
    loadNotes();
    loadFolders();
  }

  async function reviewCard(id: string, grade: number) {
    await fetch(`/api/flashcards/${id}/review`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ grade })
    });
  }

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-ink-900">
        <div className="flex items-center gap-2 text-ink-300 font-mono text-sm">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          loading notebook...
        </div>
      </div>
    );
  }

  return (
    <main className="h-screen w-screen flex bg-ink-900 overflow-hidden">
      <Sidebar
        folders={folders}
        selectedFolderId={selectedFolderId}
        onSelectFolder={(id) => {
          setSelectedFolderId(id);
          setView("notes");
        }}
        onCreateFolder={createFolder}
        view={view}
        onChangeView={setView}
        dueCount={dueCards.length}
      />

      {view === "review" ? (
        <FlashcardReview
          cards={dueCards}
          onReview={async (id, grade) => {
            await reviewCard(id, grade);
            setDueCards((prev) => prev.filter((c) => c.id !== id));
          }}
        />
      ) : (
        <>
          <NoteList
            notes={notes}
            selectedId={selectedNoteId}
            onSelect={setSelectedNoteId}
            onCreate={createNote}
            query={query}
            onQueryChange={setQuery}
          />
          {selectedNote ? (
            <NoteEditor
              key={selectedNote.id}
              note={selectedNote}
              folders={folders}
              onChange={updateNote}
              onDelete={deleteNote}
              onFlashcardsGenerated={loadDueCards}
            />
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
              <FileText size={28} className="text-ink-300 mb-3 opacity-50" />
              <h2 className="font-display text-lg font-bold text-ink-50">
                Select a note, or start a new one
              </h2>
              <p className="text-ink-300 text-sm mt-2 max-w-sm font-body">
                Everything you write here is searchable, taggable, and can be turned
                into a summary or a flashcard deck.
              </p>
            </div>
          )}
        </>
      )}

      <AIPanel noteId={view === "notes" ? selectedNoteId : null} />
    </main>
  );
}
