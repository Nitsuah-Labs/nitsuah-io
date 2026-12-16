/**
 * @jest-environment node
 */
const blogPosts = require("../blog-posts");

describe("blogPosts data", () => {
  it("exports a non-empty array", () => {
    expect(Array.isArray(blogPosts)).toBe(true);
    expect(blogPosts.length).toBeGreaterThan(0);
  });

  it("has exactly 11 posts", () => {
    expect(blogPosts).toHaveLength(11);
  });

  it("every slug is a unique non-empty string", () => {
    const slugs = blogPosts.map((p) => p.slug);
    expect(slugs.every((s) => typeof s === "string" && s.length > 0)).toBe(true);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("every entry has required fields with correct types", () => {
    for (const post of blogPosts) {
      expect(typeof post.slug).toBe("string");
      expect(post.slug.length).toBeGreaterThan(0);

      expect(typeof post.id).toBe("string");
      expect(post.id.length).toBeGreaterThan(0);

      expect(typeof post.excerpt).toBe("string");
      expect(post.excerpt.length).toBeGreaterThan(0);

      expect(typeof post.readTime).toBe("string");
      expect(post.readTime.length).toBeGreaterThan(0);

      expect(typeof post.category).toBe("string");
      expect(post.category.length).toBeGreaterThan(0);

      expect(Array.isArray(post.tags)).toBe(true);
      expect(post.tags.every((t) => typeof t === "string")).toBe(true);

      expect(typeof post.published).toBe("boolean");

      expect(typeof post.content).toBe("string");
      expect(post.content.length).toBeGreaterThan(0);
    }
  });

  it("at least one post is published", () => {
    expect(blogPosts.some((p) => p.published === true)).toBe(true);
  });
});