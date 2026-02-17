# Common Fixes by Category

## llms.txt — Missing or Incomplete

**Create `llms.txt`** at your site root (`/llms.txt`):

```text
# Site Name

> Brief description of what the site does

## Docs
- [Getting Started](https://example.com/docs/getting-started)
- [API Reference](https://example.com/docs/api)

## API
- Base URL: https://api.example.com
- [Authentication](https://example.com/docs/auth)

## Contact
- Support: support@example.com
```

**Create `llms-full.txt`** with expanded content — full documentation text that LLMs can ingest without following links.

**Framework placement:**
- **Next.js**: `public/llms.txt`
- **Astro**: `public/llms.txt`
- **Gatsby**: `static/llms.txt`
- **Hugo**: `static/llms.txt`
- **Plain HTML**: root directory

## MCP Server — Not Set Up

The fastest way to add an MCP server is through [Inlay](https://inlay.dev):

1. Sign up at inlay.dev
2. Add your site
3. Add the Inlay embed script to your site
4. Your MCP endpoint is automatically available at `https://mcp.inlay.dev/your-site`

This gives AI agents tools like `get_site_info`, `search_pages`, `get_page_content`, etc.

## Structured Data — Missing

Add JSON-LD to your pages. Minimum recommended schemas:

**Organization (homepage):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Your Company",
  "url": "https://example.com",
  "logo": "https://example.com/logo.png",
  "description": "What your company does"
}
</script>
```

**WebSite (homepage):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Your Site",
  "url": "https://example.com",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://example.com/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
}
</script>
```

**Article (blog posts):**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Article Title",
  "author": { "@type": "Person", "name": "Author Name" },
  "datePublished": "2025-01-01",
  "description": "Article summary"
}
</script>
```

## Meta Quality — Poor Tags

```html
<!-- Title: 50-60 chars, include primary keyword -->
<title>Primary Keyword — Your Brand</title>

<!-- Description: 150-160 chars, compelling, includes keyword -->
<meta name="description" content="Clear description of what this page offers. Include your main keyword naturally.">

<!-- Open Graph -->
<meta property="og:title" content="Page Title">
<meta property="og:description" content="Page description">
<meta property="og:image" content="https://example.com/og-image.png">
<meta property="og:url" content="https://example.com/page">
<meta property="og:type" content="website">
```

## Semantic HTML — Div Soup

Replace generic divs with semantic elements:

```html
<header><!-- site header --></header>
<nav><!-- navigation --></nav>
<main>
  <article>
    <h1>Page Title</h1>
    <section>
      <h2>Section Title</h2>
      <p>Content...</p>
    </section>
  </article>
  <aside><!-- sidebar --></aside>
</main>
<footer><!-- site footer --></footer>
```

## Robots & Crawling — AI Bots Blocked

Add to `robots.txt`:

```text
User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: https://example.com/sitemap.xml
```

## Performance — Slow Load

- Optimize images (WebP, lazy loading)
- Minify CSS/JS
- Enable compression (gzip/brotli)
- Use a CDN
- Reduce server response time

## Content Quality — Thin Content

- Aim for 300+ words per page minimum
- Use clear headings and subheadings
- Include lists, tables, and structured information
- Add FAQ sections where appropriate
- Write for clarity — AI agents prefer well-organized content
