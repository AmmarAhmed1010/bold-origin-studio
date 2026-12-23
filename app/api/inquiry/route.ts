import { NextResponse } from "next/server";
import { services, studio } from "@/lib/content";

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    const body = await request.text();
    if (body.length > 12000) return NextResponse.json({ error: "Inquiry is too long." }, { status: 413 });
    data = JSON.parse(body);
    if (!data || typeof data !== "object") throw new Error("Invalid body");
  } catch {
    return NextResponse.json({ error: "Invalid inquiry." }, { status: 400 });
  }

  const fields = ["Name", "Email", "Company", "Service", "Budget", "Project details"];
  const values = Object.fromEntries(fields.map((field) => [field, typeof data[field] === "string" ? (data[field] as string).trim() : ""]));
  if (data.website) return NextResponse.json({ error: "Invalid inquiry." }, { status: 400 });
  if (!values.Name || values.Name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.Email) ||
      values.Email.length > 254 || values.Company.length > 160 ||
      ![...services.map(({ title }) => title), "Something else"].includes(values.Service) ||
      !["Under $5,000", "$5,000–$10,000", "$10,000–$25,000", "$25,000+", "Not decided yet"].includes(values.Budget) ||
      values["Project details"].length < 10 || values["Project details"].length > 6000) {
    return NextResponse.json({ error: "Check the required fields and email address." }, { status: 400 });
  }

  if (!process.env.RESEND_API_KEY || !process.env.INQUIRY_FROM_EMAIL) {
    return NextResponse.json({ emailFallback: true });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.INQUIRY_FROM_EMAIL,
        to: [studio.email],
        reply_to: values.Email,
        subject: "Bold Origin project inquiry",
        text: fields.map((field) => `${field}: ${values[field]}`).join("\n\n"),
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error("Email provider failed");
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Email delivery is temporarily unavailable." }, { status: 502 });
  }
}
