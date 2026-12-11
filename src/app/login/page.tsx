"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { AuthShell, Field } from "@/components/Auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await axios.post(`${API_URL}/auth/login`, {
        email,
        password,
      });
      localStorage.setItem("token", res.data.access_token);
      localStorage.removeItem("demo");
      router.push("/dashboard");
    } catch (err) {
      const anyErr = err as { response?: { data?: { detail?: unknown } } };
      const detail = anyErr.response?.data?.detail;
      setError(
        Array.isArray(detail)
          ? "Check your email and password."
          : typeof detail === "string"
            ? detail
            : "Login failed. Try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      title="Log in"
      subtitle="Your dashboard shows the last 30 days of events."
      switchText="Need an account?"
      switchHref="/register"
      switchLink="Register"
    >
      <form onSubmit={handleLogin} className="space-y-5">
        <Field
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={setEmail}
          placeholder="you@company.com"
        />
        <Field
          id="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={setPassword}
          placeholder="Your password"
        />

        {error && (
          <p role="alert" className="text-sm text-signal-negative">
            {error}
          </p>
        )}

        <button type="submit" disabled={loading} className="btn-primary w-full !py-[14px]">
          {loading ? "Signing in…" : "Log in"}
        </button>
      </form>
    </AuthShell>
  );
}
