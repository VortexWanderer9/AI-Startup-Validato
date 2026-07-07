"use client";

import { Loader2, LogIn } from "lucide-react";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function AuthForm() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function submit() {
    setIsLoading(true);
    setMessage("");

    if (mode === "register") {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({ error: "Unable to create account." }));
        setMessage(typeof payload.error === "string" ? payload.error : "Please check your registration details.");
        setIsLoading(false);
        return;
      }
    }

    const result = await signIn("credentials", {
      email,
      password,
      redirect: true,
      callbackUrl: "/dashboard"
    });

    if (result?.error) {
      setMessage("Invalid email or password.");
    }

    setIsLoading(false);
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>{mode === "login" ? "Sign in" : "Create account"}</CardTitle>
        <CardDescription>Save history, favorites, and shareable reports with local authentication.</CardDescription>
      </CardHeader>
      <div className="space-y-4">
        {mode === "register" ? (
          <Input type="text" placeholder="Founder name" value={name} onChange={(e) => setName(e.target.value)} />
        ) : null}
        <Input type="email" placeholder="founder@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button className="w-full" onClick={submit} disabled={!email || !password || isLoading}>
          {isLoading ? <Loader2 className="size-4 animate-spin" /> : <LogIn className="size-4" />}
          {mode === "login" ? "Sign in" : "Register"}
        </Button>
        <Button
          type="button"
          className="w-full"
          variant="ghost"
          onClick={() => {
            setMode((current) => (current === "login" ? "register" : "login"));
            setMessage("");
          }}
        >
          {mode === "login" ? "Create an account" : "Use an existing account"}
        </Button>
        {message ? <p className="text-sm text-muted-foreground">{message}</p> : null}
      </div>
    </Card>
  );
}
