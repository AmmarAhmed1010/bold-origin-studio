"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { services, studio } from "@/lib/content";

export function InquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "email" | "error">("idle");
  const [message, setMessage] = useState("");
  const [emailLink, setEmailLink] = useState(`mailto:${studio.email}`);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const body = ["Name", "Email", "Company", "Service", "Budget", "Project details"]
      .map((label) => `${label}: ${data[label] || "—"}`).join("\n");
    setEmailLink(`mailto:${studio.email}?subject=${encodeURIComponent("Project inquiry from " + data.Name)}&body=${encodeURIComponent(body)}`);
    setStatus("sending");
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Your inquiry could not be sent.");
      if (result.emailFallback) {
        setStatus("email");
      } else {
        setStatus("sent");
        form.reset();
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Your inquiry could not be sent.");
      setStatus("error");
    }
  }

  return <form className="inquiry-form" onSubmit={submit}>
    <div className="form-grid">
      <label>Name <span>*</span><input name="Name" autoComplete="name" required maxLength={120} /></label>
      <label>Email <span>*</span><input name="Email" type="email" autoComplete="email" required maxLength={254} /></label>
      <label>Company<input name="Company" autoComplete="organization" maxLength={160} /></label>
      <label>Service <span>*</span><select name="Service" defaultValue="" required>
        <option value="" disabled>Select a service</option>
        {services.map(({ title }) => <option key={title}>{title}</option>)}
        <option>Something else</option>
      </select></label>
      <label>Budget <span>*</span><select name="Budget" defaultValue="" required>
        <option value="" disabled>Select a budget</option>
        {["Under $5,000", "$5,000–$10,000", "$10,000–$25,000", "$25,000+", "Not decided yet"].map((budget) => <option key={budget}>{budget}</option>)}
      </select></label>
      <label className="form-wide">Project details <span>*</span><textarea name="Project details" required minLength={10} maxLength={6000} rows={6} placeholder="Tell us about your goals, timeline and what you need." /></label>
      <div className="honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    </div>
    <button className="cta cta--primary" disabled={status === "sending"} type="submit">
      {status === "sending" ? "Preparing inquiry…" : "Send Inquiry"} <ArrowUpRight size={17} aria-hidden="true" />
    </button>
    <div className="form-status" aria-live="polite">
      {status === "sent" && <p>Your inquiry has been sent. We’ll be in touch by email.</p>}
      {status === "email" && <p>Email delivery is not configured here. <a href={emailLink}>Open your prepared email</a> to send your inquiry.</p>}
      {status === "error" && <p role="alert">{message} <a href={emailLink}>Send by email instead</a>.</p>}
    </div>
  </form>;
}
