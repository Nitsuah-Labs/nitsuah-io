/**
 * @jest-environment jsdom
 */
import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import { TagFilter } from "../TagFilter";

const defaultProps = {
  categories: ["Branding", "Design", "Photography"],
  activeCategory: "all" as const,
  onCategoryChange: jest.fn(),
};

describe("TagFilter", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders filter label", () => {
    render(<TagFilter {...defaultProps} />);
    expect(screen.getByText("Filter by Category")).toBeInTheDocument();
  });

  it("renders 'All' button", () => {
    render(<TagFilter {...defaultProps} />);
    expect(screen.getByText("All")).toBeInTheDocument();
  });

  it("renders all category buttons", () => {
    render(<TagFilter {...defaultProps} />);
    expect(screen.getByText("Branding")).toBeInTheDocument();
    expect(screen.getByText("Design")).toBeInTheDocument();
    expect(screen.getByText("Photography")).toBeInTheDocument();
  });

  it("highlights 'All' button when activeCategory is 'all'", () => {
    render(<TagFilter {...defaultProps} />);
    const allButton = screen.getByText("All");
    expect(allButton).toHaveStyle("background: rgba(139, 92, 246, 0.3)");
    expect(allButton).toHaveStyle("border: 2px solid rgb(139, 92, 246)");
    expect(allButton).toHaveStyle("color: rgb(139, 92, 246)");
  });

  it("highlights active category button", () => {
    const props = { ...defaultProps, activeCategory: "Branding" as const };
    render(<TagFilter {...props} />);
    const brandingButton = screen.getByText("Branding");
    expect(brandingButton).toHaveStyle("background: rgba(139, 92, 246, 0.3)");
    expect(brandingButton).toHaveStyle("border: 2px solid rgb(139, 92, 246)");
    expect(brandingButton).toHaveStyle("color: rgb(139, 92, 246)");
  });

  it("calls onCategoryChange when 'All' button clicked", () => {
    render(<TagFilter {...defaultProps} />);
    fireEvent.click(screen.getByText("All"));
    expect(defaultProps.onCategoryChange).toHaveBeenCalledWith("all");
  });

  it("calls onCategoryChange when category button clicked", () => {
    render(<TagFilter {...defaultProps} />);
    fireEvent.click(screen.getByText("Design"));
    expect(defaultProps.onCategoryChange).toHaveBeenCalledWith("Design");
  });

  it("renders inactive buttons with transparent background", () => {
    const props = { ...defaultProps, activeCategory: "Branding" as const };
    render(<TagFilter {...props} />);
    const designButton = screen.getByText("Design");
    expect(designButton).toHaveStyle("background: transparent");
    expect(designButton).toHaveStyle(
      "border: 2px solid rgba(139, 92, 246, 0.3)",
    );
  });

  it("handles empty categories array", () => {
    render(<TagFilter {...defaultProps} categories={[]} />);
    expect(screen.getByText("All")).toBeInTheDocument();
    expect(screen.queryByText("Branding")).not.toBeInTheDocument();
  });

  it("calls onCategoryChange with correct category", () => {
    render(<TagFilter {...defaultProps} />);
    fireEvent.click(screen.getByText("Photography"));
    expect(defaultProps.onCategoryChange).toHaveBeenCalledWith("Photography");
    fireEvent.click(screen.getByText("Branding"));
    expect(defaultProps.onCategoryChange).toHaveBeenCalledWith("Branding");
  });
});
