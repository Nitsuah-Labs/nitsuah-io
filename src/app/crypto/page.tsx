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
import { CryptoTagFilter } from "./CryptoTagFilter";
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
            <CryptoTagFilter
              selectedTags={selectedTags}
              availableTags={availableTags}
              onToggleTag={toggleTag}
              onClearAll={() => setSelectedTags([])}
            />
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
