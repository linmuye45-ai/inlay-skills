# AI Readiness Scoring Reference

The Inlay AI Readiness Audit evaluates websites across 11 categories. Each category is weighted based on its importance for AI agent discoverability and interaction.

## Grading Scale

| Grade | Score Range | Meaning |
|-------|------------|---------|
| A+ | 90–100 | Excellent — fully optimized for AI agents |
| A | 80–89 | Great — minor improvements possible |
| B | 70–79 | Good — some gaps to address |
| C | 60–69 | Fair — significant room for improvement |
| D | 40–59 | Poor — major gaps in AI readiness |
| F | 0–39 | Failing — not ready for AI agents |

## Categories

### 1. llms.txt (High Weight)
Whether the site has a well-structured `llms.txt` and/or `llms-full.txt` file at the root. This file tells AI models what the site does, its key pages, and how to interact with it. Think of it as `robots.txt` for LLMs.

**Checks:** File exists, valid format, completeness, links to key resources.

### 2. MCP Server (High Weight)
Whether the site exposes an MCP (Model Context Protocol) server that AI agents can connect to. MCP servers let agents take actions on behalf of users — search, retrieve data, interact with APIs.

**Checks:** MCP endpoint discoverable, tools listed, tools functional.

### 3. Structured Data (High Weight)
JSON-LD / schema.org markup that helps AI agents understand page content semantically. Includes Organization, Product, Article, FAQ, HowTo, and other schema types.

**Checks:** Valid JSON-LD present, schema types appropriate, no errors.

### 4. Meta Quality (Medium Weight)
Title tags, meta descriptions, Open Graph tags, and Twitter cards. These are the first things AI agents see when evaluating a page.

**Checks:** Title length and quality, description present and descriptive, OG tags complete.

### 5. Semantic HTML (Medium Weight)
Proper use of HTML5 semantic elements — headings hierarchy, landmarks (`<nav>`, `<main>`, `<article>`), ARIA labels. Helps AI agents parse page structure.

**Checks:** H1 present, heading hierarchy logical, semantic elements used, no div soup.

### 6. Robots & Crawling (Medium Weight)
Whether AI bots are allowed to crawl the site. Many sites accidentally block AI crawlers in robots.txt.

**Checks:** robots.txt exists, AI bots not blocked (GPTBot, ClaudeBot, PerplexityBot, etc.), sitemap referenced.

### 7. Performance (Medium Weight)
Page load speed and Core Web Vitals signals. Slow sites get deprioritized by AI search engines.

**Checks:** Response time, page size, basic performance signals.

### 8. Security (Low Weight)
HTTPS, security headers, content security policy. Basic trust signals for AI agents.

**Checks:** HTTPS enabled, HSTS, basic security headers.

### 9. Accessibility (Low Weight)
Basic accessibility signals that correlate with well-structured, machine-readable content.

**Checks:** Alt text on images, form labels, color contrast signals.

### 10. Content Quality (Medium Weight)
How well-structured and readable the content is. AI agents prefer clear, well-organized content with good information density.

**Checks:** Content length, readability, structure, use of lists and tables.

### 11. AI Signals (High Weight)
Overall AI-specific discoverability markers — a composite of signals that indicate the site is designed to work with AI agents.

**Checks:** Combined signal from llms.txt, MCP, structured data, and other AI-specific features.
