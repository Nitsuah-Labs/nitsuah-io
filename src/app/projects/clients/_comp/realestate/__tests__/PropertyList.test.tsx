/**
 * @jest-environment jsdom
 */
import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import { PropertyList } from "../PropertyList";
import { Property } from "@/lib/data/demos/realestate-data";

const mockProperties: Property[] = [
  {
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
    description: "Stunning modern loft",
    features: ["Granite Counters", "Stainless Appliances"],
  },
  {
    id: 2,
    title: "Suburban Family Home",
    type: "sale",
    price: "$625,000",
    priceNum: 625000,
    beds: 4,
    baths: 3,
    sqft: "2,500",
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
    location: "Suburbs",
    description: "Spacious family home",
    features: ["Large Yard", "Updated Kitchen"],
  },
];

describe("PropertyList", () => {
  it("renders correct number of properties", () => {
    render(
      <PropertyList
        properties={mockProperties}
        layoutView="grid"
        onPropertyClick={jest.fn()}
      />,
    );
    expect(screen.getByText("Modern Downtown Loft")).toBeInTheDocument();
    expect(screen.getByText("Suburban Family Home")).toBeInTheDocument();
  });

  it("shows correct count of properties", () => {
    render(
      <PropertyList
        properties={mockProperties}
        layoutView="grid"
        onPropertyClick={jest.fn()}
      />,
    );
    expect(screen.getByText("Showing 2 properties")).toBeInTheDocument();
  });

  it("calls onPropertyClick with correct property", () => {
    const handleClick = jest.fn();
    render(
      <PropertyList
        properties={mockProperties}
        layoutView="grid"
        onPropertyClick={handleClick}
      />,
    );
    fireEvent.click(screen.getByText("Modern Downtown Loft"));
    expect(handleClick).toHaveBeenCalledWith(mockProperties[0]);
  });
});
