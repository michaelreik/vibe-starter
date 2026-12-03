import { createClient } from "@/lib/supabase/server";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const { count: notesCount } = await supabase
    .from("notes")
    .select("id", { count: "exact", head: true });

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Dashboard
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Signed in as {user?.email}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Card size="sm">
          <CardHeader>
            <CardTitle>Notes</CardTitle>
            <CardDescription>Private notes in this workspace.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold tabular-nums">
              {notesCount ?? 0}
            </p>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle>Account</CardTitle>
            <CardDescription>Your authenticated user.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="truncate text-sm font-medium">{user?.email}</p>
          </CardContent>
        </Card>
        <Card size="sm" className="sm:col-span-2 lg:col-span-1">
          <CardHeader>
            <CardTitle>Session</CardTitle>
            <CardDescription>Current auth state.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm font-medium text-primary">Active</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
