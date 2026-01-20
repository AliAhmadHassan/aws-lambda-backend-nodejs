export function normalizeUrl(input: string): string {
  try {
    const u = new URL(input);
    // normalize a bit; you can expand rules later
    u.hash = "";
    return u.toString();
  } catch {
    // If extension passes non-absolute URLs, decide how to handle
    return input.trim();
  }
}
