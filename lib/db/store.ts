// In-memory store with file-system persistence — production would be Postgres + Redis.
// Stores recent scans, leaderboard data, and team workspaces (multi-tenant via mcp_plexus pattern).

import type { ScanResult } from '@/lib/scanner/scanner';
import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data', 'runtime');
const SCANS_FILE = path.join(DATA_DIR, 'scans.json');

interface StoreData {
  scans: ScanResult[];
}

let store: StoreData = { scans: [] };
let loaded = false;

function ensureLoaded() {
  if (loaded) return;
  loaded = true;
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    if (fs.existsSync(SCANS_FILE)) {
      const raw = fs.readFileSync(SCANS_FILE, 'utf8');
      store = JSON.parse(raw);
    }
  } catch (e) {
    // ignore
  }
}

function persist() {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(SCANS_FILE, JSON.stringify(store, null, 0));
  } catch (e) {
    // best-effort
  }
}

export function recordScan(scan: ScanResult) {
  ensureLoaded();
  // Dedupe by host — keep latest
  store.scans = store.scans.filter(s => s.host !== scan.host);
  store.scans.unshift(scan);
  store.scans = store.scans.slice(0, 5000);
  persist();
}

export function getRecentScans(limit = 50): ScanResult[] {
  ensureLoaded();
  return store.scans.slice(0, limit);
}

export function getScanByHost(host: string): ScanResult | undefined {
  ensureLoaded();
  return store.scans.find(s => s.host === host);
}

export function leaderboard(limit = 100): ScanResult[] {
  ensureLoaded();
  return [...store.scans].sort((a, b) => b.score - a.score).slice(0, limit);
}

export function bottomboard(limit = 100): ScanResult[] {
  ensureLoaded();
  return [...store.scans].sort((a, b) => a.score - b.score).slice(0, limit);
}
