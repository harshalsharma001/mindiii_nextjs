import { render, screen } from "@testing-library/react";
import CommonLayout from "@/app/appComponents/common/CommonLayout";
import { ROUTES } from "@/utils/constants";

jest.mock("@/app/appComponents/sideBar/SideNav", () => ({
  __esModule: true,
  default: () => <nav>Test SideNav</nav>,
}));

const push = jest.fn();

jest.mock("next/navigation", () => ({
  ...jest.requireActual("next/navigation"),
  useRouter: () => ({
    push,
  }),
}));

describe("Layout navigation", () => {
  it("navigates to contact us page when Get Quote is clicked", () => {
    render(
      <CommonLayout>
        <div>Test Page content</div>
      </CommonLayout>
    );

    const getQuoteLink = screen.getByRole("link", {
      name: /get a quote/i,
    });

    // fireEvent.click(getQuoteLink);

    expect(getQuoteLink).toBeInTheDocument();
    expect(getQuoteLink).toHaveAttribute("href", ROUTES.CONTACT_US);
  });
});
