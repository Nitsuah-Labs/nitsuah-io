    // Render latest posts (first 3)
    const latestPosts = document.getElementById('latest-posts');
    blogPosts.filter(p => p.published).slice(0, 3).forEach(post => {
      const item = document.createElement('a');
      item.href = `./blog/${post.slug}/`;
      item.className = 'blog-item';
      item.innerHTML = `
        <time class="blog-date" datetime="${post.date}">${post.date}</time>
        <div class="blog-content">
          <h3>${post.title}</h3>
          <p class="blog-excerpt">${post.excerpt}</p>
          <div class="blog-tags">
            <span class="blog-category">${post.category}</span>
            ${post.tags.slice(0, 2).map(t => `<span class="blog-category">${t}</span>`).join('')}
          </div>
        </div>
      `;
      latestPosts.appendChild(item);
    });
