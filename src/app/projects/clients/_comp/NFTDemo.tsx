// NFT Marketplace/Minting Demo
"use client";

import { mockNFTCollection, NFT } from "@/lib/data/demos/nft-data";
import React, { useState } from "react";
import { NFTGallery } from "./NFTGallery";
import { NFTMint } from "./NFTMint";
import { NFTWalletView } from "./NFTWalletView";

interface NFTDemoProps {
  initialView?: "gallery" | "mint";
}

export const NFTDemo: React.FC<NFTDemoProps> = ({
  initialView = "gallery",
}) => {
  const [view, setView] = useState<"gallery" | "mint">(initialView);
  const [walletView, setWalletView] = useState(false);

  const nftCollection = mockNFTCollection;

  if (walletView) {
    return <NFTWalletView onClose={() => setWalletView(false)} />;
  }

  return (
    <div
      style={{
        fontFamily: "system-ui, sans-serif",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <style>{`
        @media (max-width: 768px) {
          .nft-header {
            padding: 1.5rem 1rem !important;
          }

          .nft-header h1 {
            font-size: 1.75rem !important;
          }

          .nft-nav {
            flex-direction: column;
            gap: 0.5rem !important;
          }

          .nft-nav button {
            width: 100%;
            justify-content: center !important;
          }

          .nft-gallery-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>

      {/* Header */}
      <header
        className="nft-header"
        style={{
          background: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
          padding: "2rem 1.5rem",
          textAlign: "center",
          borderRadius: "8px 8px 0 0",
        }}
      >
        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: "800",
            color: "#fff",
            margin: "0 0 0.5rem 0",
            letterSpacing: "-0.02em",
          }}
        >
          🎨 NFT Marketplace
        </h1>
        <p
          style={{
            fontSize: "1.125rem",
            color: "rgba(255, 255, 255, 0.9)",
            margin: 0,
            maxWidth: "600px",
            marginLeft: "auto",
            marginRight: "auto",
            lineHeight: 1.6,
            fontWeight: "400",
          }}
        >
          Discover, collect, trade unique digital assets
        </p>
      </header>

      {/* Navigation */}
      <nav
        className="nft-nav"
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "1rem",
          padding: "1rem",
          background: "rgba(139, 92, 246, 0.1)",
          borderBottom: "2px solid rgba(139, 92, 246, 0.3)",
        }}
      >
        {[
          { id: "gallery", label: "Gallery", icon: "🖼️" },
          { id: "mint", label: "Mint NFT", icon: "✨" },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id as "gallery" | "mint")}
            style={{
              padding: "0.75rem 1.5rem",
              background:
                view === item.id ? "rgba(139, 92, 246, 0.3)" : "transparent",
              border:
                view === item.id
                  ? "2px solid #8b5cf6"
                  : "2px solid rgba(139, 92, 246, 0.3)",
              color: view === item.id ? "#8b5cf6" : "rgba(255, 255, 255, 0.7)",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "600",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      {/* Content */}
      <div
        style={{
          padding: "1.5rem 1.25rem",
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
        }}
      >
        {view === "gallery" && (
          <NFTGallery
            nftCollection={nftCollection}
            setView={setView}
            setWalletView={setWalletView}
          />
        )}

        {view === "mint" && <NFTMint setWalletView={setWalletView} />}
      </div>

      {/* Footer */}
      <div
        style={{
          textAlign: "center",
          padding: "1rem",
          borderTop: "1px solid rgba(139, 92, 246, 0.2)",
          background: "rgba(139, 92, 246, 0.05)",
        }}
      >
        <p
          style={{
            fontSize: "0.875rem",
            color: "rgba(255, 255, 255, 0.5)",
            margin: 0,
          }}
        >
          Demo data only. Connect wallet to interact with real NFTs.
        </p>
      </div>
    </div>
  );
};

export { NFTGallery } from "./NFTGallery";
export { NFTMint } from "./NFTMint";
