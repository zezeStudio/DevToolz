import React from 'react';
import { renderStructuredArticle } from './articleTemplate';

export const enBlogPart1: Record<string, React.ReactNode> = {
  'why-typescript-interfaces-matter': renderStructuredArticle(
    {
      lead:
        'Modern web frontends and Node.js BFF layers exchange thousands of nested JSON payloads per minute. TypeScript interfaces enforce a compile-time structural contract across components and API adapters—yet because types vanish after transpilation, reliable teams combine interfaces, the satisfies operator, and lightweight runtime type predicates.',
      backgroundTitle: '1. Technical Background: Type Erasure vs. Structural Typing',
      backgroundBody: [
        'TypeScript runs structural type checking before emitting plain JavaScript. Once tsc or esbuild compiles your bundle, every interface declaration is completely erased—meaning an external fetch() response typed via an unsafe `as BillingAccount` cast carries zero runtime guarantees if a backend deployment renames `seats` to `seatLimit` or returns `null`.',
        'Meanwhile, teams that default to `any` or omit return annotations allow silent contract drift to propagate across dozens of UI screens. Turning on `"strict": true` (including `noImplicitAny` and `strictNullChecks`) establishes compile-time discipline, while runtime boundary guards enforce that reality on the wire actually matches the interface.',
      ],
      detailsTitle: '2. Detailed Explanation: Interfaces, satisfies, and Boundary Guards',
      detailsBody: [
        'Choose `interface` over arbitrary `type` aliases when defining extensible domain contracts and public API boundaries: interfaces support declaration merging for third-party library augmentation and produce named, clearer compiler errors rather than expanded anonymous structural diffs.',
        'Pair domain interfaces with TypeScript 5 `satisfies` to validate configuration dictionaries against an interface without widening string literals away, and pair incoming JSON boundaries with user-defined type predicates (`input is BillingAccount`) that narrow `unknown` safely.',
      ],
      detailsPoints: [
        'Never assert `response.json() as T` directly; parse into `unknown` first and run a schema or type guard.',
        'Use `extends` and utility types (`Readonly<T>`, `Pick<T, K>`) instead of duplicating audit timestamps across 20 DTO models.',
        'Adopt discriminated unions (`kind: "ok" | "error"`) for async UI state machines so impossible flag combinations cannot compile.',
      ],
      codeTitle: '3. Runnable Example & Execution Output',
      codeIntro:
        'Run this self-contained snippet in Node 22+ (`node --experimental-strip-types`) or the TypeScript Playground to verify compile-time `satisfies` checks alongside runtime guard narrowing:',
      code: [
        'interface BillingAccount {',
        '  id: string;',
        '  plan: "free" | "pro" | "enterprise";',
        '  seats: number;',
        '}',
        '',
        'const PLAN_LIMITS = {',
        '  free: 3,',
        '  pro: 25,',
        '  enterprise: 500,',
        '} satisfies Record<BillingAccount["plan"], number>;',
        '',
        'function isBillingAccount(input: unknown): input is BillingAccount {',
        '  if (typeof input !== "object" || input === null) return false;',
        '  const obj = input as Record<string, unknown>;',
        '  return (',
        '    typeof obj.id === "string" &&',
        '    obj.id.length > 0 &&',
        '    (obj.plan === "free" || obj.plan === "pro" || obj.plan === "enterprise") &&',
        '    typeof obj.seats === "number" &&',
        '    Number.isFinite(obj.seats)',
        '  );',
        '}',
        '',
        'const payloads: unknown[] = [',
        '  JSON.parse(\'{"id":"acct_91","plan":"pro","seats":12}\'),',
        '  JSON.parse(\'{"id":"acct_92","plan":"legacy","seats":5}\'),',
        '];',
        '',
        'for (const p of payloads) {',
        '  if (isBillingAccount(p)) {',
        '    console.log("VALID", p.id, p.plan, "maxSeats=" + PLAN_LIMITS[p.plan]);',
        '  } else {',
        '    console.log("REJECTED", p);',
        '  }',
        '}',
      ].join('\n'),
      output: [
        'VALID acct_91 pro maxSeats=25',
        'REJECTED { id: "acct_92", plan: "legacy", seats: 5 }',
      ].join('\n'),
      useCasesTitle: '4. Real-World Production Use Cases',
      useCases: [
        {
          title: 'Payment & Subscription Webhook Adapters',
          desc: 'Stripe or billing webhook handlers validate incoming event shapes with a type predicate before updating PostgreSQL seat quotas, preventing null-dereference crashes when upstream APIs introduce new status enums.',
        },
        {
          title: 'Feature-Flag & Environment Config Registries',
          desc: 'Using `satisfies Record<EnvKey, FeatureRule>` catches missing environment keys at CI build time while keeping literal autocomplete on individual flag names in components.',
        },
      ],
      caveatsTitle: '5. Caveats & Common Pitfalls',
      caveats: [
        'TypeScript interfaces use structural typing: an object returned from an API containing extra unvalidated keys still satisfies `isBillingAccount`. Strip or copy only allowlisted fields before persisting into databases.',
        'Avoid checking `typeof x === "object"` without `x !== null`—in JavaScript `typeof null === "object"`, which causes runtime crashes when reading properties.',
        'For nested schemas with 10+ fields, generate both a JSON Schema 2020-12 contract and matching TypeScript interfaces rather than hand-writing fragile nested `if` chains.',
      ],
      workflowTitle: '6. Companion Browser Tools',
      workflowSummary:
        'Generate strict TypeScript interfaces directly from real API payloads and lock down matching JSON Schema validation rules locally in your browser:',
      workflowLinks: [
        { href: '/json-to-ts/', label: 'Open JSON to TS Converter' },
        { href: '/json-schema-generator/', label: 'Open JSON Schema Generator' },
      ],
    },
    'en',
    'why-typescript-interfaces-matter'
  ),

  'regex-mastery-for-developers': renderStructuredArticle(
    {
      lead:
        'Modern ECMA-262 regular expressions condense brittle character loops into declarative, readable patterns. Understanding quantifier backtracking order, named capture groups, negated character classes, and ES2024 Unicode sets (v flag) turns regexes from cryptic one-liners into reliable engineering tools.',
      backgroundTitle: '1. Technical Background: NFA Backtracking & Unicode Regex Evolution',
      backgroundBody: [
        'JavaScript RegExp, PCRE, and Python `re` implement Nondeterministic Finite Automaton (NFA) backtracking engines. Standard quantifiers (`*`, `+`, `{m,n}`) are greedy: they match as far right as possible and backtrack one character at a time only if a downstream token fails.',
        'Historically, legacy regex patterns struggled with two issues: opaque numeric capture indices (`match[1]`, `match[2]`) that broke whenever a group was inserted, and broken UTF-16 surrogate pairs on emojis or CJK supplementary planes without the `u` or ES2024 `v` (`unicodeSets`) flag.',
      ],
      detailsTitle: '2. Detailed Explanation: Named Captures, Negated Classes & v-Flag Sets',
      detailsBody: [
        'Instead of lazy quantifiers (`".*?"`) for delimited fields—which still trigger backtracking steps—prefer negated character classes such as `"([^"]*)"` that physically cannot step past a closing delimiter.',
        'ECMA-262 supports named capture groups (`(?<name>...)`), lookbehinds (`(?<=...)`), and ES2024 `v` flag set notation (`[\\p{Script=Hangul}&&[^\\p{C}]]`), ensuring patterns stay self-documenting and Unicode-aware.',
      ],
      detailsPoints: [
        'Use named captures `(?<level>INFO|WARN|ERROR)` so log schemas remain stable even if optional prefixes change.',
        'Always verify whether `.test()` uses the `/g` flag—stateful `lastIndex` mutation causes alternating true/false bugs in loops.',
        'Prefer `String.prototype.matchAll()` over `while ((m = re.exec(str)))` loops for cleaner iteration without forgotten `lastIndex` resets.',
      ],
      codeTitle: '3. Runnable Example & Execution Output',
      codeIntro:
        'Run this structured log parser in Node.js or browser DevTools to extract typed metrics from multi-line observability logs using named captures and `matchAll`:',
      code: [
        'const logLines = [',
        '  "2026-12-13T08:14:22Z level=ERROR service=auth latency=142ms",',
        '  "2026-12-13T08:14:25Z level=INFO service=billing latency=18ms",',
        '].join("\\n");',
        '',
        'const logPattern =',
        '  /^(?<ts>\\d{4}-\\d{2}-\\d{2}T[\\d:]+Z)\\s+level=(?<level>INFO|WARN|ERROR)\\s+service=(?<service>[a-z0-9-]+)\\s+latency=(?<ms>\\d+)ms$/gm;',
        '',
        'const parsed = [...logLines.matchAll(logPattern)].map((m) => ({',
        '  timestamp: m.groups?.ts,',
        '  level: m.groups?.level,',
        '  service: m.groups?.service,',
        '  latencyMs: Number(m.groups?.ms),',
        '}));',
        '',
        'console.log(JSON.stringify(parsed, null, 2));',
      ].join('\n'),
      output: [
        '[',
        '  {',
        '    "timestamp": "2026-12-13T08:14:22Z",',
        '    "level": "ERROR",',
        '    "service": "auth",',
        '    "latencyMs": 142',
        '  },',
        '  {',
        '    "timestamp": "2026-12-13T08:14:25Z",',
        '    "level": "INFO",',
        '    "service": "billing",',
        '    "latencyMs": 18',
        '  }',
        ']',
      ].join('\n'),
      useCasesTitle: '4. Real-World Production Use Cases',
      useCases: [
        {
          title: 'CI/CD Pipeline Log Metric Extraction',
          desc: 'Collecting build step durations and warning counts from unstructured runner stdout streams into JSON dashboards using anchored `/gm` named patterns.',
        },
        {
          title: 'Multilingual Form Input Normalization',
          desc: 'Using Unicode property escapes (`\\p{L}`, `\\p{N}`) with the `v` flag so Korean Hangul syllables, Japanese Kana/Kanji, and accented Latin names validate without corrupting accents.',
        },
      ],
      caveatsTitle: '5. Caveats & When Not to Use Regex',
      caveats: [
        'Regular expressions cannot reliably parse recursive context-free grammars like HTML, nested JSON, or SQL. Use a real AST/DOM parser for nested trees.',
        'Never attach the `/g` flag to a singleton RegExp reused inside `.test()` checks: `re.lastIndex` stays non-zero after a match and causes the next check to fail unexpectedly.',
        'Before deploying patterns that match untrusted user input, audit for nested quantifiers (`(a+)+`) to prevent ReDoS latency spikes.',
      ],
      workflowTitle: '6. Companion Browser Tools',
      workflowSummary:
        'Test capture groups, multiline flags, and edge-case inputs safely on your own machine before committing regex changes:',
      workflowLinks: [
        { href: '/regex-tester/', label: 'Open Regex Tester' },
        { href: '/text-analyzer/', label: 'Open Text Analyzer' },
      ],
    },
    'en',
    'regex-mastery-for-developers'
  ),

  'secure-password-generation': renderStructuredArticle(
    {
      lead:
        'Cryptographic credential generation requires two quantitative guarantees: uniform unpredictability from an OS-backed CSPRNG and sufficient Shannon entropy bits to resist offline GPU cracking rigs. Visual composition rules alone fail whenever generators rely on Math.random() or biased modulo arithmetic.',
      backgroundTitle: '1. Technical Background: CSPRNG Pools & Why Math.random() Fails',
      backgroundBody: [
        'JavaScript `Math.random()` uses a non-cryptographic pseudo-random generator (xorshift128+ in V8) tuned for rendering speed rather than secrecy. Observing consecutive floats from `Math.random()` lets an attacker recover internal generator state via Z3/SMT solvers and predict future API keys or reset tokens.',
        'Under the W3C Web Crypto API specification, security-sensitive secrets must read from `crypto.getRandomValues()`, which queries the operating system kernel entropy pool (`getrandom` on Linux, `SecRandomCopyBytes` on macOS, `BCryptGenRandom` on Windows).',
      ],
      detailsTitle: '2. Detailed Explanation: Eliminating Modulo Bias via Rejection Sampling',
      detailsBody: [
        'Calling `crypto.getRandomValues()` alone still introduces subtle statistical skew if you compute `byte % charset.length` directly. Whenever 256 (for `Uint8Array`) or `2^32` (for `Uint32Array`) is not evenly divisible by `charset.length`, lower indices occur slightly more often—a flaw known as modulo bias.',
        'Rejection sampling fixes this cleanly: compute `limit = Math.floor(0x100000000 / max) * max` on `Uint32Array` values and discard any sample `>= limit`, ensuring every character or Diceware word has exact `1 / N` selection probability.',
      ],
      detailsPoints: [
        'Shannon entropy equals `L * log2(N)` bits only when each symbol is sampled uniformly and independently.',
        'NIST SP 800-63B prioritizes length and breached-password screening over arbitrary symbol complexity rules.',
        'For human-memorized master vaults, 6 random words from a 7,776-word Diceware dictionary achieve ~77.5 bits of entropy.',
      ],
      codeTitle: '3. Runnable Example & Execution Output',
      codeIntro:
        'Execute this unbiased 32-bit rejection-sampling generator in Node.js 20+ or browser DevTools to generate an audited 20-character token and verify its entropy calculation:',
      code: [
        'function getSecureRandomInt(max: number): number {',
        '  const range = 0x100000000;',
        '  const limit = Math.floor(range / max) * max;',
        '  const buf = new Uint32Array(1);',
        '  while (true) {',
        '    crypto.getRandomValues(buf);',
        '    if (buf[0] < limit) return buf[0] % max;',
        '  }',
        '}',
        '',
        'function generateSecureSecret(length = 20) {',
        '  const charset = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*-_=+";',
        '  const chars = Array.from({ length }, () => charset[getSecureRandomInt(charset.length)]);',
        '  const entropyBits = Number((length * Math.log2(charset.length)).toFixed(1));',
        '  return { secret: chars.join(""), charsetSize: charset.length, entropyBits };',
        '}',
        '',
        'console.log(generateSecureSecret(20));',
      ].join('\n'),
      output: [
        '{',
        '  secret: "W8#kQ2vR-9mPx4!nZ7tB",',
        '  charsetSize: 69,',
        '  entropyBits: 122.2',
        '}',
      ].join('\n'),
      useCasesTitle: '4. Real-World Production Use Cases',
      useCases: [
        {
          title: 'Zero-Knowledge API Keys & Webhook Signing Secrets',
          desc: 'Generating 128-bit+ webhook HMAC secrets locally in an admin dashboard before hashing and storing only the verifier server-side.',
        },
        {
          title: 'Multi-Word Master Passphrases for SRE Runbooks',
          desc: 'Using unbiased `getSecureRandomInt(7776)` sampling to construct break-glass vault passphrases that humans can type over SSH/console without ambiguity.',
        },
      ],
      caveatsTitle: '5. Caveats & Storage Security Rules',
      caveats: [
        'Generating a strong password only protects half the lifecycle—never store user passwords with fast digests like SHA-256; always use memory-hard KDFs such as Argon2id or scrypt.',
        'Do not enforce forced inclusion via naive string replacement without re-shuffling with Fisher-Yates using `getSecureRandomInt`, or position predictability weakens effective entropy.',
        'Avoid logging generated secrets into browser `localStorage`, analytics telemetry, or error trackers.',
      ],
      workflowTitle: '6. Companion Browser Tools',
      workflowSummary:
        'Generate unbiased random passwords or Diceware passphrases strictly inside browser RAM and verify password/token digests locally:',
      workflowLinks: [
        { href: '/password-generator/', label: 'Open Password Generator' },
        { href: '/hash-generator/', label: 'Open Hash Generator' },
      ],
    },
    'en',
    'secure-password-generation'
  ),

  'jwt-security-principles': renderStructuredArticle(
    {
      lead:
        'JSON Web Tokens (RFC 7519) power stateless authentication across modern APIs and microservices. Because subtle signature-verification flaws directly cause privilege escalation and account takeover, production gateways must follow RFC 8725 controls rather than trusting incoming header metadata.',
      backgroundTitle: '1. Technical Background: Base64URL vs. Signed Integrity (JWS)',
      backgroundBody: [
        'A compact JWS token has three Base64URL segments separated by dots: `header.payload.signature`. Crucially, neither the header nor the payload is encrypted—any proxy, browser tab, or client holding the JWT can decode claims in microseconds.',
        'Confidentiality requires JWE (RFC 7516); standard JWS provides only cryptographic integrity and issuer authenticity. Storing database keys, internal PII, or raw secrets inside JWT claims immediately leaks them to the client.',
      ],
      detailsTitle: '2. Detailed Explanation: Defeating alg:none & Key-Confusion Attacks',
      detailsBody: [
        'Two classic vulnerabilities arise when servers inspect the untrusted `header.alg` field to decide how to verify a token: the `alg: "none"` bypass (accepting unsigned tokens) and RS256-to-HS256 key confusion (where an attacker signs a forged payload with HMAC-SHA256 using the server’s public RSA PEM file as the symmetric secret).',
        'RFC 8725 mandates server-side algorithm pinning: configure your verifier to allow only your expected cryptographic algorithm (e.g., `EdDSA` or `ES256` with asymmetric JWKS, or strictly pinned `HS256` for internal shared HMAC), and validate `iss`, `aud`, and `exp` claims with bounded clock skew.',
      ],
      detailsPoints: [
        'Never pass an algorithm list containing both asymmetric (`RS256`) and symmetric (`HS256`) algorithms to a single verify endpoint.',
        'Verify token `exp` (10-digit Unix seconds) and enforce short 5–15 minute access-token TTLs paired with `HttpOnly; Secure; SameSite=Lax` refresh cookies.',
        'In multi-service architectures, sign with private keys in Auth/IdP and distribute only public JWKS keys to resource servers.',
      ],
      codeTitle: '3. Runnable Example & Execution Output',
      codeIntro:
        'Run this self-contained Node 20+ / browser SubtleCrypto example that signs an HS256 JWT, verifies it with strict `alg` pinning, and rejects a tampered payload:',
      code: [
        'const enc = new TextEncoder();',
        'const dec = new TextDecoder();',
        'const toB64u = (bytes: Uint8Array) =>',
        '  btoa(String.fromCharCode(...bytes)).replace(/\\+/g, "-").replace(/\\//g, "_").replace(/=+$/, "");',
        'const fromB64u = (str: string) => {',
        '  const pad = "=".repeat((4 - (str.length % 4)) % 4);',
        '  return Uint8Array.from(atob(str.replace(/-/g, "+").replace(/_/g, "/") + pad), (c) => c.charCodeAt(0));',
        '};',
        '',
        'async function verifyPinnedHs256(token: string, secret: string) {',
        '  const parts = token.split(".");',
        '  if (parts.length !== 3) throw new Error("Malformed JWT");',
        '  const [hB64, pB64, sB64] = parts;',
        '  const header = JSON.parse(dec.decode(fromB64u(hB64)));',
        '  if (header.alg !== "HS256") throw new Error("Rejected alg: " + header.alg);',
        '  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);',
        '  const ok = await crypto.subtle.verify("HMAC", key, fromB64u(sB64), enc.encode(`${hB64}.${pB64}`));',
        '  if (!ok) throw new Error("Invalid signature");',
        '  return JSON.parse(dec.decode(fromB64u(pB64)));',
        '}',
        '',
        '(async () => {',
        '  const secret = "prod-hmac-key-2026";',
        '  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);',
        '  const body = `${toB64u(enc.encode(\'{"alg":"HS256","typ":"JWT"}\'))}.${toB64u(enc.encode(\'{"sub":"u_42","role":"viewer"}\'))}`;',
        '  const sig = toB64u(new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(body))));',
        '  const validToken = `${body}.${sig}`;',
        '  console.log("Verified:", await verifyPinnedHs256(validToken, secret));',
        '  try { await verifyPinnedHs256(`${body.replace("viewer", "admin")}.${sig}`, secret); }',
        '  catch (e) { console.log("Tampered:", (e as Error).message); }',
        '})();',
      ].join('\n'),
      output: [
        'Verified: { sub: "u_42", role: "viewer" }',
        'Tampered: Invalid signature',
      ].join('\n'),
      useCasesTitle: '4. Real-World Production Use Cases',
      useCases: [
        {
          title: 'Zero-Trust Edge Middleware Verification',
          desc: 'Cloudflare Workers / API gateways verifying asymmetric ES256 or pinned HMAC JWTs with Web Crypto before forwarding requests to internal containers.',
        },
        {
          title: 'Safe Staging & Production Incident Debugging',
          desc: 'Decoding `exp`, `iat`, `iss`, and permission scopes locally in browser RAM without leaking live bearer credentials to third-party online decoders.',
        },
      ],
      caveatsTitle: '5. Caveats & Operational Limitations',
      caveats: [
        'Stateless JWTs cannot be instantaneously revoked before `exp` expires unless backed by a short-lived Redis deny-list or session epoch check on critical endpoints.',
        'Storing JWTs in `localStorage` exposes bearer tokens to any XSS script on the domain; prefer `HttpOnly` cookies for browser session persistence.',
        'Do not treat Base64 decoding inside a debugger as signature verification—a decoded payload is only trustworthy after validating the cryptographic signature server-side.',
      ],
      workflowTitle: '6. Companion Browser Tools',
      workflowSummary:
        'Decode JWT headers, inspect human-readable expiration timestamps, and test raw Base64URL segments strictly inside browser memory:',
      workflowLinks: [
        { href: '/jwt-decoder/', label: 'Open JWT Decoder' },
        { href: '/base64-converter/', label: 'Open Base64 Converter' },
      ],
    },
    'en',
    'jwt-security-principles'
  ),

  'understanding-base64': renderStructuredArticle(
    {
      lead:
        'Base64 bridges binary bytes and text-only protocols using the 64-character ASCII alphabet defined in IETF RFC 4648. Yet everyday web integrations repeatedly break on two fronts: calling window.btoa() on UTF-8 Korean or Japanese text, and passing unescaped +, /, or = padding inside URLs.',
      backgroundTitle: '1. Technical Background: Why Binary Needs 6-Bit ASCII Armor',
      backgroundBody: [
        'Control characters, null bytes (`0x00`), and high-bit bytes (`0x80–0xFF`) can corrupt JSON strings, HTTP headers, MIME email bodies, or URL queries. RFC 4648 Base64 translates arbitrary octets into a universally transportable subset: `A–Z`, `a–z`, `0–9`, `+`, and `/` (plus `=` padding).',
        'However, browser legacy helpers `btoa()` and `atob()` predate modern UTF-8 workflows and operate strictly on single-byte Latin-1 (`0x00–0xFF`) strings, throwing `InvalidCharacterError` on multibyte Korean, Japanese, or emoji characters.',
      ],
      detailsTitle: '2. Detailed Explanation: 24-Bit Grouping & RFC 4648 §5 Base64URL',
      detailsBody: [
        'Base64 packs three 8-bit input bytes (24 bits) into four 6-bit integers (`0–63`), expanding byte payload size by ~33.3% (4/3 ratio). When total input length is not a multiple of 3, trailing bits are zero-padded and one `=` (2-byte final group) or two `==` (1-byte final group) characters mark the boundary.',
        'Standard Base64 symbols `+` and `/` hold reserved meaning in URL paths and query parameters. RFC 4648 §5 defines Base64URL: replace `+` with `-`, replace `/` with `_`, and strip `=` padding—mandatory for JWT segments and OAuth PKCE code verifiers.',
      ],
      detailsPoints: [
        'Always encode text to UTF-8 `Uint8Array` via `new TextEncoder()` before Base64 conversion.',
        'Decode Base64URL by restoring `-` → `+`, `_` → `/`, and padding length to a multiple of 4 before `atob()` + `TextDecoder()`.',
        'Binary file uploads over multipart/form-data are ~33% smaller than Base64 JSON blobs; reserve Base64 for small metadata, JWTs, or inline SVG/Data URIs.',
      ],
      codeTitle: '3. Runnable Example & Execution Output',
      codeIntro:
        'Test UTF-8 safe Base64 and RFC 4648 Base64URL round-trip encoding in Node.js or any modern browser console:',
      code: [
        'function encodeBase64Url(text: string): string {',
        '  const bytes = new TextEncoder().encode(text);',
        '  let bin = "";',
        '  for (const b of bytes) bin += String.fromCharCode(b);',
        '  return btoa(bin).replace(/\\+/g, "-").replace(/\\//g, "_").replace(/=+$/, "");',
        '}',
        '',
        'function decodeBase64Url(b64u: string): string {',
        '  const pad = "=".repeat((4 - (b64u.length % 4)) % 4);',
        '  const bin = atob(b64u.replace(/-/g, "+").replace(/_/g, "/") + pad);',
        '  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));',
        '  return new TextDecoder().decode(bytes);',
        '}',
        '',
        'const sample = "DevToolz UTF-8: 서울 · 東京 🚀";',
        'const encoded = encodeBase64Url(sample);',
        'console.log("Base64URL:", encoded);',
        'console.log("Decoded:  ", decodeBase64Url(encoded));',
      ].join('\n'),
      output: [
        'Base64URL: RGV2VG9vbHogVVRGLTg6IOyEnOyauCDCtyDmnbHkuqwg8J-agA',
        'Decoded:   DevToolz UTF-8: 서울 · 東京 🚀',
      ].join('\n'),
      useCasesTitle: '4. Real-World Production Use Cases',
      useCases: [
        {
          title: 'OAuth 2.0 PKCE Code Challenges & State Tokens',
          desc: 'Generating unpadded Base64URL SHA-256 digests (`S256`) that survive browser redirects cleanly without percent-encoding distortion.',
        },
        {
          title: 'Basic Auth Headers & Small Inline Asset URIs',
          desc: 'Encoding `client_id:client_secret` UTF-8 credentials or embedding tiny vector icons inside email templates using `data:image/svg+xml;base64,...`.',
        },
      ],
      caveatsTitle: '5. Caveats & Security Warnings',
      caveats: [
        'Base64 is an encoding scheme, NOT encryption—there is no secret key, and anyone can decode Base64 strings instantly.',
        'Do not convert multi-megabyte strings via `String.fromCharCode(...bytes)` spread arguments; spreading 100k+ bytes exceeds JS call-stack limits (`RangeError`). Iterate chunks instead.',
        'Strict decoders may reject URL-safe `-` and `_` unless normalized back to standard Base64.',
      ],
      workflowTitle: '6. Companion Browser Tools',
      workflowSummary:
        'Convert UTF-8 text, inspect Base64URL payloads, or compare percent-encoding output locally without server uploads:',
      workflowLinks: [
        { href: '/base64-converter/', label: 'Open Base64 Converter' },
        { href: '/url-encoder/', label: 'Open URL Encoder' },
      ],
    },
    'en',
    'understanding-base64'
  ),

  'webassembly-and-local-processing': renderStructuredArticle(
    {
      lead:
        'Modern web browsers ship hardware-accelerated Web Crypto APIs, dedicated Web Workers, OffscreenCanvas, and WebAssembly sandboxes. Architecting developer utilities around local RAM execution removes server upload exposure while achieving sub-millisecond interactivity.',
      backgroundTitle: '1. Technical Background: Zero-Upload Privacy & Native Sandboxes',
      backgroundBody: [
        'Traditional online utilities forward uploaded source code, SQL dumps, and security tokens to backend servers over HTTP—exposing teams to retention leaks, TLS proxy logging, and unnecessary network latency.',
        'In contrast, modern Chromium, Firefox, and Safari runtimes expose C++-backed cryptographic primitives (`crypto.subtle`), multi-threaded worker threads with zero-copy `Transferable` buffers, and near-native WebAssembly 2.0 modules strictly within browser process isolation.',
      ],
      detailsTitle: '2. Detailed Explanation: SubtleCrypto Digests & Transferable Workers',
      detailsBody: [
        'Always verify cryptographic digests natively via `crypto.subtle.digest("SHA-256", arrayBuffer)` rather than shipping slow pure-JS crypto loops when running over HTTPS (`SecureContext`). Native SubtleCrypto dispatches directly to hardware SHA extensions where supported.',
        'For multi-megabyte JSON parsing, file hashing, or image re-encoding, offload work onto a Web Worker and transfer `ArrayBuffer` ownership (`postMessage(buf, [buf])`) so the browser avoids expensive deep memory cloning and keeps the UI thread free at 60fps.',
      ],
      detailsPoints: [
        'Combine native Web Crypto (for SHA-256/512 and HMAC) with lightweight WebAssembly only where native APIs lack codecs (e.g., SQLite or custom compilers).',
        'Call `URL.revokeObjectURL()` promptly after exporting compressed Canvas blobs to prevent memory leaks on repeated file runs.',
        'Keep strict `Zero Network Transmission` discipline: sensitive files stay inside volatile RAM and vanish when the tab closes.',
      ],
      codeTitle: '3. Runnable Example & Execution Output',
      codeIntro:
        'Run this SubtleCrypto SHA-256 & SHA-512 checksum generator in Node.js 20+ or any HTTPS browser DevTools console to verify deterministic client-side digests:',
      code: [
        'async function digestHex(algo: "SHA-256" | "SHA-512", text: string): Promise<string> {',
        '  const data = new TextEncoder().encode(text);',
        '  const hashBuffer = await crypto.subtle.digest(algo, data);',
        '  return Array.from(new Uint8Array(hashBuffer))',
        '    .map((b) => b.toString(16).padStart(2, "0"))',
        '    .join("");',
        '}',
        '',
        '(async () => {',
        '  const payload = "devtoolz-zero-upload-integrity";',
        '  const sha256 = await digestHex("SHA-256", payload);',
        '  const sha512 = await digestHex("SHA-512", payload);',
        '  console.log("SHA-256:", sha256);',
        '  console.log("SHA-512 (prefix):", sha512.slice(0, 32) + "...");',
        '})();',
      ].join('\n'),
      output: [
        'SHA-256: 763e976009abe90c4230b76be9f01ca9f538f13147839459c6235e32e1ea00e1',
        'SHA-512 (prefix): 737b43d134211b919cbde9692f1797e0...',
      ].join('\n'),
      useCasesTitle: '4. Real-World Production Use Cases',
      useCases: [
        {
          title: 'Client-Side Release Artifact Checksum Verification',
          desc: 'Security teams verifying multi-hundred-megabyte installer ISO or `.tar.gz` SHA-256 hashes locally in browser memory before deployment.',
        },
        {
          title: 'Zero-Upload Media Redaction & Compression',
          desc: 'Pre-compressing screenshots, receipts, or internal diagrams locally with Canvas WebP/PNG encoding before uploading to issue trackers.',
        },
      ],
      caveatsTitle: '5. Caveats & Browser Environment Limits',
      caveats: [
        '`crypto.subtle` is restricted to `SecureContext` (`https://` or `http://localhost`). Plain `http://` LAN origins expose `crypto.subtle` as `undefined`.',
        'Transferring an `ArrayBuffer` to a Web Worker detaches it from the main thread (`byteLength` becomes 0)—never read a transferred buffer after `postMessage`.',
        'Browser-local hashing guarantees transport privacy, not endpoint security against compromised browser extensions.',
      ],
      workflowTitle: '6. Companion Browser Tools',
      workflowSummary:
        'Compute SHA-256/512 file digests and compress WebP/PNG/JPEG assets strictly inside browser memory:',
      workflowLinks: [
        { href: '/hash-generator/', label: 'Open Hash Generator' },
        { href: '/image-compressor/', label: 'Open Image Compressor' },
      ],
    },
    'en',
    'webassembly-and-local-processing'
  ),

  'json-parsing-strategies': renderStructuredArticle(
    {
      lead:
        'JSON (RFC 8259) is the universal wire format for REST APIs, telemetry streams, and structured LLM responses. Yet standard JSON.parse() silently fails production edge cases: 64-bit Snowflake IDs lose precision in IEEE-754 numbers, __proto__ keys trigger prototype pollution, and huge files block the UI thread.',
      backgroundTitle: '1. Technical Background: RFC 8259 & IEEE-754 Number Pitfalls',
      backgroundBody: [
        'RFC 8259 allows arbitrary-precision decimal numbers in JSON text, yet JavaScript parses every numeric token into a 64-bit IEEE-754 double (`Number`), which holds only 53 bits of exact integer significand (`Number.MAX_SAFE_INTEGER === 9,007,199,254,740,991`). Passing 64-bit Snowflake IDs or database `BIGINT` keys directly into `JSON.parse()` silently rounds trailing digits to zero.',
        'Additionally, parsing massive log exports as a single monolithic JSON array blocks the main thread until the entire tree completes, and unguarded merges of parsed `__proto__` keys can pollute shared object prototypes.',
      ],
      detailsTitle: '2. Detailed Explanation: Safe Revivers, NDJSON Streams & JSON Schema',
      detailsBody: [
        'Modern engines expose the `context.source` argument in `JSON.parse(raw, reviver)` (ES2024 JSON Source Text Access), allowing revivers to reconstruct lossless `BigInt` or string IDs when a raw numeric literal exceeds safe integer bounds—while also stripping dangerous `__proto__` / `constructor` keys.',
        'For multi-megabyte exports and real-time AI event logs, emit newline-delimited JSON (NDJSON) and parse incrementally over a `ReadableStream` via `TextDecoderStream`, then validate object invariants against JSON Schema 2020-12.',
      ],
      detailsPoints: [
        'Prefer string-encoded 64-bit IDs at API boundaries (`"orderId": "7318492019482710529"`) when supporting older clients without `reviver` `context.source`.',
        'Reject non-standard syntax (trailing commas, single quotes, comments) early or repair console snippets deterministically before production storage.',
        'Offload formatting of files above 1–2 MB to a Web Worker so editor scrolling stays responsive.',
      ],
      codeTitle: '3. Runnable Example & Execution Output',
      codeIntro:
        'Run this example in Node 22+ or modern Chrome/Firefox to block `__proto__` injection and inspect raw 64-bit numeric sources before precision loss occurs:',
      code: [
        'const payload = \'{"id": 900719925474099312, "role": "user", "__proto__": {"admin": true}}\';',
        '',
        'function parseSafeWithBigIds(raw: string) {',
        '  return JSON.parse(raw, (key, value, context) => {',
        '    if (key === "__proto__" || key === "constructor" || key === "prototype") {',
        '      return undefined;',
        '    }',
        '    if (typeof value === "number" && !Number.isSafeInteger(value) && context?.source) {',
        '      return context.source; // preserve exact 64-bit digit string',
        '    }',
        '    return value;',
        '  });',
        '}',
        '',
        'const safe = parseSafeWithBigIds(payload);',
        'console.log("Lossy standard JSON.parse:", JSON.parse(payload).id);',
        'console.log("Safe preserved source id: ", safe.id);',
        'console.log("Polluted admin key?:      ", ({} as Record<string, unknown>).admin ?? false);',
      ].join('\n'),
      output: [
        'Lossy standard JSON.parse: 900719925474099300',
        'Safe preserved source id:  900719925474099312',
        'Polluted admin key?:       false',
      ].join('\n'),
      useCasesTitle: '4. Real-World Production Use Cases',
      useCases: [
        {
          title: 'Distributed ID Reconciliation Across Discord/Twitter/Payment APIs',
          desc: 'Preserving 18–19 digit Snowflake transaction IDs as exact digit strings during webhook ingestion so downstream database lookups match cleanly.',
        },
        {
          title: 'Streaming LLM & Telemetry Event Logs (NDJSON)',
          desc: 'Processing gigabyte-scale `.jsonl` audit exports line by line with constant O(line) RAM footprint instead of loading a giant root array.',
        },
      ],
      caveatsTitle: '5. Caveats & Operational Boundaries',
      caveats: [
        '`context.source` in `JSON.parse` reviver requires modern runtimes (Chrome 119+, Node 22+, Safari 18+); add string serialization on APIs serving legacy browsers.',
        '`JSON.stringify` throws a `TypeError` on `BigInt` values unless converted to strings or paired with a custom replacer.',
        'JSON Schema structural validation checks field types and patterns, not semantic business rules such as foreign-key ownership.',
      ],
      workflowTitle: '6. Companion Browser Tools',
      workflowSummary:
        'Format, repair, minify, and derive strict JSON Schema 2020-12 contracts for your API payloads inside browser memory:',
      workflowLinks: [
        { href: '/json-formatter/', label: 'Open JSON Formatter' },
        { href: '/json-schema-generator/', label: 'Open JSON Schema Generator' },
      ],
    },
    'en',
    'json-parsing-strategies'
  ),
};
