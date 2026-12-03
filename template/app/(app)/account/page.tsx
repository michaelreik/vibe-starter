import { createClient } from "@/lib/supabase/server";
import { AccountForm } from "@/components/account-form";

export default async function AccountPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, email")
    .eq("id", user!.id)
    .single();

  return (
    <div className="w-full max-w-xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Account
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage the profile attached to your signed-in user.
        </p>
      </div>
      <AccountForm
        email={profile?.email ?? user?.email ?? ""}
        initialFullName={profile?.full_name ?? ""}
      />
    </div>
  );
}
