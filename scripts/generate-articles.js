
const fs = require('fs');
const path = require('path');

const blogPosts = require('./blog-posts');

function markdownToHtml(markdown) {
  let html = markdown;

  // Code blocks
  html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, (match, lang, code) => {
    return `<pre><code class="language-${lang || ''}">${code.trim()}</code></pre>`;
  });

  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

  // Headers
  html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');

  // Bold
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

  // Italic
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');

  // Links
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');

  // Lists
  html = html.replace(/^\- (.+)$/gm, '<li>$1</li>');
  html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');

  // Paragraphs - split by double newlines
  const paragraphs = html.split('\n\n');
  html = paragraphs.map(p => {
    p = p.trim();
    if (!p) return '';
    if (p.startsWith('<h2') || p.startsWith('<h3') || p.startsWith('<pre') || p.startsWith('<ul') || p.startsWith('<li')) {
      return p;
    }
    return `<p>${p}</p>`;
  }).join('\n\n');

  // Clean up any double paragraph tags
  html = html.replace(/<p>\s*<h2/g, '<h2').replace(/<\/h2>\s*<\/p>/g, '</h2>');
  html = html.replace(/<p>\s*<h3/g, '<h3').replace(/<\/h3>\s*<\/p>/g, '</h3>');
  html = html.replace(/<p>\s*<pre/g, '<pre').replace(/<\/pre>\s*<\/p>/g, '</pre>');
  html = html.replace(/<p>\s*<ul/g, '<ul').replace(/<\/ul>\s*<\/p>/g, '</ul>');

  return html;
}

function generateArticlePage(post) {
  const articleHtml = markdownToHtml(post.content);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${post.title} — nitsuah</title>
  <meta name="description" content="${post.excerpt}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg: #0a0a0b;
      --bg-elevated: #111113;
      --fg: #fafafa;
      --fg-muted: #71717a;
      --accent: #58a6ff;
      --accent-hover: #79b8ff;
      --border: #27272a;
      --card: #141416;
      --card-hover: #18181b;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    html { scroll-behavior: smooth; }

    body {
      font-family: 'JetBrains Mono', monospace;
      background: var(--bg);
      color: var(--fg);
      line-height: 1.6;
      min-height: 100vh;
      -webkit-font-smoothing: antialiased;
    }

    a { color: inherit; text-decoration: none; }
    a:hover { color: var(--accent); }

    .container { max-width: 900px; margin: 0 auto; padding: 0 24px; }

    header {
      position: sticky;
      top: 0;
      z-index: 100;
      background: rgba(10, 10, 11, 0.9);
      backdrop-filter: blur(8px);
      border-bottom: 1px solid var(--border);
      padding: 16px 0;
    }

    .header-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
    }

    .logo {
      font-family: 'Space Mono', monospace;
      font-weight: 700;
      font-size: 1.25rem;
      letter-spacing: -0.02em;
    }

    .logo span { color: var(--accent); }

    nav { display: flex; gap: 32px; }

    .nav-link {
      font-size: 0.875rem;
      color: var(--fg-muted);
      transition: color 0.15s;
      position: relative;
    }

    .nav-link:hover,
    .nav-link.active { color: var(--fg); }

    .nav-link.active::after {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 0;
      right: 0;
      height: 2px;
      background: var(--accent);
    }

    .article-header {
      padding: 60px 0 40px;
      text-align: center;
      max-width: 720px;
      margin: 0 auto;
    }

    .article-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      font-size: 0.875rem;
      color: var(--fg-muted);
      margin-bottom: 16px;
      justify-content: center;
    }

    .article-title {
      font-family: 'Space Mono', monospace;
      font-weight: 700;
      font-size: clamp(1.75rem, 3vw, 2.5rem);
      line-height: 1.2;
      letter-spacing: -0.02em;
    }

    article {
      max-width: 720px;
      margin: 0 auto;
    }

    .article-body {
      font-size: 1.0625rem;
      line-height: 1.85;
      color: var(--fg);
    }

    .article-body h2 {
      font-family: 'Space Mono', monospace;
      font-weight: 700;
      font-size: 1.375rem;
      margin: 40px 0 16px;
      padding-bottom: 8px;
      border-bottom: 1px solid var(--border);
    }

    .article-body h3 {
      font-family: 'Space Mono', monospace;
      font-weight: 700;
      font-size: 1.125rem;
      margin: 32px 0 12px;
    }

    .article-body p { margin-bottom: 16px; }

    .article-body ul, .article-body ol { margin: 16px 0 16px 24px; }

    .article-body li { margin-bottom: 8px; }

    .article-body code {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.9em;
      background: var(--bg-elevated);
      padding: 2px 6px;
      border-radius: 4px;
      border: 1px solid var(--border);
    }

    .article-body pre {
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 16px;
      overflow-x: auto;
      margin: 24px 0;
    }

    .article-body pre code {
      background: transparent;
      padding: 0;
      border: none;
      font-size: 0.875rem;
      line-height: 1.7;
    }

    .article-body a {
      color: var(--accent);
      text-decoration: underline;
      text-underline-offset: 2px;
    }

    .article-body blockquote {
      border-left: 3px solid var(--accent);
      padding-left: 16px;
      margin: 24px 0;
      color: var(--fg-muted);
      font-style: italic;
    }

    .article-body strong { color: var(--fg); }
    .article-body em { color: var(--fg-muted); }

    .back-link {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 12px 24px;
      font-size: 0.875rem;
      font-weight: 500;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: transparent;
      color: var(--fg);
      cursor: pointer;
      transition: all 0.15s;
      margin-top: 40px;
    }

    .back-link:hover {
      border-color: var(--accent);
      background: var(--bg-elevated);
      color: var(--accent);
    }

    footer {
      border-top: 1px solid var(--border);
      padding: 40px 0;
      text-align: center;
      color: var(--fg-muted);
      font-size: 0.875rem;
    }

    .footer-links { display: flex; gap: 24px; justify-content: center; margin-bottom: 16px; flex-wrap: wrap; }

    .footer-links a { color: var(--fg-muted); }
    .footer-links a:hover { color: var(--accent); }

    @media (max-width: 640px) {
      .article-header { padding: 40px 0 30px; }
      nav { display: none; }
    }

    :focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }

    ::selection { background: var(--accent); color: var(--bg); }
  </style>
