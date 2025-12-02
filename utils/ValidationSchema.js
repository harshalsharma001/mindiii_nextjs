"use strict";

export const sanitizeHtmlTags = () => ({
  validate: (value) =>
    !/<(\/)?[a-z][\s\S]*>/i.test(value) || "HTML tags are not allowed.",
});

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
    maxLength: {
      value: 150,
      message: "Email cannot exceed 150 characters",
    },
  },

  message: {
    required: "Please enter message",

    maxLength: {
      value: 150,
      message: "Message cannot exceed 150 characters",
    },
  },
};

// default export
export default ValidationSchema;
