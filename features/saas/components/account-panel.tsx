"use client";

import { LogOut, UserRound } from "lucide-react";
import { type FormEvent, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getPlanDefinition } from "@/features/saas/data/plans";
import { SyncStatus } from "@/features/saas/components/sync-status";
import { useAuthStore } from "@/features/saas/stores/auth-store";

function SignInForm() {
  const signIn = useAuthStore((state) => state.signIn);
  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !displayName.trim()) return;
    signIn(email.trim(), displayName.trim());
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="display-name">Display name</Label>
        <Input
          id="display-name"
          value={displayName}
          onChange={(event) => setDisplayName(event.target.value)}
          placeholder="Ada Trader"
          required
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          required
        />
      </div>
      <p className="text-xs text-muted-foreground">
        No password needed — this is a local mock account scaffold for the education platform, ready
        to swap for a real auth provider later.
      </p>
      <Button type="submit" className="self-start">
        Sign in
      </Button>
    </form>
  );
}

function SignedInView() {
  const user = useAuthStore((state) => state.user);
  const updateProfile = useAuthStore((state) => state.updateProfile);
  const signOut = useAuthStore((state) => state.signOut);
  const [displayName, setDisplayName] = useState(user?.displayName ?? "");

  if (!user) return null;
  const plan = getPlanDefinition(user.plan);

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!displayName.trim()) return;
    updateProfile({ displayName: displayName.trim() });
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
          <UserRound className="size-5" aria-hidden="true" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-medium text-foreground">{user.displayName}</span>
          <span className="text-xs text-muted-foreground">{user.email}</span>
        </div>
        <Badge variant="outline" className="ml-auto capitalize">
          {plan.name} plan
        </Badge>
      </div>

      <form onSubmit={handleSave} className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:gap-3">
        <div className="flex flex-1 flex-col gap-1.5">
          <Label htmlFor="edit-display-name">Display name</Label>
          <Input
            id="edit-display-name"
            value={displayName}
            onChange={(event) => setDisplayName(event.target.value)}
          />
        </div>
        <Button type="submit" variant="outline" size="sm">
          Save
        </Button>
      </form>

      <SyncStatus />

      <Button type="button" variant="ghost" size="sm" onClick={signOut} className="self-start gap-1.5">
        <LogOut className="size-4" aria-hidden="true" />
        Sign out
      </Button>
    </div>
  );
}

/** Sign-in form or signed-in profile view, depending on `useAuthStore`. */
export function AccountPanel() {
  const user = useAuthStore((state) => state.user);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Account</CardTitle>
        <CardDescription>
          {user
            ? "Manage your profile and cloud sync for this device."
            : "Sign in to track progress across devices and unlock paid plans."}
        </CardDescription>
      </CardHeader>
      <CardContent>{user ? <SignedInView /> : <SignInForm />}</CardContent>
    </Card>
  );
}
