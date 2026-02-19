export const contactSchema = {
  type: "object",
  required: ["name", "email", "phone", "message"],
  properties: {
    name: {
      type: "string",
      minLength: 3,
      maxLength: 20,
      errorMessage: {
        type: "Name must be text",
        minLength: "Name must be at least 3 characters",
        maxLength: "Name must be under 20 characters",
      },
    },
    email: {
      type: "string",
      format: "email",
      errorMessage: {
        format: "Please enter a valid email",
      },
    },
    phone: {
      type: "string",
      // minLength: 5,
      // maxLength: 15,
      errorMessage: {
        type: "Phone must be a string",
        // minLength: "Phone must be at least 5 digits",
        // maxLength: "Phone must be under 15 characters",
      },
    },
    message: {
      type: "string",
      minLength: 20,
      errorMessage: {
        minLength: "Message must be at least 20 characters",
      },
    },
  },
  additionalProperties: false,
  errorMessage: {
    required: {
      name: "Name is required",
      email: "Email is required",
      phone: "Phone is required",
      message: "Message is required",
    },
  },
};
