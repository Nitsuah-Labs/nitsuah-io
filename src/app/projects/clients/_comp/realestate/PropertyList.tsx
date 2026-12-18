// Property List Component for Real Estate Demo
import { Property } from "@/lib/data/demos/realestate-data";
import React from "react";
import { PropertyCard } from "./PropertyCard";

interface PropertyListProps {
  properties: Property[];
  layoutView: "grid" | "list";
  onPropertyClick: (property: Property) => void;
}

export const PropertyList: React.FC<PropertyListProps> = ({
  properties,
  layoutView,
  onPropertyClick,
}) => {
  return (
    <>
      <div
        style={{
          marginBottom: "1rem",
          color: "rgba(255, 255, 255, 0.7)",
        }}
      >
        Showing {properties.length} properties
      </div>
      <div
        style={{
          display: layoutView === "grid" ? "grid" : "flex",
          gridTemplateColumns:
            layoutView === "grid"
              ? "repeat(auto-fill, minmax(280px, 1fr))"
              : undefined,
          flexDirection: layoutView === "list" ? "column" : undefined,
          gap: "1.5rem",
        }}
      >
        {properties.map((property) => (
          <PropertyCard
            key={property.id}
            property={property}
            onClick={() => onPropertyClick(property)}
          />
        ))}
      </div>
    </>
  );
};
