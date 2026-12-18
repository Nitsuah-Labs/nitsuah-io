/**
 * @jest-environment jsdom
 */
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import { CryptoTagFilter } from "../CryptoTagFilter";

const defaultProps = {
  selectedTags: ["NFT", "Polygon"],
  availableTags: ["NFT", "Polygon", "Ethereum", "DAO", "buildspace"],
  onToggleTag: jest.fn(),
  onClearAll: jest.fn(),
};

describe("CryptoTagFilter", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders available tags as buttons", () => {
    render(<CryptoTagFilter {...defaultProps} />);
    expect(screen.getByRole("button", { name: "NFT" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Polygon" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Ethereum" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "DAO" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "buildspace" }),
    ).toBeInTheDocument();
  });

  it("renders Clear All button when tags are selected", () => {
    render(<CryptoTagFilter {...defaultProps} />);
    expect(
      screen.getByRole("button", { name: "Clear All (2)" }),
    ).toBeInTheDocument();
  });

  it("does not render Clear All button when no tags selected", () => {
    render(
      <CryptoTagFilter
        {...defaultProps}
        selectedTags={[]}
        availableTags={defaultProps.availableTags}
      />,
    );
    expect(
      screen.queryByRole("button", { name: /Clear All/ }),
    ).not.toBeInTheDocument();
  });

  it("calls onToggleTag with correct tag when tag button clicked", () => {
    render(<CryptoTagFilter {...defaultProps} />);
    fireEvent.click(screen.getByRole("button", { name: "Ethereum" }));
    expect(defaultProps.onToggleTag).toHaveBeenCalledWith("Ethereum");
  });

  it("calls onToggleTag for each selected tag when Clear All clicked (default behavior)", () => {
    const { onClearAll, ...propsWithoutClearAll } = defaultProps;
    render(<CryptoTagFilter {...propsWithoutClearAll} />);
    fireEvent.click(screen.getByRole("button", { name: "Clear All (2)" }));
    expect(propsWithoutClearAll.onToggleTag).toHaveBeenCalledTimes(2);
    expect(propsWithoutClearAll.onToggleTag).toHaveBeenCalledWith("NFT");
    expect(propsWithoutClearAll.onToggleTag).toHaveBeenCalledWith("Polygon");
  });

  it("calls onClearAll when provided and Clear All clicked", () => {
    render(<CryptoTagFilter {...defaultProps} />);
    fireEvent.click(screen.getByRole("button", { name: "Clear All (2)" }));
    expect(defaultProps.onClearAll).toHaveBeenCalledTimes(1);
    expect(defaultProps.onToggleTag).not.toHaveBeenCalled();
  });

  it("applies selected styling to selected tags", () => {
    render(<CryptoTagFilter {...defaultProps} />);
    const nftButton = screen.getByRole("button", { name: "NFT" });
    const ethereumButton = screen.getByRole("button", { name: "Ethereum" });

    expect(nftButton).toHaveStyle("background: rgba(249, 115, 22, 0.2)");
    expect(ethereumButton).toHaveStyle("background: transparent");
  });

  it("shows correct count in Clear All button", () => {
    const { rerender } = render(
      <CryptoTagFilter
        {...defaultProps}
        selectedTags={["NFT"]}
        availableTags={defaultProps.availableTags}
      />,
    );
    expect(
      screen.getByRole("button", { name: "Clear All (1)" }),
    ).toBeInTheDocument();

    rerender(
      <CryptoTagFilter
        {...defaultProps}
        selectedTags={["NFT", "Polygon", "Ethereum"]}
        availableTags={defaultProps.availableTags}
      />,
    );
    expect(
      screen.getByRole("button", { name: "Clear All (3)" }),
    ).toBeInTheDocument();
  });
});
