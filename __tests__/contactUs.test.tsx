import React from "react";
import ContactForm from "@/app/appComponents/contact-us/ContactUs";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { toast } from "sonner";
import { contactUsData } from "@/__mocks__/formData";

// Mock the dependencies
jest.mock("sonner", () => ({
  Toaster: () => null,
  toast: Object.assign(jest.fn(), {
    success: jest.fn(),
    error: jest.fn(),
    custom: jest.fn(),
  }),
}));

// jest.mock("../app/appComponents/animated/MotionReveal", () => {
//   return function MockMotionReveal({
//     children,
//   }: {
//     children: React.ReactNode;
//   }) {
//     return <>{children}</>;
//   };
// });

// jest.mock("framer-motion", () => ({
//   motion: {
//     div: ({
//       children,
//       ...props
//     }: {
//       children: React.ReactNode;
//       [key: string]: any;
//     }) => {
//       // Filter out motion-specific props
//       const {
//         animate,
//         initial,
//         variants,
//         transition,
//         whileInView,
//         whileHover,
//         whileTap,
//         ...htmlProps
//       } = props;
//       return <div {...htmlProps}>{children}</div>;
//     },
//     form: ({
//       children,
//       ...props
//     }: {
//       children: React.ReactNode;
//       [key: string]: any;
//     }) => {
//       // Filter out motion-specific props
//       const {
//         animate,
//         initial,
//         variants,
//         transition,
//         whileInView,
//         whileHover,
//         whileTap,
//         ...htmlProps
//       } = props;
//       return <form {...htmlProps}>{children}</form>;
//     },
//     button: ({
//       children,
//       ...props
//     }: {
//       children: React.ReactNode;
//       [key: string]: any;
//     }) => {
//       // Filter out motion-specific props
//       const {
//         animate,
//         initial,
//         variants,
//         transition,
//         whileInView,
//         whileHover,
//         whileTap,
//         ...htmlProps
//       } = props;
//       return <button {...htmlProps}>{children}</button>;
//     },
//     span: ({
//       children,
//       ...props
//     }: {
//       children: React.ReactNode;
//       [key: string]: any;
//     }) => {
//       // Filter out motion-specific props
//       const {
//         animate,
//         initial,
//         variants,
//         transition,
//         whileInView,
//         whileHover,
//         whileTap,
//         ...htmlProps
//       } = props;
//       return <span {...htmlProps}>{children}</span>;
//     },
//   },
// }));

jest.mock("react-phone-input-2", () => {
  return ({
    value,
    onChange,
  }: {
    value: string;
    onChange: (value: string, data: any) => void;
  }) => (
    <input
      data-testid="phone-input"
      value={value}
      onChange={(e) => onChange(e.target.value, { dialCode: "91" })}
    />
  );
});

// jest.mock("next/image", () => ({
//   __esModule: true,
//   default: (props: any) => {
//     // eslint-disable-next-line jsx-a11y/alt-text
//     return <img {...props} />;
//   },
// }));

describe("ContactForm", () => {
  beforeEach(() => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ message: "Message received" }),
      } as Response)
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("submits the form successfully and shows success toast", async () => {
    render(<ContactForm />);

    // Fill in the form fields with correct labels
    const nameInput = screen.getByLabelText(/your name/i);
    const emailInput = screen.getByLabelText(/email address/i);
    const messageInput = screen.getByLabelText(/your message/i);

    fireEvent.change(nameInput, {
      target: { value: contactUsData.name },
    });

    fireEvent.change(emailInput, {
      target: { value: contactUsData.email },
    });

    // Message must be at least 20 characters
    fireEvent.change(messageInput, {
      target: { value: contactUsData.message },
    });

    // Set phone number
    const phoneInput = screen.getByTestId("phone-input") as HTMLInputElement;
    fireEvent.change(phoneInput, {
      target: { value: contactUsData.phone },
    });

    // Submit the form
    const submitButton = screen.getByRole("button", { name: /send/i });
    fireEvent.click(submitButton);

    // Wait for fetch to be called
    await waitFor(
      () => {
        expect(global.fetch).toHaveBeenCalledTimes(1);
      },
      { timeout: 3000 }
    );

    // Verify fetch was called with correct endpoint
    expect(global.fetch).toHaveBeenCalledWith(
      "/api/contact",
      expect.any(Object)
    );

    // Verify toast.custom was called (success toast)
    await waitFor(
      () => {
        expect(toast.custom).toHaveBeenCalled();
      },
      { timeout: 3000 }
    );

    // Verify success toast was called with a function and duration
    expect(toast.custom).toHaveBeenCalledWith(expect.any(Function), {
      duration: 360000,
    });
  });
});
