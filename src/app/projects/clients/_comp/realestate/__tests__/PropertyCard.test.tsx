/**
 * @jest-environment jsdom
 */
import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import { PropertyCard } from "../PropertyCard";
import { Property } from "@/lib/data/demos/realestate-data";

const mockProperty: Property = {
  id: 1,
  title: "Modern Downtown Loft",
  type: "sale",
  price: "$850,000",
  priceNum: 850000,
  beds: 2,
  baths: 2,
  sqft: "1,200",
  image:
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
  location: "Downtown",
  description:
    "Stunning modern loft with floor-to-ceiling windows, hardwood floors, and city views. Open concept living with chef's kitchen.",
  features: [
    "Granite Counters",
    "Stainless Appliances",
    "Parking Included",
    "Pet Friendly",
  ],
};

describe("PropertyCard", () => {
  it("renders property title", () => {
    render(<PropertyCard property={mockProperty} onClick={jest.fn()} />);
    expect(screen.getByText("Modern Downtown Loft")).toBeInTheDocument();
  });

  it("renders property price", () => {
    render(<PropertyCard property={mockProperty} onClick={jest.fn()} />);
    expect(screen.getByText("$850,000")).toBeInTheDocument();
  });

  it("renders property type badge for sale", () => {
    render(<PropertyCard property={mockProperty} onClick={jest.fn()} />);
    expect(screen.getByText("sale")).toBeInTheDocument();
  });

  it("renders property type badge for rent", () => {
    const rentProperty = {
      ...mockProperty,
      type: "rent" as const,
      price: "$4,500/mo",
    };
    render(<PropertyCard property={rentProperty} onClick={jest.fn()} />);
    expect(screen.getByText("rent")).toBeInTheDocument();
  });

  it("renders beds, baths, and sqft", () => {
    render(<PropertyCard property={mockProperty} onClick={jest.fn()} />);
    expect(screen.getByText("🛏️ 2 beds")).toBeInTheDocument();
    expect(screen.getByText("🚿 2 baths")).toBeInTheDocument();
    expect(screen.getByText("📏 1,200 sqft")).toBeInTheDocument();
  });

  it("renders property image with correct alt", () => {
    render(<PropertyCard property={mockProperty} onClick={jest.fn()} />);
    expect(screen.getByAltText("Modern Downtown Loft")).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handleClick = jest.fn();
    render(<PropertyCard property={mockProperty} onClick={handleClick} />);
    const card = screen.getByText("Modern Downtown Loft").closest("div");
    fireEvent.click(card);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
