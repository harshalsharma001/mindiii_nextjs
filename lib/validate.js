import Ajv from "ajv";
import addFormats from "ajv-formats";
import ajvErrors from "ajv-errors";

const ajv = new Ajv({
  allErrors: true,
  strict: false,
  $data: true,
  coerceTypes: true,
});

addFormats(ajv);
ajvErrors(ajv);

export function validateData(schema, data) {
  const validate = ajv.compile(schema);

  // Remove empty fields like Node.js middleware did
  Object.keys(data).forEach((key) => {
    if (data[key] === "") delete data[key];
  });

  const valid = validate(data);

  if (!valid) {
    // Grab first validation error with custom errorMessage support
    const error = validate.errors[0];
    return {
      valid: false,
      message: error.message || "Invalid data",
    };
  }
  return { valid: true };
}
