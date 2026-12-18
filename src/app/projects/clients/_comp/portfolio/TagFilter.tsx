// Tag Filter Component for Portfolio Demo
"use client";
import React from "react";
import { Project } from "@/lib/data/demos/portfolio-data";

interface TagFilterProps {
  categories: string[];
  activeCategory: string | "all";
  onCategoryChange: (category: string | "all") => void;
}

export const TagFilter: React.FC<TagFilterProps> = ({
  categories,
  activeCategory,
  onCategoryChange,
}) => {
  return (
    <div
      style={{
        padding: "1.5rem",
        background: "rgba(139, 92, 246, 0.1)",
        borderBottom: "2px solid rgba(139, 92, 246, 0.3)",
      }}
    >
      <div style={{ marginBottom: "0.75rem" }}>
        <label
          style={{
            display: "block",
            color: "#8b5cf6",
            fontWeight: "600",
            marginBottom: "0.5rem",
            fontSize: "0.875rem",
          }}
        >
          Filter by Category
        </label>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <button
            onClick={() => onCategoryChange("all")}
            style={{
              padding: "0.5rem 1rem",
              background:
                activeCategory === "all"
                  ? "rgba(139, 92, 246, 0.3)"
                  : "transparent",
              border:
                activeCategory === "all"
                  ? "2px solid #8b5cf6"
                  : "2px solid rgba(139, 92, 246, 0.3)",
              color:
                activeCategory === "all"
                  ? "#8b5cf6"
                  : "rgba(255, 255, 255, 0.7)",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "600",
              fontSize: "0.875rem",
            }}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              style={{
                padding: "0.5rem 1rem",
                background:
                  activeCategory === category
                    ? "rgba(139, 92, 246, 0.3)"
                    : "transparent",
                border:
                  activeCategory === category
                    ? "2px solid #8b5cf6"
                    : "2px solid rgba(139, 92, 246, 0.3)",
                color:
                  activeCategory === category
                    ? "#8b5cf6"
                    : "rgba(255, 255, 255, 0.7)",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "600",
                fontSize: "0.875rem",
              }}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
