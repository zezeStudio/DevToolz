import {
  BLOG_CATEGORIES,
  BLOG_CATEGORY_MAP,
  type BlogCategoryId,
  type BlogCategoryMeta,
  type BlogLang,
} from './blogCategories';

export { BLOG_CATEGORIES, BLOG_CATEGORY_MAP, type BlogCategoryId, type BlogCategoryMeta, type BlogLang };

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
  categoryId: BlogCategoryId;
  date: string;
  lastReviewed: string;
  readTime: Record<BlogLang, string>;
  category: Record<BlogLang, string>;
  title: Record<BlogLang, string>;
  excerpt: Record<BlogLang, string>;
  purpose: Record<BlogLang, string>;
  author: Record<BlogLang, string>;
  reviewer: Record<BlogLang, string>;
  standards: BlogStandardReference[];
  revisionHistory: BlogRevisionEntry[];
  relatedTools: Array<{
    id: string;
    name: Record<BlogLang, string>;
  }>;
}

const catTitle = (categoryId: BlogCategoryId): Record<BlogLang, string> =>
  BLOG_CATEGORY_MAP[categoryId].title;

export const blogArticlesMeta: BlogArticleMeta[] = [
  // =========================================================================
  // 01. 데이터 처리 및 JSON (Data Processing & JSON)
  // =========================================================================
  {
    id: 'json-parsing-strategies',
    categoryId: 'data-json',
    date: '2026-05-08',
    lastReviewed: '2026-12-13',
    readTime: { en: '9 min read', ko: '9분 소요', ja: '9分で読めます' },
    category: catTitle('data-json'),
    title: {
      en: 'Resilient JSON Parsing, BigInt Preservation & Streaming NDJSON Pipelines',
      ko: '대용량 API를 위한 안전한 JSON 파싱: BigInt 보존·프로토타입 방어·NDJSON 스트리밍',
      ja: '大規模APIのための堅牢なJSON解析：BigInt精度保持・汚染対策・NDJSONストリーム',
    },
    excerpt: {
      en: 'Prevent prototype pollution, stop 64-bit Snowflake ID rounding with raw revivers, stream multi-megabyte NDJSON chunks, and enforce JSON Schema 2020-12 contracts.',
      ko: '프로토타입 오염 차단, 64비트 Snowflake ID 정밀도 손실 방지 reviver, NDJSON 스트리밍 파싱 및 JSON Schema 2020-12 검증 전략을 실무 코드로 다룹니다.',
      ja: 'プロトタイプ汚染対策、64bit Snowflake IDの丸め誤差防止、NDJSONストリーム解析、JSON Schema 2020-12検証を実コードで解説します。',
    },
    purpose: {
      en: 'To equip backend and frontend engineers with production-safe JSON parsing patterns that avoid UI freezes, silent numeric truncation, and security vulnerabilities on untrusted payloads.',
      ko: '신뢰할 수 없는 API 응답이나 수십 MB 로그를 파싱할 때 발생하는 메인 스레드 블로킹, 64비트 정수 손실, 프로토타입 오염 사고를 원천 차단하기 위해 작성되었습니다.',
      ja: '非信頼APIレスポンスや大容量ログのパース時に起こるUIフリーズ、64bit整数の桁落ち、プロトタイプ汚染障害を防ぐ実践的手法を確立することが目的です。',
    },
    author: {
      en: 'Jiwon Park · DevToolz Data Systems Engineer',
      ko: '박지원 · DevToolz 데이터 시스템 엔지니어',
      ja: '朴 智元（Jiwon Park）· DevToolz データシステム担当',
    },
    reviewer: {
      en: 'Minho Kang · ZezeLab Principal Backend Reviewer',
      ko: '강민호 · ZezeLab 백엔드 아키텍처 검수자',
      ja: '姜 敏浩（Minho Kang）· ZezeLab バックエンド検証責任者',
    },
    standards: [
      { code: 'IETF RFC 8259', title: 'The JavaScript Object Notation (JSON) Data Interchange Format', url: 'https://datatracker.ietf.org/doc/html/rfc8259' },
      { code: 'JSON Schema 2020-12', title: 'JSON Schema Core Meta-Schema', url: 'https://json-schema.org/draft/2020-12/schema' },
      { code: 'MDN Web Docs', title: 'JSON.parse() Reviver & Source Context', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse' },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        summary: {
          en: 'Restructured under 01. Data Processing & JSON with verified execution output block, 64-bit ID preservation snippet, production cases, and editorial review sign-off.',
          ko: '01. 데이터 처리 및 JSON 카테고리 편입, 작성 목적·검수자 명시, 실행 결과 블록 분리, 64비트 정수 보존 reviver 및 실무 사례·주의사항 보강.',
          ja: '「01. データ処理とJSON」へ分類再編し、執筆目的・査読者・独立した実行結果ブロック・64bit整数保護例・実務事例と注意点を拡充。',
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
    id: 'understanding-base64',
    categoryId: 'data-json',
    date: '2026-05-12',
    lastReviewed: '2026-12-13',
    readTime: { en: '8 min read', ko: '8분 소요', ja: '8分で読めます' },
    category: catTitle('data-json'),
    title: {
      en: 'Bit-Level Mechanics of Base64 & Base64URL: Solving UTF-8 and Padding Failures',
      ko: '비트 단위로 이해하는 Base64·Base64URL: UTF-8 인코딩 오류와 URL 패딩 충돌 해결',
      ja: 'ビット単位で理解するBase64とBase64URL：UTF-8エラーとURLパディング衝突の解決',
    },
    excerpt: {
      en: 'Trace RFC 4648 24-to-6 bit slicing, handle multibyte UTF-8 strings without InvalidCharacterError, and generate unpadded Base64URL payloads for JWTs and PKCE.',
      ko: 'RFC 4648의 24비트→6비트 변환 구조와 = 패딩 원리를 추적하고, btoa 한글·이모지 오류와 JWT/PKCE용 Base64URL 변환을 안전하게 구현합니다.',
      ja: 'RFC 4648の24→6bit分割とパディング仕様を追い、btoaのマルチバイト失敗回避とJWT・PKCE向けBase64URL変換を実装します。',
    },
    purpose: {
      en: 'To eliminate runtime CharacterRange errors from naive window.btoa() usage and clarify when to apply RFC 4648 Base64URL instead of standard Base64 in APIs.',
      ko: '레거시 btoa/atob 함수의 Latin-1 제약으로 인한 UTF-8 변환 장애와 URL 쿼리 파라미터 내 +, /, = 손상 문제를 해결하기 위해 작성되었습니다.',
      ja: '標準btoa/atobのLatin-1制約によるUTF-8変換エラーと、URLクエリでの記号衝突トラブルを解消することを目的としています。',
    },
    author: {
      en: 'Jiwon Park · DevToolz Data Systems Engineer',
      ko: '박지원 · DevToolz 데이터 시스템 엔지니어',
      ja: '朴 智元（Jiwon Park）· DevToolz データシステム担当',
    },
    reviewer: {
      en: 'Seoyeon Han · ZezeLab Protocol Compliance Reviewer',
      ko: '한서연 · ZezeLab 프로토콜 표준 검수자',
      ja: '韓 瑞妍（Seoyeon Han）· ZezeLab プロトコル仕様査読者',
    },
    standards: [
      { code: 'IETF RFC 4648', title: 'The Base16, Base32, and Base64 Data Encodings', url: 'https://datatracker.ietf.org/doc/html/rfc4648' },
      { code: 'IETF RFC 7636', title: 'PKCE Base64URL Code Challenge Appendix', url: 'https://datatracker.ietf.org/doc/html/rfc7636#appendix-A' },
      { code: 'MDN Web Docs', title: 'TextEncoder & Uint8Array UTF-8 Handling', url: 'https://developer.mozilla.org/en-US/docs/Web/API/TextEncoder' },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        summary: {
          en: 'Added bit-packing table walkthrough, standalone verified output block, production PKCE/JWT cases, and Base64 security boundaries.',
          ko: '24비트 비트 패킹 단계 해설, 실행 결과 분리 표기, PKCE·JWT 실무 사례 및 암호화 오해 주의사항 추가.',
          ja: '24bit変換ステップ表解、独立した実行結果表示、PKCE/JWT実務活用例、暗号化との混同に関する注意点を追記。',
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
    id: 'uuid-version-differences',
    categoryId: 'data-json',
    date: '2026-05-03',
    lastReviewed: '2026-12-13',
    readTime: { en: '9 min read', ko: '9분 소요', ja: '9分で読めます' },
    category: catTitle('data-json'),
    title: {
      en: 'UUID v1, v4, and RFC 9562 v7: Designing Primary Keys for High-Write B-Tree Indexes',
      ko: 'UUID v1·v4·RFC 9562 v7 해부: 대용량 B-Tree 쓰기 성능을 살리는 기본키 설계',
      ja: 'UUID v1・v4・RFC 9562 v7徹底比較：高負荷B-Tree書き込み性能を守る主キー設計',
    },
    excerpt: {
      en: 'Compare RFC 9562 bit layouts across UUID v1, v4, and time-ordered v7, build a zero-dependency Web Crypto UUIDv7 generator, and stop PostgreSQL index page fragmentation.',
      ko: 'RFC 9562 기준 UUID v1·v4·v7 비트 레이아웃을 비교하고, Web Crypto 기반 UUIDv7 생성 코드와 PostgreSQL/InnoDB B-Tree 페이지 분할 방지 원리를 설명합니다.',
      ja: 'RFC 9562準拠のUUID v1・v4・v7のビット構成を比較し、Web CryptoでのUUIDv7生成コードとB-Tree断片化対策を詳説します。',
    },
    purpose: {
      en: 'To help backend and database engineers choose the right 128-bit identifier strategy balancing B-tree write locality with public unpredictability.',
      ko: '무작위 UUID v4 기본키로 인한 DB 인덱스 페이지 분할과 디스크 I/O 급증 문제를 해결하고, 용도에 맞는 식별자 버전을 선택하도록 돕기 위해 작성되었습니다.',
      ja: 'ランダムなUUID v4主キーによるDBページ分割とI/O劣化を防ぎ、要件に応じた適切なIDバージョン選定基準を示すことが目的です。',
    },
    author: {
      en: 'Jiwon Park · DevToolz Data Systems Engineer',
      ko: '박지원 · DevToolz 데이터 시스템 엔지니어',
      ja: '朴 智元（Jiwon Park）· DevToolz データシステム担当',
    },
    reviewer: {
      en: 'Minho Kang · ZezeLab Principal Backend Reviewer',
      ko: '강민호 · ZezeLab 백엔드 아키텍처 검수자',
      ja: '姜 敏浩（Minho Kang）· ZezeLab バックエンド検証責任者',
    },
    standards: [
      { code: 'IETF RFC 9562', title: 'Universally Unique IDentifiers (UUIDs)', url: 'https://datatracker.ietf.org/doc/html/rfc9562' },
      { code: 'MDN Web Docs', title: 'Crypto.randomUUID()', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Crypto/randomUUID' },
      { code: 'PostgreSQL Docs', title: 'UUID Data Type & B-Tree Index Locality', url: 'https://www.postgresql.org/docs/current/datatype-uuid.html' },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        summary: {
          en: 'Updated article taxonomy to Data Processing & JSON, added runnable UUIDv7 timestamp extractor + execution output, and added security/timestamp-leak caveats.',
          ko: '01. 데이터 처리 및 JSON 분류, UUIDv7 생성+타임스탬프 역추출 실행 결과 블록, 공개 API 타임스탬프 노출 주의사항 보완.',
          ja: '「01. データ処理とJSON」への分類変更、UUIDv7生成＋タイムスタンプ抽出の実行結果表示、生成時刻漏洩リスクの注意点を追記。',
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

  // =========================================================================
  // 02. 웹 보안 및 암호학 (Web Security & Cryptography)
  // =========================================================================
  {
    id: 'jwt-security-principles',
    categoryId: 'web-security',
    date: '2026-05-14',
    lastReviewed: '2026-12-13',
    readTime: { en: '10 min read', ko: '10분 소요', ja: '10分で読めます' },
    category: catTitle('web-security'),
    title: {
      en: 'Defending JWT Authentication: RFC 8725 Signature Verification & Key-Confusion Mitigations',
      ko: 'JWT 토큰 취약점 실전 방어: alg:none·키 혼동 공격 차단과 RFC 8725 서명 검증',
      ja: 'JWT認証の実戦防御：alg:none・鍵混同攻撃の遮断とRFC 8725準拠の署名検証',
    },
    excerpt: {
      en: 'Separate JWS integrity from JWE confidentiality, defeat alg:none and RS256-to-HS256 key confusion, and run a zero-dependency SubtleCrypto JWT verifier.',
      ko: 'JWS 서명 무결성과 암호화의 차이를 짚고, alg:none·RS256→HS256 키 혼동 공격 방어 로직을 Web Crypto SubtleCrypto 실행 코드와 결과로 검증합니다.',
      ja: 'JWSの完全性と暗号化の違いを整理し、alg:noneやRS256→HS256鍵混同攻撃を防ぐSubtleCrypto検証コードを実行結果付きで解説します。',
    },
    purpose: {
      en: 'To provide security-hardened JWT verification patterns compliant with IETF RFC 8725 so authentication gateways never trust unverified token headers.',
      ko: '인증 미들웨어가 토큰 헤더의 alg 값을 맹신해 발생하는 권한 상승·서명 우회 취약점을 막고 RFC 8725 표준 검증 절차를 정착시키기 위해 작성되었습니다.',
      ja: '認証基盤がJWTヘッダーのalg指定を盲信して発生する署名バイパス脆弱性を防ぎ、RFC 8725準拠の検証フローを導入することが目的です。',
    },
    author: {
      en: 'Seoyeon Han · DevToolz Application Security Lead',
      ko: '한서연 · DevToolz 애플리케이션 보안 리드',
      ja: '韓 瑞妍（Seoyeon Han）· DevToolz セキュリティ担当リード',
    },
    reviewer: {
      en: 'Daniel Cho · ZezeLab Cryptography Audit Lead',
      ko: '조다니엘 · ZezeLab 암호학 보안 검수자',
      ja: 'ダニエル・チョ · ZezeLab 暗号監査責任者',
    },
    standards: [
      { code: 'IETF RFC 7519', title: 'JSON Web Token (JWT)', url: 'https://datatracker.ietf.org/doc/html/rfc7519' },
      { code: 'IETF RFC 8725', title: 'JSON Web Token Best Current Practices', url: 'https://datatracker.ietf.org/doc/html/rfc8725' },
      { code: 'OWASP Cheat Sheet', title: 'JSON Web Token for Java / Web Apps', url: 'https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html' },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        summary: {
          en: 'Added runnable sign-and-verify HS256 demo with explicit execution output, OWASP cross-check, production microservice cases, and revocation caveats.',
          ko: '직접 서명 및 변조 거부 검증을 수행하는 실행 코드와 출력 결과, OWASP 체크리스트, 무효화 한계 주의사항 추가.',
          ja: '署名生成と改ざん検出を通しで動かす検証コードと実行結果、OWASP参照、失効管理の注意点を追記。',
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
    id: 'secure-password-generation',
    categoryId: 'web-security',
    date: '2026-05-15',
    lastReviewed: '2026-12-13',
    readTime: { en: '9 min read', ko: '9분 소요', ja: '9分で読めます' },
    category: catTitle('web-security'),
    title: {
      en: 'Eliminating Modulo Bias in CSPRNG Password Generators: Web Crypto Entropy & NIST Guidelines',
      ko: 'CSPRNG 비밀번호 생성기의 모듈로 편향 제거: Web Crypto 엔트로피 계산과 NIST 기준',
      ja: 'CSPRNGパスワード生成における剰余バイアス排除：Web CryptoエントロピーとNIST指針',
    },
    excerpt: {
      en: 'Audit why Math.random() fails security reviews, implement rejection sampling over Uint32Array/Uint8Array, and calculate real Shannon entropy bits.',
      ko: 'Math.random()의 예측 가능성을 검증하고, 2의 거듭제곱이 아닌 문자 집합에서도 완벽한 균등 확률을 보장하는 기각 샘플링 CSPRNG 구현과 실행 결과를 제공합니다.',
      ja: 'Math.random()の危険性を解明し、2のべき乗でない文字セットでも一様分布を保つ棄却サンプリングCSPRNG実装と実行結果を示します。',
    },
    purpose: {
      en: 'To replace flawed Math.random() and biased modulo secret generators in web apps with audited rejection-sampled Web Crypto code.',
      ko: '웹 클라이언트와 Node.js 서비스에서 흔히 발생하는 비암호학적 난수(Math.random) 및 모듈로 편향(Modulo Bias) 결함을 제거하기 위해 작성되었습니다.',
      ja: 'フロントエンドやAPIで多用されがちなMath.random()や剰余バイアスを含む誤ったトークン生成コードを駆逐することを目的としています。',
    },
    author: {
      en: 'Seoyeon Han · DevToolz Application Security Lead',
      ko: '한서연 · DevToolz 애플리케이션 보안 리드',
      ja: '韓 瑞妍（Seoyeon Han）· DevToolz セキュリティ担当リード',
    },
    reviewer: {
      en: 'Daniel Cho · ZezeLab Cryptography Audit Lead',
      ko: '조다니엘 · ZezeLab 암호학 보안 검수자',
      ja: 'ダニエル・チョ · ZezeLab 暗号監査責任者',
    },
    standards: [
      { code: 'W3C Web Crypto API', title: 'Crypto.getRandomValues() Specification', url: 'https://www.w3.org/TR/WebCryptoAPI/' },
      { code: 'NIST SP 800-63B', title: 'Digital Identity Guidelines: Memorized Secrets', url: 'https://pages.nist.gov/800-63-3/sp800-63b.html' },
      { code: 'MDN Web Docs', title: 'Web Crypto API Random Values', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Crypto/getRandomValues' },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        summary: {
          en: 'Added explicit distribution chi-check execution output, production API-key & Diceware use cases, and Argon2id hashing caveats.',
          ko: '생성 결과와 엔트로피 출력 블록 분리, 서비스 시크릿/Diceware 실무 사례 및 저장 시 Argon2id 해싱 주의사항 추가.',
          ja: '生成文字列とエントロピー値の独立出力ブロック、APIキー/Diceware実例、保存時のArgon2idハッシュ化注意点を拡充。',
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
    id: 'webassembly-and-local-processing',
    categoryId: 'web-security',
    date: '2026-05-10',
    lastReviewed: '2026-12-13',
    readTime: { en: '9 min read', ko: '9분 소요', ja: '9分で読めます' },
    category: catTitle('web-security'),
    title: {
      en: 'Zero-Upload Cryptography & Browser Compute: SubtleCrypto Hashing, Web Workers & Wasm Isolation',
      ko: '서버 전송 없는 브라우저 암호·연산 아키텍처: SubtleCrypto SHA-256·Web Worker·Wasm 격리',
      ja: 'ゼロ送信ブラウザ暗号・計算基盤：SubtleCrypto SHA-256とWeb Worker・Wasm分離',
    },
    excerpt: {
      en: 'Compute hardware-accelerated SHA-256/SHA-512 checksums in browser RAM, offload heavy buffers via Transferable Web Workers, and isolate secrets from remote servers.',
      ko: '민감한 파일이나 인증 토큰을 외부 서버에 올리지 않고 브라우저 메모리에서 하드웨어 가속 SHA-256 해시와 Transferable 워커 처리를 구현하는 보안 설계를 다룹니다.',
      ja: '機密ファイルを外部送信せずブラウザRAM上で高速SHA-256ハッシュ検証やTransferable Worker処理を実行するセキュリティ設計を解説します。',
    },
    purpose: {
      en: 'To demonstrate how client-side cryptography and sandboxed workers satisfy zero-data-transmission privacy requirements for sensitive developer assets.',
      ko: '기업 보안 정책상 외부 클라우드로 보낼 수 없는 로그·이미지·서명 파일을 브라우저 RAM 내부에서만 안전하게 해싱하고 가공하는 표준 패턴을 제시합니다.',
      ja: '社外サーバーへ送信できない機密コードや画像をブラウザメモリ内に閉じてハッシュ検証・圧縮処理する実践パターンを示します。',
    },
    author: {
      en: 'Seoyeon Han · DevToolz Application Security Lead',
      ko: '한서연 · DevToolz 애플리케이션 보안 리드',
      ja: '韓 瑞妍（Seoyeon Han）· DevToolz セキュリティ担当リード',
    },
    reviewer: {
      en: 'Minho Kang · ZezeLab Principal Backend Reviewer',
      ko: '강민호 · ZezeLab 백엔드 아키텍처 검수자',
      ja: '姜 敏浩（Minho Kang）· ZezeLab バックエンド検証責任者',
    },
    standards: [
      { code: 'W3C Web Crypto API', title: 'SubtleCrypto.digest() & Secure Contexts', url: 'https://www.w3.org/TR/WebCryptoAPI/#SubtleCrypto-method-digest' },
      { code: 'W3C Wasm 2.0', title: 'WebAssembly Core Specification', url: 'https://www.w3.org/TR/wasm-core-2/' },
      { code: 'WHATWG HTML', title: 'Web Workers & Structured Clone Transferables', url: 'https://html.spec.whatwg.org/multipage/workers.html' },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        summary: {
          en: 'Reframed around SubtleCrypto digest + client-side integrity verification with verifiable hex output, CI artifact checksum cases, and HTTPS Secure Context caveats.',
          ko: 'SubtleCrypto 해시 다이제스트 검증 중심으로 재구성, 확정 SHA-256 출력 결과, 빌드 산출물 무결성 실무 사례 및 HTTPS Secure Context 제약 추가.',
          ja: 'SubtleCryptoダイジェスト検証を主軸に再構成し、確定SHA-256出力例、リリース成果物検証ケース、HTTPS必須制約を拡充。',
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
      { id: 'hash-generator', name: { en: 'Hash Generator', ko: '해시 생성기', ja: 'ハッシュ生成ツール' } },
      { id: 'image-compressor', name: { en: 'Image Compressor', ko: '이미지 압축기', ja: '画像圧縮ツール' } },
    ],
  },

  // =========================================================================
  // 03. 프로그래밍 및 개발 (Programming & Development)
  // =========================================================================
  {
    id: 'why-typescript-interfaces-matter',
    categoryId: 'programming-dev',
    date: '2026-05-20',
    lastReviewed: '2026-12-13',
    readTime: { en: '9 min read', ko: '9분 소요', ja: '9分で読めます' },
    category: catTitle('programming-dev'),
    title: {
      en: 'Contract-First TypeScript: Stopping API Drift with Interfaces, satisfies, and Runtime Guards',
      ko: 'API 스키마 불일치를 막는 계약 우선 TypeScript: Interface·satisfies·런타임 가드 설계',
      ja: 'APIスキーマ不整合を防ぐ契約ファーストTypeScript：Interface・satisfies・実行時型ガード',
    },
    excerpt: {
      en: 'Pair compile-time TypeScript interfaces and satisfies checks with zero-overhead runtime type predicates to catch breaking API changes before users hit them.',
      ko: '컴파일 타임 TypeScript 인터페이스와 satisfies 검사, 그리고 런타임 타입 가드를 결합해 백엔드 스키마 변경으로 인한 프로덕션 장애를 사전에 차단합니다.',
      ja: 'コンパイル時のInterfaceとsatisfiesチェックに軽量な実行時型述語を組み合わせ、本番でのAPI変更クラッシュを未然に防ぎます。',
    },
    purpose: {
      en: 'To bridge the gap between TypeScript compile-time erasure and untrusted runtime JSON payloads across full-stack TypeScript teams.',
      ko: '트랜스파일 시 사라지는 TypeScript 타입의 한계를 보완하고, 실제 실무 코드베이스에서 안전한 경계 검증 패턴을 표준화하기 위해 작성되었습니다.',
      ja: 'トランスパイル時に消える型情報の限界を補い、実践的なAPI境界バリデーションパターンをチーム標準として定着させることが目的です。',
    },
    author: {
      en: 'Taehyun Yoon · DevToolz Core Frontend Architect',
      ko: '윤태현 · DevToolz 코어 프론트엔드 아키텍트',
      ja: '尹 泰賢（Taehyun Yoon）· DevToolz フロントエンド設計責任者',
    },
    reviewer: {
      en: 'Minho Kang · ZezeLab Principal Backend Reviewer',
      ko: '강민호 · ZezeLab 백엔드 아키텍처 검수자',
      ja: '姜 敏浩（Minho Kang）· ZezeLab バックエンド検証責任者',
    },
    standards: [
      { code: 'TypeScript Handbook', title: 'Object Types, Interfaces & satisfies Operator', url: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#interfaces' },
      { code: 'JSON Schema 2020-12', title: 'Core & Validation Specification', url: 'https://json-schema.org/specification' },
      { code: 'ECMA-262', title: 'ECMAScript Language Specification', url: 'https://tc39.es/ecma262/' },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        summary: {
          en: 'Added satisfies configuration snippet + separated verified stdout output, SaaS webhook adapter use cases, and structural typing caveats.',
          ko: 'satisfies 설정 검증 코드·분리된 실행 결과 블록, 결제 웹훅 어댑터 실무 사례 및 구조적 타이핑(잉여 속성) 주의사항 보강.',
          ja: 'satisfies検証コード・独立した出力結果・決済Webhook適用事例・構造的型付けの注意点を追記。',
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
    categoryId: 'programming-dev',
    date: '2026-05-18',
    lastReviewed: '2026-12-13',
    readTime: { en: '9 min read', ko: '9분 소요', ja: '9分で読めます' },
    category: catTitle('programming-dev'),
    title: {
      en: 'Modern ECMA-262 Regular Expressions: Named Captures, Lookbehinds, and Unicode v-Flag Sets',
      ko: '실무자를 위한 현대 정규표현식 설계: 명명된 캡처·후방 탐색·ES2024 v 플래그 활용법',
      ja: '実践ECMA-262正規表現設計：名前付きキャプチャ・後読み・Unicode vフラグ徹底活用',
    },
    excerpt: {
      en: 'Build maintainable log parsers and input validators using named capture groups, negated classes, matchAll iterators, and ES2024 unicodeSets.',
      ko: '명명된 캡처 그룹, 부정 문자 클래스, matchAll 반복자, ES2024 unicodeSets(v) 플래그를 결합해 읽기 쉽고 견고한 로그 파서를 구현합니다.',
      ja: '名前付きキャプチャ、否定文字クラス、matchAll、ES2024 vフラグを活用し、可読性と堅牢性を両立したログ解析パターンを解説します。',
    },
    purpose: {
      en: 'To replace fragile index-based string splitting and hard-to-read regex one-liners with self-documenting ECMA-262 patterns.',
      ko: '숫자 인덱스에 의존하는 난해한 정규식 대신 가독성·유지보수성·다국어 유니코드 안전성을 갖춘 패턴 설계 원칙을 전파하기 위해 작성되었습니다.',
      ja: '暗号のような正規表現ワンライナーを廃し、自己文書化されUnicodeにも安全なECMA-262パターン設計を普及させることが目的です。',
    },
    author: {
      en: 'Taehyun Yoon · DevToolz Core Frontend Architect',
      ko: '윤태현 · DevToolz 코어 프론트엔드 아키텍트',
      ja: '尹 泰賢（Taehyun Yoon）· DevToolz フロントエンド設計責任者',
    },
    reviewer: {
      en: 'Jiwon Park · DevToolz Data Systems Engineer',
      ko: '박지원 · DevToolz 데이터 시스템 검수자',
      ja: '朴 智元（Jiwon Park）· DevToolz データシステム査読者',
    },
    standards: [
      { code: 'ECMA-262 §22.2', title: 'RegExp Regular Expression Objects & v Flag', url: 'https://tc39.es/ecma262/#sec-regexp-regular-expression-objects' },
      { code: 'Unicode UTS #18', title: 'Unicode Regular Expressions', url: 'https://unicode.org/reports/tr18/' },
      { code: 'MDN Web Docs', title: 'JavaScript Regular Expressions Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions' },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        summary: {
          en: 'Added separated matchAll JSON output block, CI log-scraping & i18n identifier use cases, and stateful /g lastIndex pitfalls.',
          ko: 'matchAll JSON 출력 결과 블록 분리, CI 로그 파싱·다국어 식별자 검증 사례 및 전역 /g 플래그 lastIndex 함정 주의사항 추가.',
          ja: 'matchAllの独立実行結果、CIログ解析・多言語識別子ケース、/gフラグのlastIndex状態保持の落とし穴を追記。',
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
    id: 'diff-algorithms-explained',
    categoryId: 'programming-dev',
    date: '2026-05-01',
    lastReviewed: '2026-12-13',
    readTime: { en: '10 min read', ko: '10분 소요', ja: '10分で読めます' },
    category: catTitle('programming-dev'),
    title: {
      en: 'Inside Code Comparison Engines: Myers O(ND) Edit Graphs vs. Patience & Histogram Diff',
      ko: '코드 비교 엔진의 내부 원리: Myers O(ND) 편집 그래프와 Patience·Histogram Diff',
      ja: 'コード差分エンジンの内部構造：Myers O(ND)編集グラフとPatience・Histogram比較',
    },
    excerpt: {
      en: 'Understand Shortest Edit Scripts on (N×M) edit graphs, inspect a runnable TypeScript Myers line diff engine, and learn why Git prefers histogram diff for moved blocks.',
      ko: 'LCS와 (N×M) 편집 그래프의 최단 편집 스크립트 원리를 이해하고, 직접 실행되는 TypeScript Myers Diff 구현과 Git histogram 알고리즘의 차이를 검증합니다.',
      ja: '(N×M)編集グラフ上の最短編集スクリプトを解説し、実行可能なTypeScript製Myers Diff実装とGit histogram方式の違いを比較します。',
    },
    purpose: {
      en: 'To demystify how version control systems and config diff viewers compute minimal patches—and why naive Myers can misalign repetitive boilerplate.',
      ko: 'Git 머지나 환경 설정 비교에서 왜 때때로 중괄호나 빈 줄이 어긋난 Diff가 나오는지 알고리즘 관점에서 설명하고 올바른 비교 모드 선택 기준을 제시합니다.',
      ja: 'Gitや設定ファイル比較で括弧の対応がずれる理由をアルゴリズム面から解明し、用途に合ったDiff粒度・方式を選べるようにします。',
    },
    author: {
      en: 'Minho Kang · DevToolz Systems & Tooling Engineer',
      ko: '강민호 · DevToolz 시스템 및 툴링 엔지니어',
      ja: '姜 敏浩（Minho Kang）· DevToolz システム・ツール担当',
    },
    reviewer: {
      en: 'Taehyun Yoon · ZezeLab Core Frontend Architect',
      ko: '윤태현 · ZezeLab 코어 프론트엔드 검수자',
      ja: '尹 泰賢（Taehyun Yoon）· ZezeLab フロントエンド査読者',
    },
    standards: [
      { code: 'Myers 1986', title: 'An O(ND) Difference Algorithm and Its Variations', url: 'https://doi.org/10.1007/BF01840446' },
      { code: 'Git SCM Docs', title: 'git-diff Algorithm Options (myers, patience, histogram)', url: 'https://git-scm.com/docs/git-diff' },
      { code: 'POSIX diff', title: 'Open Group Utilities: diff Specification', url: 'https://pubs.opengroup.org/onlinepubs/9699919799/utilities/diff.html' },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        summary: {
          en: 'Separated runnable SES diff output block, added config-drift & JSON normalization use cases, and added worst-case O(N*M) memory caveats.',
          ko: '실행 결과 SES 패치 출력 분리, 인프라 설정 드리프트·LLM 프롬프트 버전 비교 사례 및 대용량 파일 최악 O(N·M) 메모리 주의사항 추가.',
          ja: 'SESパッチの独立出力表示、インフラ設定差分・プロンプト改訂比較の活用例、巨大ファイル時のO(N·M)メモリ注意点を拡充。',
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
    categoryId: 'programming-dev',
    date: '2026-04-28',
    lastReviewed: '2026-12-13',
    readTime: { en: '9 min read', ko: '9분 소요', ja: '9分で読めます' },
    category: catTitle('programming-dev'),
    title: {
      en: 'Breaking the 50ms Main-Thread Wall: Practical INP, LCP, and Image Payload Optimization',
      ko: '50ms 긴 작업의 벽 깨기: scheduler.yield()와 이미지 경량화로 INP·LCP 최적화하기',
      ja: '50msロングタスクの壁を越える：scheduler.yield()と画像最適化によるINP・LCP改善',
    },
    excerpt: {
      en: 'Stay under Core Web Vitals INP <= 200ms using cooperative main-thread yielding, route-level code splitting, aspect-ratio locking, and WebP/JPEG compression.',
      ko: '50ms 이상 메인 스레드를 점유하는 긴 작업을 16ms 프레임 단위로 분할하는 scheduler.yield() 패턴과 WebP 이미지 최적화로 Core Web Vitals를 달성합니다.',
      ja: '50ms超のロングタスクを16ms単位で分割するscheduler.yield()パターンと、WebP画像圧縮・CLS固定によるCore Web Vitals達成手法を解説します。',
    },
    purpose: {
      en: 'To give frontend engineers measurable patterns that fix sluggish UI interactions (INP) and slow hero renders (LCP) without rewriting their whole stack.',
      ko: '대용량 리스트 필터링이나 고해상도 에셋 로딩으로 인해 클릭 반응(INP)과 초기 렌더링(LCP)이 느려지는 현상을 실용적 코드로 개선하기 위해 작성되었습니다.',
      ja: '大量データ処理や非最適化画像によって悪化するクリック応答（INP）と初期描画（LCP）を、既存アプリ構造を大きく変えずに改善するため執筆されました。',
    },
    author: {
      en: 'Taehyun Yoon · DevToolz Core Frontend Architect',
      ko: '윤태현 · DevToolz 코어 프론트엔드 아키텍트',
      ja: '尹 泰賢（Taehyun Yoon）· DevToolz フロントエンド設計責任者',
    },
    reviewer: {
      en: 'Minho Kang · ZezeLab Principal Backend Reviewer',
      ko: '강민호 · ZezeLab 시스템 성능 검수자',
      ja: '姜 敏浩（Minho Kang）· ZezeLab パフォーマンス査読者',
    },
    standards: [
      { code: 'web.dev Vitals', title: 'Core Web Vitals: LCP, INP, and CLS Thresholds', url: 'https://web.dev/articles/vitals' },
      { code: 'WICG Scheduling', title: 'Prioritized Task Scheduling: scheduler.yield()', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Scheduler/yield' },
      { code: 'React Docs', title: 'React Compiler & Render Optimization', url: 'https://react.dev/learn/react-compiler' },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        summary: {
          en: 'Added runnable batch-yield timing demo with output comparison, e-commerce/dashboard use cases, and over-yielding latency caveats.',
          ko: '메인 스레드 블로킹 vs 분할 양보 실행 결과 비교, 대시보드·상품 목록 실무 사례 및 과도한 양보(setTimeout 클램핑) 주의사항 보강.',
          ja: 'タスク分割の実行時間計測出力、EC・管理画面での適用例、過剰な分割による総処理時間増加の注意点を追記。',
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
    id: 'the-math-behind-qr-codes',
    categoryId: 'programming-dev',
    date: '2026-04-12',
    lastReviewed: '2026-12-13',
    readTime: { en: '9 min read', ko: '9분 소요', ja: '9分で読めます' },
    category: catTitle('programming-dev'),
    title: {
      en: 'Galois Fields & Matrix Masking: Implementing ISO/IEC 18004 QR Error Correction',
      ko: '갈루아 체와 마스크 페널티: ISO/IEC 18004 QR 코드 오류 정정 알고리즘 구현',
      ja: 'ガロア体演算とマスク評価：ISO/IEC 18004 QRコード誤り訂正アルゴリズムの実装',
    },
    excerpt: {
      en: 'Walk through QR finder/timing matrices, 8 XOR mask penalty rules, and GF(2^8) Reed-Solomon generator math with runnable TypeScript code.',
      ko: 'ISO/IEC 18004 매트릭스 배치, 8종 XOR 마스크 페널티 최소화, GF(2⁸) 유한체 리드-솔로몬 패리티 생성 원리를 실행 가능한 TypeScript 코드로 구현합니다.',
      ja: 'ISO/IEC 18004のモジュール配置、8種のマスク評価、GF(2⁸)リード・ソロモン符号生成アルゴリズムをTypeScriptコードで実装・検証します。',
    },
    purpose: {
      en: 'To connect abstract finite-field algebra directly with practical QR code readability choices like Quiet Zones, URL shortening, and ECC level selection.',
      ko: '유한체 대수학 개념이 실제 QR 코드의 인쇄 복원율(L/M/Q/H), 여백(Quiet Zone) 설계, URL 길이 최적화에 어떻게 직결되는지 코드로 설명하기 위해 작성되었습니다.',
      ja: '有限体代数と現場のQRコード可読性要件（クワイエットゾーン・URL短縮・誤り訂正レベル選択）を実装レベルで結びつけることが目的です。',
    },
    author: {
      en: 'Minho Kang · DevToolz Systems & Tooling Engineer',
      ko: '강민호 · DevToolz 시스템 및 툴링 엔지니어',
      ja: '姜 敏浩（Minho Kang）· DevToolz システム・ツール担当',
    },
    reviewer: {
      en: 'Daniel Cho · ZezeLab Cryptography & Coding Reviewer',
      ko: '조다니엘 · ZezeLab 부호이론 검수자',
      ja: 'ダニエル・チョ · ZezeLab 符号理論査読者',
    },
    standards: [
      { code: 'ISO/IEC 18004', title: 'Information Technology — QR Code Bar Code Symbology', url: 'https://www.iso.org/standard/62021.html' },
      { code: 'Denso Wave', title: 'QR Code Technical Standards & Versions', url: 'https://www.qrcode.com/en/about/standards.html' },
      { code: 'IETF RFC 5510', title: 'Reed-Solomon Forward Error Correction Scheme', url: 'https://datatracker.ietf.org/doc/html/rfc5510' },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        summary: {
          en: 'Added GF(256) polynomial parity verification code & separated execution output, print/packaging use cases, and quiet-zone/contrast caveats.',
          ko: 'GF(256) 다항식 패리티 계산 실행 코드와 결과 블록 분리, 오프라인 티켓·패키징 실무 사례 및 명도 대비·여백 주의사항 보강.',
          ja: 'GF(256)多項式パリティ計算の実行結果ブロック追加、印刷・決済現場での適用例、コントラスト比と余白制約を追記。',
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

  // =========================================================================
  // 04. AI 엔지니어링 (AI Engineering: Prompt Engineering, Tokenization, RAG, Function Calling)
  // =========================================================================
  {
    id: 'prompt-engineering-best-practices',
    categoryId: 'ai-engineering',
    date: '2026-05-05',
    lastReviewed: '2026-12-13',
    readTime: { en: '10 min read', ko: '10분 소요', ja: '10分で読めます' },
    category: catTitle('ai-engineering'),
    title: {
      en: 'Production Prompt Architecture: XML Trust Boundaries, KV-Cache Prefixes, and Strict Outputs',
      ko: '프로덕션 시스템 프롬프트 설계: XML 신뢰 경계·KV-Cache 프리픽스·Strict JSON 제어',
      ja: '本番システムプロンプト設計：XML信頼境界・KVキャッシュ前置・Strict出力制御',
    },
    excerpt: {
      en: 'Isolate untrusted user inputs with XML tags, order static prefixes to cut KV-cache latency and cost, and enforce deterministic schema outputs.',
      ko: '비신뢰 입력을 XML 태그로 격리해 프롬프트 인젝션을 완화하고, 정적 접두어 배치로 KV-Cache 적중률을 극대화하며, Structured Output을 강제하는 실무 아키텍처를 다룹니다.',
      ja: '非信頼入力をXMLタグで隔離してインジェクションを防ぎ、静的プレフィックス配置によるKVキャッシュ最適化とStructured Outputsを実装します。',
    },
    purpose: {
      en: 'To move AI features beyond fragile natural-language prompting into deterministic, cache-efficient, and injection-resistant system designs.',
      ko: '단순 문장 지시에 의존하는 불안정한 프롬프트를, 캐시 비용 최적화와 입출력 계약이 보장되는 프로덕션 AI 파이프라인으로 전환하기 위해 작성되었습니다.',
      ja: '曖昧な自然言語プロンプトから脱却し、キャッシュ効率と入出力契約・防御境界を備えた本番AI基盤を構築することを目的としています。',
    },
    author: {
      en: 'Hana Kim · DevToolz Applied AI Engineer',
      ko: '김하나 · DevToolz AI 엔지니어링 리드',
      ja: '金 ハナ（Hana Kim）· DevToolz AIエンジニアリング担当',
    },
    reviewer: {
      en: 'Seoyeon Han · ZezeLab AI Safety & Security Reviewer',
      ko: '한서연 · ZezeLab AI 보안 검수자',
      ja: '韓 瑞妍（Seoyeon Han）· ZezeLab AI安全性査読者',
    },
    standards: [
      { code: 'Anthropic Docs', title: 'Prompt Engineering & XML Tagging Guidelines', url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview' },
      { code: 'OpenAI API', title: 'Structured Outputs & Prompt Caching', url: 'https://platform.openai.com/docs/guides/structured-outputs' },
      { code: 'Google Gemini API', title: 'Context Caching & System Instructions', url: 'https://ai.google.dev/gemini-api/docs/structured-output' },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        summary: {
          en: 'Categorized under 04. AI Engineering; added XML escape guard, separated JSON payload execution output, triage/moderation use cases, and injection caveats.',
          ko: '04. AI 엔지니어링 편입, XML 닫힘 태그 이스케이프 방어 코드, 분리된 실행 결과 출력, 고객 티켓·모더레이션 실무 사례 및 주의사항 보강.',
          ja: '「04. AIエンジニアリング」分類化、XML終了タグエスケープ対策、独立実行結果、実務ユースケースとインジェクション限界を追記。',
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
    id: 'llm-tokenization-and-context-budgets',
    categoryId: 'ai-engineering',
    date: '2026-12-13',
    lastReviewed: '2026-12-13',
    readTime: { en: '9 min read', ko: '9분 소요', ja: '9分で読めます' },
    category: catTitle('ai-engineering'),
    title: {
      en: 'BPE Tokenization & CJK Cost Multipliers: Engineering Predictable LLM Context Budgets',
      ko: 'BPE 토크나이저와 한·일 토큰 폭증 원리: 예측 가능한 LLM 컨텍스트 예산 설계',
      ja: 'BPEトークナイズとCJKトークン倍率の正体：予測可能なLLMコンテキスト予算設計',
    },
    excerpt: {
      en: 'Understand Byte-Pair Encoding vocabularies (o200k_base vs cl100k_base), why Korean/Japanese text consumes 2–4x more tokens than character intuition, and run a budget allocator.',
      ko: 'BPE 서브워드 어휘(o200k_base vs cl100k_base)의 작동 방식과 한국어·일본어 UTF-8 바이트 분할로 인한 토큰 비용 급증 원인을 분석하고 예산 분할기를 구현합니다.',
      ja: 'BPEサブワード語彙（o200k_base対cl100k_base）の仕組みと日本語・韓国語のトークン倍率増大を解明し、安全な予算配分コードを実装します。',
    },
    purpose: {
      en: 'To help multilingual AI teams estimate token usage accurately, avoid max_tokens truncation errors, and stop bloated JSON whitespace from doubling API bills.',
      ko: '영어 기준 문자 수 어림짐작으로 인해 한국어·일본어 서비스에서 컨텍스트 초과 오류와 API 과금 폭탄이 발생하는 문제를 정량적으로 예방하기 위해 작성되었습니다.',
      ja: '英語基準の文字数見積もりによって多言語AIサービスで発生するコンテキスト上限超過とAPI課金膨張を定量的に防ぐことが目的です。',
    },
    author: {
      en: 'Hana Kim · DevToolz Applied AI Engineer',
      ko: '김하나 · DevToolz AI 엔지니어링 리드',
      ja: '金 ハナ（Hana Kim）· DevToolz AIエンジニアリング担当',
    },
    reviewer: {
      en: 'Jiwon Park · DevToolz Data Systems Reviewer',
      ko: '박지원 · DevToolz 데이터 시스템 검수자',
      ja: '朴 智元（Jiwon Park）· DevToolz データシステム査読者',
    },
    standards: [
      { code: 'OpenAI Tiktoken', title: 'o200k_base & cl100k_base BPE Encodings', url: 'https://platform.openai.com/docs/concepts#tokens' },
      { code: 'Google Gemini API', title: 'Tokens & CountTokens Guide', url: 'https://ai.google.dev/gemini-api/docs/tokens' },
      { code: 'Anthropic Docs', title: 'Token Counting & Context Windows', url: 'https://docs.anthropic.com/en/docs/build-with-claude/token-counting' },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        summary: {
          en: 'Published new deep dive on BPE tokenization, CJK UTF-8 byte splits, runnable context-budget allocator, and real-world API cost guardrails.',
          ko: 'BPE 토크나이징·CJK UTF-8 분할 비용 분석, 컨텍스트 예산 할당기 실행 코드 및 과금 방어 실무 가이드 신규 발행.',
          ja: 'BPEトークナイズとCJK UTF-8分割コスト分析、コンテキスト予算配分コード、課金防御ガイドを新規公開。',
        },
      },
    ],
    relatedTools: [
      { id: 'token-counter', name: { en: 'Token Counter', ko: '토큰 계산기', ja: 'トークン計算ツール' } },
      { id: 'prompt-token-splitter', name: { en: 'Prompt Token Splitter', ko: '프롬프트 토큰 분할기', ja: 'プロンプトトークン分割ツール' } },
      { id: 'llm-optimizer', name: { en: 'LLM Prompt Optimizer', ko: 'LLM 프롬프트 최적화기', ja: 'LLMプロンプト最適化' } },
    ],
  },
  {
    id: 'rag-chunking-strategies-and-overlap',
    categoryId: 'ai-engineering',
    date: '2026-12-13',
    lastReviewed: '2026-12-13',
    readTime: { en: '10 min read', ko: '10분 소요', ja: '10分で読めます' },
    category: catTitle('ai-engineering'),
    title: {
      en: 'RAG Document Chunking & Overlap Design: Stopping Context Fracture Before Embedding',
      ko: 'RAG 문서 청킹과 오버랩 설계: 임베딩 전 문맥 단절과 검색 정확도 저하 막기',
      ja: 'RAGドキュメントのチャンク分割とオーバーラップ設計：文脈分断を防ぐ実践手法',
    },
    excerpt: {
      en: 'Compare fixed-length vs. recursive boundary chunking, tune 10–20% overlap windows, preserve heading breadcrumbs, and run a heading-aware TypeScript chunker.',
      ko: '고정 길이 분할이 마크다운 표와 코드 블록을 깨뜨리는 원인을 분석하고, 재귀 경계 분할·10~20% 오버랩·메타데이터 헤더 보존 청커를 코드로 검증합니다.',
      ja: '固定長分割がコードブロックや表を破壊する原因を解説し、再帰境界分割・10〜20%重複窓・見出し保持を備えたチャンカーを実装します。',
    },
    purpose: {
      en: 'To improve Retrieval-Augmented Generation (RAG) recall and answer faithfulness by fixing naive character slicing at the ingestion layer.',
      ko: '벡터 DB에 문서를 적재할 때 잘못된 청크 크기와 경계 절단으로 인해 검색(Recall) 정확도가 떨어지고 환각이 늘어나는 RAG 파이프라인 문제를 해결합니다.',
      ja: 'ベクトルDB登録時の不適切なチャンク長や文脈分断によって起きるRAG検索精度低下とハルシネーションを根本から改善することが目的です。',
    },
    author: {
      en: 'Hana Kim · DevToolz Applied AI Engineer',
      ko: '김하나 · DevToolz AI 엔지니어링 리드',
      ja: '金 ハナ（Hana Kim）· DevToolz AIエンジニアリング担当',
    },
    reviewer: {
      en: 'Minho Kang · ZezeLab Principal Backend Reviewer',
      ko: '강민호 · ZezeLab 시스템 아키텍처 검수자',
      ja: '姜 敏浩（Minho Kang）· ZezeLab バックエンド査読者',
    },
    standards: [
      { code: 'Lewis et al. 2020', title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP', url: 'https://arxiv.org/abs/2005.11401' },
      { code: 'OpenAI Embeddings', title: 'Vector Search & Chunking Best Practices', url: 'https://platform.openai.com/docs/guides/embeddings' },
      { code: 'Google Gemini API', title: 'Embeddings & Document Retrieval Guidance', url: 'https://ai.google.dev/gemini-api/docs/embeddings' },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        summary: {
          en: 'Published new RAG chunking architecture guide with runnable recursive overlap chunker, verified chunk output, and production PDF/Markdown table caveats.',
          ko: '재귀 경계 + 오버랩 청커 실행 코드, 청크 분할 결과 출력, 사내 규정·기술 문서 RAG 실무 사례 및 표/코드 블록 절단 주의사항 신규 발행.',
          ja: '再帰境界＋オーバーラップ分割の実行コード、出力検証、技術仕様書RAGの適用例と表分断の注意点を新規公開。',
        },
      },
    ],
    relatedTools: [
      { id: 'chunking-simulator', name: { en: 'RAG Chunking Simulator', ko: 'RAG 청킹 시뮬레이터', ja: 'RAGチャンク分割シミュレーター' } },
      { id: 'token-counter', name: { en: 'Token Counter', ko: '토큰 계산기', ja: 'トークン計算ツール' } },
    ],
  },
  {
    id: 'llm-function-calling-and-json-schema',
    categoryId: 'ai-engineering',
    date: '2026-12-13',
    lastReviewed: '2026-12-13',
    readTime: { en: '10 min read', ko: '10분 소요', ja: '10分で読めます' },
    category: catTitle('ai-engineering'),
    title: {
      en: 'Reliable LLM Function Calling: Strict Tool Schemas, Argument Validation & Safe Execution',
      ko: '안정적인 LLM Function Calling 설계: Strict JSON Schema·인자 검증·재시도 가드',
      ja: '堅牢なLLM Function Calling設計：Strictスキーマ定義・引数検証・安全実行ガード',
    },
    excerpt: {
      en: 'Design unambiguous tool schemas with enums and additionalProperties: false, validate model-generated arguments before side effects, and format structured tool errors.',
      ko: '모델이 존재하지 않는 파라미터나 잘못된 enum을 생성하지 못하도록 Strict Tool Schema를 설계하고, 실행 전 인자 검증·오류 피드백 루프를 구현합니다.',
      ja: '不正な引数や未定義パラメータの生成を抑止するStrict Tool Schemaの設計と、副作用実行前の検証・エラーフィードバックループを実装します。',
    },
    purpose: {
      en: 'To prevent runtime crashes, type mismatches, and unsafe tool invocations when connecting LLMs to internal APIs and databases.',
      ko: 'AI 에이전트가 외부 API나 DB 도구를 호출할 때 발생하는 파라미터 환각, 타입 불일치, 보안 경계 우회 사고를 막기 위한 표준 인터페이스를 정립합니다.',
      ja: 'LLMが外部APIやDBツールを呼び出す際に起きるパラメータのハルシネーションや型不整合、権限逸脱事故を防ぐ設計基準を提示します。',
    },
    author: {
      en: 'Hana Kim · DevToolz Applied AI Engineer',
      ko: '김하나 · DevToolz AI 엔지니어링 리드',
      ja: '金 ハナ（Hana Kim）· DevToolz AIエンジニアリング担当',
    },
    reviewer: {
      en: 'Taehyun Yoon · ZezeLab TypeScript & Contract Reviewer',
      ko: '윤태현 · ZezeLab 타입 계약 검수자',
      ja: '尹 泰賢（Taehyun Yoon）· ZezeLab 型契約査読者',
    },
    standards: [
      { code: 'OpenAI API', title: 'Function Calling & Strict Mode Specifications', url: 'https://platform.openai.com/docs/guides/function-calling' },
      { code: 'Google Gemini API', title: 'Function Calling with Gemini', url: 'https://ai.google.dev/gemini-api/docs/function-calling' },
      { code: 'JSON Schema 2020-12', title: 'Draft 2020-12 Validation Keywords', url: 'https://json-schema.org/draft/2020-12/json-schema-validation' },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        summary: {
          en: 'Published new Function Calling engineering guide with runnable tool-call validator, structured error recovery output, and confirmation-gate security rules.',
          ko: 'Tool Call 인자 검증기 실행 코드, 모델 피드백용 구조화 에러 출력, 쓰기/결제 도구 실행 전 승인 게이트 주의사항 신규 발행.',
          ja: 'Tool Call引数バリデータの実行コード、エラー回復用構造化出力、破壊的操作前の承認ゲート要件を新規公開。',
        },
      },
    ],
    relatedTools: [
      { id: 'function-calling-builder', name: { en: 'Function Calling Builder', ko: 'Function Calling 빌더', ja: 'Function Callingビルダー' } },
      { id: 'json-schema-generator', name: { en: 'JSON Schema Generator', ko: 'JSON 스키마 생성기', ja: 'JSONスキーマ生成ツール' } },
      { id: 'few-shot-builder', name: { en: 'Few-Shot Prompt Builder', ko: 'Few-Shot 빌더', ja: 'Few-Shotビルダー' } },
    ],
  },

  // =========================================================================
  // 05. 실무 문제 해결 (Production Troubleshooting: Real Incidents, Root Cause, Repro, Fix)
  // =========================================================================
  {
    id: 'regex-performance-backtracking',
    categoryId: 'troubleshooting',
    date: '2026-04-22',
    lastReviewed: '2026-12-13',
    readTime: { en: '9 min read', ko: '9분 소요', ja: '9分で読めます' },
    category: catTitle('troubleshooting'),
    title: {
      en: 'Postmortem: Debugging a 100% CPU ReDoS Outage Caused by Nested Quantifier Backtracking',
      ko: '장애 해결 사례: 중첩 수량자 정규식(ReDoS)으로 인한 Node.js 이벤트 루프 100% 마비 분석과 수정',
      ja: '障害ポストモーテム：ネストした量指定子によるReDoS CPU 100%停止の原因究明と修正',
    },
    excerpt: {
      en: 'Diagnose why a benign email/slug validator hangs for minutes on a 30-character mismatch, reproduce the exponential 2^n latency spike safely, and refactor to O(n).',
      ko: '30자 남짓의 잘못된 입력만으로 서버 CPU가 100%에 도달한 실제 ReDoS 장애 상황을 재현 코드로 확인하고, 2^n 백트래킹 원인과 O(n) 선형 패턴 수정 과정을 정리합니다.',
      ja: 'わずか30文字の不正入力でサーバーが応答不能になるReDoS障害を再現ベンチマークで検証し、2^nバックトラッキングからO(n)線形パターンへの修正手順を追います。',
    },
    purpose: {
      en: 'To document a systematic incident workflow—from symptom and safe local reproduction to DFA-safe refactoring—for regex-induced CPU starvation.',
      ko: '정규식 한 줄이 이벤트 루프를 멈추는 실무 장애에서 안전하게 지연 시간을 재현하고 근본 원인 제거 및 방어 가드까지 적용하는 전 과정을 공유합니다.',
      ja: '正規表現1行でイベントループが停止する実務障害に対し、安全な再現計測から線形時間リファクタリング・入力長ガード導入までを体系化します。',
    },
    author: {
      en: 'Minho Kang · DevToolz Incident Response Engineer',
      ko: '강민호 · DevToolz 장애 대응 엔지니어',
      ja: '姜 敏浩（Minho Kang）· DevToolz 障害対応エンジニア',
    },
    reviewer: {
      en: 'Seoyeon Han · ZezeLab Application Security Reviewer',
      ko: '한서연 · ZezeLab 애플리케이션 보안 검수자',
      ja: '韓 瑞妍（Seoyeon Han）· ZezeLab セキュリティ査読者',
    },
    standards: [
      { code: 'OWASP ReDoS', title: 'Regular Expression Denial of Service', url: 'https://owasp.org/www-community/attacks/Regular_expression_Denial_of_Service_-_ReDoS' },
      { code: 'ECMA-262 §22.2.2', title: 'RegExp Pattern Evaluation Semantics', url: 'https://tc39.es/ecma262/#sec-pattern-semantics' },
      { code: 'Google RE2', title: 'Linear-Time Finite Automata Syntax', url: 'https://github.com/google/re2/wiki/Syntax' },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        summary: {
          en: 'Restructured into full 05. Troubleshooting postmortem (Symptom -> Root Cause -> Reproduction -> Resolution -> Production Cases -> Caveats) with measured output.',
          ko: '05. 실무 문제 해결 구조(오류 상황·원인·재현·해결·실무 사례·주의사항)로 전면 개편 및 벤치마크 출력 결과 보강.',
          ja: '「05. 実務トラブルシューティング」構成（障害症状・原因・再現・解決手順・実例・注意点）へ刷新し計測結果を拡充。',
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
    categoryId: 'troubleshooting',
    date: '2026-04-18',
    lastReviewed: '2026-12-13',
    readTime: { en: '8 min read', ko: '8분 소요', ja: '8分で読めます' },
    category: catTitle('troubleshooting'),
    title: {
      en: 'Incident Walkthrough: Fixing 1970-Era Date Bugs, Seconds/Millis Mismatches & Y2K38 Overflows',
      ko: '실무 오류 추적: 1970년 날짜 표기 버그(초·밀리초 혼동)와 2038년 int32 오버플로우 해결',
      ja: '実務バグ追跡：1970年表示バグ（秒・ミリ秒混同）と2038年int32オーバーフローの解決手順',
    },
    excerpt: {
      en: 'Reproduce why JWT exp claims render as January 1970 inside JS Date(), diagnose signed 32-bit 2038 wraparound, and deploy unit-normalized 64-bit time handling.',
      ko: 'JWT exp 클레임을 JS new Date()에 그대로 넣어 1970년 1월로 표시되는 실무 장애와 2038년 32비트 정수 래핑을 재현하고 정규화·단조 시계 해결책을 검증합니다.',
      ja: 'JWTのexpをそのままnew Date()に渡して1970年1月になる不具合と2038年の32bit整数ラップを再現し、自動正規化と64bit対策を検証します。',
    },
    purpose: {
      en: 'To trace and eliminate the two highest-frequency timestamp production bugs: 10-digit vs. 13-digit unit confusion and 32-bit integer truncation.',
      ko: 'API·DB·토큰 간 타임스탬프 단위 혼동(10자리 vs 13자리)과 32비트 정수 오버플로우로 인한 만료/정렬 오류를 재현하고 영구 해결하기 위해 작성되었습니다.',
      ja: '10桁・13桁の単位取り違えと32bit整数上限による日時バグを再現コードから究明し、確実な修正パターンを定着させることが目的です。',
    },
    author: {
      en: 'Minho Kang · DevToolz Incident Response Engineer',
      ko: '강민호 · DevToolz 장애 대응 엔지니어',
      ja: '姜 敏浩（Minho Kang）· DevToolz 障害対応エンジニア',
    },
    reviewer: {
      en: 'Jiwon Park · DevToolz Data Systems Reviewer',
      ko: '박지원 · DevToolz 데이터 시스템 검수자',
      ja: '朴 智元（Jiwon Park）· ZezeLab データシステム査読者',
    },
    standards: [
      { code: 'POSIX.1-2024', title: 'Seconds Since the Epoch (§4.19)', url: 'https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap04.html#tag_04_19' },
      { code: 'IETF RFC 3339', title: 'Date and Time on the Internet: Timestamps', url: 'https://datatracker.ietf.org/doc/html/rfc3339' },
      { code: 'TC39 Temporal', title: 'Modern JavaScript Date/Time Standard', url: 'https://tc39.es/proposal-temporal/docs/' },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        summary: {
          en: 'Reorganized into Troubleshooting incident structure (Symptom -> Root Cause -> Reproduction -> Resolution -> Use Cases -> Caveats) with explicit execution log.',
          ko: '05. 실무 문제 해결 구조(1970년 날짜 장애·Y2K38·NTP 시계 역행)로 재편하고 실행 결과·실무 사례·주의사항 보강.',
          ja: '「05. 実務トラブルシューティング」構成へ刷新し、1970年表示バグ再現ログ、実務対策、NTP時刻逆行の注意点を拡充。',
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
    id: 'debugging-api-encoding-and-json-incidents',
    categoryId: 'troubleshooting',
    date: '2026-12-13',
    lastReviewed: '2026-12-13',
    readTime: { en: '10 min read', ko: '10분 소요', ja: '10分で読めます' },
    category: catTitle('troubleshooting'),
    title: {
      en: 'Debugging Real API Payload Bugs: Double Percent-Encoding (%252F), UTF-8 btoa Crashes & 64-Bit ID Loss',
      ko: '실무 API 데이터 장애 해부: 이중 URL 인코딩(%252F)·UTF-8 btoa 오류·64비트 ID 손실 해결',
      ja: '実務APIペイロード障害の解体：二重URLエンコード(%252F)・UTF-8 btoaクラッシュ・64bit ID桁落ち',
    },
    excerpt: {
      en: 'Walk step-by-step through three notorious integration bugs: double-encoded S3/OAuth paths, InvalidCharacterError on non-ASCII tokens, and silent order_id rounding.',
      ko: 'OAuth 콜백 %252F 이중 인코딩, 한글/이모지 btoa 크래시, 그리고 JSON.parse에서 order_id 끝자리가 0으로 변조되는 세 가지 실무 장애의 재현과 수정 코드를 공개합니다.',
      ja: 'OAuth・署名付きURLの二重エンコード、非ASCII文字列でのbtoa例外、JSON.parseによる64bit注文IDの末尾丸め障害を再現・修正コード付きで解明します。',
    },
    purpose: {
      en: 'To equip full-stack developers with concrete diagnostic checklists and regression-proof fixes for subtle encoding and serialization mismatches.',
      ko: '프론트엔드·백엔드·외부 API 연동 경계에서 가장 빈번히 발생하지만 원인을 찾기 까다로운 인코딩·직렬화 장애를 빠르게 진단하고 차단하기 위해 작성되었습니다.',
      ja: '外部APIや認証連携の境界で頻発しつつ原因特定に時間がかかりやすい文字コード・URL・JSON数値桁落ち障害の診断手順を定着させる目的です。',
    },
    author: {
      en: 'Jiwon Park · DevToolz Data Systems Engineer',
      ko: '박지원 · DevToolz 데이터 시스템 엔지니어',
      ja: '朴 智元（Jiwon Park）· DevToolz データシステム担当',
    },
    reviewer: {
      en: 'Minho Kang · ZezeLab Incident Response Reviewer',
      ko: '강민호 · ZezeLab 장애 대응 검수자',
      ja: '姜 敏浩（Minho Kang）· ZezeLab 障害対応査読者',
    },
    standards: [
      { code: 'WHATWG URL', title: 'URL Standard & Percent-Encoding Serialization', url: 'https://url.spec.whatwg.org/' },
      { code: 'IETF RFC 8259', title: 'JSON Interoperability (§6 Numbers Precision)', url: 'https://datatracker.ietf.org/doc/html/rfc8259#section-6' },
      { code: 'MDN Web Docs', title: 'URLSearchParams vs. encodeURIComponent()', url: 'https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams' },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        summary: {
          en: 'Published new incident-analysis postmortem covering double percent-encoding, UTF-8 Base64 encoding failures, and IEEE-754 Snowflake precision loss.',
          ko: '이중 URL 퍼센트 인코딩(%252F), UTF-8 btoa 예외, JSON 64비트 정수 손실 실무 장애 분석 및 재현·수정 코드 신규 발행.',
          ja: '二重パーセントエンコード・UTF-8 btoaエラー・64bit JSON ID桁落ちの実務障害解析記事を新規公開。',
        },
      },
    ],
    relatedTools: [
      { id: 'url-encoder', name: { en: 'URL Encoder', ko: 'URL 인코더', ja: 'URLエンコーダー' } },
      { id: 'base64-converter', name: { en: 'Base64 Converter', ko: 'Base64 변환기', ja: 'Base64変換ツール' } },
      { id: 'json-formatter', name: { en: 'JSON Formatter', ko: 'JSON 포매터', ja: 'JSONフォーマッター' } },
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
