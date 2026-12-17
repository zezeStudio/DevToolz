export type BlogLang = 'en' | 'ko' | 'ja';

export type BlogCategoryId =
  | 'data-json'
  | 'web-security'
  | 'programming-dev'
  | 'ai-engineering'
  | 'troubleshooting';

export interface BlogCategoryMeta {
  id: BlogCategoryId;
  code: string;
  title: Record<BlogLang, string>;
  shortName: Record<BlogLang, string>;
  topics: Record<BlogLang, string>;
  description: Record<BlogLang, string>;
}

export const BLOG_CATEGORIES: BlogCategoryMeta[] = [
  {
    id: 'data-json',
    code: '01',
    title: {
      en: '01. Data Processing & JSON',
      ko: '01. 데이터 처리 및 JSON',
      ja: '01. データ処理とJSON',
    },
    shortName: {
      en: 'Data Processing & JSON',
      ko: '데이터 처리 및 JSON',
      ja: 'データ処理とJSON',
    },
    topics: {
      en: 'JSON Structure · Schema Validation · Data Transformation · API Payload Analysis',
      ko: 'JSON 구조 · Schema Validation · 데이터 변환 · API 응답 분석',
      ja: 'JSON構造 · Schema Validation · データ変換 · APIレスポンス分析',
    },
    description: {
      en: 'Deterministic data parsing, streaming NDJSON pipelines, binary-safe Base64URL encoding, and RFC 9562 identifier modeling for APIs and databases.',
      ko: 'API 페이로드 파싱, JSON Schema 검증, UTF-8 안전 인코딩 변환, 그리고 B-Tree 인덱스를 고려한 식별자 데이터 모델링을 다룹니다.',
      ja: 'APIペイロード解析、JSON Schema検証、UTF-8安全なデータ変換、およびDB性能を見据えた識別子設計を体系的に解説します。',
    },
  },
  {
    id: 'web-security',
    code: '02',
    title: {
      en: '02. Web Security & Cryptography',
      ko: '02. 웹 보안 및 암호학',
      ja: '02. Webセキュリティと暗号技術',
    },
    shortName: {
      en: 'Web Security & Crypto',
      ko: '웹 보안 및 암호학',
      ja: 'Webセキュリティと暗号技術',
    },
    topics: {
      en: 'JWT · Hash · Cryptographic RNG · Password Security · Token Vulnerabilities',
      ko: 'JWT · Hash · 암호학적 난수 · 비밀번호 보안 · 토큰 취약점',
      ja: 'JWT · ハッシュ · 暗号論的乱数 · パスワード強度 · トークン脆弱性',
    },
    description: {
      en: 'Browser and server cryptographic guarantees covering JWS signature verification, rejection-sampled CSPRNGs, SubtleCrypto SHA-256 digests, and zero-upload memory isolation.',
      ko: 'JWT 서명 검증과 알고리즘 혼동 차단, 기각 샘플링 기반 CSPRNG 난수 생성, Web Crypto SHA-256 해싱 및 클라이언트 메모리 격리 원칙을 다룹니다.',
      ja: 'JWT署名検証とアルゴリズム混同対策、棄却サンプリングCSPRNG、SubtleCrypto SHA-256ハッシュ、ゼロ送信アーキテクチャを解説。',
    },
  },
  {
    id: 'programming-dev',
    code: '03',
    title: {
      en: '03. Programming & Development',
      ko: '03. 프로그래밍 및 개발',
      ja: '03. プログラミング・開発実践',
    },
    shortName: {
      en: 'Programming & Dev',
      ko: '프로그래밍 및 개발',
      ja: 'プログラミング・開発実践',
    },
    topics: {
      en: 'TypeScript · Regular Expressions · Code Optimization · Debugging & Algorithms',
      ko: 'TypeScript · 정규표현식 · 코드 최적화 · 디버깅 및 알고리즘',
      ja: 'TypeScript · 正規表現 · コード最適化 · デバッグ・アルゴリズム',
    },
    description: {
      en: 'Type-safe interface contracts, Unicode regex engines, Myers O(ND) diff internals, main-thread INP task yielding, and Reed-Solomon algebraic error correction.',
      ko: 'TypeScript 계약 설계, 유니코드 정규표현식 엔진, Myers Diff 알고리즘, 메인 스레드 응답성 최적화 및 QR 오류 정정 구현을 다룹니다.',
      ja: 'TypeScript型契約設計、Unicode正規表現、Myers Diffアルゴリズム、INP改善のタスク分割、誤り訂正符号の実装まで網羅します。',
    },
  },
  {
    id: 'ai-engineering',
    code: '04',
    title: {
      en: '04. AI Engineering',
      ko: '04. AI 엔지니어링',
      ja: '04. AIエンジニアリング',
    },
    shortName: {
      en: 'AI Engineering',
      ko: 'AI 엔지니어링',
      ja: 'AIエンジニアリング',
    },
    topics: {
      en: 'Prompt Engineering · Tokenization · RAG · Function Calling',
      ko: 'Prompt Engineering · Tokenization · RAG · Function Calling',
      ja: 'Prompt Engineering · Tokenization · RAG · Function Calling',
    },
    description: {
      en: 'Production LLM architectures covering XML prompt boundaries, BPE CJK tokenization budgets, overlap-aware RAG document chunking, and strict tool schema validation.',
      ko: 'XML 가드레일 프롬프트 설계, BPE 토크나이저와 한·일 토큰 비용 계산, RAG 청킹·오버랩 전략, Strict Function Calling 스키마 검증을 다룹니다.',
      ja: 'XMLガードレール設計、BPEトークン予算管理（CJK倍率対策）、RAGチャンク分割とオーバーラップ最適化、Strict Tool Schema検証を解説します。',
    },
  },
  {
    id: 'troubleshooting',
    code: '05',
    title: {
      en: '05. Production Troubleshooting',
      ko: '05. 실무 문제 해결',
      ja: '05. 実務トラブルシューティング',
    },
    shortName: {
      en: 'Troubleshooting',
      ko: '실무 문제 해결',
      ja: '実務トラブルシューティング',
    },
    topics: {
      en: 'Real Error Scenarios · Root Cause Analysis · Minimal Reproduction · Resolution Steps',
      ko: '실제 오류 상황 · 원인 분석 · 재현 방법 · 해결 과정',
      ja: '実際の障害事例 · 原因分析 · 再現手順 · 解決プロセス',
    },
    description: {
      en: 'Postmortem-style incident breakdowns featuring exact symptoms, root-cause internals, minimal runnable reproductions, and verified remediation patches.',
      ko: '실제 운영 장애에서 발생한 정규식 ReDoS 지연, 유닉스 타임스탬프 단위·Y2K38 버그, UTF-8·URL 이중 인코딩·64비트 ID 손실의 원인과 해결 과정을 다룹니다.',
      ja: '正規表現ReDoS遅延、Unix時刻桁数・2038年問題、UTF-8・二重URLエンコード・64bit ID精度落ちなどの実障害を再現コード付きで解明します。',
    },
  },
];

export const BLOG_CATEGORY_MAP: Record<BlogCategoryId, BlogCategoryMeta> = BLOG_CATEGORIES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<BlogCategoryId, BlogCategoryMeta>
);
