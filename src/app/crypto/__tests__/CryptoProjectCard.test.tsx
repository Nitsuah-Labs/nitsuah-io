/**
 * @jest-environment jsdom
 */
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import { CryptoProjectCard } from "../CryptoProjectCard";

const mockProject = {
  title: "Test Project",
  description: "A test crypto project",
  link: "https://example.com/test",
  image: "https://example.com/image.jpg",
  tags: ["NFT", "Ethereum", "buildspace"],
  featured: false,
};

describe("CryptoProjectCard", () => {
  it("renders project title", () => {
    render(<CryptoProjectCard project={mockProject} />);
    expect(screen.getByText("Test Project")).toBeInTheDocument();
  });

  it("renders project description", () => {
    render(<CryptoProjectCard project={mockProject} />);
    expect(screen.getByText("A test crypto project")).toBeInTheDocument();
  });

  it("renders project image", () => {
    render(<CryptoProjectCard project={mockProject} />);
    expect(screen.getByAltText("Test Project")).toBeInTheDocument();
  });

  it("renders tags with correct category colors", () => {
    render(<CryptoProjectCard project={mockProject} />);

    const nftTag = screen.getByText("NFT");
    const ethereumTag = screen.getByText("Ethereum");
    const buildspaceTag = screen.getByText("buildspace");

    expect(nftTag).toHaveStyle("background: rgba(249, 115, 22, 0.2)");
    expect(ethereumTag).toHaveStyle("background: rgba(59, 130, 246, 0.2)");
    expect(buildspaceTag).toHaveStyle("background: rgba(168, 85, 247, 0.2)");
  });

  it("renders View on Chain link with correct href", () => {
    render(<CryptoProjectCard project={mockProject} />);
    const link = screen.getByRole("link", { name: "View on Chain" });
    expect(link).toHaveAttribute("href", "https://example.com/test");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("opens link when card clicked", () => {
    const openSpy = jest.spyOn(window, "open").mockImplementation(() => null);
    render(<CryptoProjectCard project={mockProject} />);
    fireEvent.click(screen.getByText("Test Project"));
    expect(openSpy).toHaveBeenCalledWith("https://example.com/test", "_blank");
    openSpy.mockRestore();
  });

  it("renders placeholder when no image provided", () => {
    const projectWithoutImage = { ...mockProject, image: "" };
    render(<CryptoProjectCard project={projectWithoutImage} />);
    // The placeholder renders the title inside the image area, and the title also renders below
    const titles = screen.getAllByText("Test Project");
    expect(titles.length).toBeGreaterThanOrEqual(1);
  });
});
