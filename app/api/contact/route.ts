
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, maxLength = 2000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const name = clean(body.name, 120);
    const email = clean(body.email, 254).toLowerCase();
    const company = clean(body.company, 150);
    const projectType = clean(body.projectType, 200);
    const budget = clean(body.budget, 100);
    const timeline = clean(body.timeline, 100);
    const message = clean(body.message, 5000);
    const enquiryType = clean(body.enquiryType, 100) || "Website enquiry";

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Please complete all required fields." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide a little more detail about your enquiry.",
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.SMTP2GO_API_KEY;
    const recipient = process.env.CONTACT_EMAIL || "hello@tezsar.in";
    const sender = process.env.CONTACT_FROM_EMAIL;

    if (!apiKey || !sender) {
      console.error("Contact form email configuration is missing.");

      return NextResponse.json(
        {
          success: false,
          message: "The contact service is temporarily unavailable.",
        },
        { status: 500 }
      );
    }

    const subject = `${enquiryType} — ${name}`;

    const emailContent = [
      "NEW WEBSITE ENQUIRY",
      "====================",
      "",
      `Enquiry type: ${enquiryType}`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company || "Not provided"}`,
      `Project type: ${projectType || "Not specified"}`,
      `Budget: ${budget || "Not specified"}`,
      `Timeline: ${timeline || "Not specified"}`,
      "",
      "MESSAGE",
      "--------------------",
      message,
      "",
      "====================",
      "Received through the TezSar Technology website.",
    ].join("\n");

    const response = await fetch("https://api.smtp2go.com/v3/email/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Smtp2go-Api-Key": apiKey,
      },
      body: JSON.stringify({
        sender,
        to: [recipient],
        subject,
        text_body: emailContent,
        custom_headers: [
          {
            header: "Reply-To",
            value: email,
          },
        ],
      }),
    });

    const result = await response.json();

    if (!response.ok || result?.data?.succeeded !== 1) {
      console.error("SMTP2GO email delivery failed:", result);

      return NextResponse.json(
        {
          success: false,
          message: "We couldn't send your enquiry. Please try again later.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your enquiry has been submitted successfully.",
    });
  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}
