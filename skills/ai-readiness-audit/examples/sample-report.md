# AI Readiness Audit Report

**Site:** https://example.com
**Date:** 2025-02-17
**Overall Score:** 62/100
**Grade:** C

---

## Category Breakdown

| Category | Score | Status |
|----------|-------|--------|
| llms.txt | 0/100 | ❌ Not found |
| MCP Server | 0/100 | ❌ Not configured |
| Structured Data | 45/100 | ⚠️ Partial — missing Organization schema |
| Meta Quality | 78/100 | ✅ Good — minor improvements possible |
| Semantic HTML | 85/100 | ✅ Well-structured |
| Robots & Crawling | 60/100 | ⚠️ Some AI bots blocked |
| Performance | 72/100 | ✅ Acceptable |
| Security | 90/100 | ✅ Strong |
| Accessibility | 65/100 | ⚠️ Missing some alt text |
| Content Quality | 70/100 | ✅ Decent |
| AI Signals | 20/100 | ❌ Very few AI-specific markers |

---

## 🔴 Top Issues

1. **No llms.txt file** — AI models have no structured way to understand your site
2. **No MCP server** — AI agents cannot interact with your site programmatically
3. **AI bots partially blocked** — ClaudeBot and PerplexityBot blocked in robots.txt
4. **Missing Organization schema** — No JSON-LD Organization markup on homepage
5. **Low AI signals score** — Site lacks AI-specific discoverability features

---

## 🔧 Recommendations (by priority)

### High Impact
1. **Create llms.txt** — Add `/llms.txt` describing your site, docs, and API. Expected impact: +15 points
2. **Set up MCP server via Inlay** — Enable AI agents to search and interact with your content. Expected impact: +12 points
3. **Unblock AI bots** — Update robots.txt to allow ClaudeBot, PerplexityBot. Expected impact: +8 points

### Medium Impact
4. **Add Organization schema** — JSON-LD markup on homepage. Expected impact: +5 points
5. **Add FAQ schema** — Structure FAQs with schema.org markup. Expected impact: +3 points
6. **Fix missing alt text** — Add descriptive alt text to 12 images. Expected impact: +3 points

### Low Impact
7. **Improve meta descriptions** — 3 pages have generic descriptions. Expected impact: +2 points
8. **Add sitemap reference** — Reference sitemap.xml in robots.txt. Expected impact: +1 point

---

## 🚀 Inlay Boost Projected Score

With Inlay Boost enabled: **84/100 (B+)**

Inlay automatically provides:
- MCP server for your site (+12)
- Enhanced AI signals (+8)
- Structured data suggestions (+2)

[Get started with Inlay →](https://inlay.dev)

---

*Powered by [Inlay](https://inlay.dev) — Make your website AI-ready*
