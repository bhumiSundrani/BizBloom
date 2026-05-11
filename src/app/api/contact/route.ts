import nodemailer from "nodemailer";
import { NextResponse, type NextRequest } from "next/server";

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

// Initialize email transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body: ContactFormData = await request.json();

    // Validate input
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
    }

    // Send email to BizBloom
    const adminMailOptions = {
      from: process.env.GMAIL_USER,
      to: process.env.CONTACT_EMAIL || "hello@bizbloom.io",
      subject: `New Contact Form Submission from ${body.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #2563eb; margin-bottom: 20px;">New Contact Form Submission</h2>
          
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <p><strong>Name:</strong> ${escapeHtml(body.name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(body.email)}</p>
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap; background: white; padding: 15px; border-radius: 4px;">
              ${escapeHtml(body.message)}
            </p>
          </div>
          
          <p style="color: #666; font-size: 12px;">
            Reply directly to this email or contact them at ${escapeHtml(body.email)}
          </p>
        </div>
      `,
      replyTo: body.email,
    };

    // Send confirmation email to user
    const userMailOptions = {
      from: process.env.GMAIL_USER,
      to: body.email,
      subject: "We received your message - BizBloom",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #2563eb; margin-bottom: 20px;">Thank you for reaching out!</h2>
          
          <p>Hi ${escapeHtml(body.name)},</p>
          
          <p>We've received your message and appreciate your interest in BizBloom. Our team will review your message and get back to you within 24 hours.</p>
          
          <p><strong>Your message details:</strong></p>
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${escapeHtml(body.name)}</p>
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap; background: white; padding: 15px; border-radius: 4px;">
              ${escapeHtml(body.message)}
            </p>
          </div>
          
          <p>In the meantime, feel free to:</p>
          <ul>
            <li>Check out our portfolio at bizbloom.io</li>
            <li>Connect with us on LinkedIn</li>
            <li>Chat with us on WhatsApp for quick inquiries</li>
          </ul>
          
          <p>Best regards,<br/>The BizBloom Team</p>
          
          <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;">
          <p style="color: #666; font-size: 12px;">
            © ${new Date().getFullYear()} BizBloom. All rights reserved.
          </p>
        </div>
      `,
    };

    // Send both emails
    await Promise.all([
      transporter.sendMail(adminMailOptions),
      transporter.sendMail(userMailOptions),
    ]);

    return NextResponse.json(
      {
        success: true,
        message: "Email sent successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Email sending error:", error);

    return NextResponse.json(
      {
        error: "Failed to send email",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

// Helper function to escape HTML
function escapeHtml(text: string): string {
  const map: { [key: string]: string } = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}
