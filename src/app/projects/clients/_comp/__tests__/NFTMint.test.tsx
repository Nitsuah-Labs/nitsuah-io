/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * @jest-environment jsdom
 */
const { fireEvent, render, screen } = require("@testing-library/react");
require("@testing-library/jest-dom");
const React = require("react");

describe("NFTMint component", () => {
  const mockSetWalletView = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders NFTMint component", () => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { NFTMint } = require("../NFTMint");
    render(React.createElement(NFTMint, { setWalletView: mockSetWalletView }));

    expect(screen.getByText(/Create NFT/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Minting requires connected wallet/i),
    ).toBeInTheDocument();
  });

  it("renders Connect Wallet Mint button", () => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { NFTMint } = require("../NFTMint");
    render(React.createElement(NFTMint, { setWalletView: mockSetWalletView }));

    const mintButton = screen.getByRole("button", {
      name: /Connect Wallet Mint/i,
    });
    expect(mintButton).toBeInTheDocument();
  });

  it("calls setWalletView when Connect Wallet Mint button is clicked", () => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { NFTMint } = require("../NFTMint");
    render(React.createElement(NFTMint, { setWalletView: mockSetWalletView }));

    const mintButton = screen.getByRole("button", {
      name: /Connect Wallet Mint/i,
    });
    fireEvent.click(mintButton);

    expect(mockSetWalletView).toHaveBeenCalledWith(true);
  });
});
