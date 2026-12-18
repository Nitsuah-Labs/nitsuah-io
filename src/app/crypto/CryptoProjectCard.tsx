"use client";
import Image from "next/image";
import { getTagCategory } from "../../lib/data/crypto";

interface CryptoProjectCardProps {
  project: {
    title: string;
    description: string;
    link: string;
    image: string;
    tags: string[];
    featured: boolean;
  };
}

const CATEGORY_COLORS = {
  Platform: {
    bg: "rgba(59, 130, 246, 0.2)",
    border: "rgba(59, 130, 246, 0.5)",
    text: "#60a5fa",
  },
  Technology: {
    bg: "rgba(34, 197, 94, 0.2)",
    border: "rgba(34, 197, 94, 0.5)",
    text: "#4ade80",
  },
  Type: {
    bg: "rgba(249, 115, 22, 0.2)",
    border: "rgba(249, 115, 22, 0.5)",
    text: "#fb923c",
  },
  Program: {
    bg: "rgba(168, 85, 247, 0.2)",
    border: "rgba(168, 85, 247, 0.5)",
    text: "#c084fc",
  },
  Other: {
    bg: "rgba(107, 114, 128, 0.2)",
    border: "rgba(107, 114, 128, 0.5)",
    text: "#9ca3af",
  },
};

export const CryptoProjectCard = ({ project }: CryptoProjectCardProps) => {
  return (
    <div
      key={project.title}
      className="portfolio-card"
      onClick={() => window.open(project.link, "_blank")}
      style={{
        cursor: "pointer",
        background: "rgba(20, 20, 20, 0.8)",
        border: "2px solid rgba(249, 115, 22, 0.3)",
        transition: "all 0.3s ease",
        width: "100%",
        padding: "0.55rem",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(249, 115, 22, 0.8)";
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(249, 115, 22, 0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(249, 115, 22, 0.3)";
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div className="portfolio-card-image" style={{ marginBottom: "0.45rem" }}>
        {project.image ? (
          <Image
            alt={project.title}
            src={project.image}
            fill
            style={{ objectFit: "cover" }}
            unoptimized={project.image.endsWith(".gif")}
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              fontSize: "1.5rem",
              fontWeight: "700",
            }}
          >
            {project.title}
          </div>
        )}
      </div>

      <div className="portfolio-card-content">
        <h2
          className="portfolio-card-title"
          style={{ fontSize: "1rem", marginBottom: "0.35rem" }}
        >
          {project.title}
        </h2>

        {project.description && (
          <p
            className="portfolio-card-description"
            style={{ fontSize: "0.86rem", marginBottom: "0.5rem" }}
          >
            {project.description}
          </p>
        )}

        {project.tags && project.tags.length > 0 && (
          <div
            className="portfolio-card-tags"
            style={{ gap: "0.3rem", marginBottom: "0.5rem" }}
          >
            {project.tags.map((tag) => {
              const category = getTagCategory(tag);
              const colors = CATEGORY_COLORS[category];
              return (
                <span
                  key={tag}
                  className="portfolio-tag"
                  style={{
                    background: colors.bg,
                    borderColor: colors.border,
                    color: colors.text,
                    fontSize: "0.68rem",
                    padding: "0.18rem 0.42rem",
                  }}
                >
                  {tag}
                </span>
              );
            })}
          </div>
        )}

        <div className="portfolio-card-links">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="portfolio-link portfolio-link-primary"
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
              color: "#000",
              border: "2px solid #000",
              padding: "0.5rem 0.65rem",
              borderRadius: "6px",
              fontWeight: "600",
              fontSize: "0.78rem",
              transition: "all 0.3s ease",
              width: "100%",
              textAlign: "center",
              display: "block",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow =
                "0 4px 12px rgba(249, 115, 22, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            View on Chain
          </a>
        </div>
      </div>
    </div>
  );
};

export default CryptoProjectCard;
