const MAX_SEARCH_LENGTH = 100;

const SEARCH_QUERY_REGEX = /^[\p{L}\p{M}\p{N}\s'’\-.,&()+/]+$/u;

export function normalizeSearchQuery(value: string): string {
  return value.normalize('NFC').trim().replace(/\s+/gu, ' ').toLowerCase();
}

export function isValidSearchQuery(value: string): boolean {
  return value.length > 0 && value.length <= MAX_SEARCH_LENGTH && SEARCH_QUERY_REGEX.test(value);
}
