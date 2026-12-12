export type BlogLang = 'en' | 'ko' | 'ja';

export interface BlogStandardReference {
  code: string;
  title: string;
  url: string;
}

export interface BlogRevisionEntry {
  date: string;
  summary: Record<BlogLang, string>;
}

export interface BlogArticleMeta {
  id: string;
  date: string;
  lastReviewed: string;
  readTime: Record<BlogLang, string>;
  category: Record<BlogLang, string>;
  title: Record<BlogLang, string>;
  excerpt: Record<BlogLang, string>;
  standards: BlogStandardReference[];
  revisionHistory: BlogRevisionEntry[];
  relatedTools: Array<{
    id: string;
    name: Record<BlogLang, string>;
  }>;
}

export const blogArticlesMeta: BlogArticleMeta[] = [
  {
    id: 'why-typescript-interfaces-matter',
    date: '2026-05-20',
    lastReviewed: '2026-12-12',
    readTime: { en: '8 min read', ko: '8분 소요', ja: '8分で読めます' },
    category: { en: 'TypeScript & Contracts', ko: 'TypeScript & 타입 설계', ja: 'TypeScript設計' },
    title: {
      en: 'Why TypeScript Interfaces Matter in Modern Web Development',
      ko: '현대 웹 개발에서 TypeScript 인터페이스가 중요한 이유',
      ja: '現代のWeb開発でTypeScriptインターフェースが重要な理由',
    },
    excerpt: {
      en: 'Learn how strict TypeScript interfaces, satisfies checks, and runtime schema guards prevent API contract drift in web applications.',
      ko: '엄격한 TypeScript 인터페이스, satisfies 검사, 런타임 스키마 가드를 결합해 API 계약 불일치를 방지하는 실무 전략을 다룹니다.',
      ja: '厳格なTypeScriptインターフェース、satisfiesチェック、実行時スキーマ検証を組み合わせてAPI契約の不整合を防ぐ実践手法を解説します。',
    },
    standards: [
      { code: 'TypeScript Handbook', title: 'Object Types & Interfaces', url: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#interfaces' },
      { code: 'JSON Schema 2020-12', title: 'Core & Validation Specification', url: 'https://json-schema.org/specification' },
      { code: 'ECMA-262', title: 'ECMAScript Language Specification', url: 'https://tc39.es/ecma262/' },
    ],
    revisionHistory: [
      {
        date: '2026-12-12',
        summary: {
          en: 'Added runnable TypeScript boundary-guard code, satisfies operator pattern, official spec references, and full EN/KO/JA parity.',
          ko: '실행 가능한 TypeScript 런타임 경계 검증 코드, satisfies 패턴, 공식 명세 링크 추가 및 EN/KO/JA 분량·품질 동기화.',
          ja: '実行可能なTypeScript境界検証コード、satisfiesパターン、公式仕様リンクの追加と3言語間の品質・詳細度を統一。',
        },
      },
      {
        date: '2026-05-20',
        summary: {
          en: 'Initial technical guide published.',
          ko: '초판 기술 아티클 발행.',
          ja: '初版技術記事を公開。',
        },
      },
    ],
    relatedTools: [
      { id: 'json-to-ts', name: { en: 'JSON to TS Converter', ko: 'JSON → TS 변환기', ja: 'JSON→TS変換ツール' } },
      { id: 'json-schema-generator', name: { en: 'JSON Schema Generator', ko: 'JSON 스키마 생성기', ja: 'JSONスキーマ生成ツール' } },
    ],
  },
  {
    id: 'regex-mastery-for-developers',
    date: '2026-05-18',
    lastReviewed: '2026-12-12',
    readTime: { en: '9 min read', ko: '9분 소요', ja: '9分で読めます' },
    category: { en: 'Text & Pattern Matching', ko: '텍스트 및 패턴 매칭', ja: 'テキスト処理・正規表現' },
    title: {
      en: 'Regular Expressions Mastery for Developers',
      ko: '개발자를 위한 정규 표현식 완벽 가이드',
      ja: '開発者のための正規表現マスターガイド',
    },
    excerpt: {
      en: 'Master named capture groups, lookarounds, Unicode property escapes, and safe regex patterns with runnable JavaScript examples.',
      ko: '명명된 캡처 그룹, 전후방 탐색, 유니코드 속성 이스케이프, 안전한 패턴 작성법을 실행 가능한 예제로 익힙니다.',
      ja: '名前付きキャプチャグループ、先読み・後読み、Unicodeプロパティエスケープ、安全な正規表現の書き方を実例で解説します。',
    },
    standards: [
      { code: 'ECMA-262 §22.2', title: 'RegExp Regular Expression Objects', url: 'https://tc39.es/ecma262/#sec-regexp-regular-expression-objects' },
      { code: 'Unicode UTS #18', title: 'Unicode Regular Expressions', url: 'https://unicode.org/reports/tr18/' },
      { code: 'MDN Web Docs', title: 'JavaScript Regular Expressions Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions' },
    ],
    revisionHistory: [
      {
        date: '2026-12-12',
        summary: {
          en: 'Added executable log-parser & matchAll examples, Unicode property flag (u/v) guidance, and full KO/JA rewrites.',
          ko: '실행 가능한 로그 파서 및 matchAll 예제, 유니코드 u/v 플래그 해설 추가 및 한국어·일본어 본문 전면 보강.',
          ja: '実行可能なログ解析・matchAllコード例とUnicode u/vフラグ解説を追加し、日韓記事を全面改訂。',
        },
      },
      {
        date: '2026-05-18',
        summary: {
          en: 'Initial technical guide published.',
          ko: '초판 기술 아티클 발행.',
          ja: '初版技術記事を公開。',
        },
      },
    ],
    relatedTools: [
      { id: 'regex-tester', name: { en: 'Regex Tester', ko: '정규표현식 테스터', ja: '正規表現テスター' } },
      { id: 'text-analyzer', name: { en: 'Text Analyzer', ko: '텍스트 분석기', ja: 'テキスト解析ツール' } },
    ],
  },
  {
    id: 'secure-password-generation',
    date: '2026-05-15',
    lastReviewed: '2026-12-12',
    readTime: { en: '8 min read', ko: '8분 소요', ja: '8分で読めます' },
    category: { en: 'Web Security & Crypto', ko: '웹 보안 및 암호학', ja: 'Webセキュリティ' },
    title: {
      en: 'Cryptographic Entropy and Secure Password Generation',
      ko: '암호학적 엔트로피와 안전한 비밀번호 생성 원리',
      ja: '暗号論的エントロピーと安全なパスワード生成原理',
    },
    excerpt: {
      en: 'Calculate password entropy bits accurately and implement rejection-sampling CSPRNG generators with the W3C Web Crypto API.',
      ko: '비밀번호 엔트로피 계산, 모듈로 편향(Modulo Bias)을 피하는 기각 샘플링, Web Crypto API 기반 생성기를 다룹니다.',
      ja: 'パスワードエントロピー計算、剰余バイアスを防ぐ棄却サンプリング、Web Crypto APIによる実装を詳しく解説します。',
    },
    standards: [
      { code: 'W3C Web Crypto API', title: 'Cryptographic Primitives for the Web', url: 'https://www.w3.org/TR/WebCryptoAPI/' },
      { code: 'NIST SP 800-63B', title: 'Digital Identity Guidelines: Memorized Secrets', url: 'https://pages.nist.gov/800-63-3/sp800-63b.html' },
      { code: 'MDN Web Docs', title: 'Crypto.getRandomValues()', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Crypto/getRandomValues' },
    ],
    revisionHistory: [
      {
        date: '2026-12-12',
        summary: {
          en: 'Added unbiased rejection-sampling Web Crypto generator snippet, NIST SP 800-63B citations, and complete KO/JA parity.',
          ko: '모듈로 편향 제거 기각 샘플링 코드, NIST SP 800-63B 규격 근거 추가 및 다국어 심화 해설 동기화.',
          ja: '剰余バイアスを排除したWeb Crypto生成コード例とNIST SP 800-63B出典を追加し、全言語内容を統一。',
        },
      },
      {
        date: '2026-05-15',
        summary: {
          en: 'Initial technical guide published.',
          ko: '초판 기술 아티클 발행.',
          ja: '初版技術記事を公開。',
        },
      },
    ],
    relatedTools: [
      { id: 'password-generator', name: { en: 'Password Generator', ko: '비밀번호 생성기', ja: 'パスワード生成ツール' } },
      { id: 'hash-generator', name: { en: 'Hash Generator', ko: '해시 생성기', ja: 'ハッシュ生成ツール' } },
    ],
  },
  {
    id: 'jwt-security-principles',
    date: '2026-05-14',
    lastReviewed: '2026-12-12',
    readTime: { en: '9 min read', ko: '9분 소요', ja: '9分で読めます' },
    category: { en: 'Authentication & API', ko: '인증 및 API 보안', ja: '認証・APIセキュリティ' },
    title: {
      en: 'JSON Web Token (JWT) Security Architecture & Best Practices',
      ko: 'JSON Web Token (JWT) 보안 아키텍처 및 실무 가이드',
      ja: 'JSON Web Token (JWT) セキュリティアーキテクチャと実践',
    },
    excerpt: {
      en: 'Audit JWT claims, prevent alg:none and algorithm-confusion attacks, and inspect tokens safely with RFC 8725 controls.',
      ko: 'RFC 7519/8725 기반 JWT 검증 절차, alg:none 및 키 혼동 공격 차단, 안전한 Web Crypto 서명 검증 예제를 설명합니다.',
      ja: 'RFC 7519/8725準拠のJWT検証手順、alg:noneおよびアルゴリズム混同攻撃の防止策を実装例付きで解説します。',
    },
    standards: [
      { code: 'IETF RFC 7519', title: 'JSON Web Token (JWT)', url: 'https://datatracker.ietf.org/doc/html/rfc7519' },
      { code: 'IETF RFC 8725', title: 'JSON Web Token Best Current Practices', url: 'https://datatracker.ietf.org/doc/html/rfc8725' },
      { code: 'IETF RFC 7515', title: 'JSON Web Signature (JWS)', url: 'https://datatracker.ietf.org/doc/html/rfc7515' },
    ],
    revisionHistory: [
      {
        date: '2026-12-12',
        summary: {
          en: 'Added runnable SubtleCrypto HMAC verification code, RFC 8725 algorithm-confusion defenses, and full KO/JA rewrites.',
          ko: 'SubtleCrypto 기반 HS256 서명 검증 실행 예제, RFC 8725 보안 권고 반영 및 한국어·일본어 심층 개편.',
          ja: 'SubtleCryptoによるHS256署名検証コードとRFC 8725セキュリティ要件を追加し、3言語の記事水準を均一化。',
        },
      },
      {
        date: '2026-05-14',
        summary: {
          en: 'Initial technical guide published.',
          ko: '초판 기술 아티클 발행.',
          ja: '初版技術記事を公開。',
        },
      },
    ],
    relatedTools: [
      { id: 'jwt-decoder', name: { en: 'JWT Decoder', ko: 'JWT 디코더', ja: 'JWTデコーダー' } },
      { id: 'base64-converter', name: { en: 'Base64 Converter', ko: 'Base64 변환기', ja: 'Base64変換ツール' } },
    ],
  },
  {
    id: 'understanding-base64',
    date: '2026-05-12',
    lastReviewed: '2026-12-12',
    readTime: { en: '7 min read', ko: '7분 소요', ja: '7分で読めます' },
    category: { en: 'Data Encoding', ko: '데이터 인코딩', ja: 'データエンコーディング' },
    title: {
      en: 'Deep Dive into Base64 & Base64URL Encoding',
      ko: 'Base64 및 Base64URL 인코딩 원리 심층 분석',
      ja: 'Base64およびBase64URLエンコードの徹底解剖',
    },
    excerpt: {
      en: 'See how 24-bit byte groups map to RFC 4648 ASCII symbols, handle UTF-8 cleanly, and use Uint8Array.toBase64() / Base64URL safely.',
      ko: 'RFC 4648의 6비트 매핑과 패딩, 한글/이모지 UTF-8 안전 인코딩, 최신 Uint8Array Base64URL 변환 예제를 다룹니다.',
      ja: 'RFC 4648の6ビット変換とパディング、マルチバイトUTF-8の安全な扱い、Base64URL実装コードまで詳しく解説します。',
    },
    standards: [
      { code: 'IETF RFC 4648', title: 'The Base16, Base32, and Base64 Data Encodings', url: 'https://datatracker.ietf.org/doc/html/rfc4648' },
      { code: 'WHATWG URL', title: 'URL Standard (Percent-Encoding)', url: 'https://url.spec.whatwg.org/' },
      { code: 'MDN Web Docs', title: 'TextEncoder & Base64 UTF-8 Handling', url: 'https://developer.mozilla.org/en-US/docs/Web/API/TextEncoder' },
    ],
    revisionHistory: [
      {
        date: '2026-12-12',
        summary: {
          en: 'Added bit-level 24-to-6 breakdown, UTF-8 safe TextEncoder/Base64URL JS functions, and RFC 4648 compliance details.',
          ko: '비트 단위 변환 과정, UTF-8 안전 TextEncoder+Base64URL 변환 코드 추가 및 KO/JA 본문 대폭 보강.',
          ja: 'ビット単位の変換解説、UTF-8安全なTextEncoder/Base64URL実装例、RFC 4648準拠の解説を追記。',
        },
      },
      {
        date: '2026-05-12',
        summary: {
          en: 'Initial technical guide published.',
          ko: '초판 기술 아티클 발행.',
          ja: '初版技術記事を公開。',
        },
      },
    ],
    relatedTools: [
      { id: 'base64-converter', name: { en: 'Base64 Converter', ko: 'Base64 변환기', ja: 'Base64変換ツール' } },
      { id: 'url-encoder', name: { en: 'URL Encoder', ko: 'URL 인코더', ja: 'URLエンコーダー' } },
    ],
  },
  {
    id: 'webassembly-and-local-processing',
    date: '2026-05-10',
    lastReviewed: '2026-12-12',
    readTime: { en: '8 min read', ko: '8분 소요', ja: '8分で読めます' },
    category: { en: 'Browser Architecture', ko: '브라우저 아키텍처', ja: 'ブラウザアーキテクチャ' },
    title: {
      en: 'The Future of Browser Compute: WebAssembly and Privacy',
      ko: '브라우저 연산의 미래: WebAssembly와 클라이언트 로컬 처리',
      ja: 'ブラウザ計算の未来：WebAssemblyとクライアント処理',
    },
    excerpt: {
      en: 'Architect zero-upload browser apps using WebAssembly, Web Workers, OffscreenCanvas, and Web Crypto with runnable worker patterns.',
      ko: 'WebAssembly, Web Worker, OffscreenCanvas, Web Crypto API로 서버 전송 없는 고성능 로컬 처리 아키텍처를 구현합니다.',
      ja: 'WebAssembly、Web Worker、OffscreenCanvas、Web Cryptoを活用し、データ送信ゼロの高速ローカル処理を実現する設計手法を解説します。',
    },
    standards: [
      { code: 'W3C Wasm 2.0', title: 'WebAssembly Core Specification', url: 'https://www.w3.org/TR/wasm-core-2/' },
      { code: 'WHATWG HTML', title: 'Web Workers Specification', url: 'https://html.spec.whatwg.org/multipage/workers.html' },
      { code: 'W3C Web Crypto API', title: 'SubtleCrypto Digest & Key Derivation', url: 'https://www.w3.org/TR/WebCryptoAPI/' },
    ],
    revisionHistory: [
      {
        date: '2026-12-12',
        summary: {
          en: 'Added runnable Transferable ArrayBuffer Web Worker and SubtleCrypto SHA-256 examples plus full KO/JA expansion.',
          ko: '실행 가능한 Transferable ArrayBuffer 워커 및 SHA-256 해시 예제 추가, 다국어 기술 깊이 동기화.',
          ja: 'Transferable ArrayBufferを用いたWeb WorkerとSHA-256計算の実装例を追加し、日韓記事を全面拡充。',
        },
      },
      {
        date: '2026-05-10',
        summary: {
          en: 'Initial technical guide published.',
          ko: '초판 기술 아티클 발행.',
          ja: '初版技術記事を公開。',
        },
      },
    ],
    relatedTools: [
      { id: 'image-compressor', name: { en: 'Image Compressor', ko: '이미지 압축기', ja: '画像圧縮ツール' } },
      { id: 'hash-generator', name: { en: 'Hash Generator', ko: '해시 생성기', ja: 'ハッシュ生成ツール' } },
    ],
  },
  {
    id: 'json-parsing-strategies',
    date: '2026-05-08',
    lastReviewed: '2026-12-12',
    readTime: { en: '8 min read', ko: '8분 소요', ja: '8分で読めます' },
    category: { en: 'Data Engineering', ko: '데이터 엔지니어링', ja: 'データエンジニアリング' },
    title: {
      en: 'Resilient JSON Parsing & Schema Validation Strategies',
      ko: '안전한 대용량 JSON 파싱 및 스키마 검증 전략',
      ja: '堅牢なJSONパースとスキーマ検証戦略',
    },
    excerpt: {
      en: 'Avoid prototype pollution, handle 64-bit integer precision with revivers, stream NDJSON chunks, and validate payloads strictly.',
      ko: '프로토타입 오염 방어, reviver를 통한 BigInt 정밀도 보존, NDJSON 스트리밍 및 스키마 검증 코드를 실무 관점에서 살펴봅니다.',
      ja: 'プロトタイプ汚染対策、reviverでの大きな数値精度維持、NDJSONストリーミング、JSON Schema検証の実践コードを解説します。',
    },
    standards: [
      { code: 'IETF RFC 8259', title: 'The JavaScript Object Notation (JSON) Data Interchange Format', url: 'https://datatracker.ietf.org/doc/html/rfc8259' },
      { code: 'JSON Schema 2020-12', title: 'JSON Schema Core Meta-Schema', url: 'https://json-schema.org/draft/2020-12/schema' },
      { code: 'MDN Web Docs', title: 'JSON.parse() & Reviver Parameter', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse' },
    ],
    revisionHistory: [
      {
        date: '2026-12-12',
        summary: {
          en: 'Added runnable NDJSON stream reader and prototype-safe JSON.parse reviver example; aligned all 3 languages.',
          ko: '실행 가능한 NDJSON 스트림 파서 및 프로토타입 오염 방지 reviver 코드 추가, KO/JA 전면 보완.',
          ja: 'NDJSONストリーム解析および安全なreviver実装例を追加し、英語・日本語・韓国語の内容を均一化。',
        },
      },
      {
        date: '2026-05-08',
        summary: {
          en: 'Initial technical guide published.',
          ko: '초판 기술 아티클 발행.',
          ja: '初版技術記事を公開。',
        },
      },
    ],
    relatedTools: [
      { id: 'json-formatter', name: { en: 'JSON Formatter', ko: 'JSON 포매터', ja: 'JSONフォーマッター' } },
      { id: 'json-schema-generator', name: { en: 'JSON Schema Generator', ko: 'JSON 스키마 생성기', ja: 'JSONスキーマ生成ツール' } },
    ],
  },
  {
    id: 'prompt-engineering-best-practices',
    date: '2026-05-05',
    lastReviewed: '2026-12-12',
    readTime: { en: '10 min read', ko: '10분 소요', ja: '10分で読めます' },
    category: { en: 'AI & LLM Engineering', ko: 'AI & LLM 엔지니어링', ja: 'AI・LLMエンジニアリング' },
    title: {
      en: 'System Prompt Engineering Best Practices for Production AI',
      ko: '실무 AI 에이전트를 위한 시스템 프롬프트 엔지니어링',
      ja: '実務AIエージェントのためのシステムプロンプトエンジニアリング',
    },
    excerpt: {
      en: 'Build deterministic LLM pipelines with XML trust boundaries, strict JSON Schema outputs, prompt caching prefixes, and few-shot evals.',
      ko: 'XML 신뢰 경계 분리, Strict JSON Schema 출력 강제, 프롬프트 캐싱 프리픽스 배치, Few-Shot 검증 구조를 코드와 함께 정리합니다.',
      ja: 'XMLタグによる信頼境界の分離、Strict JSON Schema出力、プロンプトキャッシュ設計、Few-Shot評価を実装例とともに解説します。',
    },
    standards: [
      { code: 'Anthropic Docs', title: 'Prompt Engineering & XML Tagging Guidelines', url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview' },
      { code: 'OpenAI API', title: 'Structured Outputs & JSON Schema Enforcement', url: 'https://platform.openai.com/docs/guides/structured-outputs' },
      { code: 'Google Gemini API', title: 'Structured Output & System Instructions', url: 'https://ai.google.dev/gemini-api/docs/structured-output' },
    ],
    revisionHistory: [
      {
        date: '2026-12-12',
        summary: {
          en: 'Updated for 2026 prompt caching & Structured Outputs with runnable JSON Schema request payload and unified KO/JA prose.',
          ko: '2026년 기준 프롬프트 캐싱·Structured Outputs 규격, 실행 가능한 스키마 페이로드 예제 반영 및 다국어 전면 개정.',
          ja: '2026年最新のプロンプトキャッシュとStructured Outputs仕様、実行可能なリクエスト例を反映し、全言語を再構築。',
        },
      },
      {
        date: '2026-05-05',
        summary: {
          en: 'Initial technical guide published.',
          ko: '초판 기술 아티클 발행.',
          ja: '初版技術記事を公開。',
        },
      },
    ],
    relatedTools: [
      { id: 'system-prompt', name: { en: 'System Prompt Generator', ko: '시스템 프롬프트 생성기', ja: 'システムプロンプト生成' } },
      { id: 'xml-guardrail-generator', name: { en: 'XML Guardrail Generator', ko: 'XML 가드레일 생성기', ja: 'XMLガードレール生成' } },
      { id: 'token-counter', name: { en: 'Token Counter', ko: '토큰 계산기', ja: 'トークン計算ツール' } },
    ],
  },
  {
    id: 'uuid-version-differences',
    date: '2026-05-03',
    lastReviewed: '2026-12-12',
    readTime: { en: '8 min read', ko: '8분 소요', ja: '8分で読めます' },
    category: { en: 'Database & Identifiers', ko: '데이터베이스 & 식별자', ja: 'データベース設計' },
    title: {
      en: 'Understanding UUID Versions: v1, v4, v7 and Database Performance',
      ko: 'UUID 버전별 차이점 비교: v1, v4, v7과 데이터베이스 인덱스 성능',
      ja: 'UUIDバージョンの違い：v1, v4, v7とDBインデックス性能',
    },
    excerpt: {
      en: 'Compare RFC 9562 UUID v1, v4, and time-ordered v7 with runnable TypeScript v7 generation and B-tree index locality analysis.',
      ko: 'RFC 9562 표준 UUID v1·v4·v7 비트 구조와 실행 가능한 Web Crypto UUID v7 생성 코드, B-tree 페이지 분할 방지 원리를 분석합니다.',
      ja: 'RFC 9562準拠のUUID v1・v4・v7のビット構成、Web CryptoによるUUID v7生成コード、B-treeインデックス局所性を徹底比較します。',
    },
    standards: [
      { code: 'IETF RFC 9562', title: 'Universally Unique IDentifiers (UUIDs)', url: 'https://datatracker.ietf.org/doc/html/rfc9562' },
      { code: 'MDN Web Docs', title: 'Crypto.randomUUID()', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Crypto/randomUUID' },
      { code: 'PostgreSQL Docs', title: 'UUID Data Type & Indexing', url: 'https://www.postgresql.org/docs/current/datatype-uuid.html' },
    ],
    revisionHistory: [
      {
        date: '2026-12-12',
        summary: {
          en: 'Updated to RFC 9562 (superseding RFC 4122), added zero-dependency Web Crypto UUIDv7 generator and PostgreSQL benchmarks.',
          ko: 'RFC 9562 공식 표준 반영, 의존성 없는 Web Crypto UUIDv7 생성 코드 및 PostgreSQL 인덱스 특성 보강.',
          ja: 'RFC 9562最新仕様への更新、依存なしのWeb Crypto UUIDv7生成実装とDBインデックス解説を拡充。',
        },
      },
      {
        date: '2026-05-03',
        summary: {
          en: 'Initial technical guide published.',
          ko: '초판 기술 아티클 발행.',
          ja: '初版技術記事を公開。',
        },
      },
    ],
    relatedTools: [
      { id: 'uuid-generator', name: { en: 'UUID Generator', ko: 'UUID 생성기', ja: 'UUID生成ツール' } },
      { id: 'unix-timestamp', name: { en: 'Unix Timestamp Converter', ko: 'Unix 타임스탬프 변환기', ja: 'Unixタイムスタンプ変換' } },
    ],
  },
  {
    id: 'diff-algorithms-explained',
    date: '2026-05-01',
    lastReviewed: '2026-12-12',
    readTime: { en: '10 min read', ko: '10분 소요', ja: '10分で読めます' },
    category: { en: 'Algorithms & Tooling', ko: '알고리즘 & 개발 도구', ja: 'アルゴリズム解説' },
    title: {
      en: 'How Diff Algorithms Work: Myers Algorithm and Code Comparison',
      ko: '텍스트 Diff 알고리즘의 동작 원리와 코드 비교 분석',
      ja: '差分比較（Diff）アルゴリズムの仕組みとコード比較',
    },
    excerpt: {
      en: 'Understand LCS, Eugene Myers O(ND) edit graphs, Patience/Histogram diff heuristics, and run a compact Myers implementation in JS.',
      ko: 'LCS와 Myers O(ND) 편집 그래프, Patience/Histogram 휴리스틱, 브라우저에서 바로 실행되는 Myers Diff 구현 코드를 다룹니다.',
      ja: 'LCSとMyers O(ND)編集グラフ、Patience/Histogram差分ヒューリスティクス、実行可能なJavaScript実装コードを解説します。',
    },
    standards: [
      { code: 'Myers 1986', title: 'An O(ND) Difference Algorithm and Its Variations', url: 'https://doi.org/10.1007/BF01840446' },
      { code: 'Git SCM Docs', title: 'git-diff Algorithm Options (myers, patience, histogram)', url: 'https://git-scm.com/docs/git-diff' },
      { code: 'POSIX diff', title: 'Open Group Utilities: diff Specification', url: 'https://pubs.opengroup.org/onlinepubs/9699919799/utilities/diff.html' },
    ],
    revisionHistory: [
      {
        date: '2026-12-12',
        summary: {
          en: 'Added runnable line-level Myers Diff TypeScript implementation, Git histogram comparison, and full KO/JA depth parity.',
          ko: '실행 가능한 Myers Diff TypeScript 코드, Git histogram 비교 해설 추가 및 KO/JA 본문 완성도 상향.',
          ja: '実行可能なMyers Diff実装コード、Git histogram比較解説を追加し、日韓版を英語と同等の技術密度に改訂。',
        },
      },
      {
        date: '2026-05-01',
        summary: {
          en: 'Initial technical guide published.',
          ko: '초판 기술 아티클 발행.',
          ja: '初版技術記事を公開。',
        },
      },
    ],
    relatedTools: [
      { id: 'diff-checker', name: { en: 'Diff Checker', ko: '텍스트 비교기', ja: '差分比較ツール' } },
      { id: 'markdown-editor', name: { en: 'Markdown Editor', ko: '마크다운 에디터', ja: 'Markdownエディター' } },
    ],
  },
  {
    id: 'optimizing-web-apps',
    date: '2026-04-28',
    lastReviewed: '2026-12-12',
    readTime: { en: '8 min read', ko: '8분 소요', ja: '8分で読めます' },
    category: { en: 'Frontend Performance', ko: '프론트엔드 성능', ja: 'フロントエンド最適化' },
    title: {
      en: 'Modern Front-End Web Application Performance Optimization',
      ko: '프론트엔드 웹 성능 최적화: INP · LCP · 비동기 렌더링',
      ja: 'モダンフロントエンドWebアプリのパフォーマンス最適化',
    },
    excerpt: {
      en: 'Optimize INP, LCP, and CLS using route code-splitting, scheduler.yield() task chunking, React Compiler patterns, and image compression.',
      ko: '라우트 코드 분할, scheduler.yield() 기반 긴 작업 분할, React 렌더링 최적화와 이미지 경량화로 INP·LCP·CLS를 개선합니다.',
      ja: 'コード分割、scheduler.yield()によるタスク分割、Reactレンダリング最適化、画像圧縮でCore Web Vitalsを改善する実装手法を解説します。',
    },
    standards: [
      { code: 'web.dev Vitals', title: 'Core Web Vitals: LCP, INP, and CLS Thresholds', url: 'https://web.dev/articles/vitals' },
      { code: 'React Docs', title: 'React Compiler & Render Optimization', url: 'https://react.dev/learn/react-compiler' },
      { code: 'WHATWG Canvas', title: 'HTML Standard: Canvas Image Encoding', url: 'https://html.spec.whatwg.org/multipage/canvas.html' },
    ],
    revisionHistory: [
      {
        date: '2026-12-12',
        summary: {
          en: 'Updated Core Web Vitals focus to INP (<=200ms) with runnable task-yielding snippet and full multi-language parity.',
          ko: 'INP(200ms 이하) 기준 최신 성능 지표, 실행 가능한 작업 양보(yieldToMain) 코드 추가 및 다국어 분량 동기화.',
          ja: 'INP（200ms以下）指標と実行可能なタスク分割コードを追加し、全言語の解説深度を統一。',
        },
      },
      {
        date: '2026-04-28',
        summary: {
          en: 'Initial technical guide published.',
          ko: '초판 기술 아티클 발행.',
          ja: '初版技術記事を公開。',
        },
      },
    ],
    relatedTools: [
      { id: 'image-compressor', name: { en: 'Image Compressor', ko: '이미지 압축기', ja: '画像圧縮ツール' } },
      { id: 'json-formatter', name: { en: 'JSON Formatter', ko: 'JSON 포매터', ja: 'JSONフォーマッター' } },
    ],
  },
  {
    id: 'regex-performance-backtracking',
    date: '2026-04-22',
    lastReviewed: '2026-12-12',
    readTime: { en: '8 min read', ko: '8분 소요', ja: '8分で読めます' },
    category: { en: 'Security & Performance', ko: '보안 및 성능', ja: 'セキュリティ・性能' },
    title: {
      en: 'Avoiding Catastrophic Backtracking in Regular Expressions',
      ko: '정규식 파국적 되돌아보기(Catastrophic Backtracking) 방지',
      ja: '正規表現の破滅的バックトラッキング回避法',
    },
    excerpt: {
      en: 'Measure ReDoS latency spikes in milliseconds, rewrite nested quantifiers into linear DFA-safe expressions, and add length bounds.',
      ko: 'ReDoS 지연을 직접 계측하는 벤치마크 코드와 중첩 수량자 제거, 선형 시간 정규식 리팩토링 기법을 확인하세요.',
      ja: 'ReDoSによる遅延スパイクの実測コード、ネストした量指定子の線形時間リファクタリング、長さ制限ガードを解説します。',
    },
    standards: [
      { code: 'OWASP ReDoS', title: 'Regular Expression Denial of Service', url: 'https://owasp.org/www-community/attacks/Regular_expression_Denial_of_Service_-_ReDoS' },
      { code: 'ECMA-262 §22.2.2', title: 'RegExp Pattern Evaluation Semantics', url: 'https://tc39.es/ecma262/#sec-pattern-semantics' },
      { code: 'Google RE2', title: 'Linear-Time Finite Automata Syntax', url: 'https://github.com/google/re2/wiki/Syntax' },
    ],
    revisionHistory: [
      {
        date: '2026-12-12',
        summary: {
          en: 'Added runnable ReDoS benchmark comparing exponential vs linear patterns, OWASP/RE2 citations, and full KO/JA rewrites.',
          ko: '지수적 백트래킹 대 선형 패턴 속도 비교 실행 코드, OWASP·RE2 레퍼런스 추가 및 다국어 전면 보강.',
          ja: '指数バックトラッキングと線形パターンの実行ベンチマークおよびOWASP/RE2出典を追加し、3言語を更新。',
        },
      },
      {
        date: '2026-04-22',
        summary: {
          en: 'Initial technical guide published.',
          ko: '초판 기술 아티클 발행.',
          ja: '初版技術記事を公開。',
        },
      },
    ],
    relatedTools: [
      { id: 'regex-tester', name: { en: 'Regex Tester', ko: '정규표현식 테스터', ja: '正規表現テスター' } },
      { id: 'text-analyzer', name: { en: 'Text Analyzer', ko: '텍스트 분석기', ja: 'テキスト解析ツール' } },
    ],
  },
  {
    id: 'understanding-unix-epoch',
    date: '2026-04-18',
    lastReviewed: '2026-12-12',
    readTime: { en: '7 min read', ko: '7분 소요', ja: '7分で読めます' },
    category: { en: 'Systems & Time', ko: '시스템 & 시간 처리', ja: 'システム設計' },
    title: {
      en: 'The Unix Timestamp: 1970 Epoch and Year 2038 Problem',
      ko: '유닉스 타임스탬프의 원리와 2038년 문제 대비',
      ja: 'Unixタイムスタンプの仕組みと2038年問題への対策',
    },
    excerpt: {
      en: 'Prevent seconds-vs-milliseconds bugs, handle leap seconds and monotonic clocks, and verify 64-bit Y2K38 readiness with runnable code.',
      ko: '초/밀리초 단위 혼동 버그 차단, POSIX 86400초 모델과 윤초, 32비트 2038년 오버플로우 검증 코드를 다룹니다.',
      ja: '秒・ミリ秒の単位バグ防止、POSIXのうるう秒扱い、32ビット2038年問題の検証コードと64ビット移行策を解説します。',
    },
    standards: [
      { code: 'POSIX.1-2024', title: 'Seconds Since the Epoch (§4.19)', url: 'https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap04.html#tag_04_19' },
      { code: 'IETF RFC 3339', title: 'Date and Time on the Internet: Timestamps', url: 'https://datatracker.ietf.org/doc/html/rfc3339' },
      { code: 'TC39 Temporal', title: 'Modern JavaScript Date/Time Standard', url: 'https://tc39.es/proposal-temporal/docs/' },
    ],
    revisionHistory: [
      {
        date: '2026-12-12',
        summary: {
          en: 'Updated POSIX.1-2024 reference, added int32 overflow & auto-normalization code snippets, and aligned KO/JA depth.',
          ko: 'POSIX.1-2024 규격 반영, int32 오버플로우·자동 단위 정규화 실행 코드 추가 및 KO/JA 본문 확장.',
          ja: 'POSIX.1-2024準拠への更新、int32オーバーフロー再現・自動正規化コードを追加し、全言語の記述を統一。',
        },
      },
      {
        date: '2026-04-18',
        summary: {
          en: 'Initial technical guide published.',
          ko: '초판 기술 아티클 발행.',
          ja: '初版技術記事を公開。',
        },
      },
    ],
    relatedTools: [
      { id: 'unix-timestamp', name: { en: 'Unix Timestamp Converter', ko: 'Unix 타임스탬프 변환기', ja: 'Unixタイムスタンプ変換' } },
      { id: 'jwt-decoder', name: { en: 'JWT Decoder', ko: 'JWT 디코더', ja: 'JWTデコーダー' } },
    ],
  },
  {
    id: 'the-math-behind-qr-codes',
    date: '2026-04-12',
    lastReviewed: '2026-12-12',
    readTime: { en: '9 min read', ko: '9분 소요', ja: '9分で読めます' },
    category: { en: 'Error Correction & Design', ko: '오류 정정 & 설계', ja: '誤り訂正・構造解析' },
    title: {
      en: 'The Mathematics and Reed-Solomon Error Correction of QR Codes',
      ko: 'QR 코드의 수학적 원리와 리드-솔로몬 오류 정정',
      ja: 'QRコードの数学的原理とリード・ソロモン誤り訂正',
    },
    excerpt: {
      en: 'Explore ISO/IEC 18004 finder patterns, encoding modes, mask penalties, and GF(2^8) Reed-Solomon parity math with working code.',
      ko: 'ISO/IEC 18004 구조, 인코딩 모드별 용량, 마스크 페널티 최소화, GF(2^8) 다항식 오류 정정 연산 코드를 함께 살펴봅니다.',
      ja: 'ISO/IEC 18004の配置構造、符号化モード、マスク評価、GF(2^8)リード・ソロモン符号の実装例まで数学的に解説します。',
    },
    standards: [
      { code: 'ISO/IEC 18004', title: 'Information Technology — QR Code Bar Code Symbology', url: 'https://www.iso.org/standard/62021.html' },
      { code: 'Denso Wave', title: 'QR Code Technical Standards & Versions', url: 'https://www.qrcode.com/en/about/standards.html' },
      { code: 'IETF RFC 5510', title: 'Reed-Solomon Forward Error Correction Scheme', url: 'https://datatracker.ietf.org/doc/html/rfc5510' },
    ],
    revisionHistory: [
      {
        date: '2026-12-12',
        summary: {
          en: 'Added GF(256) Galois arithmetic & Reed-Solomon parity example, ISO/IEC 18004 mode table, and full KO/JA rewrites.',
          ko: 'GF(256) 갈루아 곱셈·패리티 생성 실행 예제, ISO/IEC 18004 모드·복원율 가이드 추가 및 다국어 전면 보강.',
          ja: 'GF(256)ガロア体演算とパリティ生成コード例、ISO/IEC 18004規格解説を追加し、日韓記事を全面刷新。',
        },
      },
      {
        date: '2026-04-12',
        summary: {
          en: 'Initial technical guide published.',
          ko: '초판 기술 아티클 발행.',
          ja: '初版技術記事を公開。',
        },
      },
    ],
    relatedTools: [
      { id: 'qr-code', name: { en: 'QR Code Generator', ko: 'QR 코드 생성기', ja: 'QRコード生成ツール' } },
      { id: 'url-encoder', name: { en: 'URL Encoder', ko: 'URL 인코더', ja: 'URLエンコーダー' } },
    ],
  },
];

export const blogArticlesMetaMap: Record<string, BlogArticleMeta> = blogArticlesMeta.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<string, BlogArticleMeta>
);
