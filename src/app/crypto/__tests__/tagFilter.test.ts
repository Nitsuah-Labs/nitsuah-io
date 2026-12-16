import {
  sortFeaturedFirst,
  filterByTags,
  getAvailableTags,
} from "../tagFilter";
import type { CryptoProject } from "@/lib/data/crypto";

const project = (tags: string[], featured = false): CryptoProject =>
  ({
    title: "Test",
    description: "Test",
    link: "https://example.com",
    image: "https://example.com/img.jpg",
    tags,
    featured,
  }) as CryptoProject;

describe("sortFeaturedFirst", () => {
  it("puts featured projects first", () => {
    const projects = [
      project(["A"], false),
      project(["B"], true),
      project(["C"], false),
      project(["D"], true),
    ];
    const sorted = sortFeaturedFirst(projects);
    expect(sorted[0].featured).toBe(true);
    expect(sorted[1].featured).toBe(true);
    expect(sorted[2].featured).toBe(false);
    expect(sorted[3].featured).toBe(false);
  });

  it("preserves original order among non-featured (stable)", () => {
    const projects = [
      project(["A"], false),
      project(["B"], false),
      project(["C"], false),
    ];
    const sorted = sortFeaturedFirst(projects);
    expect(sorted.map((p) => p.tags[0])).toEqual(["A", "B", "C"]);
  });

  it("does not mutate input array", () => {
    const projects = [project(["A"], false)];
    sortFeaturedFirst(projects);
    expect(projects[0].featured).toBe(false);
  });
});

describe("filterByTags", () => {
  it("returns all projects when selectedTags is empty", () => {
    const projects = [project(["A"]), project(["B"])];
    expect(filterByTags(projects, [])).toEqual(projects);
  });

  it("AND filters with two tags", () => {
    const projects = [
      project(["A", "B"]),
      project(["A"]),
      project(["B"]),
      project(["C"]),
    ];
    const filtered = filterByTags(projects, ["A", "B"]);
    expect(filtered).toHaveLength(1);
    expect(filtered[0].tags).toEqual(["A", "B"]);
  });

  it("returns empty array when no match", () => {
    const projects = [project(["A"]), project(["B"])];
    expect(filterByTags(projects, ["C"])).toEqual([]);
  });

  it("does not mutate input array", () => {
    const projects = [project(["A"])];
    filterByTags(projects, ["A"]);
    expect(projects[0].tags).toEqual(["A"]);
  });
});

describe("getAvailableTags", () => {
  it("returns sorted unique tags from all projects when no selection", () => {
    const projects = [project(["Z", "A"]), project(["B", "A"])];
    expect(getAvailableTags(projects, [])).toEqual(["A", "B", "Z"]);
  });

  it("narrows available tags after a selection", () => {
    const projects = [
      project(["A", "B"]),
      project(["A", "C"]),
      project(["B", "C"]),
    ];
    // Selecting "A" should only leave "A", "B", "C" (from projects that have "A")
    expect(getAvailableTags(projects, ["A"])).toEqual(["A", "B", "C"]);
    // Selecting "A" and "B" should only leave tags from the project that has both
    expect(getAvailableTags(projects, ["A", "B"])).toEqual(["A", "B"]);
  });

  it("returns empty array when no projects match selection", () => {
    const projects = [project(["A"]), project(["B"])];
    expect(getAvailableTags(projects, ["C"])).toEqual([]);
  });

  it("returns sorted unique tags", () => {
    const projects = [project(["Z", "Y", "X"])];
    expect(getAvailableTags(projects, [])).toEqual(["X", "Y", "Z"]);
  });
});
