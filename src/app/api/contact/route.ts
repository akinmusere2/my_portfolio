import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please provide your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  service: z.string().trim().max(80).optional(),
  budget: z.string().trim().max(80).optional(),
  message: z.string().trim().min(10, "Please share a short project brief (10+ characters).").max(3000),
  website: z.string().max(0, "Spam detected.").optional(), // Honeypot field
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || "Invalid inquiry details.";
      return NextResponse.json({ error: firstIssue }, { status: 400 });
    }

    const { name, email, service, budget, message, website } = parsed.data;

    // Silent drop if honeypot tripped
    if (website && website.length > 0) {
      return NextResponse.json({ ok: true, message: "Thank you for reaching out." });
    }

    // Optional Resend integration if RESEND_API_KEY is configured in environment
    const resendKey = process.env.RESEND_API_KEY;
    const contactRecipient = process.env.CONTACT_EMAIL || "akinmusere2@gmail.com";

    if (resendKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio Inquiry <onboarding@resend.dev>",
          to: [contactRecipient],
          reply_to: email,
          subject: `New Inquiry: ${service || "Design Project"} from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\nService: ${service || "N/A"}\nScope: ${budget || "N/A"}\n\nBrief:\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text().catch(() => "");
        console.error("Resend email delivery failed:", resendRes.status, errText);
        return NextResponse.json(
          { error: "Email delivery failed right now. Please email akinmusere2@gmail.com directly." },
          { status: 502 }
        );
      }
    } else if (process.env.NODE_ENV === "production") {
      console.warn("RESEND_API_KEY is not configured; contact inquiry was not emailed.");
    }

    return NextResponse.json({
      ok: true,
      message: `Thank you, ${name}. Your inquiry for ${service || "your project"} has been received — I'll respond within 24 hours.`,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your inquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
