import { normalizeUrl, type ScriptRequest, type ScriptResponse } from "../../core/dist/index.js";

/**
 * In real life, this should:
 * - load per-URL rules/templates (DynamoDB)
 * - validate allowlist/tenant
 * - compile a script safely (template engine or AST-based builder)
 */
export function generateScript(req: ScriptRequest): ScriptResponse {
  const url = normalizeUrl(req.url);
  const version = "1.0.0";

  // Example: return a JS snippet that runs on the page
  // IMPORTANT: your extension will inject/run this; be careful with escaping.
  const js = `
(() => {
  console.log("[EXT] Running dynamic script for:", ${JSON.stringify(url)});
  // Example action:
  // document.body.style.outline = "3px solid red";
})();
`.trim();

const js2 = `
{
  "version": "2025-12-19",
  "steps": [
    { "op": "test" },
    { "op": "wait", "ms": 500 },
    { "op": "test"},
    { "op": "wait", "ms": 500 },
    { "op": "test"}
  ]
}
  `.trim();

  return { url, js:js2, version };
}
