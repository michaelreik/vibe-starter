import { createNote } from "@/lib/actions/notes";
import { NoteForm } from "@/components/notes/note-form";

export default function NewNotePage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          New note
        </h1>
        <p className="text-sm text-muted-foreground">
          Draft a note for your workspace.
        </p>
      </div>
      <NoteForm action={createNote} submitLabel="Create" />
    </div>
  );
}
