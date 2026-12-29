// Characterization of github-pages-blog/index.html (#659): the page's scripts
// run in document order and render the same content after being split out.
import fs from "fs";
import path from "path";

const root = path.resolve(__dirname, "../../github-pages-blog");

function renderPage() {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const page = new DOMParser().parseFromString(html, "text/html");
  document.head.innerHTML = page.head.innerHTML;
  document.body.innerHTML = page.body.innerHTML;
  HTMLElement.prototype.scrollTo = () => {};
  // Classic scripts share one global scope, so evaluate them as one program.
  const source = Array.from(document.querySelectorAll("script"))
    .filter((s) => !s.getAttribute("src")?.startsWith("http"))
    .map((s) => {
      const src = s.getAttribute("src");
      return src
        ? fs.readFileSync(path.join(root, src), "utf8")
        : s.textContent;
    })
    .join("\n");
  new Function(source)();
}

describe("GitHub Pages blog index", () => {
  beforeAll(renderPage);
  const text = (selector: string) =>
    Array.from(document.querySelectorAll(selector), (el) =>
      el.textContent?.trim(),
    );

  it("renders the project grid and featured carousel", () => {
    expect(text("#projects-grid .card-title")).toEqual([
      "ats-fill",
      "bb-mcp",
      "darkmoon",
      "fire",
      "games",
      "kryptos",
      "motor-pool",
      "nitsuah-io",
      "stash",
      "vigil",
      "vhs",
    ]);
    expect(text("#carousel-track .project-name")).toEqual([
      "darkmoon",
      "vigil",
      "fire",
      "kryptos",
      "games",
      "vhs",
    ]);
    expect(document.querySelectorAll(".carousel-indicator")).toHaveLength(6);
    expect(
      (document.getElementById("carousel-prev") as HTMLButtonElement).disabled,
    ).toBe(true);
  });

  it("renders the three latest posts", () => {
    expect(
      Array.from(document.querySelectorAll("#latest-posts a"), (a) =>
        a.getAttribute("href"),
      ),
    ).toEqual([
      "./blog/portfolio-netlify-docker/",
      "./blog/ollama-neon-fullstack/",
      "./blog/chrome-extension-cicd/",
    ]);
  });

  it("links only to stylesheets and scripts that exist", () => {
    const local = Array.from(
      document.querySelectorAll("link[rel=stylesheet], script[src]"),
      (el) => el.getAttribute("href") ?? el.getAttribute("src") ?? "",
    ).filter((url) => !url.startsWith("http"));
    for (const url of local) {
      expect(fs.existsSync(path.join(root, url))).toBe(true);
    }
  });
});
