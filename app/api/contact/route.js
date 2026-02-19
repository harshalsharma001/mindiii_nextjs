import nodemailer from "nodemailer";
import { validateData } from "@/lib/validate";
import { contactSchema } from "@/lib/contactSchema";

export async function POST(req) {
  try {
    const form = await req.formData();

    const data = {
      name: form.get("name"),
      email: form.get("email"),
      phone: form.get("phone"),
      message: form.get("message"),
    };

    // 🔍 AJV Validation
    const result = validateData(contactSchema, data);

    if (!result.valid) {
      return Response.json(
        {
          code: 104,
          message: result.message,
        },
        { status: 400 }
      );
    }

    // 📩 Nodemailer transport
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_FROM,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"MindIII Contact" <${process.env.EMAIL_FROM}>`,
      to: process.env.RECEIVER_EMAIL_FOR_CONTACT,
      subject: "New Contact Form Submission",
      html: `
        <h2>New Contact Form Details</h2>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Phone:</strong> ${data.phone}</p>
        <p><strong>Message:</strong><br/>${data.message}</p>
      `,
    });

    return Response.json(
      {
        code: 200,
        message: "Email sent successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Email Error:", error);

    return Response.json(
      {
        code: 500,
        message: "Internal server error",
      },
      { status: 500 }
    );
  }
}

// 🔁 404 for unsupported HTTP methods
function notAllowed() {
  return Response.json(
    { code: 404, message: "Route not found" },
    { status: 404 }
  );
}

export const GET = notAllowed;
export const PUT = notAllowed;
export const DELETE = notAllowed;
export const PATCH = notAllowed;
