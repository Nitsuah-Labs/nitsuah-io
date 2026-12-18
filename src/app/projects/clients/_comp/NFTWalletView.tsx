"use client";

import { Connected } from "../../../_components/_web3/Connected";
import { Connect } from "../../../_components/_web3/Connect";
import React from "react";
import { Account } from "../../../_components/_web3/Account";
import { MintNFT } from "../../../_components/_web3/MintNFT";
import { NetworkSwitcher } from "../../../_components/_web3/NetworkSwitcher";

interface NFTWalletViewProps {
  onClose: () => void;
}

export const NFTWalletView: React.FC<NFTWalletViewProps> = ({ onClose }) => {
  return (
    <div
      style={{
        fontFamily: "system-ui, sans-serif",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
          padding: "1.5rem",
          borderRadius: "8px 8px 0 0",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "2rem",
            fontWeight: "700",
            color: "#fff",
            margin: "0 0 0.5rem 0",
          }}
        >
          🎨 NFT Platform - Web3 Interaction
        </h1>
        <button
          onClick={onClose}
          style={{
            padding: "0.5rem 1rem",
            background: "rgba(255, 255, 255, 0.2)",
            border: "1px solid rgba(255, 255, 255, 0.3)",
            borderRadius: "6px",
            color: "#fff",
            cursor: "pointer",
            fontSize: "0.875rem",
            fontWeight: "600",
          }}
        >
          ← Back to Gallery
        </button>
      </div>

      <div
        style={{
          padding: "1.25rem",
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
        }}
      >
        <div style={{ marginBottom: "1.5rem" }}>
          <Connect />
        </div>
        <Connected>
          <div
            className="nft-wallet-grid"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.5rem",
            }}
          >
            <div
              style={{
                padding: "1rem",
                background: "rgba(139, 92, 246, 0.1)",
                border: "1px solid rgba(139, 92, 246, 0.3)",
                borderRadius: "8px",
              }}
            >
              <Account />
            </div>
            <div
              style={{
                padding: "1rem",
                background: "rgba(139, 92, 246, 0.1)",
                border: "1px solid rgba(139, 92, 246, 0.3)",
                borderRadius: "8px",
              }}
            >
              <MintNFT />
            </div>
            <div
              style={{
                padding: "1rem",
                background: "rgba(139, 92, 246, 0.1)",
                border: "1px solid rgba(139, 92, 246, 0.3)",
                borderRadius: "8px",
              }}
            >
              <NetworkSwitcher />
            </div>
          </div>
        </Connected>
      </div>
    </div>
  );
};
