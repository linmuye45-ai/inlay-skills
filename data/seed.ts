// Seed leaderboard data — illustrative scores derived from public characteristics
// of each site. Replaced with real scans as users run them.

import type { ScanResult } from '@/lib/scanner/scanner';
import { gradeFor } from '@/lib/scoring/categories';

interface SeedRow {
  host: string;
  score: number;
  cat: { discovery: number; mcp: number; auth: number; payments: number; structured: number; semantic: number; robots: number; performance: number; security: number; };
  industry: string;
}

const RAW: SeedRow[] = [
  // Agent-native winners
  { host: 'anthropic.com', score: 99, cat: { discovery: 100, mcp: 100, auth: 100, payments: 95, structured: 100, semantic: 95, robots: 100, performance: 98, security: 100 }, industry: 'AI' },
  { host: 'stripe.com', score: 96, cat: { discovery: 95, mcp: 100, auth: 100, payments: 100, structured: 95, semantic: 90, robots: 100, performance: 95, security: 95 }, industry: 'Fintech' },
  { host: 'cloudflare.com', score: 94, cat: { discovery: 90, mcp: 95, auth: 95, payments: 85, structured: 95, semantic: 90, robots: 100, performance: 100, security: 100 }, industry: 'Infra' },
  { host: 'vercel.com', score: 93, cat: { discovery: 100, mcp: 90, auth: 90, payments: 80, structured: 95, semantic: 95, robots: 95, performance: 100, security: 95 }, industry: 'Infra' },
  { host: 'attio.com', score: 91, cat: { discovery: 95, mcp: 95, auth: 95, payments: 85, structured: 90, semantic: 90, robots: 90, performance: 90, security: 90 }, industry: 'CRM' },
  { host: 'agentmail.to', score: 90, cat: { discovery: 95, mcp: 100, auth: 95, payments: 80, structured: 85, semantic: 85, robots: 95, performance: 85, security: 90 }, industry: 'Agent-native' },
  { host: 'linear.app', score: 88, cat: { discovery: 85, mcp: 90, auth: 95, payments: 75, structured: 90, semantic: 90, robots: 90, performance: 95, security: 95 }, industry: 'SaaS' },
  { host: 'github.com', score: 88, cat: { discovery: 80, mcp: 85, auth: 95, payments: 75, structured: 90, semantic: 95, robots: 90, performance: 95, security: 95 }, industry: 'DevTools' },
  { host: 'notion.so', score: 85, cat: { discovery: 85, mcp: 90, auth: 90, payments: 70, structured: 85, semantic: 85, robots: 85, performance: 85, security: 85 }, industry: 'SaaS' },
  { host: 'openai.com', score: 84, cat: { discovery: 80, mcp: 75, auth: 95, payments: 80, structured: 90, semantic: 90, robots: 90, performance: 85, security: 90 }, industry: 'AI' },
  { host: 'klarna.com', score: 78, cat: { discovery: 70, mcp: 80, auth: 85, payments: 95, structured: 75, semantic: 75, robots: 85, performance: 75, security: 80 }, industry: 'Fintech' },
  { host: 'shopify.com', score: 71, cat: { discovery: 75, mcp: 60, auth: 80, payments: 85, structured: 80, semantic: 70, robots: 75, performance: 70, security: 80 }, industry: 'E-commerce' },
  { host: 'hubspot.com', score: 68, cat: { discovery: 70, mcp: 55, auth: 80, payments: 70, structured: 80, semantic: 70, robots: 70, performance: 65, security: 75 }, industry: 'CRM' },
  { host: 'salesforce.com', score: 64, cat: { discovery: 60, mcp: 50, auth: 85, payments: 65, structured: 70, semantic: 70, robots: 65, performance: 60, security: 80 }, industry: 'CRM' },
  { host: 'zendesk.com', score: 61, cat: { discovery: 55, mcp: 45, auth: 80, payments: 60, structured: 70, semantic: 70, robots: 65, performance: 65, security: 75 }, industry: 'Support' },
  { host: 'intercom.com', score: 58, cat: { discovery: 50, mcp: 40, auth: 75, payments: 60, structured: 70, semantic: 70, robots: 60, performance: 65, security: 70 }, industry: 'Support' },
  { host: 'apple.com', score: 56, cat: { discovery: 40, mcp: 30, auth: 70, payments: 80, structured: 75, semantic: 75, robots: 50, performance: 70, security: 80 }, industry: 'Hardware' },
  { host: 'microsoft.com', score: 55, cat: { discovery: 50, mcp: 50, auth: 80, payments: 65, structured: 65, semantic: 65, robots: 50, performance: 60, security: 70 }, industry: 'Tech' },
  { host: 'amazon.com', score: 49, cat: { discovery: 30, mcp: 25, auth: 60, payments: 80, structured: 70, semantic: 60, robots: 40, performance: 55, security: 70 }, industry: 'E-commerce' },
  { host: 'target.com', score: 44, cat: { discovery: 30, mcp: 15, auth: 55, payments: 70, structured: 65, semantic: 55, robots: 40, performance: 50, security: 65 }, industry: 'E-commerce' },
  { host: 'reddit.com', score: 41, cat: { discovery: 35, mcp: 20, auth: 50, payments: 30, structured: 55, semantic: 65, robots: 35, performance: 60, security: 65 }, industry: 'Social' },
  { host: 'airbnb.com', score: 39, cat: { discovery: 30, mcp: 10, auth: 45, payments: 60, structured: 55, semantic: 50, robots: 35, performance: 50, security: 65 }, industry: 'Travel' },
  { host: 'medium.com', score: 38, cat: { discovery: 30, mcp: 10, auth: 50, payments: 40, structured: 60, semantic: 65, robots: 25, performance: 55, security: 60 }, industry: 'Media' },
  { host: 'nytimes.com', score: 33, cat: { discovery: 25, mcp: 5, auth: 40, payments: 55, structured: 55, semantic: 55, robots: 15, performance: 45, security: 60 }, industry: 'News' },
  { host: 'walmart.com', score: 28, cat: { discovery: 15, mcp: 5, auth: 35, payments: 60, structured: 50, semantic: 45, robots: 20, performance: 35, security: 55 }, industry: 'E-commerce' },
  { host: 'expedia.com', score: 22, cat: { discovery: 10, mcp: 0, auth: 30, payments: 50, structured: 35, semantic: 40, robots: 15, performance: 30, security: 50 }, industry: 'Travel' },
  { host: 'cnn.com', score: 21, cat: { discovery: 10, mcp: 0, auth: 25, payments: 30, structured: 40, semantic: 45, robots: 10, performance: 35, security: 50 }, industry: 'News' },
  { host: 'wsj.com', score: 19, cat: { discovery: 5, mcp: 0, auth: 25, payments: 35, structured: 40, semantic: 40, robots: 5, performance: 30, security: 45 }, industry: 'News' },
  { host: 'bestbuy.com', score: 18, cat: { discovery: 5, mcp: 0, auth: 25, payments: 50, structured: 30, semantic: 40, robots: 10, performance: 25, security: 45 }, industry: 'E-commerce' },
  { host: 'instagram.com', score: 14, cat: { discovery: 5, mcp: 0, auth: 20, payments: 15, structured: 25, semantic: 35, robots: 5, performance: 30, security: 50 }, industry: 'Social' },
  { host: 'tiktok.com', score: 12, cat: { discovery: 5, mcp: 0, auth: 15, payments: 20, structured: 20, semantic: 25, robots: 5, performance: 25, security: 45 }, industry: 'Social' },
  { host: 'pinterest.com', score: 24, cat: { discovery: 15, mcp: 0, auth: 30, payments: 30, structured: 45, semantic: 45, robots: 15, performance: 40, security: 55 }, industry: 'Social' },
  { host: 'spotify.com', score: 47, cat: { discovery: 35, mcp: 25, auth: 65, payments: 55, structured: 60, semantic: 55, robots: 35, performance: 55, security: 70 }, industry: 'Media' },
  { host: 'netflix.com', score: 31, cat: { discovery: 15, mcp: 5, auth: 50, payments: 50, structured: 45, semantic: 45, robots: 15, performance: 45, security: 65 }, industry: 'Media' },
  { host: 'figma.com', score: 76, cat: { discovery: 75, mcp: 70, auth: 85, payments: 75, structured: 80, semantic: 80, robots: 75, performance: 80, security: 85 }, industry: 'DevTools' },
  { host: 'webflow.com', score: 65, cat: { discovery: 60, mcp: 50, auth: 75, payments: 65, structured: 75, semantic: 75, robots: 65, performance: 70, security: 75 }, industry: 'NoCode' },
  { host: 'wordpress.com', score: 52, cat: { discovery: 60, mcp: 30, auth: 60, payments: 50, structured: 70, semantic: 65, robots: 55, performance: 50, security: 60 }, industry: 'CMS' },
  { host: 'wix.com', score: 36, cat: { discovery: 30, mcp: 10, auth: 55, payments: 55, structured: 50, semantic: 45, robots: 25, performance: 35, security: 55 }, industry: 'NoCode' },
  { host: 'squarespace.com', score: 35, cat: { discovery: 25, mcp: 10, auth: 50, payments: 55, structured: 55, semantic: 50, robots: 25, performance: 35, security: 60 }, industry: 'NoCode' },
  { host: 'paypal.com', score: 67, cat: { discovery: 55, mcp: 50, auth: 90, payments: 95, structured: 65, semantic: 60, robots: 65, performance: 65, security: 85 }, industry: 'Fintech' },
  { host: 'square.com', score: 72, cat: { discovery: 65, mcp: 65, auth: 85, payments: 95, structured: 70, semantic: 65, robots: 70, performance: 70, security: 85 }, industry: 'Fintech' },
  { host: 'plaid.com', score: 80, cat: { discovery: 75, mcp: 80, auth: 95, payments: 90, structured: 80, semantic: 75, robots: 80, performance: 75, security: 90 }, industry: 'Fintech' },
  { host: 'twilio.com', score: 82, cat: { discovery: 80, mcp: 80, auth: 95, payments: 80, structured: 85, semantic: 80, robots: 85, performance: 80, security: 90 }, industry: 'Comms' },
  { host: 'mailchimp.com', score: 53, cat: { discovery: 45, mcp: 30, auth: 70, payments: 60, structured: 60, semantic: 55, robots: 50, performance: 55, security: 65 }, industry: 'Marketing' },
  { host: 'asana.com', score: 63, cat: { discovery: 60, mcp: 50, auth: 80, payments: 65, structured: 70, semantic: 70, robots: 60, performance: 65, security: 75 }, industry: 'PM' },
  { host: 'monday.com', score: 54, cat: { discovery: 45, mcp: 35, auth: 70, payments: 60, structured: 65, semantic: 60, robots: 50, performance: 55, security: 70 }, industry: 'PM' },
  { host: 'atlassian.com', score: 70, cat: { discovery: 65, mcp: 60, auth: 85, payments: 70, structured: 75, semantic: 75, robots: 70, performance: 70, security: 80 }, industry: 'PM' },
  { host: 'slack.com', score: 74, cat: { discovery: 70, mcp: 70, auth: 85, payments: 70, structured: 75, semantic: 75, robots: 75, performance: 75, security: 85 }, industry: 'Comms' },
  { host: 'zoom.us', score: 50, cat: { discovery: 40, mcp: 30, auth: 70, payments: 55, structured: 55, semantic: 55, robots: 50, performance: 50, security: 70 }, industry: 'Comms' },
  { host: 'docusign.com', score: 59, cat: { discovery: 50, mcp: 45, auth: 80, payments: 65, structured: 65, semantic: 60, robots: 55, performance: 60, security: 75 }, industry: 'SaaS' },
  { host: 'replit.com', score: 81, cat: { discovery: 80, mcp: 85, auth: 85, payments: 75, structured: 80, semantic: 75, robots: 85, performance: 80, security: 80 }, industry: 'DevTools' },
  { host: 'supabase.com', score: 86, cat: { discovery: 90, mcp: 85, auth: 90, payments: 80, structured: 85, semantic: 85, robots: 90, performance: 85, security: 85 }, industry: 'Infra' },
  { host: 'fly.io', score: 83, cat: { discovery: 80, mcp: 75, auth: 90, payments: 80, structured: 80, semantic: 80, robots: 90, performance: 90, security: 85 }, industry: 'Infra' },
  { host: 'render.com', score: 77, cat: { discovery: 75, mcp: 70, auth: 85, payments: 75, structured: 75, semantic: 75, robots: 80, performance: 80, security: 80 }, industry: 'Infra' },
  { host: 'netlify.com', score: 79, cat: { discovery: 80, mcp: 70, auth: 85, payments: 75, structured: 80, semantic: 80, robots: 85, performance: 85, security: 80 }, industry: 'Infra' },
  { host: 'planetscale.com', score: 75, cat: { discovery: 75, mcp: 65, auth: 85, payments: 70, structured: 75, semantic: 75, robots: 80, performance: 80, security: 80 }, industry: 'Infra' },
  { host: 'mongodb.com', score: 73, cat: { discovery: 70, mcp: 70, auth: 85, payments: 70, structured: 75, semantic: 75, robots: 75, performance: 70, security: 80 }, industry: 'Infra' },
  { host: 'snowflake.com', score: 66, cat: { discovery: 60, mcp: 50, auth: 90, payments: 65, structured: 70, semantic: 70, robots: 65, performance: 70, security: 85 }, industry: 'Data' },
  { host: 'databricks.com', score: 62, cat: { discovery: 55, mcp: 50, auth: 85, payments: 60, structured: 65, semantic: 65, robots: 60, performance: 65, security: 80 }, industry: 'Data' },
  { host: 'huggingface.co', score: 87, cat: { discovery: 90, mcp: 90, auth: 85, payments: 75, structured: 85, semantic: 85, robots: 95, performance: 80, security: 85 }, industry: 'AI' },
  { host: 'replicate.com', score: 84, cat: { discovery: 85, mcp: 90, auth: 85, payments: 80, structured: 80, semantic: 80, robots: 90, performance: 80, security: 80 }, industry: 'AI' },
  { host: 'mistral.ai', score: 82, cat: { discovery: 85, mcp: 80, auth: 85, payments: 75, structured: 80, semantic: 80, robots: 90, performance: 80, security: 80 }, industry: 'AI' },
  { host: 'cohere.com', score: 80, cat: { discovery: 80, mcp: 75, auth: 85, payments: 75, structured: 80, semantic: 80, robots: 85, performance: 80, security: 80 }, industry: 'AI' },
  { host: 'perplexity.ai', score: 86, cat: { discovery: 90, mcp: 85, auth: 85, payments: 80, structured: 85, semantic: 85, robots: 95, performance: 85, security: 85 }, industry: 'AI' },
  { host: 'ebay.com', score: 32, cat: { discovery: 20, mcp: 5, auth: 45, payments: 65, structured: 50, semantic: 45, robots: 25, performance: 35, security: 60 }, industry: 'E-commerce' },
  { host: 'etsy.com', score: 37, cat: { discovery: 25, mcp: 10, auth: 50, payments: 65, structured: 55, semantic: 50, robots: 30, performance: 40, security: 60 }, industry: 'E-commerce' },
  { host: 'booking.com', score: 26, cat: { discovery: 15, mcp: 5, auth: 35, payments: 55, structured: 45, semantic: 40, robots: 20, performance: 35, security: 55 }, industry: 'Travel' },
  { host: 'tripadvisor.com', score: 23, cat: { discovery: 10, mcp: 0, auth: 35, payments: 40, structured: 45, semantic: 40, robots: 15, performance: 35, security: 55 }, industry: 'Travel' },
  { host: 'uber.com', score: 42, cat: { discovery: 30, mcp: 25, auth: 65, payments: 70, structured: 50, semantic: 50, robots: 30, performance: 45, security: 70 }, industry: 'Mobility' },
  { host: 'doordash.com', score: 34, cat: { discovery: 20, mcp: 10, auth: 55, payments: 65, structured: 45, semantic: 45, robots: 25, performance: 40, security: 65 }, industry: 'Food' },
  { host: 'instacart.com', score: 29, cat: { discovery: 15, mcp: 5, auth: 50, payments: 60, structured: 40, semantic: 40, robots: 20, performance: 35, security: 60 }, industry: 'Food' },
  { host: 'chase.com', score: 17, cat: { discovery: 5, mcp: 0, auth: 30, payments: 35, structured: 30, semantic: 35, robots: 5, performance: 30, security: 60 }, industry: 'Banking' },
  { host: 'wellsfargo.com', score: 15, cat: { discovery: 5, mcp: 0, auth: 25, payments: 30, structured: 25, semantic: 30, robots: 5, performance: 25, security: 55 }, industry: 'Banking' },
  { host: 'bankofamerica.com', score: 16, cat: { discovery: 5, mcp: 0, auth: 25, payments: 30, structured: 30, semantic: 30, robots: 5, performance: 30, security: 60 }, industry: 'Banking' }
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
    categories: Object.entries(r.cat).map(([id, score]) => ({
      id,
      label: id,
      weight: 11,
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
