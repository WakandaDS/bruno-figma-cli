/**
 * Figma REST API client
 *
 * Token is stored locally at ~/.figma-ds-cli/.figma-token
 * and never exposed in the CLI output or logs.
 */

import { existsSync, readFileSync, writeFileSync, unlinkSync, mkdirSync } from 'fs';
import { join } from 'path';
import { homedir } from 'os';

const CONFIG_DIR = join(homedir(), '.figma-ds-cli');
const TOKEN_FILE = join(CONFIG_DIR, '.figma-token');
const FIGMA_API = 'https://api.figma.com/v1';

// ── Token storage ────────────────────────────────────────────────────

export function saveToken(token) {
  if (!existsSync(CONFIG_DIR)) mkdirSync(CONFIG_DIR, { recursive: true });
  writeFileSync(TOKEN_FILE, token.trim(), { mode: 0o600 });
}

export function loadToken() {
  try {
    return readFileSync(TOKEN_FILE, 'utf8').trim();
  } catch {
    return null;
  }
}

export function removeToken() {
  try {
    unlinkSync(TOKEN_FILE);
    return true;
  } catch {
    return false;
  }
}

export function hasToken() {
  return existsSync(TOKEN_FILE);
}

// ── HTTP helper ──────────────────────────────────────────────────────

async function figmaFetch(endpoint, options = {}) {
  const token = loadToken();
  if (!token) {
    throw new Error('Token não encontrado. Corre: node src/index.js auth set-token <token>');
  }

  const res = await fetch(`${FIGMA_API}${endpoint}`, {
    ...options,
    headers: {
      'X-Figma-Token': token,
      ...(options.headers || {})
    }
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    if (res.status === 403) throw new Error('Token inválido ou sem permissão (403)');
    if (res.status === 404) throw new Error('Recurso não encontrado (404)');
    throw new Error(`Figma API ${res.status}: ${body}`);
  }

  return res.json();
}

// ── API methods ──────────────────────────────────────────────────────

export async function whoami() {
  return figmaFetch('/me');
}

export async function getComments(fileKey) {
  const data = await figmaFetch(`/files/${fileKey}/comments`);
  return data.comments || [];
}

export async function getFileMetadata(fileKey) {
  const data = await figmaFetch(`/files/${fileKey}?depth=1`);
  return { name: data.name, lastModified: data.lastModified, version: data.version };
}
