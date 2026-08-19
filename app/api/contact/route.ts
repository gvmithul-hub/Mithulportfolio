import { NextResponse } from "next/server";
import { Resend } from "resend";

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[char] || char
  );
}

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    // Validate form fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Please complete all fields." },
        { status: 400 }
      );
    }

    // Read configuration from environment variables
    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.CONTACT_EMAIL;
    const sender = process.env.FROM_EMAIL || "onboarding@resend.dev";

    // Check Resend API key
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "RESEND_API_KEY is not configured. Please add it to your environment variables.",
        },
        { status: 500 }
      );
    }

    // Check receiving email
    if (!recipient) {
      return NextResponse.json(
        {
          error:
            "CONTACT_EMAIL is not configured. Please add your receiving email.",
        },
        { status: 500 }
      );
    }

    // Create Resend client
    const resend = new Resend(apiKey);

    // Send email
    const { error } = await resend.emails.send({
      from: sender,
      to: recipient,
      replyTo: email,
      subject: `Portfolio message from ${name}`,
      html: `
        <h2>New message from your portfolio</h2>

        <p>
          <strong>Name:</strong>
          ${escapeHtml(name)}
        </p>

        <p>
          <strong>Email:</strong>
          ${escapeHtml(email)}
        </p>

        <p>
          <strong>Message:</strong>
        </p>

        <p>
          ${escapeHtml(message).replace(/\n/g, "<br>")}
        </p>
      `,
    });

    // Handle Resend error
    if (error) {
      console.error("Resend error:", error);

      return NextResponse.json(
        {
          error: "Email could not be sent. Please try again later.",
        },
        { status: 500 }
      );
    }

    // Success
    return NextResponse.json({
      success: true,
      message: "Your message has been sent successfully.",
    });
  } catch (error) {
    console.error("Contact form error:", error);

    return NextResponse.json(
      {
        error: "Unable to send the message right now.",
      },
      { status: 500 }
    );
  }
}