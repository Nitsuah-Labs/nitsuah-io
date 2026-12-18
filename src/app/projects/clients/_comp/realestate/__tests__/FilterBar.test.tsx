/**
 * @jest-environment jsdom
 */
import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import { FilterBar } from "../FilterBar";

describe("FilterBar", () => {
  const defaultProps = {
    filterType: "all" as const,
    setFilterType: jest.fn(),
    searchTerm: "",
    setSearchTerm: jest.fn(),
    bedrooms: "all" as const,
    setBedrooms: jest.fn(),
    priceRange: "all" as const,
    setPriceRange: jest.fn(),
    layoutView: "grid" as const,
    setLayoutView: jest.fn(),
  };

  it("renders search input", () => {
    render(<FilterBar {...defaultProps} />);
    expect(
      screen.getByPlaceholderText("🔍 Search by location or property name..."),
    ).toBeInTheDocument();
  });

  it("renders filter type buttons", () => {
    render(<FilterBar {...defaultProps} />);
    expect(screen.getByText("All")).toBeInTheDocument();
    expect(screen.getByText("For Sale")).toBeInTheDocument();
    expect(screen.getByText("For Rent")).toBeInTheDocument();
  });

  it("renders bedrooms select", () => {
    render(<FilterBar {...defaultProps} />);
    expect(screen.getByDisplayValue("All Bedrooms")).toBeInTheDocument();
  });

  it("renders price range select", () => {
    render(<FilterBar {...defaultProps} />);
    expect(screen.getByDisplayValue("All Prices")).toBeInTheDocument();
  });

  it("renders layout view buttons", () => {
    render(<FilterBar {...defaultProps} />);
    expect(screen.getByText("⊞")).toBeInTheDocument();
    expect(screen.getByText("☰")).toBeInTheDocument();
  });

  it("calls setSearchTerm on input change", () => {
    render(<FilterBar {...defaultProps} />);
    const input = screen.getByPlaceholderText(
      "🔍 Search by location or property name...",
    );
    fireEvent.change(input, { target: { value: "downtown" } });
    expect(defaultProps.setSearchTerm).toHaveBeenCalledWith("downtown");
  });

  it("calls setFilterType when filter button clicked", () => {
    render(<FilterBar {...defaultProps} />);
    fireEvent.click(screen.getByText("For Sale"));
    expect(defaultProps.setFilterType).toHaveBeenCalledWith("sale");
  });

  it("calls setBedrooms when select changed", () => {
    render(<FilterBar {...defaultProps} />);
    fireEvent.change(screen.getByDisplayValue("All Bedrooms"), {
      target: { value: "2" },
    });
    expect(defaultProps.setBedrooms).toHaveBeenCalledWith("2");
  });

  it("calls setPriceRange when select changed", () => {
    render(<FilterBar {...defaultProps} />);
    fireEvent.change(screen.getByDisplayValue("All Prices"), {
      target: { value: "mid" },
    });
    expect(defaultProps.setPriceRange).toHaveBeenCalledWith("mid");
  });

  it("calls setLayoutView when grid button clicked", () => {
    render(<FilterBar {...defaultProps} />);
    fireEvent.click(screen.getByText("⊞"));
    expect(defaultProps.setLayoutView).toHaveBeenCalledWith("grid");
  });

  it("calls setLayoutView when list button clicked", () => {
    render(<FilterBar {...defaultProps} />);
    fireEvent.click(screen.getByText("☰"));
    expect(defaultProps.setLayoutView).toHaveBeenCalledWith("list");
  });

  it("highlights active filter type", () => {
    const props = { ...defaultProps, filterType: "sale" as const };
    render(<FilterBar {...props} />);
    const saleButton = screen.getByText("For Sale");
    expect(saleButton).toHaveStyle("background: rgba(16, 185, 129, 0.3)");
  });

  it("highlights active layout view", () => {
    const props = { ...defaultProps, layoutView: "list" as const };
    render(<FilterBar {...props} />);
    const listButton = screen.getByText("☰");
    expect(listButton).toHaveStyle("background: rgba(16, 185, 129, 0.3)");
  });

  it("shows price range options based on filter type", () => {
    const props = { ...defaultProps, filterType: "rent" as const };
    render(<FilterBar {...props} />);
    const select = screen.getByDisplayValue("All Prices");
    expect(select).toBeInTheDocument();
  });
});
