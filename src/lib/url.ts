export interface ParsedLink {
  url: string | null;
  error: string | null;
}

export function parseLink(raw: string): ParsedLink {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { url: null, error: 'Add a link first.' };
  }
  if (trimmed.length > 500) {
    return { url: null, error: 'That link is a little too long. Keep it under 500 characters.' };
  }

  let candidate = trimmed;
  if (!/^[a-z][a-z0-9+.-]*:/i.test(candidate)) {
    candidate = `https://${candidate}`;
  }

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return { url: null, error: 'That does not look like a web link yet.' };
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return { url: null, error: 'Use an http:// or https:// link.' };
  }
  if (!parsed.hostname || (!parsed.hostname.includes('.') && parsed.hostname !== 'localhost')) {
    return { url: null, error: 'Add a full address, like example.com.' };
  }

  return { url: parsed.toString(), error: null };
}
