export type BlogLang = 'en' | 'ko' | 'ja';

export interface BlogArticleMeta {
  id: string;
  date: string;
  readTime: Record<BlogLang, string>;
  category: Record<BlogLang, string>;
  title: Record<BlogLang, string>;
  excerpt: Record<BlogLang, string>;
  relatedTools: Array<{
    id: string;
    name: Record<BlogLang, string>;
  }>;
}

export const blogArticlesMeta: BlogArticleMeta[] = [
  {
    id: 'why-typescript-interfaces-matter',
    date: '2026-05-20',
    readTime: { en: '6 min read', ko: '6분 소요', ja: '6分で読めます' },
    category: { en: 'TypeScript & Contracts', ko: 'TypeScript & 타입 설계', ja: 'TypeScript設計' },
    title: {
      en: 'Why TypeScript Interfaces Matter in Modern Web Development',
      ko: '현대 웹 개발에서 TypeScript 인터페이스가 중요한 이유',
      ja: '現代のWeb開発でTypeScriptインターフェースが重要な理由',
    },
    excerpt: {
      en: 'Explore why strict typing and TypeScript interfaces prevent runtime errors and streamline frontend-backend contract-driven development.',
      ko: '컴파일 타임 타입 검사와 인터페이스를 통해 런타임 에러를 방지하고 프론트엔드-백엔드 간 계약 기반 개발을 구축하는 방법을 알아봅니다.',
      ja: '厳格な型定義とTypeScriptインターフェースが実行時エラーを防ぎ、契約駆動開発を実現する理由を解説します。',
    },
    relatedTools: [
      { id: 'json-to-ts', name: { en: 'JSON to TS Converter', ko: 'JSON → TS 변환기', ja: 'JSON→TS変換ツール' } },
      { id: 'json-schema-generator', name: { en: 'JSON Schema Generator', ko: 'JSON 스키마 생성기', ja: 'JSONスキーマ生成ツール' } },
    ],
  },
  {
    id: 'regex-mastery-for-developers',
    date: '2026-05-18',
    readTime: { en: '8 min read', ko: '8분 소요', ja: '8分で読めます' },
    category: { en: 'Text & Pattern Matching', ko: '텍스트 및 패턴 매칭', ja: 'テキスト処理・正規表現' },
    title: {
      en: 'Regular Expressions Mastery for Developers',
      ko: '개발자를 위한 정규 표현식 완벽 가이드',
      ja: '開発者のための正規表現マスターガイド',
    },
    excerpt: {
      en: 'Master regular expressions syntax, capture groups, and learn how to prevent catastrophic backtracking in production environments.',
      ko: '정규 표현식 문법, 캡처 그룹, 그리고 실무 서비스에서 성능을 저하시키는 Catastrophic Backtracking 방지 기법을 배웁니다.',
      ja: '正規表現の構文、キャプチャグループ、そして破滅的バックトラッキングを防ぐ実践的手法を学びます。',
    },
    relatedTools: [
      { id: 'regex-tester', name: { en: 'Regex Tester', ko: '정규표현식 테스터', ja: '正規表現テスター' } },
      { id: 'text-analyzer', name: { en: 'Text Analyzer', ko: '텍스트 분석기', ja: 'テキスト解析ツール' } },
    ],
  },
  {
    id: 'secure-password-generation',
    date: '2026-05-15',
    readTime: { en: '7 min read', ko: '7분 소요', ja: '7分で読めます' },
    category: { en: 'Web Security & Crypto', ko: '웹 보안 및 암호학', ja: 'Webセキュリティ' },
    title: {
      en: 'Cryptographic Entropy and Secure Password Generation',
      ko: '암호학적 엔트로피와 안전한 비밀번호 생성 원리',
      ja: '暗号論的エントロピーと安全なパスワード生成原理',
    },
    excerpt: {
      en: 'Understand password entropy calculations and why browser Web Crypto API CSPRNG is essential for secure credential generation.',
      ko: '비밀번호 엔트로피의 수학적 계산법과 왜 Math.random() 대신 Web Crypto API CSPRNG를 사용해야 하는지 살펴봅니다.',
      ja: 'パスワードエントロピーの計算方法と、安全な認証情報生成にWeb Crypto APIが不可欠な理由を解説します。',
    },
    relatedTools: [
      { id: 'password-generator', name: { en: 'Password Generator', ko: '비밀번호 생성기', ja: 'パスワード生成ツール' } },
      { id: 'hash-generator', name: { en: 'Hash Generator', ko: '해시 생성기', ja: 'ハッシュ生成ツール' } },
    ],
  },
  {
    id: 'jwt-security-principles',
    date: '2026-05-14',
    readTime: { en: '8 min read', ko: '8분 소요', ja: '8分で読めます' },
    category: { en: 'Authentication & API', ko: '인증 및 API 보안', ja: '認証・APIセキュリティ' },
    title: {
      en: 'JSON Web Token (JWT) Security Architecture & Best Practices',
      ko: 'JSON Web Token (JWT) 보안 아키텍처 및 실무 가이드',
      ja: 'JSON Web Token (JWT) セキュリティアーキテクチャと実践',
    },
    excerpt: {
      en: 'Learn how JWT claims, expiry verification, and digital signatures protect stateless APIs against unauthorized tampering.',
      ko: 'JWT 클레임 구조, 만료 시간(exp) 검증, 디지털 서명의 원리와 무상태 인증 시스템에서의 보안 주의사항을 점검합니다.',
      ja: 'JWTクレーム構造、有効期限検証、デジタル署名の仕組みとセキュリティ上の注意点を解説します。',
    },
    relatedTools: [
      { id: 'jwt-decoder', name: { en: 'JWT Decoder', ko: 'JWT 디코더', ja: 'JWTデコーダー' } },
      { id: 'base64-converter', name: { en: 'Base64 Converter', ko: 'Base64 변환기', ja: 'Base64変換ツール' } },
    ],
  },
  {
    id: 'understanding-base64',
    date: '2026-05-12',
    readTime: { en: '5 min read', ko: '5분 소요', ja: '5分で読めます' },
    category: { en: 'Data Encoding', ko: '데이터 인코딩', ja: 'データエンコーディング' },
    title: {
      en: 'Deep Dive into Base64 & Base64URL Encoding',
      ko: 'Base64 및 Base64URL 인코딩 원리 심층 분석',
      ja: 'Base64およびBase64URLエンコードの徹底解剖',
    },
    excerpt: {
      en: 'Discover how binary data is converted to 6-bit ASCII characters and why URL-safe Base64URL is required for web tokens.',
      ko: '바이너리 데이터를 6비트 ASCII 문자로 변환하는 원리와 웹 토큰 전송에 안전한 Base64URL 규격을 분석합니다.',
      ja: 'バイナリデータを6ビットASCII文字に変換する仕組みと、URLセーフなBase64URLの必要性を解説します。',
    },
    relatedTools: [
      { id: 'base64-converter', name: { en: 'Base64 Converter', ko: 'Base64 변환기', ja: 'Base64変換ツール' } },
      { id: 'url-encoder', name: { en: 'URL Encoder', ko: 'URL 인코더', ja: 'URLエンコーダー' } },
    ],
  },
  {
    id: 'webassembly-and-local-processing',
    date: '2026-05-10',
    readTime: { en: '6 min read', ko: '6분 소요', ja: '6分で読めます' },
    category: { en: 'Browser Architecture', ko: '브라우저 아키텍처', ja: 'ブラウザアーキテクチャ' },
    title: {
      en: 'The Future of Browser Compute: WebAssembly and Privacy',
      ko: '브라우저 연산의 미래: WebAssembly와 클라이언트 로컬 처리',
      ja: 'ブラウザ計算の未来：WebAssemblyとクライアント処理',
    },
    excerpt: {
      en: 'How modern WebAssembly enables high-performance local processing without transmitting sensitive user data to cloud servers.',
      ko: '클라이언트 사이드 연산과 WebAssembly를 활용해 민감한 데이터를 서버로 전송하지 않고 브라우저에서 안전하게 처리하는 구조를 소개합니다.',
      ja: '機密データをクラウドに送信せず、ブラウザ内で高速に安全処理するWebAssemblyとローカル実行の利点を考察します。',
    },
    relatedTools: [
      { id: 'image-compressor', name: { en: 'Image Compressor', ko: '이미지 압축기', ja: '画像圧縮ツール' } },
      { id: 'hash-generator', name: { en: 'Hash Generator', ko: '해시 생성기', ja: 'ハッシュ生成ツール' } },
    ],
  },
  {
    id: 'json-parsing-strategies',
    date: '2026-05-08',
    readTime: { en: '6 min read', ko: '6분 소요', ja: '6分で読めます' },
    category: { en: 'Data Engineering', ko: '데이터 엔지니어링', ja: 'データエンジニアリング' },
    title: {
      en: 'Resilient JSON Parsing & Schema Validation Strategies',
      ko: '안전한 대용량 JSON 파싱 및 스키마 검증 전략',
      ja: '堅牢なJSONパースとスキーマ検証戦略',
    },
    excerpt: {
      en: 'Techniques for handling malformed JSON, non-blocking worker parsing, and enforcing strict JSON Schema validation.',
      ko: '깨진 JSON 복구 기법, Web Worker 기반 비동기 파싱, 그리고 엄격한 JSON Schema 검증 전략을 공유합니다.',
      ja: '不正なJSONの修復、メインスレッドを止めない非同期パース、JSON Schemaによる厳格な検証法を解説します。',
    },
    relatedTools: [
      { id: 'json-formatter', name: { en: 'JSON Formatter', ko: 'JSON 포매터', ja: 'JSONフォーマッター' } },
      { id: 'json-schema-generator', name: { en: 'JSON Schema Generator', ko: 'JSON 스키마 생성기', ja: 'JSONスキーマ生成ツール' } },
    ],
  },
  {
    id: 'prompt-engineering-best-practices',
    date: '2026-05-05',
    readTime: { en: '9 min read', ko: '9분 소요', ja: '9分で読めます' },
    category: { en: 'AI & LLM Engineering', ko: 'AI & LLM 엔지니어링', ja: 'AI・LLMエンジニアリング' },
    title: {
      en: 'System Prompt Engineering Best Practices for Production AI',
      ko: '실무 AI 에이전트를 위한 시스템 프롬프트 엔지니어링',
      ja: '実務AIエージェントのためのシステムプロンプトエンジニアリング',
    },
    excerpt: {
      en: 'Structural patterns, few-shot conditioning, and guardrail constraints for building deterministic LLM applications.',
      ko: '일관된 LLM 출력을 얻기 위한 구조화된 프롬프트 작성법, 퓨샷(Few-Shot) 학습, XML 가드레일 설계법을 정리합니다.',
      ja: '安定したLLM出力を得るための構造化プロンプト設計、Few-Shot設定、XMLガードレールの活用法を解説します。',
    },
    relatedTools: [
      { id: 'system-prompt', name: { en: 'System Prompt Generator', ko: '시스템 프롬프트 생성기', ja: 'システムプロンプト生成' } },
      { id: 'xml-guardrail-generator', name: { en: 'XML Guardrail Generator', ko: 'XML 가드레일 생성기', ja: 'XMLガードレール生成' } },
    ],
  },
  {
    id: 'uuid-version-differences',
    date: '2026-05-03',
    readTime: { en: '5 min read', ko: '5분 소요', ja: '5分で読めます' },
    category: { en: 'Database & Identifiers', ko: '데이터베이스 & 식별자', ja: 'データベース設計' },
    title: {
      en: 'Understanding UUID Versions: v1, v4, v7 and Database Performance',
      ko: 'UUID 버전별 차이점 비교: v1, v4, v7과 데이터베이스 인덱스 성능',
      ja: 'UUIDバージョンの違い：v1, v4, v7とDBインデックス性能',
    },
    excerpt: {
      en: 'Compare random UUID v4 with timestamp-ordered UUID v7 to optimize B-tree database indexing and eliminate page splits.',
      ko: '완전 무작위 UUID v4와 시간 순서가 보장되는 UUID v7의 차이점을 분석하고 데이터베이스 B-tree 인덱스 분할 문제를 방지하는 법을 알아봅니다.',
      ja: 'ランダムなUUID v4と時系列順のUUID v7を比較し、DBのB-treeインデックス断片化を防ぐ最適な選択肢を提示します。',
    },
    relatedTools: [
      { id: 'uuid-generator', name: { en: 'UUID Generator', ko: 'UUID 생성기', ja: 'UUID生成ツール' } },
      { id: 'unix-timestamp', name: { en: 'Unix Timestamp Converter', ko: 'Unix 타임스탬프 변환기', ja: 'Unixタイムスタンプ変換' } },
    ],
  },
  {
    id: 'diff-algorithms-explained',
    date: '2026-05-01',
    readTime: { en: '10 min read', ko: '10분 소요', ja: '10分で読めます' },
    category: { en: 'Algorithms & Tooling', ko: '알고리즘 & 개발 도구', ja: 'アルゴリズム解説' },
    title: {
      en: 'How Diff Algorithms Work: Myers Algorithm and Code Comparison',
      ko: '텍스트 Diff 알고리즘의 동작 원리와 코드 비교 분석',
      ja: '差分比較（Diff）アルゴリズムの仕組みとコード比較',
    },
    excerpt: {
      en: 'An explanation of the Myers diff algorithm behind Git and code comparison tools, finding the Shortest Edit Script.',
      ko: 'Git과 텍스트 비교 도구의 핵심인 마이어스(Myers) Diff 알고리즘과 최단 편집 스크립트(SES) 계산 원리를 쉽게 설명합니다.',
      ja: 'Gitやコード比較ツールの根幹にあるMyers差分アルゴリズムと最短編集シーケンスの導出方法を解説します。',
    },
    relatedTools: [
      { id: 'diff-checker', name: { en: 'Diff Checker', ko: '텍스트 비교기', ja: '差分比較ツール' } },
      { id: 'markdown-editor', name: { en: 'Markdown Editor', ko: '마크다운 에디터', ja: 'Markdownエディター' } },
    ],
  },
  {
    id: 'optimizing-web-apps',
    date: '2026-04-28',
    readTime: { en: '7 min read', ko: '7분 소요', ja: '7分で読めます' },
    category: { en: 'Frontend Performance', ko: '프론트엔드 성능', ja: 'フロントエンド最適化' },
    title: {
      en: 'Modern Front-End Web Application Performance Optimization',
      ko: '프론트엔드 웹 성능 최적화: 메모이제이션과 비동기 렌더링',
      ja: 'モダンフロントエンドWebアプリのパフォーマンス最適化',
    },
    excerpt: {
      en: 'Actionable strategies for reducing bundle sizes, memoizing heavy calculations, and optimizing Core Web Vitals.',
      ko: '번들 사이즈 경량화, 비용 높은 연산의 메모이제이션, Web Worker 오프로딩을 통한 코어 웹 바이탈 최적화 기법을 제시합니다.',
      ja: 'バンドルサイズの削減、重い計算のメモ化、Web Worker活用によるCore Web Vitals最適化の実践手法を紹介します。',
    },
    relatedTools: [
      { id: 'image-compressor', name: { en: 'Image Compressor', ko: '이미지 압축기', ja: '画像圧縮ツール' } },
      { id: 'json-formatter', name: { en: 'JSON Formatter', ko: 'JSON 포매터', ja: 'JSONフォーマッター' } },
    ],
  },
  {
    id: 'regex-performance-backtracking',
    date: '2026-04-22',
    readTime: { en: '6 min read', ko: '6분 소요', ja: '6分で読めます' },
    category: { en: 'Security & Performance', ko: '보안 및 성능', ja: 'セキュリティ・性能' },
    title: {
      en: 'Avoiding Catastrophic Backtracking in Regular Expressions',
      ko: '정규식 파국적 되돌아보기(Catastrophic Backtracking) 방지',
      ja: '正規表現の破滅的バックトラッキング回避法',
    },
    excerpt: {
      en: 'Diagnose ReDoS vulnerabilities and learn how simplifying quantifiers eliminates exponential stalls in regex engines.',
      ko: 'ReDoS 취약점을 진단하고, 중첩 수량자를 제거해 정규식 엔진의 기하급수적 지연을 차단하는 실전 기법을 다룹니다.',
      ja: 'ReDoS脆弱性の原因を特定し、ネストした量指定子を整理して正規表現エンジンのフリーズを防ぐ実践手法を学びます。',
    },
    relatedTools: [
      { id: 'regex-tester', name: { en: 'Regex Tester', ko: '정규표현식 테스터', ja: '正規表現テスター' } },
    ],
  },
  {
    id: 'understanding-unix-epoch',
    date: '2026-04-18',
    readTime: { en: '5 min read', ko: '5분 소요', ja: '5分で読めます' },
    category: { en: 'Systems & Time', ko: '시스템 & 시간 처리', ja: 'システム設計' },
    title: {
      en: 'The Unix Timestamp: 1970 Epoch and Year 2038 Problem',
      ko: '유닉스 타임스탬프의 원리와 2038년 문제 대비',
      ja: 'Unixタイムスタンプの仕組みと2038年問題への対策',
    },
    excerpt: {
      en: 'Learn how POSIX time works, millisecond vs second precision bugs, and why 32-bit timestamp systems must migrate before 2038.',
      ko: '1970년 1월 1일 기준 POSIX 시간 표현법, 초/밀리초 혼동 버그, 그리고 32비트 정수 오버플로우로 인한 2038년 문제 해법을 분석합니다.',
      ja: '1970年基準のPOSIX時間、秒・ミリ秒の単位ミス、そして32ビット整数のオーバーフローによる2038年問題の対策を解説します。',
    },
    relatedTools: [
      { id: 'unix-timestamp', name: { en: 'Unix Timestamp Converter', ko: 'Unix 타임스탬프 변환기', ja: 'Unixタイムスタンプ変換' } },
    ],
  },
  {
    id: 'the-math-behind-qr-codes',
    date: '2026-04-12',
    readTime: { en: '8 min read', ko: '8분 소요', ja: '8分で読めます' },
    category: { en: 'Error Correction & Design', ko: '오류 정정 & 설계', ja: '誤り訂正・構造解析' },
    title: {
      en: 'The Mathematics and Reed-Solomon Error Correction of QR Codes',
      ko: 'QR 코드의 수학적 원리와 리드-솔로몬 오류 정정',
      ja: 'QRコードの数学的原理とリード・ソロモン誤り訂正',
    },
    excerpt: {
      en: 'Explore error correction levels (L/M/Q/H), finder patterns, and Reed-Solomon codewords that allow QR codes to decode even when damaged.',
      ko: '오류 복원 등급(L/M/Q/H), 파인더 패턴, 리드-솔로몬 오류 정정 코드가 훼손된 QR 코드를 복원하는 원리를 설명합니다.',
      ja: '誤り訂正レベル（L/M/Q/H）、ファインダーパターン、リード・ソロモン符号によって欠損したQRコードが復元される仕組みを解剖します。',
    },
    relatedTools: [
      { id: 'qr-code', name: { en: 'QR Code Generator', ko: 'QR 코드 생성기', ja: 'QRコード生成ツール' } },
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
