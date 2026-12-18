// Project Card Component for Portfolio Demo
"use client";
import { Project } from "@/lib/data/demos/portfolio-data";
import React from "react";

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onClick,
}) => {
  return (
    <div
      style={{
        background: "rgba(139, 92, 246, 0.1)",
        border: "2px solid rgba(139, 92, 246, 0.3)",
        borderRadius: "12px",
        overflow: "hidden",
        cursor: "pointer",
        transition: "all 0.3s",
      }}
      onClick={onClick}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-8px)";
        e.currentTarget.style.borderColor = "#8b5cf6";
        e.currentTarget.style.boxShadow = "0 12px 24px rgba(139, 92, 246, 0.3)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.3)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div
        style={{
          fontSize: "5rem",
          textAlign: "center",
          padding: "2rem 1rem",
          background:
            "linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(109, 40, 217, 0.2) 100%)",
        }}
      >
        {project.icon}
      </div>
      <div style={{ padding: "1.5rem" }}>
        <div
          style={{
            display: "inline-block",
            padding: "0.375rem 1rem",
            background: "rgba(139, 92, 246, 0.2)",
            border: "1px solid rgba(139, 92, 246, 0.4)",
            borderRadius: "16px",
            fontSize: "0.75rem",
            fontWeight: "600",
            color: "#8b5cf6",
            textTransform: "uppercase",
            marginBottom: "0.75rem",
          }}
        >
          {project.category}
        </div>
        <h3
          style={{
            fontSize: "1.25rem",
            fontWeight: "700",
            color: "#fff",
            margin: "0 0 0.75rem 0",
          }}
        >
          {project.title}
        </h3>
        <p
          style={{
            color: "rgba(255, 255, 255, 0.7)",
            lineHeight: "1.6",
            margin: 0,
            fontSize: "0.95rem",
          }}
        >
          {project.description}
        </p>
      </div>
    </div>
  );
};
