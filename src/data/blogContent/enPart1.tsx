import React from 'react';

const CODE_CLASS =
  'not-prose overflow-x-auto rounded-lg bg-slate-900 text-slate-100 p-4 text-xs sm:text-sm font-mono leading-relaxed border border-slate-800 my-5';
const CALLOUT_CLASS =
  'not-prose bg-slate-50 dark:bg-slate-900/60 p-5 sm:p-6 rounded-xl border border-slate-200 dark:border-slate-700/80 my-6';
const LINK_CLASS =
  'text-blue-600 dark:text-blue-400 underline underline-offset-2 font-medium hover:text-blue-700 dark:hover:text-blue-300';

export const enBlogPart1: Record<string, React.ReactNode> = {
  'why-typescript-interfaces-matter': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        Modern frontend and full-stack applications exchange thousands of nested JSON payloads per minute. TypeScript interfaces provide a compile-time structural contract guaranteeing that every component, service hook, and API adapter agrees on field names, optionality, and literal unions before a single line of JavaScript executes in production.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">1. Why Implicit Types and &apos;any&apos; Fail at Scale</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        When teams annotate HTTP responses with <code>any</code> or omit return types during rapid prototyping, structural mismatches silently propagate across dozens of components. Renaming <code>user.firstName</code> to <code>user.givenName</code> on the backend will still compile cleanly, only to trigger runtime crashes in production checkout or profile views. Disabling implicit <code>any</code> under <code>&quot;strict&quot;: true</code> forces every boundary to declare an explicit contract.
      </p>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        Interfaces differ from arbitrary type aliases in two practical ways: they support declaration merging for library augmentation and produce clearer, named compiler diagnostics when an object literal violates a contract. Combined with TypeScript 5&apos;s <code>satisfies</code> operator, you can validate configuration objects against an interface while preserving exact literal types for autocomplete.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2. Runnable Example: Boundary Contract &amp; Type Guard</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        TypeScript interfaces are erased during compilation to JavaScript. Because external network payloads are untrusted at runtime, pair your interface definitions with a lightweight type-predicate guard at the fetch boundary. You can paste the snippet below directly into Node.js (with <code>--experimental-strip-types</code>) or the TypeScript Playground:
      </p>
      <pre className={CODE_CLASS}>
        <code>
          {[
            'interface ApiError {',
            '  code: "RATE_LIMIT" | "UNAUTHORIZED";',
            '  retryAfterSec?: number;',
            '}',
            '',
            'interface BillingAccount {',
            '  id: string;',
            '  plan: "free" | "pro" | "enterprise";',
            '  seats: number;',
            '}',
            '',
            'function isBillingAccount(input: unknown): input is BillingAccount {',
            '  if (typeof input !== "object" || input === null) return false;',
            '  const obj = input as Record<string, unknown>;',
            '  return (',
            '    typeof obj.id === "string" &&',
            '    (obj.plan === "free" || obj.plan === "pro" || obj.plan === "enterprise") &&',
            '    typeof obj.seats === "number" && Number.isFinite(obj.seats)',
            '  );',
            '}',
            '',
            'const rawPayload: unknown = JSON.parse(\'{"id":"acct_91","plan":"pro","seats":12}\');',
            'if (isBillingAccount(rawPayload)) {',
            '  console.log(`Active plan: ${rawPayload.plan} (${rawPayload.seats} seats)`);',
            '}',
            '// Output -> Active plan: pro (12 seats)',
          ].join('\n')}
        </code>
      </pre>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">3. Interface Composition &amp; Contract-Driven Tooling</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        Instead of duplicating shared audit fields across twenty models, compose domain interfaces with <code>extends</code> (such as extending a base <code>TimestampedEntity</code> interface) or derive read-only DTOs using <code>Readonly&lt;T&gt;</code> and <code>Pick&lt;T, K&gt;</code>. When onboarding new REST or GraphQL endpoints, start directly from live sample payloads using our{' '}
        <a href="/json-to-ts/" className={LINK_CLASS}>
          JSON to TypeScript Converter
        </a>{' '}
        and lock down runtime validation rules with the{' '}
        <a href="/json-schema-generator/" className={LINK_CLASS}>
          JSON Schema Generator
        </a>
        .
      </p>

      <div className={CALLOUT_CLASS}>
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Production Rule of Thumb</h3>
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          Use interfaces for public object contracts and extensible domain models, use discriminated unions (<code>status: &quot;ok&quot; | &quot;error&quot;</code>) for state machines, and always validate untrusted JSON at module boundaries before casting.
        </p>
      </div>
    </div>
  ),

  'regex-mastery-for-developers': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        Regular expressions condense dozens of brittle string-splitting loops into concise, declarative pattern matching. Yet without a clear mental model of quantifiers, capture groups, and Unicode flags, regexes quickly turn into unreadable bugs or performance traps.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">1. Greedy vs. Lazy Quantifiers &amp; Negated Classes</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        Standard quantifiers (<code>*</code>, <code>+</code>, <code>{'{m,n}'}</code>) are greedy by default: they consume as many characters as possible, then step backward only if later tokens fail. Switching to lazy quantifiers (<code>*?</code>, <code>+?</code>) reverses the order, though an even faster and cleaner idiom for delimited text is a negated character class like <code>&quot;([^&quot;]*)&quot;</code>, which cannot accidentally cross closing quotes.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2. Runnable Example: Named Captures, Lookbehinds &amp; matchAll</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        ECMA-262 supports named capture groups (<code>(?&lt;name&gt;...)</code>), lookbehinds (<code>(?&lt;=...)</code>), and Unicode property escapes (<code>\p{'{L}'}</code> with the <code>u</code> or <code>v</code> flag). Run this example in Node.js or any modern browser DevTools console to parse structured server logs cleanly:
      </p>
      <pre className={CODE_CLASS}>
        <code>
          {[
            'const logLines = [',
            '  "2026-12-12T08:14:22Z level=ERROR service=auth latency=142ms",',
            '  "2026-12-12T08:14:25Z level=INFO service=billing latency=18ms"',
            '].join("\\n");',
            '',
            'const logPattern =',
            '  /^(?<ts>\\d{4}-\\d{2}-\\d{2}T[\\d:]+Z)\\s+level=(?<level>INFO|WARN|ERROR)\\s+service=(?<service>[a-z0-9-]+)\\s+latency=(?<ms>\\d+)ms$/gm;',
            '',
            'const parsed = [...logLines.matchAll(logPattern)].map((m) => ({',
            '  ...m.groups,',
            '  ms: Number(m.groups?.ms),',
            '}));',
            '',
            'console.log(parsed);',
            '// Output -> [{ ts: "2026-12-12T08:14:22Z", level: "ERROR", service: "auth", ms: 142 }, ...]',
          ].join('\n')}
        </code>
      </pre>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">3. Unicode Sets (v Flag) &amp; Safe Testing</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        Modern engines also implement the ES2024 <code>v</code> (<code>unicodeSets</code>) flag, adding character class intersection and multi-codepoint emoji properties without surrogate-pair glitches. Before shipping any validation pattern, verify edge cases and group captures inside our client-side{' '}
        <a href="/regex-tester/" className={LINK_CLASS}>
          Regex Tester
        </a>{' '}
        and inspect corpus frequency with the{' '}
        <a href="/text-analyzer/" className={LINK_CLASS}>
          Text Analyzer
        </a>
        .
      </p>

      <div className={CALLOUT_CLASS}>
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Know When Not to Use Regex</h3>
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          Regular expressions cannot reliably parse recursively nested grammars such as HTML, arbitrary SQL, or nested JSON. Use a dedicated parser for nested trees and reserve regex for lexical tokens, structured logs, and bounded validation rules.
        </p>
      </div>
    </div>
  ),

  'secure-password-generation': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        Password security depends on two measurable guarantees: uniform unpredictability from a cryptographically secure random number generator (CSPRNG) and sufficient entropy bits against offline GPU brute-force cracking. Visual complexity rules like &quot;one uppercase, one symbol&quot; fail whenever users rely on predictable substitutions or non-cryptographic RNGs.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">1. Why Math.random() Breaks Security Guarantees</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        Standard JavaScript <code>Math.random()</code> uses a fast non-cryptographic algorithm (typically xorshift128+ in V8) designed for animations and simulations—not secrecy. Because its internal state is deterministic and non-uniform across seed bits, observing a handful of outputs can expose future generated strings. Per the W3C Web Crypto specification, secret generation must call <code>crypto.getRandomValues()</code>, which draws directly from the OS kernel entropy pool.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2. Avoiding Modulo Bias via Rejection Sampling</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        Even with <code>crypto.getRandomValues()</code>, naively computing <code>randomByte % charset.length</code> creates modulo bias whenever 256 is not divisible by the character set size (some characters occur slightly more frequently). The runnable Web Crypto implementation below uses rejection sampling to guarantee strictly uniform character selection and calculates exact Shannon entropy bits:
      </p>
      <pre className={CODE_CLASS}>
        <code>
          {[
            'function generateSecurePassword(length = 20): { password: string; entropyBits: number } {',
            '  const charset = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*-_=+";',
            '  const maxUnbiased = Math.floor(256 / charset.length) * charset.length;',
            '  const result: string[] = [];',
            '  const buf = new Uint8Array(64);',
            '',
            '  while (result.length < length) {',
            '    crypto.getRandomValues(buf);',
            '    for (const byte of buf) {',
            '      if (byte < maxUnbiased) {',
            '        result.push(charset[byte % charset.length]);',
            '        if (result.length === length) break;',
            '      }',
            '    }',
            '  }',
            '  const entropyBits = Number((length * Math.log2(charset.length)).toFixed(1));',
            '  return { password: result.join(""), entropyBits };',
            '}',
            '',
            'console.log(generateSecurePassword(20));',
            '// Example Output -> { password: "K9$pM2xW-7vQr8!nL4zB", entropyBits: 123.4 }',
          ].join('\n')}
        </code>
      </pre>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">3. NIST SP 800-63B &amp; Memorizable Passphrases</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        NIST SP 800-63B prioritizes length (at least 15+ characters for service accounts and master passphrases) and breach-list screening over forced periodic expiration. For human-memorized master vaults, selecting 6 random words from a 7,776-word Diceware list yields roughly 77.5 bits of entropy while staying effortless to type. Generate audited credentials locally in our{' '}
        <a href="/password-generator/" className={LINK_CLASS}>
          Password Generator
        </a>{' '}
        or derive SHA-256 digests with our{' '}
        <a href="/hash-generator/" className={LINK_CLASS}>
          Hash Generator
        </a>
        .
      </p>
    </div>
  ),

  'jwt-security-principles': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        JSON Web Tokens (RFC 7519) power stateless authentication across modern APIs and microservices. Because JWT verification bugs lead directly to privilege escalation or account takeover, engineers must understand the exact separation between Base64URL encoding, cryptographic JWS signatures, and RFC 8725 validation controls.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">1. Signed (JWS) Means Integrity, Not Confidentiality</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        A compact JWS consists of three dot-separated Base64URL segments: <code>header.payload.signature</code>. Both the header and payload are <strong>plainly readable by anyone</strong> holding the token—they are encoded, not encrypted (confidentiality requires JWE, RFC 7516). Never place database credentials, PII, or internal secrets inside JWT claims.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2. Runnable Example: Strict HS256 Verification with Web Crypto</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        Never trust the incoming token&apos;s <code>alg</code> header to choose your verification routine—this caused classic <code>alg: &quot;none&quot;</code> and RS256-to-HS256 key-confusion attacks. Always pin expected algorithms server-side and verify <code>iss</code>, <code>aud</code>, and <code>exp</code> before trusting claims. Run this self-contained Web Crypto example in Node 20+ or any modern browser:
      </p>
      <pre className={CODE_CLASS}>
        <code>
          {[
            'const b64uToBytes = (str: string) => {',
            '  const pad = "=".repeat((4 - (str.length % 4)) % 4);',
            '  const bin = atob(str.replace(/-/g, "+").replace(/_/g, "/") + pad);',
            '  return Uint8Array.from(bin, (c) => c.charCodeAt(0));',
            '};',
            '',
            'async function verifyHs256Jwt(token: string, secret: string) {',
            '  const parts = token.split(".");',
            '  if (parts.length !== 3) throw new Error("Malformed JWT");',
            '  const [hB64, pB64, sB64] = parts;',
            '  const header = JSON.parse(new TextDecoder().decode(b64uToBytes(hB64)));',
            '  if (header.alg !== "HS256") throw new Error(`Rejected alg: ${header.alg}`);',
            '',
            '  const key = await crypto.subtle.importKey(',
            '    "raw", new TextEncoder().encode(secret),',
            '    { name: "HMAC", hash: "SHA-256" }, false, ["verify"]',
            '  );',
            '  const valid = await crypto.subtle.verify(',
            '    "HMAC", key, b64uToBytes(sB64), new TextEncoder().encode(`${hB64}.${pB64}`)',
            '  );',
            '  if (!valid) throw new Error("Invalid signature");',
            '  const claims = JSON.parse(new TextDecoder().decode(b64uToBytes(pB64)));',
            '  if (claims.exp && claims.exp < Math.floor(Date.now() / 1000)) {',
            '    throw new Error("Token expired");',
            '  }',
            '  return claims;',
            '}',
          ].join('\n')}
        </code>
      </pre>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">3. RFC 8725 Checklist &amp; Safe Local Inspection</h2>
      <ul className="list-disc pl-6 space-y-2 text-slate-700 dark:text-slate-300 mb-4">
        <li><strong>Asymmetric Signing for Microservices:</strong> Prefer EdDSA (Ed25519) or ES256/RS256 with JWKS rotation so verifying services never hold private signing keys.</li>
        <li><strong>Short Access Lifetimes:</strong> Keep access tokens between 5–15 minutes and store refresh tokens in <code>HttpOnly</code>, <code>Secure</code>, <code>SameSite=Lax</code> cookies.</li>
        <li><strong>Zero-Upload Debugging:</strong> Inspect claims locally with our{' '}
          <a href="/jwt-decoder/" className={LINK_CLASS}>
            JWT Decoder
          </a>{' '}
          or test raw segment payloads in the{' '}
          <a href="/base64-converter/" className={LINK_CLASS}>
            Base64 Converter
          </a>{' '}
          without pasting production credentials onto third-party servers.
        </li>
      </ul>
    </div>
  ),

  'understanding-base64': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        Base64 translates arbitrary binary bytes into a 64-character printable ASCII alphabet defined in IETF RFC 4648. From JWT segments and PKCE verifiers to Data URIs and MIME attachments, Base64 lets binary payloads travel safely across text-only protocols—though legacy browser helpers fail silently on UTF-8 text.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">1. How 24-Bit Grouping &amp; Padding Work</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        Every Base64 character represents exactly <code>6 bits</code> (values 0–63). The encoder takes three 8-bit bytes (24 bits total) and slices them into four 6-bit indices mapped onto <code>A–Z</code>, <code>a–z</code>, <code>0–9</code>, <code>+</code>, and <code>/</code>. Because 3 input bytes expand to 4 output characters, Base64 increases payload size by roughly 33.3%. If the final block contains only 1 or 2 bytes, trailing zero bits are padded and one or two <code>=</code> characters signal the decoder how many bytes to discard.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2. Runnable Example: UTF-8 Safe Base64 &amp; Base64URL</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        Built-in <code>btoa(&quot;한글&quot;)</code> throws an <code>InvalidCharacterError</code> because <code>btoa</code> only accepts Latin-1 code points. Furthermore, standard <code>+</code>, <code>/</code>, and <code>=</code> conflict with URL query parameters. Always encode through <code>TextEncoder</code> first and convert to Base64URL (RFC 4648 §5) when passing tokens in URLs or JWTs:
      </p>
      <pre className={CODE_CLASS}>
        <code>
          {[
            'function encodeBase64Url(text: string): string {',
            '  const bytes = new TextEncoder().encode(text);',
            '  let binary = "";',
            '  for (const b of bytes) binary += String.fromCharCode(b);',
            '  return btoa(binary).replace(/\\+/g, "-").replace(/\\//g, "_").replace(/=+$/, "");',
            '}',
            '',
            'function decodeBase64Url(b64u: string): string {',
            '  const pad = "=".repeat((4 - (b64u.length % 4)) % 4);',
            '  const binary = atob(b64u.replace(/-/g, "+").replace(/_/g, "/") + pad);',
            '  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));',
            '  return new TextDecoder().decode(bytes);',
            '}',
            '',
            'const encoded = encodeBase64Url("DevToolz UTF-8: 서울 · 東京 🚀");',
            'console.log(encoded);',
            'console.log(decodeBase64Url(encoded));',
            '// Output -> DevToolz UTF-8: 서울 · 東京 🚀',
          ].join('\n')}
        </code>
      </pre>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">3. Base64 Is Transport Formatting, Not Encryption</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        Base64 uses no secret key—anyone can reverse it in microseconds. Always apply authenticated encryption (such as AES-GCM) before Base64-encoding confidential bytes. Test UTF-8 Base64, Data URIs, and Base64URL conversions immediately in our{' '}
        <a href="/base64-converter/" className={LINK_CLASS}>
          Base64 Converter
        </a>{' '}
        or compare percent-encoding behavior in the{' '}
        <a href="/url-encoder/" className={LINK_CLASS}>
          URL Encoder
        </a>
        .
      </p>
    </div>
  ),

  'webassembly-and-local-processing': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        Modern browsers have evolved from passive document viewers into sandboxed compute engines. By combining WebAssembly (Wasm), Web Workers, OffscreenCanvas, and Web Crypto APIs, developer utilities can execute near-native image processing, diffing, and cryptographic hashing locally with zero server uploads.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">1. Why Client-Side Compute Wins on Privacy &amp; Latency</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        Sending proprietary source code, production JSON dumps, or unreleased media assets to remote servers introduces network round-trips, third-party retention risk, and compliance overhead. Local execution delivers three structural advantages: strict <strong>Zero Data Transmission</strong> privacy, instant sub-millisecond interactivity without upload queues, and zero server CPU scaling cost as user traffic grows.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2. Runnable Pattern: Zero-Copy ArrayBuffer Offloading &amp; SHA-256</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        To keep the browser main thread responsive (targeting 60fps interaction), move CPU-heavy operations into a Web Worker using <code>Transferable</code> buffers (zero-copy ownership handoff) and compute cryptographic checksums natively via hardware-accelerated <code>crypto.subtle.digest</code>:
      </p>
      <pre className={CODE_CLASS}>
        <code>
          {[
            'async function sha256Hex(buffer: ArrayBuffer): Promise<string> {',
            '  const hashBuffer = await crypto.subtle.digest("SHA-256", buffer);',
            '  return Array.from(new Uint8Array(hashBuffer))',
            '    .map((b) => b.toString(16).padStart(2, "0"))',
            '    .join("");',
            '}',
            '',
            '// Transferring ownership avoids cloning multi-MB payloads across threads:',
            '// worker.postMessage({ bytes }, [bytes.buffer]);',
            '',
            'const sample = new TextEncoder().encode("local-first-privacy").buffer;',
            'sha256Hex(sample).then((hex) => console.log("SHA-256:", hex));',
            '// Output -> SHA-256: e309... (executed strictly inside local RAM)',
          ].join('\n')}
        </code>
      </pre>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">3. Where Wasm Fits Alongside Native Web APIs</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        Reserve WebAssembly modules compiled from Rust or C++ for workloads lacking native browser primitives (such as SQLite engines, AVIF/WebP codecs, or AST parsers), while leveraging native C++-backed browser APIs like Canvas 2D and Web Crypto whenever available to avoid bloated Wasm downloads. Experience browser-local execution directly in our{' '}
        <a href="/image-compressor/" className={LINK_CLASS}>
          Image Compressor
        </a>{' '}
        and{' '}
        <a href="/hash-generator/" className={LINK_CLASS}>
          Hash Generator
        </a>
        .
      </p>
    </div>
  ),

  'json-parsing-strategies': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        JSON (RFC 8259) is the backbone of web APIs, observability logs, and structured LLM outputs. However, naive <code>JSON.parse()</code> calls fall short when confronted with multi-megabyte streams, 64-bit snowflake IDs that lose precision in IEEE-754 numbers, trailing commas from LLM completions, or prototype-pollution keys.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">1. Hidden Pitfalls: Blocking, Precision Loss &amp; Prototype Keys</h2>
      <ul className="list-disc pl-6 space-y-2 text-slate-700 dark:text-slate-300 mb-4">
        <li><strong>Main-Thread Freeze:</strong> Parsing a 25 MB JSON log synchronously on the UI thread halts input events and animations.</li>
        <li><strong>Integer Truncation:</strong> Numbers above <code>Number.MAX_SAFE_INTEGER</code> (<code>9007199254740991</code>) silently round their trailing digits in JavaScript.</li>
        <li><strong>Prototype Pollution:</strong> Merging untrusted parsed objects containing <code>__proto__</code> or <code>constructor</code> keys without filtering can mutate base object prototypes.</li>
      </ul>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2. Runnable Example: Safe Reviver &amp; Streaming NDJSON Parser</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        For large feeds, switch from monolithic JSON arrays to newline-delimited JSON (NDJSON) parsed incrementally from a <code>ReadableStream</code>, and strip dangerous keys inside a <code>reviver</code> function:
      </p>
      <pre className={CODE_CLASS}>
        <code>
          {[
            'function safeParseJson<T = unknown>(raw: string): T {',
            '  return JSON.parse(raw, (key, value) => {',
            '    if (key === "__proto__" || key === "constructor") return undefined;',
            '    return value;',
            '  }) as T;',
            '}',
            '',
            'async function* readNdjsonStream(stream: ReadableStream<Uint8Array>) {',
            '  const reader = stream.pipeThrough(new TextDecoderStream()).getReader();',
            '  let buffer = "";',
            '  while (true) {',
            '    const { value, done } = await reader.read();',
            '    if (done) break;',
            '    buffer += value;',
            '    const lines = buffer.split("\\n");',
            '    buffer = lines.pop() ?? "";',
            '    for (const line of lines) {',
            '      if (line.trim()) yield safeParseJson(line);',
            '    }',
            '  }',
            '  if (buffer.trim()) yield safeParseJson(buffer);',
            '}',
          ].join('\n')}
        </code>
      </pre>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">3. Repairing &amp; Validating Unclean Payloads</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        When copying objects from console logs or LLM completions containing single quotes or trailing commas, normalize them into strict RFC 8259 JSON before storing them, then enforce structural invariants with JSON Schema 2020-12. Inspect, minify, and debug malformed payloads locally with our{' '}
        <a href="/json-formatter/" className={LINK_CLASS}>
          JSON Formatter
        </a>{' '}
        and build strict validation contracts in the{' '}
        <a href="/json-schema-generator/" className={LINK_CLASS}>
          JSON Schema Generator
        </a>
        .
      </p>
    </div>
  ),
};
