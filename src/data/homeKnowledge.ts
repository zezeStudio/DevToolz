import type { CanonicalToolCategory } from './siteRegistry';

export type HomeLang = 'en' | 'ko' | 'ja';

export interface PracticalGuideCard {
  id: string;
  standard: string;
  topic: string;
  summary: string;
  keyRules: string[];
  toolId: string;
  toolLabel: string;
  blogSlug: string;
  blogLabel: string;
}

export interface CaseStudyItem {
  id: string;
  tabLabel: string;
  domain: string;
  toolId: string;
  toolLabel: string;
  symptom: string;
  rootCause: string;
  inputLabel: string;
  inputCode: string;
  processSteps: string[];
  outputLabel: string;
  outputCode: string;
  productionTip: string;
  blogSlug: string;
  blogLabel: string;
}

export interface GovernancePillar {
  number: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface DisciplineMeta {
  id: CanonicalToolCategory;
  shortLabel: string;
  summary: string;
  standards: string;
}

export interface HomeKnowledgeBundle {
  hero: {
    eyebrow: string;
    subtitleLead: string;
    introSummary: string;
    quickLinks: { href: string; label: string }[];
    metrics: { value: string; label: string }[];
    aboutLinkLabel: string;
    changelogLinkLabel: string;
  };
  sections: {
    featured: {
      index: string;
      title: string;
      subtitle: string;
      browseAll: string;
    };
    disciplines: {
      index: string;
      title: string;
      subtitle: string;
      allTabLabel: string;
      popularTabLabel: string;
      toolsCountSuffix: string;
      searchResultsTitle: string;
      searchClearLabel: string;
    };
    guides: {
      index: string;
      title: string;
      subtitle: string;
      runTool: string;
      readArticle: string;
    };
    cases: {
      index: string;
      title: string;
      subtitle: string;
      symptomLabel: string;
      causeLabel: string;
      stepInput: string;
      stepProcess: string;
      stepOutput: string;
      stepApply: string;
      tryLive: string;
      readDeepDive: string;
    };
    latestContent: {
      index: string;
      title: string;
      subtitle: string;
      reviewedPrefix: string;
      viewAll: string;
    };
    recentUpdates: {
      index: string;
      title: string;
      subtitle: string;
      viewChangelog: string;
      reportIssue: string;
      affectedLabel: string;
      typeLabels: {
        fix: string;
        audit: string;
        docs: string;
        feature: string;
      };
    };
    governance: {
      index: string;
      title: string;
      subtitle: string;
      aboutLink: string;
      editorialPolicyLink: string;
      methodologyLink: string;
      privacyLink: string;
      termsLink: string;
      changelogLink: string;
      contactLink: string;
    };
  };
  featuredToolIds: string[];
  disciplines: DisciplineMeta[];
  guides: PracticalGuideCard[];
  cases: CaseStudyItem[];
  governancePillars: GovernancePillar[];
}

export const homeKnowledge: Record<HomeLang, HomeKnowledgeBundle> = {
  en: {
    hero: {
      eyebrow: 'ZezeLab · Browser-Native Engineering Workspace · Zero Server Uploads',
      subtitleLead:
        'Debug minified JSON payloads, inspect JWT claims locally, test regular expressions safely, and budget LLM prompts directly in browser RAM.',
      introSummary:
        'DevToolz combines 28 client-side developer utilities with practical troubleshooting guides and specification references—built for rapid daily engineering without logins or backend payload tracking.',
      quickLinks: [
        { href: '#featured-tools', label: 'Featured Tools' },
        { href: '#tools-by-discipline', label: 'By Discipline' },
        { href: '#practical-guides', label: 'Tech Guides' },
        { href: '#case-studies', label: 'Case Studies' },
        { href: '#latest-content', label: 'Latest Articles' },
        { href: '#recent-updates', label: 'Recent Updates' },
        { href: '#ops-security', label: 'Ops & Security' },
      ],
      metrics: [
        { value: '28', label: 'Browser-Local Tools' },
        { value: '18', label: 'Technical Articles' },
        { value: '0 KB', label: 'Tool Input Uploaded' },
      ],
      aboutLinkLabel: 'About DevToolz',
      changelogLinkLabel: 'Verification Ledger',
    },
    sections: {
      featured: {
        index: '02.',
        title: 'Featured Practical Tools',
        subtitle:
          'Eight high-frequency utilities selected for daily API debugging, token inspection, security generation, and LLM engineering.',
        browseAll: 'Explore all 28 tools by discipline',
      },
      disciplines: {
        index: '03.',
        title: 'Tools by Engineering Discipline',
        subtitle:
          'Switch cleanly by technical domain instead of scrolling through one giant wall—or sort every utility by your local usage frequency.',
        allTabLabel: 'All (28)',
        popularTabLabel: 'Most Used',
        toolsCountSuffix: 'tools',
        searchResultsTitle: 'Matching Tools',
        searchClearLabel: 'Clear search',
      },
      guides: {
        index: '04.',
        title: 'Practical Engineering Guides',
        subtitle:
          'Specification rules, security boundaries, and failure-prevention patterns implemented across DevToolz utilities.',
        runTool: 'Open Tool',
        readArticle: 'Read Guide',
      },
      cases: {
        index: '05.',
        title: 'Developer Problem-Solving Case Studies',
        subtitle:
          'Inspect real production symptoms, root causes, browser-local steps, and verified output payloads across four common engineering scenarios.',
        symptomLabel: 'Symptom',
        causeLabel: 'Root Cause',
        stepInput: '01. Input Payload',
        stepProcess: '02. Local Processing',
        stepOutput: '03. Verified Output',
        stepApply: '04. Production Takeaway',
        tryLive: 'Open Live Tool',
        readDeepDive: 'Related Technical Article',
      },
      latestContent: {
        index: '06.',
        title: 'Latest Technical Content',
        subtitle:
          'In-depth engineering articles updated with runnable code snippets, official IETF/W3C spec links, and trilingual review dates.',
        reviewedPrefix: 'Reviewed',
        viewAll: 'View all 18 articles',
      },
      recentUpdates: {
        index: '07.',
        title: 'Recent Tool Updates & Verification',
        subtitle:
          'Verified bugfixes, functional audits, and documentation updates published directly from the DevToolz maintenance ledger.',
        viewChangelog: 'Full audit & changelog',
        reportIssue: 'Report an issue',
        affectedLabel: 'Updated tools',
        typeLabels: {
          fix: 'Bugfix',
          audit: 'Audit',
          docs: 'Docs',
          feature: 'Feature',
        },
      },
      governance: {
        index: '08.',
        title: 'Service Operations & Security Principles',
        subtitle:
          'How ZezeLab verifies client-side execution, enforces editorial review standards, discloses local browser storage and third-party analytics/ads, and maintains tool accuracy.',
        aboutLink: 'About & Operator',
        editorialPolicyLink: 'Editorial Policy',
        methodologyLink: 'Verification Methodology',
        privacyLink: 'Privacy Policy',
        termsLink: 'Terms of Service',
        changelogLink: 'Verification Ledger',
        contactLink: 'Contact & Bug Reports',
      },
    },
    featuredToolIds: [
      'json-formatter',
      'jwt-decoder',
      'regex-tester',
      'diff-checker',
      'password-generator',
      'token-counter',
      'json-to-ts',
      'chunking-simulator',
    ],
    disciplines: [
      {
        id: 'developer',
        shortLabel: 'API & Core Dev',
        summary:
          'Inspect minified JSON payloads, decode JWT claims, verify regex capture groups, convert Epoch timestamps, and diff configuration files.',
        standards: 'RFC 8259 · RFC 7519 · RFC 9562 · Myers Diff',
      },
      {
        id: 'ai',
        shortLabel: 'AI & LLM Engineering',
        summary:
          'Budget BPE tokens, simulate RAG chunk overlap, generate strict JSON Schemas, build function-calling payloads, and wrap XML prompt guardrails.',
        standards: 'BPE Tokenization · JSON Schema Draft-07 · XML Boundaries',
      },
      {
        id: 'security',
        shortLabel: 'Security & Crypto',
        summary:
          'Generate unbiased high-entropy passwords via Web Crypto CSPRNG and compute MD5/SHA-256/SHA-512 checksum digests offline.',
        standards: 'W3C Web Crypto · NIST SP 800-63B',
      },
      {
        id: 'text',
        shortLabel: 'Text & Markdown',
        summary:
          'Measure UTF-8 byte lengths, word counts, and reading time or draft XSS-escaped GitHub Flavored Markdown with live split preview.',
        standards: 'UTF-8 Byte Sizing · GFM · XSS Escaping',
      },
      {
        id: 'design',
        shortLabel: 'Media, Color & QR',
        summary:
          'Convert HEX/RGB/HSL palettes with WCAG contrast checks, compress JPEG/PNG/WebP assets in Canvas RAM, and export SVG/PNG QR codes.',
        standards: 'WCAG 2.1 · HTML5 Canvas · ISO/IEC 18004',
      },
    ],
    guides: [
      {
        id: 'guide-json-schema',
        standard: 'RFC 8259 · JSON Schema Draft-2020-12',
        topic: 'JSON Grammar & Strict API Contracts',
        summary:
          'Enforces double-quoted keys, zero trailing commas, and strict object constraints (`additionalProperties: false`) for reliable API and LLM outputs.',
        keyRules: [
          'Reject comments and trailing commas before production deployment',
          'Derive TypeScript DTOs directly from live response samples',
        ],
        toolId: 'json-schema-generator',
        toolLabel: 'JSON Schema Generator',
        blogSlug: 'json-parsing-strategies',
        blogLabel: 'Resilient JSON Parsing',
      },
      {
        id: 'guide-jwt-base64',
        standard: 'RFC 7519 · RFC 4648',
        topic: 'JWT Claims & Base64URL Serialization',
        summary:
          'JWT segments use URL-safe `-` and `_` without `=` padding. Client decoding is strictly for inspecting claims—signatures must be verified server-side.',
        keyRules: [
          'Always reject `alg: none` and enforce explicit key checks on backend APIs',
          'Inspect `exp`/`nbf` seconds against UTC before blaming gateway auth rules',
        ],
        toolId: 'jwt-decoder',
        toolLabel: 'JWT Decoder',
        blogSlug: 'jwt-security-principles',
        blogLabel: 'JWT Security Architecture',
      },
      {
        id: 'guide-crypto-uuid',
        standard: 'W3C Web Crypto · RFC 9562',
        topic: 'Cryptographic Entropy & UUID v4 vs v7',
        summary:
          'Replaces predictable `Math.random()` with `crypto.getRandomValues()` rejection sampling for passwords and compares random v4 vs time-ordered v7 database keys.',
        keyRules: [
          'Eliminate modulo bias when sampling from non-power-of-two character sets',
          'Prefer time-ordered identifiers for high-insert B-tree primary keys',
        ],
        toolId: 'uuid-generator',
        toolLabel: 'UUID Generator',
        blogSlug: 'uuid-version-differences',
        blogLabel: 'UUID Versions & DB Indexing',
      },
      {
        id: 'guide-regex-diff',
        standard: 'ECMA-262 RegExp · Myers O(ND)',
        topic: 'Linear Regex Matching & Shortest Edit Scripts',
        summary:
          'Prevents ReDoS event-loop stalls caused by nested quantifiers and explains how Myers diff isolates minimal line and character changes.',
        keyRules: [
          'Avoid ambiguous nested quantifiers like `(a+)+$` on untrusted text',
          'Normalize CRLF vs LF line endings before comparing cross-OS files',
        ],
        toolId: 'regex-tester',
        toolLabel: 'Regex Tester',
        blogSlug: 'regex-performance-backtracking',
        blogLabel: 'Avoiding Catastrophic Backtracking',
      },
      {
        id: 'guide-llm-rag',
        standard: 'BPE Tokenization · XML Trust Boundaries',
        topic: 'LLM Context Budgeting & Prompt Isolation',
        summary:
          'Measures multi-byte CJK vs English token inflation and separates untrusted user documents from system rules with explicit XML boundaries.',
        keyRules: [
          'Reserve headroom for system instructions, schema definitions, and output tokens',
          'Apply 15–20% overlap along paragraph breaks when chunking RAG knowledge bases',
        ],
        toolId: 'token-counter',
        toolLabel: 'Token Counter',
        blogSlug: 'prompt-engineering-best-practices',
        blogLabel: 'System Prompt Engineering',
      },
      {
        id: 'guide-media-qr',
        standard: 'HTML5 Canvas · ISO/IEC 18004',
        topic: 'Client-Side Image Compression & QR ECC',
        summary:
          'Re-encodes JPEG, PNG, and WebP locally while stripping EXIF metadata, and configures L/M/Q/H Reed-Solomon error correction for printed QR codes.',
        keyRules: [
          'Export WebP or tuned JPEG locally without uploading private screenshots',
          'Select Level Q/H error correction when embedding center brand marks',
        ],
        toolId: 'image-compressor',
        toolLabel: 'Image Compressor',
        blogSlug: 'the-math-behind-qr-codes',
        blogLabel: 'Math Behind QR Codes',
      },
    ],
    cases: [
      {
        id: 'case-json-ts',
        tabLabel: '01. API JSON → TypeScript',
        domain: 'API Integration · RFC 8259',
        toolId: 'json-to-ts',
        toolLabel: 'JSON to TS Converter',
        symptom:
          'Frontend views crash at runtime after a backend endpoint renames a nested field or introduces a nullable array.',
        rootCause:
          'Hand-maintained TypeScript interfaces drift from actual API payloads while minified one-line logs hide nested shape changes.',
        inputLabel: 'Minified API Response',
        inputCode:
          '{"user":{"id":42,"handle":"dev_kim","roles":["admin","reviewer"],"verified":true}}',
        processSteps: [
          'Parse and validate payload structure locally against RFC 8259.',
          'Traverse nested objects and array items recursively inside browser RAM.',
          'Generate named PascalCase TypeScript interfaces with deterministic property types.',
        ],
        outputLabel: 'Generated TypeScript Interfaces',
        outputCode:
          'export interface User {\n  id: number;\n  handle: string;\n  roles: string[];\n  verified: boolean;\n}\n\nexport interface RootObject {\n  user: User;\n}',
        productionTip:
          'Commit generated DTO interfaces alongside runtime Zod or JSON Schema guards so unexpected API changes are caught at the network boundary.',
        blogSlug: 'why-typescript-interfaces-matter',
        blogLabel: 'Why TypeScript Interfaces Matter',
      },
      {
        id: 'case-jwt',
        tabLabel: '02. JWT Expiry Audit',
        domain: 'Authentication · RFC 7519',
        toolId: 'jwt-decoder',
        toolLabel: 'JWT Decoder',
        symptom:
          'Staging API gateways reject freshly issued Bearer tokens with 401 Unauthorized without exposing detailed auth logs.',
        rootCause:
          'Seconds vs milliseconds confusion on `exp`/`nbf`, clock skew across microservices, or mismatched `aud`/`iss` claims.',
        inputLabel: 'Bearer Token Segments (Header.Payload.Signature)',
        inputCode:
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.\neyJzdWIiOiJ1c3JfOTAxIiwicm9sZSI6ImVkaXRvciIsImV4cCI6MTc5NjAwMDAwMH0.\n<HMAC-SHA256-signature>',
        processSteps: [
          'Split token segments locally on `.` delimiters without making network calls.',
          'Decode Base64URL UTF-8 segments via TextDecoder into readable Header and Payload JSON.',
          'Convert numeric `exp`/`iat` POSIX seconds to UTC and local ISO timestamps.',
        ],
        outputLabel: 'Decoded Claim Audit',
        outputCode:
          'Header:  { "alg": "HS256", "typ": "JWT" }\nPayload: { "sub": "usr_901", "role": "editor", "exp": 1796000000 }\nExpiry:  2026-11-30T21:46:40Z (Valid while server UTC < exp)',
        productionTip:
          'Never trust decoded client claims for authorization; always verify cryptographic signatures and reject `alg: none` inside server middleware.',
        blogSlug: 'jwt-security-principles',
        blogLabel: 'JWT Security Architecture',
      },
      {
        id: 'case-rag',
        tabLabel: '03. RAG Chunk Budgeting',
        domain: 'AI Engineering · RAG Pipelines',
        toolId: 'chunking-simulator',
        toolLabel: 'RAG Chunking Simulator',
        symptom:
          'Vector retrieval drops key context across paragraph boundaries or exceeds embedding model token limits.',
        rootCause:
          'Naive fixed-character cuts sever sentences mid-thought while multilingual CJK text consumes 2–3x more BPE tokens per character.',
        inputLabel: 'Policy & Architecture Excerpt',
        inputCode:
          'Section 1: Client-side Web Crypto execution ensures keys never leave browser RAM.\n\nSection 2: Recursive splitters prioritize paragraph breaks before sentence boundaries.',
        processSteps: [
          'Measure exact BPE token density per section to fit model context limits.',
          'Split along recursive separators (`\\n\\n`, `\\n`, `. `) rather than mid-word cuts.',
          'Apply 15% overlap between neighboring chunks so retrieval retains boundary context.',
        ],
        outputLabel: 'Chunking Plan Summary',
        outputCode:
          'Chunk #1 (tokens: 18, overlap: 0)  -> Section 1 Web Crypto policy\nChunk #2 (tokens: 21, overlap: 4)  -> Overlap + Section 2 splitter logic',
        productionTip:
          'Pair Chunking Simulator with Token Counter before indexing Korean or Japanese documentation to calibrate real token budgets.',
        blogSlug: 'rag-chunking-strategies-and-overlap',
        blogLabel: 'RAG Chunking & Overlap Design',
      },
      {
        id: 'case-redos',
        tabLabel: '04. ReDoS Regex Safety',
        domain: 'Runtime Reliability · ECMA-262 NFA',
        toolId: 'regex-tester',
        toolLabel: 'Regex Tester',
        symptom:
          'Form validation stalls Node.js or browser main threads when users submit malformed strings with repeated delimiters.',
        rootCause:
          'Nested ambiguous quantifiers such as `^([a-zA-Z0-9]+)+$` cause exponential NFA backtracking when a trailing character fails to match.',
        inputLabel: 'Vulnerable Pattern vs Safe Linear Rewrite',
        inputCode:
          'Vulnerable: ^([a-z0-9]+)+$\nTest Input: "aaaaaaaaaaaaaaaaaaaaaaaaaaaa!"',
        processSteps: [
          'Reproduce the failing input against capture groups inside Regex Tester.',
          'Collapse nested quantifiers into a single deterministic character class.',
          'Anchor start/end boundaries and enforce explicit input length limits.',
        ],
        outputLabel: 'Safe Linear Pattern',
        outputCode:
          'Safe Pattern: ^[a-z0-9]+$\nMatch Count:  Linear O(n) evaluation — zero catastrophic backtracking',
        productionTip:
          'Always cap validation input length before invoking `RegExp.test()` and test non-matching adversarial strings during code review.',
        blogSlug: 'regex-performance-backtracking',
        blogLabel: 'Avoiding Catastrophic Backtracking',
      },
    ],
    governancePillars: [
      {
        number: '01',
        title: 'Verified Browser-RAM Execution',
        description:
          'Every one of the 28 tool modules was audited on December 12, 2026 to verify zero upload requests (fetch, XHR, WebSocket) for user tool payloads.',
        highlights: [
          'Web Crypto, RegExp, HTML5 Canvas, and Web Workers run locally',
          'Generated passwords and sensitive inputs never touch localStorage or cookies',
          'Exception disclosed transparently: QR Logo URLs load directly from browser to host',
        ],
      },
      {
        number: '02',
        title: 'Transparent Storage, Ads & Analytics',
        description:
          'DevToolz stays free without sign-ups. Display ads and aggregate analytics operate in the site shell strictly isolated from tool editors.',
        highlights: [
          'localStorage stores only theme, pinned favorites, device counts, and banner choice',
          'Ad partners: Google AdSense (ca-pub-6665469928782647) & Kakao AdFit',
          'Aggregate telemetry: Google Analytics 4, Microsoft Clarity, Naver Analytics',
        ],
      },
      {
        number: '03',
        title: 'Audited Standards & Living Maintenance',
        description:
          'Operated by ZezeLab with per-tool verification dates, RFC/W3C specification references, known limitation disclosures, and direct bug reporting.',
        highlights: [
          'All 28 tools & 18 trilingual guides reviewed as of 2026-12-13',
          'Runtime bugs & browser limitations logged openly in /changelog/',
          'Direct engineering contact: support@zezelab.xyz',
        ],
      },
    ],
  },

  ko: {
    hero: {
      eyebrow: 'ZezeLab · 브라우저 로컬 엔지니어링 워크스페이스 · 외부 서버 전송 0 KB',
      subtitleLead:
        '압축된 API JSON 응답을 정렬·검증하고, 외부 유출 없이 JWT 클레임을 점검하며, 정규식 성능 테스트와 LLM 프롬프트 설계까지 브라우저 메모리에서 바로 해결합니다.',
      introSummary:
        'DevToolz는 28종의 클라이언트 로컬 개발 도구와 18편의 실무 기술 가이드, 표준 레퍼런스를 한곳에 통합한 워크스페이스입니다. 회원가입이나 서버 업로드 없이 매일 반복되는 개발 작업을 즉시 처리하세요.',
      quickLinks: [
        { href: '#featured-tools', label: '대표 실무 도구' },
        { href: '#tools-by-discipline', label: '분야별 도구 분류' },
        { href: '#practical-guides', label: '실무 기술 가이드' },
        { href: '#case-studies', label: '문제 해결 사례' },
        { href: '#latest-content', label: '최신 기술 콘텐츠' },
        { href: '#recent-updates', label: '최근 업데이트' },
        { href: '#ops-security', label: '운영 및 보안 원칙' },
      ],
      metrics: [
        { value: '28', label: '브라우저 로컬 도구' },
        { value: '18', label: '심층 기술 아티클' },
        { value: '0 KB', label: '서버 전송 입력 데이터' },
      ],
      aboutLinkLabel: 'DevToolz 소개',
      changelogLinkLabel: '검수·업데이트 이력',
    },
    sections: {
      featured: {
        index: '02.',
        title: '대표 실무 도구 8선',
        subtitle:
          'API 디버깅, 무상태 인증 검증, 정규식 점검, 보안 난수 생성, LLM 토큰·청킹 설계 등 실무 사용 빈도가 가장 높은 핵심 도구입니다.',
        browseAll: '분야별 전체 28종 도구 보기',
      },
      disciplines: {
        index: '03.',
        title: '개발 분야별 도구 분류',
        subtitle:
          '28개 도구를 한 화면에 길게 늘어놓지 않고, 작업 영역 탭 전환과 사용 빈도 정렬로 원하는 도구를 빠르게 찾아 실행할 수 있습니다.',
        allTabLabel: '전체 보기 (28)',
        popularTabLabel: '자주 쓴 순',
        toolsCountSuffix: '종',
        searchResultsTitle: '도구 검색 결과',
        searchClearLabel: '검색 초기화',
      },
      guides: {
        index: '04.',
        title: '실무 기술 가이드',
        subtitle:
          'DevToolz의 각 도구가 준수하는 RFC·W3C 표준 규격, 보안 경계, 실무 오류 예방 원칙을 핵심 요약과 함께 제공합니다.',
        runTool: '도구 실행',
        readArticle: '심층 아티클',
      },
      cases: {
        index: '05.',
        title: '개발 문제 해결 사례',
        subtitle:
          '현업에서 자주 마주치는 4가지 장애 상황을 증상·원인·로컬 처리 단계·검증 결과 순으로 확인하고 관련 도구로 바로 이동하세요.',
        symptomLabel: '발생 증상',
        causeLabel: '기술적 원인',
        stepInput: '01. 입력 데이터',
        stepProcess: '02. 브라우저 로컬 처리',
        stepOutput: '03. 검증 결과',
        stepApply: '04. 실무 적용 포인트',
        tryLive: '실제 도구에서 바로 테스트',
        readDeepDive: '관련 기술 가이드 읽기',
      },
      latestContent: {
        index: '06.',
        title: '최신 기술 콘텐츠',
        subtitle:
          '실행 가능한 코드 예제, 공식 표준(RFC·W3C·MDN) 링크 및 최종 검토일이 반영된 최신 엔지니어링 문서입니다.',
        reviewedPrefix: '검토일',
        viewAll: '전체 18개 아티클 보기',
      },
      recentUpdates: {
        index: '07.',
        title: '최근 도구 업데이트 및 검수 현황',
        subtitle:
          '도구 런타임 버그 수정, 네트워크·보안 감사, 기술 문서 최신화 이력을 실제 검수 기록 그대로 공개합니다.',
        viewChangelog: '전체 검수·이슈 이력 보기',
        reportIssue: '오류 제보하기',
        affectedLabel: '관련 도구',
        typeLabels: {
          fix: '오류 수정',
          audit: '품질 감사',
          docs: '문서 보강',
          feature: '기능 개선',
        },
      },
      governance: {
        index: '08.',
        title: '서비스 운영 및 보안 원칙',
        subtitle:
          'ZezeLab의 클라이언트 로컬 실행 검증 방법론, 편집·검수 기준, 브라우저 저장소·광고·분석 도구 투명 공개 및 지속적인 검수 체계를 안내합니다.',
        aboutLink: 'DevToolz 소개·운영 주체',
        editorialPolicyLink: '편집·검수 정책',
        methodologyLink: '도구별 기술 검증 방법',
        privacyLink: '개인정보 처리방침',
        termsLink: '서비스 이용약관',
        changelogLink: '검수 이력·알려진 이슈',
        contactLink: '오류 제보·문의하기',
      },
    },
    featuredToolIds: [
      'json-formatter',
      'jwt-decoder',
      'regex-tester',
      'diff-checker',
      'password-generator',
      'token-counter',
      'json-to-ts',
      'chunking-simulator',
    ],
    disciplines: [
      {
        id: 'developer',
        shortLabel: 'API · 백엔드/웹',
        summary:
          '압축된 JSON 정렬·검증, JWT 클레임 해독, 정규식 캡처 테스트, Unix 타임스탬프 변환, 코드 Diff 비교를 브라우저에서 처리합니다.',
        standards: 'RFC 8259 · RFC 7519 · RFC 9562 · Myers Diff',
      },
      {
        id: 'ai',
        shortLabel: 'AI · LLM 엔지니어링',
        summary:
          '모델별 BPE 토큰 계산, RAG 청킹 중첩 시뮬레이션, Strict JSON Schema 생성, 함수 호출 페이로드 및 XML 가드레일을 설계합니다.',
        standards: 'BPE 토크나이저 · JSON Schema Draft-07 · XML 경계',
      },
      {
        id: 'security',
        shortLabel: '보안 · 암호화',
        summary:
          'Web Crypto CSPRNG 기반 무편향 비밀번호 생성과 MD5·SHA-256·SHA-512 체크섬 해시 계산을 오프라인 메모리에서 수행합니다.',
        standards: 'W3C Web Crypto · NIST SP 800-63B',
      },
      {
        id: 'text',
        shortLabel: '텍스트 · 마크다운',
        summary:
          '한글 UTF-8 바이트 수·글자 수·읽기 시간 측정과 XSS 이스케이프가 적용된 GFM 마크다운 실시간 분할 편집을 지원합니다.',
        standards: 'UTF-8 바이트 계산 · GFM · XSS 이스케이프',
      },
      {
        id: 'design',
        shortLabel: '미디어 · 컬러 · QR',
        summary:
          'HEX·RGB·HSL 변환 및 WCAG 명도 대비 검증, Canvas 기반 로컬 이미지 압축, SVG/PNG QR 코드 생성을 서버 업로드 없이 처리합니다.',
        standards: 'WCAG 2.1 · HTML5 Canvas · ISO/IEC 18004',
      },
    ],
    guides: [
      {
        id: 'guide-json-schema',
        standard: 'RFC 8259 · JSON Schema Draft-2020-12',
        topic: 'JSON 표준 문법과 엄격한 API 스키마 계약',
        summary:
          '쌍따옴표 키, 마지막 쉼표 금지, `additionalProperties: false` 규칙을 지켜 API 응답 파싱 실패와 LLM 구조화 출력 오류를 예방합니다.',
        keyRules: [
          '표준 JSON 파일 배포 전 주석 및 trailing comma 제거 필수',
          '실제 API 응답 샘플에서 TypeScript DTO와 스키마를 함께 추출',
        ],
        toolId: 'json-schema-generator',
        toolLabel: 'JSON 스키마 생성기',
        blogSlug: 'json-parsing-strategies',
        blogLabel: '안전한 JSON 파싱 전략',
      },
      {
        id: 'guide-jwt-base64',
        standard: 'RFC 7519 · RFC 4648',
        topic: 'JWT 클레임 구조와 Base64URL 인코딩',
        summary:
          'JWT는 `-`, `_`와 패딩 생략 Base64URL을 사용합니다. 클라이언트 디코딩은 구조 확인용이며 권한 검증은 반드시 서버 서명 검증으로 처리해야 합니다.',
        keyRules: [
          '서버 미들웨어에서 `alg: none` 차단 및 공개키·비밀키 서명 필수 검증',
          '401 오류 시 `exp`/`nbf` 초 단위 타임스탬프와 UTC 시각부터 대조',
        ],
        toolId: 'jwt-decoder',
        toolLabel: 'JWT 디코더',
        blogSlug: 'jwt-security-principles',
        blogLabel: 'JWT 보안 아키텍처',
      },
      {
        id: 'guide-crypto-uuid',
        standard: 'W3C Web Crypto · RFC 9562',
        topic: '암호학적 난수와 UUID v4 vs v7 인덱스 성능',
        summary:
          '`Math.random()` 대신 `crypto.getRandomValues()` 기각 샘플링으로 편향 없는 비밀번호를 생성하고, 무작위 v4와 시간순 v7의 DB 인덱스 차이를 다룹니다.',
        keyRules: [
          '문자 집합 크기가 2의 거듭제곱이 아닐 때 모듈로 편향(Modulo Bias) 제거',
          '대용량 RDB 기본 키에는 페이지 분할을 줄이는 시간순 식별자 우선 고려',
        ],
        toolId: 'uuid-generator',
        toolLabel: 'UUID 생성기',
        blogSlug: 'uuid-version-differences',
        blogLabel: 'UUID 버전별 차이 분석',
      },
      {
        id: 'guide-regex-diff',
        standard: 'ECMA-262 RegExp · Myers O(ND)',
        topic: '선형 시간 정규표현식과 최소 변경 Diff 원리',
        summary:
          '중첩 수량자가 일으키는 ReDoS 메인 스레드 지연을 방지하고, Git과 텍스트 비교 도구가 최소 편집 집합(SES)을 계산하는 방식을 정리합니다.',
        keyRules: [
          '비신뢰 입력 대상 패턴에서 `(a+)+$` 같은 중첩 수량자 사용 금지',
          'OS 간 코드 비교 전 CRLF/LF 줄바꿈 차이를 먼저 정규화',
        ],
        toolId: 'regex-tester',
        toolLabel: '정규식 테스터',
        blogSlug: 'regex-performance-backtracking',
        blogLabel: 'ReDoS 백트래킹 방지법',
      },
      {
        id: 'guide-llm-rag',
        standard: 'BPE 토크나이저 · XML 신뢰 경계',
        topic: '한국어 LLM 토큰 예산과 프롬프트 격리',
        summary:
          '영문 대비 한국어·일본어 텍스트의 토큰 소비 배율을 계산하고, XML 경계 태그로 시스템 지침과 외부 검색 문서를 안전하게 분리합니다.',
        keyRules: [
          '시스템 프롬프트·스키마·출력 토큰 여유분을 제외한 입력 예산 산정',
          'RAG 청킹 시 문단 구분자 우선 분할 + 15~20% 중첩(Overlap) 적용',
        ],
        toolId: 'token-counter',
        toolLabel: 'AI 토큰 계산기',
        blogSlug: 'prompt-engineering-best-practices',
        blogLabel: '시스템 프롬프트 실무 가이드',
      },
      {
        id: 'guide-media-qr',
        standard: 'HTML5 Canvas · ISO/IEC 18004',
        topic: '로컬 이미지 경량화와 QR 오류 정정 등급',
        summary:
          '이미지 파일을 외부로 올리지 않고 Canvas 메모리에서 WebP·JPEG로 압축하며, 인쇄·로고 삽입 환경에 맞는 L/M/Q/H 복원 등급을 설정합니다.',
        keyRules: [
          'Canvas 재인코딩으로 민감한 촬영 사진의 EXIF 메타데이터 자동 제거',
          '중앙 로고 삽입 시 최대 25~30% 손실을 복구하는 Q/H 등급 선택',
        ],
        toolId: 'image-compressor',
        toolLabel: '이미지 압축기',
        blogSlug: 'the-math-behind-qr-codes',
        blogLabel: 'QR 코드의 수학적 원리',
      },
    ],
    cases: [
      {
        id: 'case-json-ts',
        tabLabel: '01. API JSON → TypeScript 계약 생성',
        domain: 'API 연동 · RFC 8259',
        toolId: 'json-to-ts',
        toolLabel: 'JSON to TS 변환기',
        symptom:
          '백엔드 API 응답 중 중첩 필드명이 바뀌거나 nullable 배열이 추가되어 프론트엔드 화면이 런타임에서 깨집니다.',
        rootCause:
          '수작업으로 관리하던 TypeScript 타입 정의가 실제 응답 JSON과 어긋났고, 한 줄로 압축된 로그에서 구조 변화를 놓쳤기 때문입니다.',
        inputLabel: '입력 예제 (압축된 API 응답)',
        inputCode:
          '{"user":{"id":42,"handle":"dev_kim","roles":["admin","reviewer"],"verified":true}}',
        processSteps: [
          'RFC 8259 기준으로 JSON 문법 오류 여부를 브라우저에서 즉시 검증합니다.',
          '외부 통신 없이 중첩 객체와 배열 요소 타입을 재귀적으로 추론합니다.',
          'PascalCase 네이밍 규칙에 맞춘 재사용 가능한 TypeScript 인터페이스를 생성합니다.',
        ],
        outputLabel: '생성된 TypeScript 인터페이스',
        outputCode:
          'export interface User {\n  id: number;\n  handle: string;\n  roles: string[];\n  verified: boolean;\n}\n\nexport interface RootObject {\n  user: User;\n}',
        productionTip:
          '생성한 인터페이스를 API DTO 파일에 반영하고, 런타임 스키마 검증(Zod 또는 JSON Schema)과 결합해 네트워크 경계에서 변경을 즉시 탐지하세요.',
        blogSlug: 'why-typescript-interfaces-matter',
        blogLabel: 'TypeScript 인터페이스가 중요한 이유',
      },
      {
        id: 'case-jwt',
        tabLabel: '02. JWT 만료 및 클레임 로컬 점검',
        domain: '인증 보안 · RFC 7519',
        toolId: 'jwt-decoder',
        toolLabel: 'JWT 디코더',
        symptom:
          '로그인 직후 발급받은 Bearer 토큰으로 API를 호출했는데 게이트웨이에서 401 Unauthorized가 반환됩니다.',
        rootCause:
          '`exp`/`nbf` 클레임의 초·밀리초 단위 혼동, 마이크로서비스 간 서버 시간 오차(Clock Skew), 또는 `aud`/`iss` 불일치가 원인인 경우가 많습니다.',
        inputLabel: '입력 예제 (Header.Payload.Signature)',
        inputCode:
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.\neyJzdWIiOiJ1c3JfOTAxIiwicm9sZSI6ImVkaXRvciIsImV4cCI6MTc5NjAwMDAwMH0.\n<HMAC-SHA256-signature>',
        processSteps: [
          '점(`.`) 구분자로 세 영역을 분리하되 모든 연산은 브라우저 메모리에서만 수행합니다.',
          'TextDecoder 기반 Base64URL 디코딩으로 Header와 Payload JSON을 안전하게 복원합니다.',
          '`exp`/`iat` POSIX 초 값을 UTC 및 로컬 시각으로 환산해 만료 여부를 판별합니다.',
        ],
        outputLabel: '검증 및 디코딩 결과',
        outputCode:
          'Header:  { "alg": "HS256", "typ": "JWT" }\nPayload: { "sub": "usr_901", "role": "editor", "exp": 1796000000 }\nExpiry:  2026-11-30T21:46:40Z (서버 UTC < exp 일 때 유효)',
        productionTip:
          '클라이언트 디코딩은 클레임 확인 전용입니다. 실제 인가 처리에서는 반드시 서버에서 비밀키/공개키 서명 검증과 `alg !== "none"` 체크를 수행하세요.',
        blogSlug: 'jwt-security-principles',
        blogLabel: 'JWT 보안 아키텍처 심층 분석',
      },
      {
        id: 'case-rag',
        tabLabel: '03. RAG 문서 청킹 및 토큰 예산 설계',
        domain: 'AI 엔지니어링 · RAG 검색',
        toolId: 'chunking-simulator',
        toolLabel: 'RAG 청킹 시뮬레이터',
        symptom:
          '문서 검색(RAG) 시 핵심 근거 문장이 청크 경계에서 잘리거나 임베딩 모델 토큰 제한을 초과합니다.',
        rootCause:
          '단순 고정 글자 수 절단은 문단 경계를 무시하며, 한국어 문서는 영문 대비 글자당 BPE 토큰 소비량이 2~3배 높기 때문입니다.',
        inputLabel: '입력 예제 (기술 정책 문서)',
        inputCode:
          '1장: 브라우저 Web Crypto 실행 원칙으로 키가 RAM 밖으로 나가지 않습니다.\n\n2장: 재귀 분할기는 문장 중간 절단을 막기 위해 문단 구분자를 우선 탐색합니다.',
        processSteps: [
          '모델별 BPE 토크나이저 기준으로 한국어·영문 혼합 텍스트의 토큰 밀도를 계산합니다.',
          '`\\n\\n`, `\\n`, `. ` 구분자 우선순위로 의미 단위를 보존하며 분할합니다.',
          '인접 청크 경계에 15% 중첩(Overlap)을 부여해 검색 누락을 방지합니다.',
        ],
        outputLabel: '청킹 분할 결과 요약',
        outputCode:
          'Chunk #1 (tokens: 26, overlap: 0) -> 1장 Web Crypto 로컬 원칙\nChunk #2 (tokens: 31, overlap: 5) -> 중첩 문맥 + 2장 재귀 분할 규칙',
        productionTip:
          '한국어 기술 문서 인덱싱 전에는 토큰 계산기에서 실제 토큰 수를 먼저 확인한 뒤 청크 크기와 중첩 비율을 확정하세요.',
        blogSlug: 'rag-chunking-strategies-and-overlap',
        blogLabel: 'RAG 문서 청킹과 오버랩 설계',
      },
      {
        id: 'case-redos',
        tabLabel: '04. ReDoS 정규식 지연 장애 진단',
        domain: '서비스 안정성 · ECMA-262 NFA',
        toolId: 'regex-tester',
        toolLabel: '정규식 테스터',
        symptom:
          '특정 형식이 잘못된 긴 문자열이 입력되면 Node.js API 서버나 브라우저 탭이 수 초 이상 멈춥니다.',
        rootCause:
          '`^([a-z0-9]+)+$`처럼 중첩된 수량자가 매칭 실패 시 NFA 엔진에서 지수적 백트래킹(ReDoS)을 일으키기 때문입니다.',
        inputLabel: '취약한 패턴 vs 실패 입력 예시',
        inputCode:
          'Vulnerable: ^([a-z0-9]+)+$\nTest Input: "aaaaaaaaaaaaaaaaaaaaaaaaaaaa!"',
        processSteps: [
          '정규식 테스터에서 문제 패턴과 실패 입력 문자열을 재현합니다.',
          '중복 중첩 수량자를 단일 결정적 문자 클래스로 단순화합니다.',
          '시작·끝 앵커와 최대 입력 길이 제한을 함께 적용해 선형 시간 매칭을 검증합니다.',
        ],
        outputLabel: '선형 시간 안전 패턴',
        outputCode:
          'Safe Pattern: ^[a-z0-9]+$\nResult:       O(n) 선형 시간 평가 — 백트래킹 폭발 없음',
        productionTip:
          '사용자 입력 검증 전에는 반드시 최대 문자열 길이를 먼저 제한하고, 비매칭 테스트 케이스를 함께 점검하세요.',
        blogSlug: 'regex-performance-backtracking',
        blogLabel: '정규식 백트래킹 방지 가이드',
      },
    ],
    governancePillars: [
      {
        number: '01',
        title: '검증된 브라우저 메모리 로컬 실행',
        description:
          '2026년 12월 12일 전체 28개 도구 모듈 코드를 점검하여, 도구 입력값을 외부로 보내는 fetch·XHR·WebSocket 호출이 없음을 확인했습니다.',
        highlights: [
          'Web Crypto, RegExp, HTML5 Canvas, Web Worker가 브라우저 RAM에서만 동작',
          '생성된 비밀번호나 민감한 입력 텍스트는 쿠키·localStorage에 미기록',
          '예외 고지: QR 로고 URL 입력 시에만 브라우저가 해당 외부 호스트 이미지를 직접 호출',
        ],
      },
      {
        number: '02',
        title: '저장소 · 광고 · 웹 분석 투명 공개',
        description:
          '로그인이나 유료 결제 없이 무료로 운영되며, 페이지 셸에 로드되는 광고·분석 스크립트는 도구 입력창과 분리되어 동작합니다.',
        highlights: [
          'localStorage에는 테마, 즐겨찾기, 기기 내 사용 횟수, 쿠키 배너 확인 상태만 저장',
          '광고 파트너: Google 애드센스(ca-pub-6665469928782647) · 카카오 애드핏',
          '집계 분석: Google 애널리틱스 4 · Microsoft Clarity · 네이버 애널리틱스',
        ],
      },
      {
        number: '03',
        title: '표준 기반 검수 및 변경 이력 공개',
        description:
          'ZezeLab이 직접 운영하며 28개 도구별 기능 검수일, 기술 문서 검토일, 알려진 브라우저 한계와 실제 수정 이력을 공개합니다.',
        highlights: [
          '28개 도구 및 18개 다국어 아티클 2026-12-13 기준 전체 검수 완료',
          '수정된 버그와 알려진 제약 사항을 /changelog/ 기록부로 투명 관리',
          '공식 기술·보안 문의: support@zezelab.xyz',
        ],
      },
    ],
  },

  ja: {
    hero: {
      eyebrow: 'ZezeLab · ブラウザ完結エンジニアリング環境 · 外部送信 0 KB',
      subtitleLead:
        '圧縮されたAPI JSONの整形検証、外部送信なしのJWTクレーム確認、正規表現の安全性検証、LLMプロンプト設計までブラウザメモリ内で完結します。',
      introSummary:
        'DevToolzは28種類のローカル実行ツールと18本の技術記事・仕様リファレンスを統合した開発者ワークスペースです。登録やサーバー送信なしで日々の開発課題を即座に解決できます。',
      quickLinks: [
        { href: '#featured-tools', label: '代表ツール' },
        { href: '#tools-by-discipline', label: '分野別分類' },
        { href: '#practical-guides', label: '実践ガイド' },
        { href: '#case-studies', label: '課題解決事例' },
        { href: '#latest-content', label: '最新記事' },
        { href: '#recent-updates', label: '更新履歴' },
        { href: '#ops-security', label: '運営・セキュリティ' },
      ],
      metrics: [
        { value: '28', label: 'ローカル実行ツール' },
        { value: '18', label: '技術解説記事' },
        { value: '0 KB', label: 'サーバー送信データ' },
      ],
      aboutLinkLabel: 'DevToolzについて',
      changelogLinkLabel: '検証・更新台帳',
    },
    sections: {
      featured: {
        index: '02.',
        title: '代表的な実務ツール 8選',
        subtitle:
          'APIデバッグ、認証トークン確認、正規表現検証、安全なパスワード生成、LLMトークン・チャンク設計に直結する主要ツールです。',
        browseAll: '分野別で全28ツールを見る',
      },
      disciplines: {
        index: '03.',
        title: '開発分野別ツール分類',
        subtitle:
          '全ツールを一度に並べるのではなく、技術領域ごとのタブ切替と利用頻度ソートによって必要なツールへすぐアクセスできます。',
        allTabLabel: 'すべて表示 (28)',
        popularTabLabel: '利用頻度順',
        toolsCountSuffix: '種',
        searchResultsTitle: 'ツール検索結果',
        searchClearLabel: '検索をクリア',
      },
      guides: {
        index: '04.',
        title: '実務技術ガイド',
        subtitle:
          '各ツールが準拠するRFC・W3C仕様、セキュリティ境界、障害予防のベストプラクティスをまとめました。',
        runTool: 'ツールを開く',
        readArticle: '解説記事を読む',
      },
      cases: {
        index: '05.',
        title: '開発課題の解決ケーススタディ',
        subtitle:
          '現場で頻発する4つのトラブルについて、症状・技術的原因・ブラウザ内処理・出力結果を一覧し、そのまま実機ツールで試せます。',
        symptomLabel: '発生症状',
        causeLabel: '技術的原因',
        stepInput: '01. 入力例',
        stepProcess: '02. ブラウザ内処理',
        stepOutput: '03. 検証結果',
        stepApply: '04. 実務への適用',
        tryLive: '実機ツールで検証する',
        readDeepDive: '関連技術記事を読む',
      },
      latestContent: {
        index: '06.',
        title: '最新技術コンテンツ',
        subtitle:
          '実行可能なコード例、公式仕様リンク（RFC・W3C・MDN）、および最新レビュー日を明記した技術記事一覧です。',
        reviewedPrefix: '最終確認',
        viewAll: '全18本の記事を見る',
      },
      recentUpdates: {
        index: '07.',
        title: '最近のツール更新・検証履歴',
        subtitle:
          '実行バグの修正、通信・ポリシー監査、技術ドキュメント改訂を検証台帳からそのまま公開しています。',
        viewChangelog: '全ツール検証履歴を見る',
        reportIssue: '不具合を報告する',
        affectedLabel: '対象ツール',
        typeLabels: {
          fix: '不具合修正',
          audit: '品質監査',
          docs: '記事改訂',
          feature: '機能改善',
        },
      },
      governance: {
        index: '08.',
        title: 'サービス運営・セキュリティ原則',
        subtitle:
          'ZezeLabによるクライアントローカル処理の技術検証手法、編集・査読基準、保存データ・広告・アクセス解析の透明な開示方針をご案内します。',
        aboutLink: '運営・品質基準',
        editorialPolicyLink: '編集・査読ポリシー',
        methodologyLink: 'ツール別技術検証手法',
        privacyLink: 'プライバシーポリシー',
        termsLink: '利用規約',
        changelogLink: '検証・既知課題台帳',
        contactLink: 'お問い合わせ・バグ報告',
      },
    },
    featuredToolIds: [
      'json-formatter',
      'jwt-decoder',
      'regex-tester',
      'diff-checker',
      'password-generator',
      'token-counter',
      'json-to-ts',
      'chunking-simulator',
    ],
    disciplines: [
      {
        id: 'developer',
        shortLabel: 'API・コア開発',
        summary:
          'JSON整形・構文検査、JWTクレーム展開、正規表現デバッグ、Unix時刻変換、コード差分比較をローカルで実行します。',
        standards: 'RFC 8259 · RFC 7519 · RFC 9562 · Myers Diff',
      },
      {
        id: 'ai',
        shortLabel: 'AI・LLM開発',
        summary:
          'BPEトークン計測、RAGチャンク重複シミュレーション、Strict JSON Schema生成、Function Calling定義、XMLガードレールを構築します。',
        standards: 'BPEトークナイズ · JSON Schema Draft-07 · XML境界',
      },
      {
        id: 'security',
        shortLabel: 'セキュリティ・暗号',
        summary:
          'Web Crypto CSPRNGによる偏りのないパスワード生成と、MD5/SHA-256/SHA-512ダイジェスト計算をオフライン実行します。',
        standards: 'W3C Web Crypto · NIST SP 800-63B',
      },
      {
        id: 'text',
        shortLabel: 'テキスト・Markdown',
        summary:
          'UTF-8バイト数・文字数計測や、XSSエスケープ対応のGFM Markdownリアルタイム分割プレビューを利用できます。',
        standards: 'UTF-8バイト計算 · GFM · XSS対策',
      },
      {
        id: 'design',
        shortLabel: '画像・配色・QR',
        summary:
          'WCAGコントラスト比付きのカラー変換、HTML5 Canvasでのローカル画像圧縮、PNG/SVG QRコード作成を行えます。',
        standards: 'WCAG 2.1 · HTML5 Canvas · ISO/IEC 18004',
      },
    ],
    guides: [
      {
        id: 'guide-json-schema',
        standard: 'RFC 8259 · JSON Schema Draft-2020-12',
        topic: 'JSON構文規則と厳格なAPIスキーマ契約',
        summary:
          'ダブルクォート必須・末尾カンマ禁止・`additionalProperties: false`制約を守り、APIやLLM構造化出力のパースエラーを防ぎます。',
        keyRules: [
          '本番JSONではコメントおよび末尾カンマを事前に排除',
          '実レスポンス例からTypeScript型とSchemaを同時に抽出',
        ],
        toolId: 'json-schema-generator',
        toolLabel: 'JSONスキーマ生成',
        blogSlug: 'json-parsing-strategies',
        blogLabel: '堅牢なJSONパース戦略',
      },
      {
        id: 'guide-jwt-base64',
        standard: 'RFC 7519 · RFC 4648',
        topic: 'JWTクレーム構造とBase64URLエンコード',
        summary:
          'JWTは`-`/`_`を用いたパディングなしBase64URL形式です。ブラウザ展開は確認用であり、本番認可は必ずサーバー署名検証で行います。',
        keyRules: [
          'サーバー側で`alg: none`を拒否し暗号署名を厳密検証',
          '401エラー時は`exp`/`nbf`の秒単位とUTC現在時刻をまず照合',
        ],
        toolId: 'jwt-decoder',
        toolLabel: 'JWTデコーダー',
        blogSlug: 'jwt-security-principles',
        blogLabel: 'JWTセキュリティ実践',
      },
      {
        id: 'guide-crypto-uuid',
        standard: 'W3C Web Crypto · RFC 9562',
        topic: '暗号論的エントロピーとUUID v4 / v7比較',
        summary:
          '`Math.random()`の代わりに`crypto.getRandomValues()`の棄却サンプリングでパスワードを生成し、DBインデックス性能に優れるv7の特性を比較します。',
        keyRules: [
          '文字種数が2のべき乗でない場合の剰余バイアスを排除',
          '大規模テーブル主キーではB-tree断片化を抑える時系列IDを検討',
        ],
        toolId: 'uuid-generator',
        toolLabel: 'UUID生成ツール',
        blogSlug: 'uuid-version-differences',
        blogLabel: 'UUID v1・v4・v7比較',
      },
      {
        id: 'guide-regex-diff',
        standard: 'ECMA-262 RegExp · Myers O(ND)',
        topic: '線形時間正規表現と最短編集スクリプト',
        summary:
          '入れ子量指定子が引き起こすReDoSフリーズを防ぎ、Gitなどの差分比較ツールが最小変更行を算出するMyersアルゴリズムを解説します。',
        keyRules: [
          '外部入力に対して`(a+)+$`のような曖昧な入れ子量指定子を使用しない',
          'OS間でファイル比較する前にCRLF/LF改行コードを統一',
        ],
        toolId: 'regex-tester',
        toolLabel: '正規表現テスター',
        blogSlug: 'regex-performance-backtracking',
        blogLabel: 'ReDoSバックトラッキング対策',
      },
      {
        id: 'guide-llm-rag',
        standard: 'BPEトークナイズ · XML信頼境界',
        topic: '日本語LLMトークン予算とプロンプト分離',
        summary:
          '日本語テキストのBPEトークン消費倍率を計測し、XML境界タグでシステム指示とユーザー入力・参照文書を安全に隔離します。',
        keyRules: [
          'システム指示・スキーマ・出力余白を差し引いて入力トークン上限を設計',
          'RAG分割では段落区切り優先と15〜20%の重複設定を推奨',
        ],
        toolId: 'token-counter',
        toolLabel: 'トークン計算機',
        blogSlug: 'prompt-engineering-best-practices',
        blogLabel: 'システムプロンプト実践ガイド',
      },
      {
        id: 'guide-media-qr',
        standard: 'HTML5 Canvas · ISO/IEC 18004',
        topic: 'ローカル画像軽量化とQR誤り訂正レベル',
        summary:
          '画像をサーバー送信せずCanvasメモリ内でWebP/JPEG再圧縮し、印刷物やロゴ埋め込み用途に応じたL/M/Q/H誤り訂正を設定します。',
        keyRules: [
          'Canvas再描画により画像ファイル内のEXIFメタデータを自動除去',
          '中央ロゴ配置時は最大25〜30%欠損に耐えるQ/Hレベルを推奨',
        ],
        toolId: 'image-compressor',
        toolLabel: '画像圧縮ツール',
        blogSlug: 'the-math-behind-qr-codes',
        blogLabel: 'QRコードの数学的原理',
      },
    ],
    cases: [
      {
        id: 'case-json-ts',
        tabLabel: '01. API JSONからTypeScript型生成',
        domain: 'API連携 · RFC 8259',
        toolId: 'json-to-ts',
        toolLabel: 'JSON to TS変換',
        symptom:
          'APIレスポンスの階層変更やnull配列追加により、フロントエンドで実行時クラッシュが発生します。',
        rootCause:
          '手書きのTypeScript型定義と実レスポンスの乖離、および圧縮ログでの変更見落としが原因です。',
        inputLabel: '入力例（圧縮APIレスポンス）',
        inputCode:
          '{"user":{"id":42,"handle":"dev_kim","roles":["admin","reviewer"],"verified":true}}',
        processSteps: [
          'RFC 8259準拠でJSON構文エラーをブラウザ上で即座に検証します。',
          '外部通信なしでネスト構造と配列要素型を再帰的に推論します。',
          'PascalCase規約に沿った再利用可能なTypeScriptインターフェースを生成します。',
        ],
        outputLabel: '生成されたTypeScript型定義',
        outputCode:
          'export interface User {\n  id: number;\n  handle: string;\n  roles: string[];\n  verified: boolean;\n}\n\nexport interface RootObject {\n  user: User;\n}',
        productionTip:
          '生成した型をAPI DTOに取り込み、ZodやJSON Schemaでの実行時検証と併用して境界エラーを早期検出してください。',
        blogSlug: 'why-typescript-interfaces-matter',
        blogLabel: 'TypeScriptインターフェースの重要性',
      },
      {
        id: 'case-jwt',
        tabLabel: '02. JWT期限とクレームのローカル検証',
        domain: '認証基盤 · RFC 7519',
        toolId: 'jwt-decoder',
        toolLabel: 'JWTデコーダー',
        symptom:
          '発行直後のBearerトークンにもかかわらずAPIゲートウェイが401 Unauthorizedを返します。',
        rootCause:
          '`exp`/`nbf`の秒・ミリ秒単位の取り違え、サーバー時刻のズレ、または`aud`/`iss`クレーム不一致が多発します。',
        inputLabel: '入力例（Header.Payload.Signature）',
        inputCode:
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.\neyJzdWIiOiJ1c3JfOTAxIiwicm9sZSI6ImVkaXRvciIsImV4cCI6MTc5NjAwMDAwMH0.\n<HMAC-SHA256-signature>',
        processSteps: [
          'ドット区切りで3要素を分割する処理をブラウザRAM内のみで完結させます。',
          'TextDecoder経由のBase64URL復号でHeaderとPayload JSONを展開します。',
          '`exp`/`iat`のPOSIX秒をUTC・ローカル時刻へ変換して期限を比較します。',
        ],
        outputLabel: '検証結果',
        outputCode:
          'Header:  { "alg": "HS256", "typ": "JWT" }\nPayload: { "sub": "usr_901", "role": "editor", "exp": 1796000000 }\nExpiry:  2026-11-30T21:46:40Z (サーバーUTC < exp で有効)',
        productionTip:
          'ブラウザ展開はデバッグ確認専用です。本番認可では必ずサーバー側で署名検証と`alg !== "none"`判定を行ってください。',
        blogSlug: 'jwt-security-principles',
        blogLabel: 'JWTセキュリティアーキテクチャ',
      },
      {
        id: 'case-rag',
        tabLabel: '03. RAGドキュメントのトークン分割設計',
        domain: 'AI開発 · RAGパイプライン',
        toolId: 'chunking-simulator',
        toolLabel: 'RAGチャンクシミュレーター',
        symptom:
          'ベクトル検索で重要な文脈がチャンク境界で途切れ、LLM回答の正確性が低下します。',
        rootCause:
          '固定文字数での機械的な分割では段落境界が無視され、日本語テキストは1文字あたりのBPEトークン消費も大きいためです。',
        inputLabel: '入力例（技術ポリシー文書）',
        inputCode:
          '第1章：Web Cryptoのブラウザローカル実行により秘密鍵は端末外に出ません。\n\n第2章：再帰スプリッターは文の途切れを防ぐため段落区切りを優先します。',
        processSteps: [
          'モデル別BPEトークナイザーで日本語テキストの実消費トークン密度を計算します。',
          '`\\n\\n`・`\\n`・`。`の順で意味単位を保ったまま再帰分割します。',
          '隣接チャンク間に15%の重複（Overlap）を設定し検索時の文脈欠落を防ぎます。',
        ],
        outputLabel: '分割プラン出力',
        outputCode:
          'Chunk #1 (tokens: 27, overlap: 0) -> 第1章 Web Cryptoローカル原則\nChunk #2 (tokens: 32, overlap: 5) -> 重複文脈 + 第2章 再帰分割ルール',
        productionTip:
          '日本語文書のインデックス作成前は、トークン計算機で実消費トークンを確認してからチャンクサイズを決定してください。',
        blogSlug: 'rag-chunking-strategies-and-overlap',
        blogLabel: 'RAGチャンク分割とオーバーラップ設計',
      },
      {
        id: 'case-redos',
        tabLabel: '04. ReDoS正規表現フリーズの診断',
        domain: '可用性 · ECMA-262 NFA',
        toolId: 'regex-tester',
        toolLabel: '正規表現テスター',
        symptom:
          '不正な文字列を含む長い入力を受け取るとNode.jsサーバーやブラウザタブが数秒間停止します。',
        rootCause:
          '`^([a-z0-9]+)+$`のような入れ子量指定子が一致失敗時にNFAエンジンで指数的バックトラッキングを引き起こすためです。',
        inputLabel: '脆弱なパターンと再現入力例',
        inputCode:
          'Vulnerable: ^([a-z0-9]+)+$\nTest Input: "aaaaaaaaaaaaaaaaaaaaaaaaaaaa!"',
        processSteps: [
          '正規表現テスター上で対象パターンと失敗文字列を再現検証します。',
          '重複する入れ子量指定子を単一の明示的文字クラスへ統合します。',
          '先頭・末尾アンカーと入力文字数上限を組み合わせて線形時間評価を確認します。',
        ],
        outputLabel: '線形時間安全パターン',
        outputCode:
          'Safe Pattern: ^[a-z0-9]+$\nResult:       O(n) 線形時間評価 — 指数遅延なし',
        productionTip:
          '正規表現の実行前に必ず最大入力長をチェックし、一致しない異常系テストケースも同時に検証してください。',
        blogSlug: 'regex-performance-backtracking',
        blogLabel: '破滅的バックトラッキングの回避',
      },
    ],
    governancePillars: [
      {
        number: '01',
        title: '監査済みのブラウザメモリ完結処理',
        description:
          '2026年12月12日に全28ツールを監査し、ユーザー入力データを対象としたfetch・XHR・WebSocket送信が存在しないことを確認しています。',
        highlights: [
          'Web Crypto・RegExp・HTML5 Canvas・Web WorkerがローカルRAMのみで稼働',
          '生成パスワードや機密入力値はCookie・localStorageに非保存',
          '例外明記：QRコードの任意外部ロゴURLのみブラウザが直接画像を取得',
        ],
      },
      {
        number: '02',
        title: '保存データ・広告・解析の透明な開示',
        description:
          '登録・課金なしで無料提供しており、ページ全体で利用する広告・解析スクリプトはツール入力欄と明確に分離されています。',
        highlights: [
          'localStorageにはテーマ・お気に入り・端末内利用回数・Cookie確認状態のみ保存',
          '広告配信：Google AdSense（ca-pub-6665469928782647）・Kakao AdFit',
          'アクセス解析：Google Analytics 4・Microsoft Clarity・Naver Analytics',
        ],
      },
      {
        number: '03',
        title: '継続的検証と既知制約の公開体制',
        description:
          'ZezeLabが運営し、全28ツールの最終動作確認日・技術文書確認日・既知のブラウザ制約とバグ修正履歴を公開しています。',
        highlights: [
          '全28ツール・18本の技術記事を2026-12-13基準でレビュー完了',
          '修正済み不具合や仕様上の制約を/changelog/にて継続記録',
          '公式連絡先：support@zezelab.xyz',
        ],
      },
    ],
  },
};
