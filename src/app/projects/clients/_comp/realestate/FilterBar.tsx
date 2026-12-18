// Filter Bar Component for Real Estate Demo
import React from "react";

interface FilterBarProps {
  filterType: "all" | "sale" | "rent";
  setFilterType: (type: "all" | "sale" | "rent") => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  bedrooms: "all" | "1" | "2" | "3" | "4+";
  setBedrooms: (beds: "all" | "1" | "2" | "3" | "4+") => void;
  priceRange: "all" | "low" | "mid" | "high";
  setPriceRange: (range: "all" | "low" | "mid" | "high") => void;
  layoutView: "grid" | "list";
  setLayoutView: (view: "grid" | "list") => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filterType,
  setFilterType,
  searchTerm,
  setSearchTerm,
  bedrooms,
  setBedrooms,
  priceRange,
  setPriceRange,
  layoutView,
  setLayoutView,
}) => {
  return (
    <div
      style={{
        padding: "1.5rem",
        background: "rgba(16, 185, 129, 0.1)",
        borderBottom: "2px solid rgba(16, 185, 129, 0.3)",
      }}
    >
      {/* Search Bar */}
      <div style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="🔍 Search by location or property name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: "100%",
            padding: "0.75rem 1rem",
            background: "rgba(0, 0, 0, 0.3)",
            border: "2px solid rgba(16, 185, 129, 0.3)",
            borderRadius: "8px",
            color: "#fff",
            fontSize: "1rem",
          }}
        />
      </div>

      {/* Filters Row */}
      <div
        style={{
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", gap: "0.5rem" }}>
          {[
            { id: "all", label: "All" },
            { id: "sale", label: "For Sale" },
            { id: "rent", label: "For Rent" },
          ].map((filter) => (
            <button
              key={filter.id}
              onClick={() => setFilterType(filter.id as any)}
              style={{
                padding: "0.5rem 1rem",
                background:
                  filterType === filter.id
                    ? "rgba(16, 185, 129, 0.3)"
                    : "transparent",
                border:
                  filterType === filter.id
                    ? "2px solid #10b981"
                    : "2px solid rgba(16, 185, 129, 0.3)",
                color:
                  filterType === filter.id
                    ? "#10b981"
                    : "rgba(255, 255, 255, 0.7)",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "600",
                fontSize: "0.875rem",
              }}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <select
          value={bedrooms}
          onChange={(e) => setBedrooms(e.target.value as any)}
          style={{
            padding: "0.5rem 1rem",
            background: "rgba(0, 0, 0, 0.3)",
            border: "2px solid rgba(16, 185, 129, 0.3)",
            borderRadius: "6px",
            color: "#fff",
            fontSize: "0.875rem",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          <option value="all">All Bedrooms</option>
          <option value="1">1 Bed</option>
          <option value="2">2 Beds</option>
          <option value="3">3 Beds</option>
          <option value="4+">4+ Beds</option>
        </select>

        <select
          value={priceRange}
          onChange={(e) => setPriceRange(e.target.value as any)}
          style={{
            padding: "0.5rem 1rem",
            background: "rgba(0, 0, 0, 0.3)",
            border: "2px solid rgba(16, 185, 129, 0.3)",
            borderRadius: "6px",
            color: "#fff",
            fontSize: "0.875rem",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          <option value="all">All Prices</option>
          <option value="low">
            {filterType === "rent" ? "< $2,000/mo" : "< $500k"}
          </option>
          <option value="mid">
            {filterType === "rent" ? "$2k-$3.5k/mo" : "$500k-$900k"}
          </option>
          <option value="high">
            {filterType === "rent" ? "> $3,500/mo" : "> $900k"}
          </option>
        </select>

        <div
          style={{
            marginLeft: "auto",
            display: "flex",
            gap: "0.5rem",
            alignItems: "center",
          }}
        >
          <span
            style={{
              color: "rgba(255, 255, 255, 0.7)",
              fontSize: "0.875rem",
              marginRight: "0.5rem",
            }}
          >
            View:
          </span>
          <button
            onClick={() => setLayoutView("grid")}
            style={{
              padding: "0.5rem 0.75rem",
              background:
                layoutView === "grid"
                  ? "rgba(16, 185, 129, 0.3)"
                  : "transparent",
              border:
                layoutView === "grid"
                  ? "2px solid #10b981"
                  : "2px solid rgba(16, 185, 129, 0.3)",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "1.25rem",
            }}
          >
            ⊞
          </button>
          <button
            onClick={() => setLayoutView("list")}
            style={{
              padding: "0.5rem 0.75rem",
              background:
                layoutView === "list"
                  ? "rgba(16, 185, 129, 0.3)"
                  : "transparent",
              border:
                layoutView === "list"
                  ? "2px solid #10b981"
                  : "2px solid rgba(16, 185, 129, 0.3)",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "1.25rem",
            }}
          >
            ☰
          </button>
        </div>
      </div>
    </div>
  );
};
