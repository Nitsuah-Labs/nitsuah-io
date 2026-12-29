    const projects = [
      { name: "ats-fill", desc: "Chrome extension that reads a job posting and fills out the application using your own API key — no server, nothing tracked", url: "https://github.com/nitsuah/ats-fill", liveUrl: "https://nitsuah.github.io/ats-fill/", tags: ["Chrome Extension", "AI", "Privacy"] },
      { name: "bb-mcp", desc: "MCP server that puts the Blackboard Learn API in front of LLM clients, with role-based access control", url: "https://github.com/nitsuah/bb-mcp", pageUrl: "https://nitsuah.github.io/bb-mcp/", tags: ["MCP", "Blackboard", "TypeScript"] },
      { name: "darkmoon", desc: "Solo browser combat game — React 19, Three.js, Socket.io. Multiplayer and mobile in progress", url: "https://github.com/nitsuah/darkmoon", liveUrl: "https://darkmoon.dev", tags: ["React 19", "Three.js", "Socket.io"] },
      { name: "fire", desc: "Self-hosted FIRE tracker — net worth, projections, and a read-only MCP server for LLM clients; your financial data stays on your machine", url: "https://github.com/nitsuah/fire", liveUrl: "https://fire.nitsuah.io/", pageUrl: "https://nitsuah.github.io/fire/", tags: ["Go", "PostgreSQL", "MCP"] },
      { name: "games", desc: "Browser arcade — seven classic games (asteroids, tanks, breakout, snake, and more) rebuilt in Next.js and Three.js", url: "https://github.com/nitsuah/games", liveUrl: "https://arcade.nitsuah.io", tags: ["Next.js", "Three.js", "Games"] },
      { name: "kryptos", desc: "An ongoing attempt at the CIA's unsolved Kryptos K4 cipher — classical cryptanalysis, automated hypothesis testing, reproducible results", url: "https://github.com/nitsuah/kryptos", liveUrl: "https://kryptos.nitsuah.io/", tags: ["Cryptanalysis", "Python", "Research"] },
      { name: "motor-pool", desc: "Local-first console for chatting with and comparing multiple LLMs (Ollama, Docker Model Runners) — safety rails and full request tracing, nothing leaves your machine", url: "https://github.com/nitsuah/motor-pool", pageUrl: "https://nitsuah.github.io/motor-pool/", tags: ["Ollama", "React", "TypeScript"] },
      { name: "nitsuah-io", desc: "Personal site and project showcase", url: "https://github.com/Nitsuah-Labs/nitsuah-io", liveUrl: "https://nitsuah.io", tags: ["Next.js", "Tailwind", "TypeScript"] },
      { name: "stash", desc: "Public Obsidian vault and agent automation system — scheduled routines, repo mirrors, linked project notes, audits, and CI-backed knowledge management", url: "https://github.com/nitsuah/stash", pageUrl: "https://nitsuah.github.io/stash/", tags: ["Obsidian", "Automation", "TypeScript"] },
      { name: "vigil", desc: "Points at a GitHub repo, audits its docs, CI, tests, and security, and opens PRs with the fixes", url: "https://github.com/nitsuah/vigil", liveUrl: "https://vigil.nitsuah.io/", pageUrl: "https://nitsuah.github.io/vigil/", tags: ["Security", "GitHub", "Automation"] },
      { name: "vhs", desc: "Scan tapes with barcode or AI vision, track condition and value, and manage your collection with optional serverless deployment", url: "https://github.com/nitsuah/vhs", liveUrl: "https://vhs.nitsuah.io/", pageUrl: "https://nitsuah.github.io/vhs/", tags: ["AI Vision", "Next.js", "Collection"] }
    ];

    // Render projects
    const projectsGrid = document.getElementById('projects-grid');
    projects.forEach(p => {
      const card = document.createElement('a');
      card.href = p.url;
      card.target = '_blank';
      card.rel = 'noopener';
      card.className = 'card';
      let linksHtml = '<div class="card-links">';
      if (p.liveUrl) {
        linksHtml += `<a href="${p.liveUrl}" class="card-link card-link-live" target="_blank" rel="noopener">▶ LIVE</a>`;
      }
      if (p.pageUrl) {
        linksHtml += `<a href="${p.pageUrl}" class="card-link card-link-page" target="_blank" rel="noopener">▣ PAGE</a>`;
      }
      linksHtml += '</div>';
      card.innerHTML = `
        <div class="card-header">
          <h3 class="card-title">${p.name}</h3>
        </div>
        <p style="color: var(--fg-muted); font-size: 0.875rem; margin-bottom: 16px; line-height: 1.6;">${p.desc}</p>
        ${linksHtml}
        <div class="card-tags">
          ${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
      `;
      projectsGrid.appendChild(card);
    });
