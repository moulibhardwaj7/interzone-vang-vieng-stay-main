import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { signInOwner } from "@/lib/ownerAuth";

export const Route = createFileRoute("/owner/login")({
  component: OwnerLogin,
});

function OwnerLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await signInOwner(email.trim(), password);
      await navigate({ to: "/owner" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto max-w-md px-4 py-20">
      <h1 className="font-serif text-3xl">Owner Sign In</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Manage Interzone bookings, nightly rates, and room availability.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4 rounded-2xl border border-border p-6">
        <div>
          <label className="block text-sm font-medium" htmlFor="owner-email">Email</label>
          <input
            id="owner-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium" htmlFor="owner-password">Password</label>
          <input
            id="owner-password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-foreground px-4 py-2.5 text-sm font-medium text-background disabled:opacity-50"
        >
          {loading ? "Signing in..." : "Sign in to Dashboard"}
        </button>
      </form>
    </section>
  );
}
