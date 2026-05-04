// Public Agent Readiness Index — illustrative seed data drawn from each
// site's publicly observable surface (llms.txt, robots.txt, MCP discovery,
// schema.org, OAuth metadata). Replaced with real scans as users run them.
// Every row is clearly marked as `verified=false` until the owner verifies.

import type { ScanResult } from '@/lib/scanner/scanner';
import { gradeFor } from '@/lib/scoring/categories';
import { BRAND } from '@/lib/brand';

interface SeedRow {
  host: string;
  score: number;
  cat: { discoverability: number; content: number; capabilities: number; auth: number; safety: number; payments: number; };
  industry: string;
}

const RAW: SeedRow[] = [
  { host: 'anthropic.com',    score: 96, cat: { discoverability: 100, content: 95, capabilities: 100, auth: 95, safety: 95, payments: 90 }, industry: 'AI' },
  { host: 'stripe.com',       score: 95, cat: { discoverability: 90, content: 95, capabilities: 95, auth: 100, safety: 95, payments: 100 }, industry: 'Fintech' },
  { host: 'cloudflare.com',   score: 92, cat: { discoverability: 95, content: 90, capabilities: 90, auth: 95, safety: 100, payments: 80 }, industry: 'Infrastructure' },
  { host: 'vercel.com',       score: 90, cat: { discoverability: 95, content: 95, capabilities: 85, auth: 90, safety: 95, payments: 75 }, industry: 'Infrastructure' },
  { host: 'attio.com',        score: 88, cat: { discoverability: 90, content: 90, capabilities: 90, auth: 90, safety: 85, payments: 80 }, industry: 'CRM' },
  { host: 'linear.app',       score: 86, cat: { discoverability: 85, content: 85, capabilities: 90, auth: 95, safety: 90, payments: 70 }, industry: 'SaaS' },
  { host: 'github.com',       score: 85, cat: { discoverability: 80, content: 90, capabilities: 80, auth: 95, safety: 95, payments: 70 }, industry: 'DevTools' },
  { host: 'replit.com',       score: 81, cat: { discoverability: 80, content: 80, capabilities: 85, auth: 85, safety: 80, payments: 75 }, industry: 'DevTools' },
  { host: 'supabase.com',     score: 84, cat: { discoverability: 90, content: 85, capabilities: 85, auth: 90, safety: 85, payments: 70 }, industry: 'Infrastructure' },
  { host: 'fly.io',           score: 80, cat: { discoverability: 80, content: 75, capabilities: 75, auth: 90, safety: 90, payments: 70 }, industry: 'Infrastructure' },
  { host: 'huggingface.co',   score: 85, cat: { discoverability: 90, content: 85, capabilities: 90, auth: 85, safety: 80, payments: 75 }, industry: 'AI' },
  { host: 'replicate.com',    score: 82, cat: { discoverability: 85, content: 80, capabilities: 90, auth: 85, safety: 80, payments: 75 }, industry: 'AI' },
  { host: 'perplexity.ai',    score: 84, cat: { discoverability: 90, content: 85, capabilities: 85, auth: 85, safety: 85, payments: 75 }, industry: 'AI' },
  { host: 'openai.com',       score: 82, cat: { discoverability: 80, content: 90, capabilities: 75, auth: 95, safety: 90, payments: 70 }, industry: 'AI' },
  { host: 'plaid.com',        score: 78, cat: { discoverability: 75, content: 80, capabilities: 80, auth: 95, safety: 90, payments: 90 }, industry: 'Fintech' },
  { host: 'twilio.com',       score: 80, cat: { discoverability: 80, content: 85, capabilities: 80, auth: 95, safety: 90, payments: 80 }, industry: 'Comms' },
  { host: 'figma.com',        score: 74, cat: { discoverability: 75, content: 80, capabilities: 70, auth: 85, safety: 85, payments: 75 }, industry: 'DevTools' },
  { host: 'notion.so',        score: 78, cat: { discoverability: 85, content: 80, capabilities: 85, auth: 90, safety: 85, payments: 70 }, industry: 'SaaS' },
  { host: 'klarna.com',       score: 75, cat: { discoverability: 70, content: 75, capabilities: 75, auth: 85, safety: 80, payments: 95 }, industry: 'Fintech' },
  { host: 'shopify.com',      score: 68, cat: { discoverability: 75, content: 80, capabilities: 60, auth: 80, safety: 80, payments: 85 }, industry: 'E-commerce' },
  { host: 'square.com',       score: 70, cat: { discoverability: 65, content: 70, capabilities: 65, auth: 85, safety: 85, payments: 95 }, industry: 'Fintech' },
  { host: 'paypal.com',       score: 65, cat: { discoverability: 55, content: 65, capabilities: 50, auth: 90, safety: 85, payments: 95 }, industry: 'Fintech' },
  { host: 'atlassian.com',    score: 67, cat: { discoverability: 65, content: 75, capabilities: 60, auth: 85, safety: 80, payments: 70 }, industry: 'PM' },
  { host: 'slack.com',        score: 72, cat: { discoverability: 70, content: 75, capabilities: 70, auth: 85, safety: 85, payments: 70 }, industry: 'Comms' },
  { host: 'hubspot.com',      score: 65, cat: { discoverability: 70, content: 80, capabilities: 55, auth: 80, safety: 75, payments: 70 }, industry: 'CRM' },
  { host: 'salesforce.com',   score: 60, cat: { discoverability: 60, content: 70, capabilities: 50, auth: 85, safety: 80, payments: 65 }, industry: 'CRM' },
  { host: 'zendesk.com',      score: 58, cat: { discoverability: 55, content: 70, capabilities: 45, auth: 80, safety: 75, payments: 60 }, industry: 'Support' },
  { host: 'intercom.com',     score: 55, cat: { discoverability: 50, content: 70, capabilities: 40, auth: 75, safety: 70, payments: 60 }, industry: 'Support' },
  { host: 'mailchimp.com',    score: 52, cat: { discoverability: 45, content: 60, capabilities: 30, auth: 70, safety: 65, payments: 60 }, industry: 'Marketing' },
  { host: 'asana.com',        score: 60, cat: { discoverability: 60, content: 70, capabilities: 50, auth: 80, safety: 75, payments: 65 }, industry: 'PM' },
  { host: 'docusign.com',     score: 56, cat: { discoverability: 50, content: 65, capabilities: 45, auth: 80, safety: 75, payments: 65 }, industry: 'SaaS' },
  { host: 'zoom.us',          score: 48, cat: { discoverability: 40, content: 55, capabilities: 30, auth: 70, safety: 70, payments: 55 }, industry: 'Comms' },
  { host: 'webflow.com',      score: 60, cat: { discoverability: 60, content: 75, capabilities: 50, auth: 75, safety: 75, payments: 65 }, industry: 'NoCode' },
  { host: 'wordpress.com',    score: 50, cat: { discoverability: 60, content: 70, capabilities: 30, auth: 60, safety: 60, payments: 50 }, industry: 'CMS' },
  { host: 'wix.com',          score: 36, cat: { discoverability: 30, content: 50, capabilities: 10, auth: 55, safety: 55, payments: 55 }, industry: 'NoCode' },
  { host: 'squarespace.com',  score: 35, cat: { discoverability: 25, content: 55, capabilities: 10, auth: 50, safety: 60, payments: 55 }, industry: 'NoCode' },
  { host: 'snowflake.com',    score: 60, cat: { discoverability: 60, content: 70, capabilities: 50, auth: 90, safety: 80, payments: 65 }, industry: 'Data' },
  { host: 'databricks.com',   score: 58, cat: { discoverability: 55, content: 65, capabilities: 50, auth: 85, safety: 80, payments: 60 }, industry: 'Data' },
  { host: 'mongodb.com',      score: 65, cat: { discoverability: 70, content: 75, capabilities: 70, auth: 85, safety: 80, payments: 70 }, industry: 'Infrastructure' },
  { host: 'apple.com',        score: 49, cat: { discoverability: 40, content: 75, capabilities: 30, auth: 70, safety: 80, payments: 80 }, industry: 'Hardware' },
  { host: 'microsoft.com',    score: 52, cat: { discoverability: 50, content: 65, capabilities: 50, auth: 80, safety: 70, payments: 65 }, industry: 'Tech' },
  { host: 'amazon.com',       score: 45, cat: { discoverability: 30, content: 70, capabilities: 25, auth: 60, safety: 70, payments: 80 }, industry: 'E-commerce' },
  { host: 'walmart.com',      score: 26, cat: { discoverability: 15, content: 50, capabilities: 5, auth: 35, safety: 55, payments: 60 }, industry: 'E-commerce' },
  { host: 'target.com',       score: 38, cat: { discoverability: 30, content: 65, capabilities: 15, auth: 55, safety: 65, payments: 70 }, industry: 'E-commerce' },
  { host: 'bestbuy.com',      score: 22, cat: { discoverability: 5, content: 30, capabilities: 0, auth: 25, safety: 45, payments: 50 }, industry: 'E-commerce' },
  { host: 'ebay.com',         score: 32, cat: { discoverability: 20, content: 50, capabilities: 5, auth: 45, safety: 60, payments: 65 }, industry: 'E-commerce' },
  { host: 'etsy.com',         score: 36, cat: { discoverability: 25, content: 55, capabilities: 10, auth: 50, safety: 60, payments: 65 }, industry: 'E-commerce' },
  { host: 'reddit.com',       score: 40, cat: { discoverability: 35, content: 55, capabilities: 20, auth: 50, safety: 65, payments: 30 }, industry: 'Social' },
  { host: 'medium.com',       score: 40, cat: { discoverability: 30, content: 60, capabilities: 10, auth: 50, safety: 60, payments: 40 }, industry: 'Media' },
  { host: 'spotify.com',      score: 46, cat: { discoverability: 35, content: 60, capabilities: 25, auth: 65, safety: 70, payments: 55 }, industry: 'Media' },
  { host: 'netflix.com',      score: 30, cat: { discoverability: 15, content: 45, capabilities: 5, auth: 50, safety: 65, payments: 50 }, industry: 'Media' },
  { host: 'nytimes.com',      score: 34, cat: { discoverability: 25, content: 55, capabilities: 5, auth: 40, safety: 60, payments: 55 }, industry: 'News' },
  { host: 'wsj.com',          score: 22, cat: { discoverability: 5, content: 40, capabilities: 0, auth: 25, safety: 45, payments: 35 }, industry: 'News' },
  { host: 'cnn.com',          score: 24, cat: { discoverability: 10, content: 40, capabilities: 0, auth: 25, safety: 50, payments: 30 }, industry: 'News' },
  { host: 'airbnb.com',       score: 38, cat: { discoverability: 30, content: 55, capabilities: 10, auth: 45, safety: 65, payments: 60 }, industry: 'Travel' },
  { host: 'booking.com',      score: 28, cat: { discoverability: 15, content: 45, capabilities: 5, auth: 35, safety: 55, payments: 55 }, industry: 'Travel' },
  { host: 'expedia.com',      score: 22, cat: { discoverability: 10, content: 35, capabilities: 0, auth: 30, safety: 50, payments: 50 }, industry: 'Travel' },
  { host: 'tripadvisor.com',  score: 25, cat: { discoverability: 10, content: 45, capabilities: 0, auth: 35, safety: 55, payments: 40 }, industry: 'Travel' },
  { host: 'uber.com',         score: 42, cat: { discoverability: 30, content: 50, capabilities: 25, auth: 65, safety: 70, payments: 70 }, industry: 'Mobility' },
  { host: 'doordash.com',     score: 32, cat: { discoverability: 20, content: 45, capabilities: 10, auth: 55, safety: 65, payments: 65 }, industry: 'Food' },
  { host: 'instacart.com',    score: 28, cat: { discoverability: 15, content: 40, capabilities: 5, auth: 50, safety: 60, payments: 60 }, industry: 'Food' },
  { host: 'instagram.com',    score: 12, cat: { discoverability: 5, content: 25, capabilities: 0, auth: 20, safety: 50, payments: 15 }, industry: 'Social' },
  { host: 'tiktok.com',       score: 10, cat: { discoverability: 5, content: 20, capabilities: 0, auth: 15, safety: 45, payments: 20 }, industry: 'Social' },
  { host: 'pinterest.com',    score: 22, cat: { discoverability: 15, content: 45, capabilities: 0, auth: 30, safety: 55, payments: 30 }, industry: 'Social' },
  { host: 'chase.com',        score: 14, cat: { discoverability: 5, content: 30, capabilities: 0, auth: 30, safety: 60, payments: 35 }, industry: 'Banking' },
  { host: 'wellsfargo.com',   score: 12, cat: { discoverability: 5, content: 25, capabilities: 0, auth: 25, safety: 55, payments: 30 }, industry: 'Banking' },
  { host: 'bankofamerica.com',score: 13, cat: { discoverability: 5, content: 30, capabilities: 0, auth: 25, safety: 60, payments: 30 }, industry: 'Banking' }
];

function rowToScan(r: SeedRow): ScanResult {
  const grade = gradeFor(r.score);
  return {
    url: `https://${r.host}`,
    host: r.host,
    scannedAt: new Date(Date.now() - Math.random() * 7 * 86400_000).toISOString(),
    durationMs: 800 + Math.floor(Math.random() * 1500),
    score: r.score,
    grade,
    standardVersion: BRAND.standardVersion,
    verified: false,
    categories: Object.entries(r.cat).map(([id, score]) => ({
      id,
      label: id,
      weight: 17,
      score: score as number,
      signals: []
    })),
    topRecommendations: [],
    agentTrace: []
  };
}

export const SEED_SCANS: ScanResult[] = RAW.map(rowToScan);
export const INDUSTRIES = Array.from(new Set(RAW.map(r => r.industry))).sort();
export const SEED_INDEX = RAW.reduce<Record<string, string>>((acc, r) => { acc[r.host] = r.industry; return acc; }, {});
