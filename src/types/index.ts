export interface FolderT {
  id: string;
  name: string;
  color: string;
  _count?: { notes: number };
}

export interface TagT {
  id: string;
  name: string;
}

export interface NoteT {
  id: string;
  title: string;
  content: string;
  summary: string | null;
  folderId: string | null;
  folder?: FolderT | null;
  tags: TagT[];
  createdAt: string;
  updatedAt: string;
  _count?: { flashcards: number };
}

export interface FlashcardT {
  id: string;
  noteId: string;
  front: string;
  back: string;
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  dueDate: string;
  lastReviewed: string | null;
  note?: { title: string };
}
