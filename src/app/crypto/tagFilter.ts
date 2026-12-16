import type { CryptoProject } from "@/lib/data/crypto";

/**
 * Returns a new array with featured projects first, preserving original order otherwise.
 * Stable sort: does not reorder non-featured projects relative to each other.
 */
export function sortFeaturedFirst(projects: CryptoProject[]): CryptoProject[] {
  return [...projects].sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return 0;
  });
}

/**
 * Filters projects by selected tags using AND logic.
 * Returns all projects when selectedTags is empty.
 */
export function filterByTags(
  projects: CryptoProject[],
  selectedTags: string[],
): CryptoProject[] {
  if (selectedTags.length === 0) return projects;
  return projects.filter((project) =>
    selectedTags.every((tag) => project.tags.includes(tag)),
  );
}

/**
 * Returns sorted unique tags from projects that match the selected tags.
 * When selectedTags is empty, returns tags from all projects.
 * Narrows the available tags as more tags are selected.
 */
export function getAvailableTags(
  projects: CryptoProject[],
  selectedTags: string[],
): string[] {
  const filtered = filterByTags(projects, selectedTags);
  const tagsSet = new Set<string>();
  filtered.forEach((project) => {
    project.tags.forEach((tag) => tagsSet.add(tag));
  });
  return Array.from(tagsSet).sort();
}
