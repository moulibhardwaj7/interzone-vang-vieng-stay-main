import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/lib/supabase";

export function RequestForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      request_type: String(formData.get("requestType") || "tour"),
      details: String(formData.get("details") || "").trim(),
    };

    const { error } = await supabase.from("tour_requests").insert([payload]);

    if (error) {
      setErrorMessage(error.message || "Something went wrong. Please try again.");
      setStatus("error");
      return;
    }

    form.reset();
    setStatus("success");
  };

  if (status === "success") {
    return (
      <section className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="rounded-2xl bg-green-50 p-8 text-green-800 shadow-sm border border-green-200">
          <h2 className="font-serif text-3xl">Request Sent Successfully!</h2>
          <p className="mt-4">Thank you! Kai will receive your request shortly and get back to you via email or WhatsApp.</p>
          <Button variant="outline" className="mt-6" onClick={() => setStatus("idle")}>
            Send another request
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10">
        <h2 className="font-serif text-3xl text-center">Request a Tour or Pickup</h2>
        <p className="mt-2 text-center text-muted-foreground">Fill out this form and we will get back to you to confirm your booking.</p>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-6">
          <div className="grid gap-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" name="name" required placeholder="John Doe" />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" name="email" type="email" required placeholder="john@example.com" />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="phone">WhatsApp / Phone Number</Label>
            <Input id="phone" name="phone" required placeholder="+856 20 12345678" />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="requestType">What do you need?</Label>
            <select id="requestType" name="requestType" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <option value="tour">Tour Package</option>
              <option value="pickup">Pickup / Transfer</option>
              <option value="both">Both Tour and Pickup</option>
            </select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="details">Tour or Pickup Details (Dates, Times, Flight Number, etc.)</Label>
            <textarea
              id="details"
              name="details"
              required
              rows={4}
              className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              placeholder="E.g., I want to book the Zipline tour for 2 people on Dec 15th, and pick us up from Vang Vieng Railway Station at 9 AM."
            />
          </div>

          {status === "error" && (
            <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {errorMessage}
            </p>
          )}

          <Button type="submit" variant="gold" size="lg" className="w-full font-semibold" disabled={status === "submitting"}>
            {status === "submitting" ? "Sending..." : "Submit Request"}
          </Button>
        </form>
      </div>
    </section>
  );
}