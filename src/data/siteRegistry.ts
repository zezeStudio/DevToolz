export type CanonicalToolCategory = 'ai' | 'developer' | 'text' | 'design' | 'security';

export interface CanonicalToolDefinition {
  id: string;
  category: CanonicalToolCategory;
}

/**
 * Single authoritative registry of all active tools on DevToolz.
 * Used across routing checks, sitemap generation, static HTML generation,
 * and build-time consistency verification.
 */
export const CANONICAL_TOOLS = [
  // Data & Developer Tools
  { id: 'json-formatter', category: 'developer' },
  { id: 'base64-converter', category: 'developer' },
  { id: 'url-encoder', category: 'developer' },
  { id: 'jwt-decoder', category: 'developer' },
  { id: 'uuid-generator', category: 'developer' },
  { id: 'unix-timestamp', category: 'developer' },
  { id: 'regex-tester', category: 'developer' },
  { id: 'diff-checker', category: 'developer' },

  // Security Tools
  { id: 'password-generator', category: 'security' },
  { id: 'hash-generator', category: 'security' },

  // Text & Design Utilities
  { id: 'text-analyzer', category: 'text' },
  { id: 'markdown-editor', category: 'text' },
  { id: 'color-converter', category: 'design' },
  { id: 'qr-code', category: 'design' },
  { id: 'image-compressor', category: 'design' },

  // AI & LLM Engineering Tools
  { id: 'function-calling-builder', category: 'ai' },
  { id: 'json-schema-generator', category: 'ai' },
  { id: 'json-to-ts', category: 'ai' },
  { id: 'token-counter', category: 'ai' },
  { id: 'llm-optimizer', category: 'ai' },
  { id: 'prompt-wrapper', category: 'ai' },
  { id: 'chunking-simulator', category: 'ai' },
  { id: 'system-prompt', category: 'ai' },
  { id: 'prompt-variable-injector', category: 'ai' },
  { id: 'prompt-token-splitter', category: 'ai' },
  { id: 'llm-parameter-playground', category: 'ai' },
  { id: 'xml-guardrail-generator', category: 'ai' },
  { id: 'few-shot-builder', category: 'ai' },
] as const satisfies readonly CanonicalToolDefinition[];

export type CanonicalToolId = (typeof CANONICAL_TOOLS)[number]['id'];

export const CANONICAL_TOOL_IDS: readonly CanonicalToolId[] = CANONICAL_TOOLS.map((tool) => tool.id);
export const CANONICAL_TOOL_ID_SET: ReadonlySet<string> = new Set(CANONICAL_TOOL_IDS);
export const CANONICAL_TOOL_CATEGORY_MAP: Readonly<Record<CanonicalToolId, CanonicalToolCategory>> =
  Object.fromEntries(CANONICAL_TOOLS.map((tool) => [tool.id, tool.category])) as Record<
    CanonicalToolId,
    CanonicalToolCategory
  >;

export const PUBLIC_INFO_ROUTES = [
  'blog',
  'editorial-policy',
  'methodology',
  'privacy',
  'terms',
  'contact',
  'about',
  'changelog',
] as const;
export const NOINDEX_ROUTES = ['donate'] as const;
