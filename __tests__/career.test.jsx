import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Career from "@/app/career/page"; // adjust path if needed
import { careerFormData } from "@/__mocks__/formData";
// Sonner notifications mocked below so tests can assert calls
const { toast } = require("sonner");

// jest.mock("framer-motion", () => {
//   const React = require("react");
//   // Filter out motion-specific and non-standard DOM props before
//   // rendering plain elements to avoid React warnings in tests.
//   const filterProps = (props) => {
//     const {
//       animate,
//       initial,
//       variants,
//       transition,
//       whileInView,
//       whileHover,
//       whileTap,
//       viewport,
//       fetchpriority,
//       fetchPriority,
//       priority,
//       ...htmlProps
//     } = props || {};
//     return htmlProps;
//   };

//   const createMock =
//     (tag) =>
//     ({ children, ...props }) =>
//       React.createElement(tag, filterProps(props), children);

//   return {
//     __esModule: true,
//     motion: {
//       div: createMock("div"),
//       form: createMock("form"),
//       button: createMock("button"),
//       img: createMock("img"),
//       h1: createMock("h1"),
//       h2: createMock("h2"),
//       p: createMock("p"),
//       span: createMock("span"),
//     },
//     useInView: () => true,
//     useScroll: () => ({ scrollY: { onChange: jest.fn() } }),
//     useTransform: () => 0,
//   };
// });

// Mock sonner (Toaster + toast helpers) so tests can spy on toasts
jest.mock("sonner", () => ({
  Toaster: () => null,
  toast: Object.assign(jest.fn(), {
    error: jest.fn(),
    custom: jest.fn(),
    dismiss: jest.fn(),
  }),
}));

// Mock next/image to avoid React warnings about unknown image props
// jest.mock("next/image", () => {
//   const React = require("react");
//   return {
//     __esModule: true,
//     default: (props) => {
//       // strip next/image-specific props that shouldn't end up on <img>
//       const {
//         priority,
//         fetchpriority,
//         fetchPriority,
//         placeholder,
//         blurDataURL,
//         ...rest
//       } = props || {};
//       return React.createElement("img", rest);
//     },
//   };
// });

describe("Career Form", () => {
  beforeEach(() => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({ message: "Application submitted successfully" }),
      })
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("submits the form successfully and shows success toast", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        message: "Application submitted successfully",
      }),
    });

    render(<Career />);

    fireEvent.change(screen.getByPlaceholderText("Your full name"), {
      target: { value: careerFormData.name },
    });

    fireEvent.change(screen.getByPlaceholderText("you@company.com"), {
      target: { value: careerFormData.email },
    });

    fireEvent.change(screen.getByPlaceholderText("e.g. B.Tech / MCA"), {
      target: { value: careerFormData.degree },
    });

    fireEvent.change(screen.getByPlaceholderText("e.g. 3"), {
      target: { value: careerFormData.yearsOfExperience },
    });

    fireEvent.change(
      screen.getByPlaceholderText("Briefly describe your experience and goals"),
      {
        // must satisfy minLength 20
        target: { value: careerFormData.experience },
      }
    );

    const file = new File(["resume"], "resume.pdf", {
      type: "application/pdf",
    });

    // label contains both a hidden input and the file input; pick the file input
    const labeled = screen.getAllByLabelText(/Upload resume/i);
    const fileInput = labeled.find(
      (el) => el.tagName.toLowerCase() === "input" && el.type === "file"
    );
    if (!fileInput) throw new Error("file input not found");
    fireEvent.change(fileInput, {
      target: { files: [file] },
    });

    fireEvent.click(
      screen.getByRole("button", { name: /Submit Application/i })
    );

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledTimes(1);
    });

    await waitFor(() => {
      expect(toast.custom).toHaveBeenCalledTimes(1);
    });
  });

  it("shows error toast when resume is missing", async () => {
    render(<Career />);

    fireEvent.click(
      screen.getByRole("button", { name: /Submit Application/i })
    );

    // The form uses react-hook-form validation; when resume is missing
    // the validation message should be shown instead of calling onSubmit.
    await waitFor(() => {
      expect(screen.getByText(/Resume is required/i)).toBeInTheDocument();
    });
  });
});
