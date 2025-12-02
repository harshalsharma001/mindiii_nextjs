"use strict";

export const sanitizeHtmlTags = () => ({
  validate: (value: string) =>
    !/<(\/)?[a-z][\s\S]*>/i.test(value) || "HTML tags are not allowed.",
});

// ✅ Form values type
export type ContactFormValues = {
  fullname: string;
  email: string;
  phone?: string;
  message: string;
};

export const ValidationSchema = {
  fullname: {
    required: "Please enter name",
    maxLength: {
      value: 20,
      message: "Name cannot exceed 20 characters",
    },
    minLength: {
      value: 3,
      message: "Name must be at least 3 characters",
    },
  },

  email: {
    required: "Please enter email",
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
      message: "Please enter valid email",
    },
    // maxLength: {
    //   value: 150,
    //   message: "Email cannot exceed 150 characters",
    // },
  },

  message: {
    required: "Please enter message",
    minLength: {
      value: 20,
      message: "Message must be at least 20 characters",
    },
  },
};

// 👉 default export (what you're importing)
export default ValidationSchema;
