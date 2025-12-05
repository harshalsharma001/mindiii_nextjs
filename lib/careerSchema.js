export const careerSchema = {
  type: "object",
  required: [
    "name",
    "email",
    "qualification",
    "experience",
    "description",
    "resume",
  ],

  properties: {
    name: {
      type: "string",
      minLength: 3,
      maxLength: 30,
      errorMessage: {
        minLength: "Name must be at least 3 characters",
        maxLength: "Name must be under 30 characters",
      },
    },

    email: {
      type: "string",
      format: "email",
      errorMessage: {
        format: "Please enter a valid email address",
      },
    },

    qualification: {
      type: "string",
      minLength: 2,
      errorMessage: {
        minLength: "Qualification must be at least 2 characters",
      },
    },

    experience: {
      type: "string",
      minLength: 1,
      errorMessage: {
        minLength: "Experience is required",
      },
    },

    description: {
      type: "string",
      minLength: 20,
      errorMessage: {
        minLength: "Description must be at least 20 characters",
      },
    },

    resume: {
      type: "string", // base64 string or file name
      errorMessage: {
        type: "Resume file is required",
      },
    },
  },

  additionalProperties: false,

  errorMessage: {
    required: {
      name: "Name is required",
      email: "Email is required",
      qualification: "Qualification is required",
      experience: "Experience is required",
      description: "Description is required",
      resume: "Resume is required",
    },
  },
};
