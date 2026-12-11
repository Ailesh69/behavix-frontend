"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { AuthShell, Field } from "@/components/Auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function Register() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await axios.post(`${API_URL}/auth/register`, { name, email, password });
      router.push("/login");
    } catch (err) {
      const anyErr = err as { response?: { data?: { detail?: unknown } } };
      const detail = anyErr.response?.data?.detail;
      setError(
        Array.isArray(detail)
          ? "Check your details and try again."
          : typeof detail === "string"
            ? detail
            : "Registration failed. Try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      title="Create your workspace"
      subtitle="Free, no card. You will get an API key on the next screen."
      switchText="Already have an account?"
      switchHref="/login"
      switchLink="Log in"
    >
      <form onSubmit={handleRegister} className="space-y-5">
        <Field
          id="company"
          label="Company name"
          type="text"
          autoComplete="organization"
          required
          value={name}
          onChange={setName}
          placeholder="Acme Inc."
        />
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
          autoComplete="new-password"
          required
          value={password}
          onChange={setPassword}
          placeholder="At least 8 characters"
          helper="At least 8 characters, with one number and one special character."
        />

        {error && (
          <p role="alert" className="text-sm text-signal-negative">
            {error}
          </p>
        )}

        <button type="submit" disabled={loading} className="btn-primary w-full !py-[14px]">
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>
    </AuthShell>
  );
}
