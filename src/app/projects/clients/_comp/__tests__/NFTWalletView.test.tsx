/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * @jest-environment jsdom
 */
import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";

// Mock wagmi hooks used by web3 components
const mockConnect = jest.fn();
const mockDisconnect = jest.fn();
const mockSwitchNetwork = jest.fn();

let mockConnectors: any[] = [];
let mockAccount: {
  connector: any;
  isConnected: boolean;
  address: string | null;
} = {
  connector: null,
  isConnected: false,
  address: null,
};

let mockChainId: number = 1;

jest.mock("wagmi", () => ({
  useAccount: () => mockAccount,
  useConnect: () => ({
    connect: mockConnect,
    connectors: mockConnectors,
    error: null,
    isPending: false,
  }),
  useDisconnect: () => ({ disconnect: mockDisconnect }),
  useChainId: () => mockChainId,
  useSwitchNetwork: () => ({
    switchNetwork: mockSwitchNetwork,
  }),
  useNetwork: () => ({ chain: { id: mockChainId } }),
  useEnsName: () => ({ data: null, isLoading: false, error: null }),
  useWaitForTransactionReceipt: () => ({
    data: null,
    isLoading: false,
    error: null,
    refetch: jest.fn(),
  }),
  useWriteContract: () => ({
    writeContract: jest.fn(),
    data: null,
    isLoading: false,
    error: null,
  }),
  useSimulateContract: () => ({ data: null, isLoading: false, error: null }),
  useSwitchChain: () => ({
    chains: [
      { id: 1, name: "Ethereum" },
      { id: 137, name: "Polygon" },
    ],
    error: null,
    isPending: false,
    switchChain: jest.fn(),
  }),
}));

describe("NFTWalletView component", () => {
  const mockOnClose = jest.fn();

  beforeEach(() => {
    mockConnect.mockClear();
    mockDisconnect.mockClear();
    mockSwitchNetwork.mockClear();
    mockOnClose.mockClear();
    mockAccount = { connector: null, isConnected: false, address: null };
    mockConnectors = [
      { id: "walletConnect", name: "WalletConnect", ready: true },
      { id: "metaMask", name: "MetaMask", ready: true },
    ];
    mockChainId = 1;
  });

  it("renders wallet header with title and back button", () => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { NFTWalletView } = require("../NFTWalletView");
    render(React.createElement(NFTWalletView, { onClose: mockOnClose }));

    expect(
      screen.getByText(/NFT Platform - Web3 Interaction/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Back to Gallery/i }),
    ).toBeInTheDocument();
  });

  it("renders Connect component", () => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { NFTWalletView } = require("../NFTWalletView");
    render(React.createElement(NFTWalletView, { onClose: mockOnClose }));

    // Check for wallet connect buttons rendered by the Connect component
    expect(
      screen.getByRole("button", { name: /WalletConnect/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /MetaMask/i }),
    ).toBeInTheDocument();
  });

  it("renders Account, MintNFT, and NetworkSwitcher components when connected", () => {
    mockAccount = {
      connector: { name: "MetaMask" },
      isConnected: true,
      address: "0x1234",
    };

    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { NFTWalletView } = require("../NFTWalletView");
    render(React.createElement(NFTWalletView, { onClose: mockOnClose }));

    // Check for connected state elements
    expect(screen.getByText(/0x1234/i)).toBeInTheDocument();
    expect(screen.getByTestId("test-network-info")).toBeInTheDocument();
  });

  it("calls onClose when back button is clicked", () => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { NFTWalletView } = require("../NFTWalletView");
    render(React.createElement(NFTWalletView, { onClose: mockOnClose }));

    const backButton = screen.getByRole("button", { name: /Back to Gallery/i });
    fireEvent.click(backButton);

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it("applies correct styling to header", () => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { NFTWalletView } = require("../NFTWalletView");
    const { container } = render(
      React.createElement(NFTWalletView, { onClose: mockOnClose }),
    );

    const header = container.querySelector(
      "div[style*='linear-gradient(135deg, #8b5cf6']",
    );
    expect(header).toBeInTheDocument();
  });

  it("renders scrollable content area", () => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { NFTWalletView } = require("../NFTWalletView");
    const { container } = render(
      React.createElement(NFTWalletView, { onClose: mockOnClose }),
    );

    const contentArea = container.querySelector(
      "div[style*='overflow-y: auto']",
    );
    expect(contentArea).toBeInTheDocument();
  });
});
