import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const data = await request.json().catch(() => null);

  if (!data) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { name, email, service, message } = data as {
    name?: string;
    email?: string;
    service?: string;
    message?: string;
  };

  if (!name || !email || !service || !message) {
    return NextResponse.json({ error: "Missing fields" }, { status: 422 });
  }

  // TODO: Connect this handler to Formspree, Resend, or your CRM webhook.
  console.info("Contact request received", {
    name,
    email,
    service,
    message,
  });

  return NextResponse.json({ success: true });
}
