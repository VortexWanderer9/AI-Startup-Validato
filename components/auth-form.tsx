"use client";

import { Loader2, LogIn } from "lucide-react";
import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function AuthForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function signIn() {
    setIsLoading(true);
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`
      }
    });
    setMessage(error ? error.message : "Check your email for the magic link.");
    setIsLoading(false);
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Sign in</CardTitle>
        <CardDescription>Save history, favorites, and shareable reports with Supabase Auth.</CardDescription>
      </CardHeader>
      <div className="space-y-4">
        <Input type="email" placeholder="founder@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Button className="w-full" onClick={signIn} disabled={!email || isLoading}>
          {isLoading ? <Loader2 className="size-4 animate-spin" /> : <LogIn className="size-4" />}
          Send magic link
        </Button>
        {message ? <p className="text-sm text-muted-foreground">{message}</p> : null}
      </div>
    </Card>
  );
}
