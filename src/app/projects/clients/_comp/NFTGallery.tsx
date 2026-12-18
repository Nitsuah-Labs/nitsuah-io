"use client";

import { NFT } from "@/lib/data/demos/nft-data";
import React from "react";

interface NFTGalleryProps {
  nftCollection: NFT[];
  setView: (view: "gallery" | "mint") => void;
  setWalletView: (show: boolean) => void;
}

export const NFTGallery: React.FC<NFTGalleryProps> = ({
  nftCollection,
  setView,
  setWalletView,
}) => {
  return (
    <div>
      <h2
        style={{
          fontSize: "2rem",
          fontWeight: "700",
          color: "#8b5cf6",
          marginBottom: "1.5rem",
          textAlign: "center",
        }}
      >
        Featured Collection
      </h2>
      <div
        className="nft-gallery-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {nftCollection.map((nft) => (
          <div
            key={nft.id}
            style={{
              background: "rgba(255, 255, 255, 0.03)",
              border: "1px solid rgba(139, 92, 246, 0.2)",
              borderRadius: "16px",
              overflow: "hidden",
              transition: "transform 0.2s, box-shadow 0.2s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow =
                "0 12px 40px rgba(139, 92, 246, 0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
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
              {nft.image}
            </div>
            <div style={{ padding: "1rem" }}>
              <h3
                style={{
                  fontSize: "1.1rem",
                  fontWeight: "600",
                  color: "#fff",
                  margin: "0 0 0.5rem 0",
                }}
              >
                {nft.name}
              </h3>
              <div
                style={{
                  fontSize: "0.875rem",
                  color: "rgba(255, 255, 255, 0.6)",
                  marginBottom: "0.75rem",
                }}
              >
                By {nft.creator}
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: "700",
                    color: "#8b5cf6",
                  }}
                >
                  {nft.price}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setWalletView(true);
                  }}
                  style={{
                    padding: "0.5rem 1rem",
                    background:
                      "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
                    border: "none",
                    color: "#fff",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontWeight: "600",
                    fontSize: "0.875rem",
                  }}
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
