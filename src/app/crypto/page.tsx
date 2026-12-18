// app/crypto/page.tsx
"use client";
import Image from "next/image";
import { useMemo, useState } from "react";

import Footer from "../_components/_site/Footer";
import HomeBar from "../_components/_site/Homebar";
import "../_components/_styles/global.css";
import "../_components/_styles/SelectedProjects.css";

import { cryptoProjects } from "../../lib/data/crypto";
import { sortFeaturedFirst, filterByTags, getAvailableTags } from "./tagFilter";
import { CryptoProjectCard } from "./CryptoProjectCard";

const CryptoPage = () => {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const sortedProjects = useMemo(() => sortFeaturedFirst(cryptoProjects), []);

  const availableTags = useMemo(
    () => getAvailableTags(sortedProjects, selectedTags),
    [sortedProjects, selectedTags],
  );

  const filteredProjects = useMemo(
    () => filterByTags(sortedProjects, selectedTags),
    [sortedProjects, selectedTags],
  );

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  return (
    <div
      className="App"
      style={{ background: "var(--color-background)", minHeight: "100vh" }}
    >
      <HomeBar />
      <main
        id="main"
        role="main"
        aria-label="Crypto Projects Content"
        className="content-container"
        style={{
          marginBottom: "60px",
          paddingBottom: "80px",
          minHeight: "calc(100vh - 140px)",
          padding: "2rem 1rem",
        }}
      >
        <div
          className="projects-header"
          style={{
            marginBottom: "24px",
            marginTop: "8px",
            maxWidth: "900px",
            margin: "0 auto 24px",
            textAlign: "center",
            paddingTop: "2rem",
          }}
        >
          <h1>CRYPTO & WEB3</h1>
          <div
            style={{
              background: "rgba(249, 115, 22, 0.1)",
              border: "2px solid rgba(249, 115, 22, 0.3)",
              borderRadius: "12px",
              padding: "1.5rem",
              marginBottom: "1.5rem",
              textAlign: "center",
            }}
          >
            <h2
              style={{
                fontSize: "1.5rem",
                fontWeight: "600",
                marginBottom: "0.75rem",
                color: "#f97316",
                textAlign: "center",
              }}
            >
              Why Web3 Matters
            </h2>

            <div
              style={{
                textAlign: "center",
                maxWidth: "600px",
                margin: "0 auto 0.5rem",
              }}
            >
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  textAlign: "left",
                  display: "inline-block",
                }}
              >
                <li
                  style={{
                    marginBottom: "0.5rem",
                    fontSize: "1rem",
                    lineHeight: "1.5",
                  }}
                >
                  <span style={{ fontSize: "1.5rem", marginRight: "0.5rem" }}>
                    🔐
                  </span>
                  <strong style={{ color: "#f97316" }}>Ownership</strong> -
                  Control your data, identity, and digital assets
                </li>
                <li
                  style={{
                    marginBottom: "0.5rem",
                    fontSize: "1rem",
                    lineHeight: "1.5",
                  }}
                >
                  <span style={{ fontSize: "1.5rem", marginRight: "0.5rem" }}>
                    ✅
                  </span>
                  <strong style={{ color: "#f97316" }}>Verification</strong> -
                  Trustless verification & transparent governance
                </li>
                <li
                  style={{
                    marginBottom: "0.5rem",
                    fontSize: "1rem",
                    lineHeight: "1.5",
                  }}
                >
                  <span style={{ fontSize: "1.5rem", marginRight: "0.5rem" }}>
                    🛠️
                  </span>
                  <strong style={{ color: "#f97316" }}>Innovation</strong> -
                  Building practical DAOs, credentials & tools
                </li>
              </ul>
            </div>
            <p
              style={{
                fontSize: "0.95rem",
                lineHeight: "1.5",
                color: "rgba(255, 255, 255, 0.85)",
                marginTop: "1rem",
                textAlign: "center",
                fontStyle: "italic",
                maxWidth: "800px",
                margin: "1rem auto 0",
              }}
            >
              For me, Web3 isn&apos;t about speculation—it&apos;s about building
              a more transparent, accessible internet where users own their
              digital identity and communities govern themselves without
              intermediaries.
            </p>
          </div>
          <p
            style={{
              fontSize: "1.1rem",
              fontWeight: "600",
              color: "#f97316",
              marginTop: "2rem",
              marginBottom: "1rem",
            }}
          ></p>

          {/* Tag Filter */}
          <div
            style={{
              marginBottom: "1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "0.75rem",
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  fontSize: "1rem",
                  fontWeight: "600",
                  color: "rgba(255, 255, 255, 0.8)",
                }}
              >
                Filter by Tags:
              </span>
              {selectedTags.length > 0 && (
                <button
                  onClick={() => setSelectedTags([])}
                  style={{
                    padding: "0.4rem 0.8rem",
                    borderRadius: "20px",
                    border: "2px solid rgba(239, 68, 68, 0.5)",
                    background: "rgba(239, 68, 68, 0.2)",
                    color: "#f87171",
                    cursor: "pointer",
                    fontSize: "0.875rem",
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
            </div>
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
                const colors = categoryColors[category];
                return (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    style={{
                      padding: "0.4rem 0.8rem",
                      borderRadius: "20px",
                      border: "2px solid",
                      borderColor: isSelected
                        ? colors.border
                        : `${colors.border}40`,
                      background: isSelected ? colors.bg : "transparent",
                      color: "#fff",
                      cursor: "pointer",
                      fontSize: "0.875rem",
                      fontWeight: "600",
                      transition: "all 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      if (!isSelected) {
                        e.currentTarget.style.borderColor = colors.border;
                        e.currentTarget.style.background = colors.bgHover;
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isSelected) {
                        e.currentTarget.style.borderColor = `${colors.border}40`;
                        e.currentTarget.style.background = "transparent";
                      }
                    }}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "1rem",
            marginTop: "1rem",
            marginLeft: "0",
            marginRight: "0",
            marginBottom: "1rem",
          }}
        >
          {filteredProjects.map((project, index) => (
            <CryptoProjectCard key={index} project={project} />
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CryptoPage;
