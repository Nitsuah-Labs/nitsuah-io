"use client";
import { useState } from "react";
import { getTagCategory } from "../../lib/data/crypto";

interface CryptoTagFilterProps {
  selectedTags: string[];
  availableTags: string[];
  onToggleTag: (tag: string) => void;
  onClearAll?: () => void;
}

export const CryptoTagFilter = ({
  selectedTags,
  availableTags,
  onToggleTag,
  onClearAll,
}: CryptoTagFilterProps) => {
  const [hoveredTag, setHoveredTag] = useState<string | null>(null);

  const categoryColors = {
    Platform: {
      border: "#3b82f6",
      bg: "rgba(59, 130, 246, 0.2)",
      bgHover: "rgba(59, 130, 246, 0.3)",
    },
    Technology: {
      border: "#22c55e",
      bg: "rgba(34, 197, 94, 0.2)",
      bgHover: "rgba(34, 197, 94, 0.3)",
    },
    Type: {
      border: "#f97316",
      bg: "rgba(249, 115, 22, 0.2)",
      bgHover: "rgba(249, 115, 22, 0.3)",
    },
    Program: {
      border: "#a855f7",
      bg: "rgba(168, 85, 247, 0.2)",
      bgHover: "rgba(168, 85, 247, 0.3)",
    },
    Other: {
      border: "#6b7280",
      bg: "rgba(107, 114, 128, 0.2)",
      bgHover: "rgba(107, 114, 128, 0.3)",
    },
  };

  const handleClearAll = () => {
    if (onClearAll) {
      onClearAll();
    } else {
      selectedTags.forEach((tag) => onToggleTag(tag));
    }
  };

  return (
    <div
      style={{
        marginBottom: "1.5rem",
        display: "flex",
        flexWrap: "wrap",
        gap: "0.5rem",
        justifyContent: "center",
      }}
    >
      {selectedTags.length > 0 && (
        <button
          onClick={handleClearAll}
          style={{
            padding: "0.4rem 0.8rem",
            borderRadius: "20px",
            border: "2px solid #ef4444",
            background: "rgba(239, 68, 68, 0.2)",
            color: "#fff",
            cursor: "pointer",
            fontSize: "0.85rem",
            fontWeight: "600",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(239, 68, 68, 0.3)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(239, 68, 68, 0.2)";
          }}
        >
          Clear All ({selectedTags.length})
        </button>
      )}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0.5rem",
          justifyContent: "center",
        }}
      >
        {availableTags.map((tag) => {
          const category = getTagCategory(tag);
          const isSelected = selectedTags.includes(tag);
          const colors = categoryColors[category];
          const isHovered = hoveredTag === tag;
          return (
            <button
              key={tag}
              onClick={() => onToggleTag(tag)}
              onMouseEnter={() => setHoveredTag(tag)}
              onMouseLeave={() => setHoveredTag(null)}
              style={{
                padding: "0.4rem 0.8rem",
                borderRadius: "20px",
                border: "2px solid",
                borderColor: isSelected
                  ? colors.border
                  : isHovered
                    ? colors.border
                    : `${colors.border}40`,
                background: isSelected
                  ? colors.bg
                  : isHovered
                    ? colors.bgHover
                    : "transparent",
                color: "#fff",
                cursor: "pointer",
                fontSize: "0.85rem",
                fontWeight: "600",
                transition: "all 0.2s ease",
              }}
            >
              {tag}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CryptoTagFilter;
