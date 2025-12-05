import nodemailer from "nodemailer";
import { validateData } from "@/lib/validate";
import { careerSchema } from "@/lib/careerSchema";

export async function POST(req) {
  try {
    const form = await req.formData();

    // Extract fields
    const data = {
      name: form.get("name"),
      email: form.get("email"),
      qualification: form.get("qualification"),
      experience: form.get("experience"),
      description: form.get("description"),
      resume: form.get("resume")?.name || "", // file name used in AJV
    };

    // File object for sending
    const resumeFile = form.get("resume");

    // Validation
    const result = validateData(careerSchema, data);

    if (!result.valid) {
      return Response.json(
        { code: 104, message: result.message },
        { status: 400 }
      );
    }

    if (!resumeFile) {
      return Response.json(
        { code: 104, message: "Resume file is required" },
        { status: 400 }
      );
    }

    // Convert PDF/DOC to buffer
    const resumeBuffer = Buffer.from(await resumeFile.arrayBuffer());

    // Nodemailer transport
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_FROM,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Send Email
    await transporter.sendMail({
      from: `"MindIII Careers" <${process.env.EMAIL_FROM}>`,
      to: process.env.RECEIVER_EMAIL_FOR_CAREER,
      subject: "New Career Application",
      html: `
        <h2>Career Submission Details</h2>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Qualification:</strong> ${data.qualification}</p>
        <p><strong>Experience:</strong> ${data.experience}</p>
        <p><strong>Description:</strong><br/>${data.description}</p>
      `,
      attachments: [
        {
          filename: resumeFile.name,
          content: resumeBuffer,
          contentType: resumeFile.type,
        },
      ],
    });

    return Response.json(
      { code: 200, message: "Application submitted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Career API Error:", error);

    return Response.json(
      { code: 500, message: "Internal server error" },
      { status: 500 }
    );
  }
}

// 404 for unsupported HTTP methods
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