<!-- Showcase kit: click-to-expand images, fullscreen button on videos. Spec: https://github.com/nitsuah/.github/blob/main/showcase/STANDARD.md -->
<script src="https://cdn.jsdelivr.net/gh/nitsuah/.github@a94cae3fa28c0a330d39cd95b276a1bdcec6aeb2/showcase/expand.js" integrity="sha384-nth7y4aQjLJFGqWBxwbKa4BHYVZYU9oERlUeb0++cGUXmeF8LTMC0BykhOdMbpRT" crossorigin="anonymous" defer></script>
</head>
<body>
  <header>
    <div class="container header-inner">
      <a href="../" class="logo">nitsuah<span>.</span></a>
      <nav>
        <a href="../" class="nav-link">Profile</a>
        <a href="../blog/" class="nav-link active">Blogs</a>
        <a href="https://github.com/nitsuah" class="nav-link" target="_blank" rel="noopener">GitHub</a>
      </nav>
    </div>
  </header>

  <main class="container">
    <section class="article-header">
      <div class="article-meta">
        <span>${post.category}</span>
        <span>${post.date}</span>
        <span>${post.readTime}</span>
      </div>
      <h1 class="article-title">${post.title}</h1>
    </section>

    <article>
      <div class="article-body">
        ${articleHtml}
      </div>

      <a href="../blog/" class="back-link">← Back to Blogs</a>
    </article>
  </main>

  <footer>
    <div class="container">
      <div class="footer-links">
        <a href="https://github.com/nitsuah" target="_blank" rel="noopener">GitHub</a>
        <a href="https://linkedin.com/in/austinjhardy" target="_blank" rel="noopener">LinkedIn</a>
        <a href="https://nitsuah.io" target="_blank" rel="noopener">Portfolio</a>
        <a href="mailto:austin@nitsuah.io">Email</a>
      </div>
      <p>"Ut prosim" — I may serve.</p>
      <p style="font-size: 0.75rem; margin-top: 8px;">Built with GitHub Pages · Source on <a href="https://github.com/Nitsuah-Labs/nitsuah-io" target="_blank" rel="noopener">GitHub</a></p>
    </div>
  </footer>
</body>
</html>`;
}

const outputDir = path.join(__dirname, 'github-pages-blog', 'blog');
blogPosts.filter(p => p.published).forEach(post => {
  const articleDir = path.join(outputDir, post.slug);
  if (!fs.existsSync(articleDir)) {
    fs.mkdirSync(articleDir, { recursive: true });
  }
  const articleHtml = generateArticlePage(post);
  fs.writeFileSync(path.join(articleDir, 'index.html'), articleHtml);
  console.log(`Generated: blog/${post.slug}/index.html`);
});

console.log('All article pages generated!');
