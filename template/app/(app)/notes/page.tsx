import Link from "next/link";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const dateFormatter = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
});

export default async function NotesPage() {
  const supabase = await createClient();
  const { data: notes } = await supabase
    .from("notes")
    .select("id, title, body, updated_at")
    .order("updated_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Notes
          </h1>
          <p className="text-sm text-muted-foreground">
            {notes?.length
              ? `${notes.length} saved ${notes.length === 1 ? "note" : "notes"}`
              : "No notes saved yet"}
          </p>
        </div>
        <Link
          href="/notes/new"
          className={cn(buttonVariants(), "w-full sm:w-auto")}
        >
          <Plus data-icon="inline-start" className="size-4" />
          New note
        </Link>
      </div>
      {!notes || notes.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>No notes yet</CardTitle>
            <CardDescription>
              Create your first note when you are ready.
            </CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {notes.map((n) => (
            <li key={n.id}>
              <Card className="h-full transition-colors hover:ring-foreground/20">
                <CardHeader>
                  <CardTitle className="line-clamp-1">
                    <Link
                      href={`/notes/${n.id}`}
                      className="rounded-sm outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      {n.title}
                    </Link>
                  </CardTitle>
                  <CardDescription>
                    Updated {dateFormatter.format(new Date(n.updated_at))}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="line-clamp-3 text-sm text-muted-foreground">
                    {n.body}
                  </p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
