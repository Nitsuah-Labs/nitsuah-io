"use client";

import React from "react";

interface NFTMintProps {
  setWalletView: (show: boolean) => void;
}

export const NFTMint: React.FC<NFTMintProps> = ({ setWalletView }) => {
  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      <h2
        style={{
          fontSize: "2rem",
          fontWeight: "700",
          color: "#8b5cf6",
          marginBottom: "1.5rem",
          textAlign: "center",
        }}
      >
        Create NFT
      </h2>
      <div
        style={{
          background: "rgba(139, 92, 246, 0.1)",
          border: "2px solid rgba(139, 92, 246, 0.3)",
          borderRadius: "12px",
          padding: "2rem",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: "4rem",
            marginBottom: "1rem",
          }}
        >
          🎨
        </div>
        <p
          style={{
            color: "rgba(255, 255, 255, 0.8)",
            marginBottom: "1.5rem",
            lineHeight: "1.6",
          }}
        >
          Minting requires connected wallet. Connect your Web3 wallet upload
          artwork, set properties, mint NFT on blockchain.
        </p>
        <button
          onClick={() => setWalletView(true)}
          style={{
            padding: "1rem 2rem",
            background: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
            border: "none",
            color: "#fff",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "700",
            fontSize: "1.1rem",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          Connect Wallet Mint
        </button>
      </div>
    </div>
  );
};
