/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * @jest-environment jsdom
 */
const { render, screen } = require("@testing-library/react");
require("@testing-library/jest-dom");
const React = require("react");

const mockNFTCollection = [
  {
    id: 1,
    name: "Cosmic Explorer #42",
    price: "0.5 ETH",
    image:
      "https://images.unsplash.com/photo-1635378464720-9447c2651c5c?w=512&h=512&fit=crop",
    creator: "0x1234...5678",
  },
  {
    id: 2,
    name: "Digital Dreams #7",
    price: "0.3 ETH",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=512&h=512&fit=crop",
    creator: "0xabcd...ef01",
  },
];

describe("NFTGallery component", () => {
  const mockSetView = jest.fn();
  const mockSetWalletView = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders NFTGallery with mock data", () => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { NFTGallery } = require("../NFTGallery");
    render(
      React.createElement(NFTGallery, {
        nftCollection: mockNFTCollection,
        setView: mockSetView,
        setWalletView: mockSetWalletView,
      }),
    );

    expect(screen.getByText(/Featured Collection/i)).toBeInTheDocument();
    expect(screen.getByText(/Cosmic Explorer #42/i)).toBeInTheDocument();
    expect(screen.getByText(/Digital Dreams #7/i)).toBeInTheDocument();
    expect(screen.getByText(/0.5 ETH/i)).toBeInTheDocument();
    expect(screen.getByText(/0.3 ETH/i)).toBeInTheDocument();
    expect(screen.getByText(/0x1234...5678/i)).toBeInTheDocument();
    expect(screen.getByText(/0xabcd...ef01/i)).toBeInTheDocument();
  });

  it("renders Buy Now buttons for each NFT", () => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { NFTGallery } = require("../NFTGallery");
    render(
      React.createElement(NFTGallery, {
        nftCollection: mockNFTCollection,
        setView: mockSetView,
        setWalletView: mockSetWalletView,
      }),
    );

    const buyButtons = screen.getAllByRole("button", { name: /Buy Now/i });
    expect(buyButtons).toHaveLength(2);
  });

  it("calls setWalletView when Buy Now is clicked", () => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { NFTGallery } = require("../NFTGallery");
    render(
      React.createElement(NFTGallery, {
        nftCollection: mockNFTCollection,
        setView: mockSetView,
        setWalletView: mockSetWalletView,
      }),
    );

    const buyButtons = screen.getAllByRole("button", { name: /Buy Now/i });
    buyButtons[0].click();

    expect(mockSetWalletView).toHaveBeenCalledWith(true);
  });

  it("renders empty gallery when no NFTs provided", () => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { NFTGallery } = require("../NFTGallery");
    render(
      React.createElement(NFTGallery, {
        nftCollection: [],
        setView: mockSetView,
        setWalletView: mockSetWalletView,
      }),
    );

    expect(screen.getByText(/Featured Collection/i)).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Buy Now/i }),
    ).not.toBeInTheDocument();
  });
});
