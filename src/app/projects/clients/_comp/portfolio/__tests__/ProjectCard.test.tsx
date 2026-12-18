/**
 * @jest-environment jsdom
 */
import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import { ProjectCard } from "../ProjectCard";
import { Project } from "@/lib/data/demos/portfolio-data";

const mockProject: Project = {
  id: 1,
  title: "Brand Identity Design",
  category: "Branding",
  icon: "🎨",
  description: "Complete brand identity for tech startup",
};

describe("ProjectCard", () => {
  it("renders project title", () => {
    render(<ProjectCard project={mockProject} onClick={jest.fn()} />);
    expect(screen.getByText("Brand Identity Design")).toBeInTheDocument();
  });

  it("renders project category", () => {
    render(<ProjectCard project={mockProject} onClick={jest.fn()} />);
    expect(screen.getByText("Branding")).toBeInTheDocument();
  });

  it("renders project icon", () => {
    render(<ProjectCard project={mockProject} onClick={jest.fn()} />);
    expect(screen.getByText("🎨")).toBeInTheDocument();
  });

  it("renders project description", () => {
    render(<ProjectCard project={mockProject} onClick={jest.fn()} />);
    expect(
      screen.getByText("Complete brand identity for tech startup"),
    ).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handleClick = jest.fn();
    render(<ProjectCard project={mockProject} onClick={handleClick} />);
    const card = screen.getByText("Brand Identity Design").closest("div");
    fireEvent.click(card);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("renders category badge with correct styling", () => {
    render(<ProjectCard project={mockProject} onClick={jest.fn()} />);
    const badge = screen.getByText("Branding").closest("div");
    expect(badge).toHaveStyle("background: rgba(139, 92, 246, 0.2)");
    expect(badge).toHaveStyle("border: 1px solid rgba(139, 92, 246, 0.4)");
    expect(badge).toHaveStyle("color: rgb(139, 92, 246)");
  });
});
