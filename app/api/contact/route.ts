import { NextResponse } from "next/server";

interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validatePayload(body: unknown): {
  data?: ContactPayload;
  error?: string;
} {
  if (!body || typeof body !== "object") {
    return { error: "Invalid request payload." };
  }

  const record = body as Record<string, unknown>;
  const name = typeof record.name === "string" ? record.name.trim() : "";
  const email = typeof record.email === "string" ? record.email.trim() : "";
  const subject =
    typeof record.subject === "string" ? record.subject.trim() : "";
  const message =
    typeof record.message === "string" ? record.message.trim() : "";

  if (name.length < 2) {
    return { error: "Please enter your name (at least 2 characters)." };
  }
  if (!EMAIL_REGEX.test(email)) {
    return { error: "Please enter a valid email address." };
  }
  if (subject.length < 2) {
    return { error: "Please enter a subject or project type." };
  }
  if (message.length < 10) {
    return { error: "Please tell me a bit more (at least 10 characters)." };
  }

  return { data: { name, email, subject, message } };
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Malformed JSON request body." },
      { status: 400 }
    );
  }

  const { data, error } = validatePayload(rawBody);
  if (error || !data) {
    return NextResponse.json(
      { ok: false, error: error ?? "Invalid form fields." },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "hello@cheforess.com";

  if (resendApiKey) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.CONTACT_FROM_EMAIL ||
            "Portfolio Contact <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: data.email,
          subject: `[Portfolio] ${data.subject}`,
          text: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: "Unable to deliver your message right now. Please try emailing directly.",
          },
          { status: 502 }
        );
      }
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error: "Network error while sending message. Please try again.",
        },
        { status: 502 }
      );
    }
  } else {
    // Development / unconfigured mail provider fallback: log validated payload on server
    console.info("[Contact API] Received message:", {
      name: data.name,
      email: data.email,
      subject: data.subject,
      receivedAt: new Date().toISOString(),
    });
  }

  return NextResponse.json(
    {
      ok: true,
      message: "Message sent! I will get back to you soon.",
    },
    { status: 200 }
  );
}
