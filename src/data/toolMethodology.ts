import type { CanonicalToolCategory } from './siteRegistry';

export type MethodologyLang = 'en' | 'ko' | 'ja';

export interface LocalizedField {
  en: string;
  ko: string;
  ja: string;
}

export interface VerificationLayer {
  id: string;
  index: string;
  title: LocalizedField;
  summary: LocalizedField;
  checks: {
    en: string[];
    ko: string[];
    ja: string[];
  };
}

export interface CategoryVerificationProtocol {
  category: CanonicalToolCategory;
  title: LocalizedField;
  standards: string;
  runtimeApis: string;
  protocolSummary: LocalizedField;
  edgeCasesChecked: LocalizedField;
}

export interface ToolVerificationEntry {
  id: string;
  category: CanonicalToolCategory;
  name: LocalizedField;
  standardSpec: string;
  verificationMethod: LocalizedField;
  testVector: string;
  networkBoundary: LocalizedField;
  lastVerified: string;
}

export const METHODOLOGY_AUDIT_DATE = '2026-12-13';

export const verificationLayers: VerificationLayer[] = [
  {
    id: 'spec-vectors',
    index: '01',
    title: {
      en: 'Specification Compliance & Deterministic Test Vectors',
      ko: '국제 표준 규격 대조 및 결정론적 테스트 벡터 검증',
      ja: '国際標準仕様への準拠および決定的テストベクター検証',
    },
    summary: {
      en: 'Every parser, encoder, tokenizer, and schema generator is validated against official IETF RFCs, W3C APIs, ECMA-262 grammar, or published tokenizer tables using fixed boundary inputs.',
      ko: '모든 파서, 인코더, 토크나이저, 스키마 생성기는 고정된 경계 입력값을 이용해 공식 IETF RFC, W3C API, ECMA-262 문법 및 토크나이저 테이블과 대조 검증합니다.',
      ja: 'すべてのパーサー、エンコーダー、トークナイザー、スキーマ生成器は、固定の境界入力を用いて公式IETF RFC・W3C API・ECMA-262仕様と照合検証しています。',
    },
    checks: {
      en: [
        'Round-trip identity tests (UTF-8 Base64, Percent-Encoding, JSON <-> YAML/CSV, RGB <-> HEX/HSL)',
        'RFC boundary checks (UUID v4 version/variant nibble bits, JWT Base64URL without padding, epoch ms threshold)',
        'Invalid-input failure handling (unclosed braces, broken % sequences, division-by-zero guards)',
      ],
      ko: [
        '왕복 변환 무결성 점검 (UTF-8 Base64, URL 퍼센트 인코딩, JSON <-> YAML/CSV, RGB <-> HEX/HSL)',
        'RFC 비트·임계치 규격 확인 (UUID v4 버전/변형 니블, JWT 패딩 생략 Base64URL, 타임스탬프 ms 판별 기준)',
        '오류 입력 안전성 확인 (괄호 불일치, 깨진 % 시퀀스, 스크롤 0 나누기 예외 방어)',
      ],
      ja: [
        '往復変換の一貫性検証（UTF-8 Base64、パーセントエンコーディング、JSON↔YAML/CSV、色空間変換）',
        'RFCビット・閾値仕様チェック（UUID v4バージョンビット、JWT Base64URL無パディング、ms判定閾値）',
        '異常入力時の安全停止確認（括弧不一致、不正%列、スクロールゼロ除算ガード）',
      ],
    },
  },
  {
    id: 'network-storage',
    index: '02',
    title: {
      en: 'Zero-Upload Network & LocalStorage Boundary Audit',
      ko: '서버 미전송 네트워크 경계 및 localStorage 저장 범위 감사',
      ja: 'サーバー非送信ネットワーク境界およびlocalStorage利用監査',
    },
    summary: {
      en: 'Source code and runtime requests are audited to verify that tool payloads stay in browser RAM and never trigger fetch, XMLHttpRequest, WebSocket, or cookie writes.',
      ko: '도구 소스 코드와 런타임 요청을 점검하여 입력 데이터가 브라우저 RAM에만 머물고 fetch, XMLHttpRequest, WebSocket, 쿠키 기록을 유발하지 않는지 검증합니다.',
      ja: 'ソースコードと実行時通信を監査し、ツール入力データがブラウザRAM内に留まり、fetch・XHR・WebSocket・Cookie書き込みを行わないことを確認しています。',
    },
    checks: {
      en: [
        'Verified 0 KB outbound payload transmission across all 28 interactive tool editors',
        'Audited exact localStorage keys: devtoolz-theme, devtoolz-favorites, devtoolz-tool-usage, devtoolz-cookie-consent',
        'Explicit exception disclosure: optional QR Logo URL draws directly from the external image host in browser',
      ],
      ko: [
        '28개 모든 도구 입력창에서 외부 서버로의 입력 페이로드 전송량 0 KB 확인',
        '실제 사용 localStorage 키 전수 검증: devtoolz-theme, devtoolz-favorites, devtoolz-tool-usage, devtoolz-cookie-consent',
        '예외 사항 명시 공개: QR 생성기 선택 항목인 로고 URL 입력 시 브라우저가 외부 이미지 호스트에 직접 요청',
      ],
      ja: [
        '全28ツールの入力欄において外部サーバーへのデータ送信量 0 KB を確認',
        '使用localStorageキーを特定：devtoolz-theme, devtoolz-favorites, devtoolz-tool-usage, devtoolz-cookie-consent',
        '例外事項の明記：QR生成のオプション「ロゴURL」指定時のみ、ブラウザが指定ホストへ直接画像を取得',
      ],
    },
  },
  {
    id: 'security-perf',
    index: '03',
    title: {
      en: 'Cryptographic Entropy, XSS Escaping & Main-Thread Safeguards',
      ko: '암호학적 난수, XSS 이스케이프 및 메인 스레드 보호 장치 검증',
      ja: '暗号学的エントロピー・XSSエスケープ・メインスレッド保護の検証',
    },
    summary: {
      en: 'Security-sensitive and heavy-computation utilities enforce CSPRNG rejection sampling, HTML escaping before preview injection, and bounded worker/match execution.',
      ko: '보안 및 고부하 도구는 CSPRNG 기각 샘플링, 미리보기 HTML 이스케이프, Web Worker 분리 및 매칭 횟수 상한 등 안전 가드를 검증합니다.',
      ja: 'セキュリティや高負荷計算を扱うツールでは、CSPRNG棄却サンプリング、プレビュー時のHTMLエスケープ、Worker分離・処理上限を検証しています。',
    },
    checks: {
      en: [
        'Web Crypto CSPRNG (window.crypto.getRandomValues) with modulo-bias rejection in Password Generator',
        'Raw HTML entity escaping inside Markdown Editor preview to block injected script execution',
        'Dedicated Web Worker offloading for JSON Formatter and 2,000-match cap in Regex Tester',
      ],
      ko: [
        '비밀번호 생성기의 Web Crypto CSPRNG 및 모듈로 편향 제거(rejection sampling) 적용 여부 검증',
        '마크다운 에디터 미리보기의 원시 HTML 엔티티 이스케이프를 통한 XSS 실행 차단 확인',
        'JSON 포매터 전용 Web Worker 분리 및 정규표현식 테스터 2,000건 매칭 상한 방어 확인',
      ],
      ja: [
        'パスワード生成におけるWeb Crypto CSPRNGおよび剰余バイアス除去（棄却サンプリング）の検証',
        'Markdownプレビューでの生HTMLエスケープによるスクリプト注入防御の確認',
        'JSON整形のWeb Worker分離および正規表現テスターの2,000件一致上限ガードの検証',
      ],
    },
  },
  {
    id: 'build-parity',
    index: '04',
    title: {
      en: 'Build-Time Registry Parity & Headless Viewport Verification',
      ko: '빌드 타임 레지스트리 일치 검증 및 데스크톱·모바일 렌더링 점검',
      ja: 'ビルド時レジストリ整合チェックおよび実機ビューポート検証',
    },
    summary: {
      en: 'Every build executes automated consistency assertions across React routes, static HTML pre-rendering, XML sitemap, and 1440px/375px headless browser layouts.',
      ko: '빌드마다 React 라우트, 정적 HTML 프리렌더링, 사이트맵 간 1:1 일치성을 검증하고 1440px·375px 헤드리스 브라우저에서 레이아웃 오류를 점검합니다.',
      ja: 'ビルドごとにReactルート・静的HTML・サイトマップの1:1整合性を自動検証し、1440px/375pxのヘッドレスブラウザで表示崩れやエラーを点検します。',
    },
    checks: {
      en: [
        '1:1 registry guard across siteRegistry, App.tsx routes, Layout navigation, sitemap.xml, and dist static HTML',
        'Direct Node.js execution check on blog article code blocks against expected outputs',
        'Headless Puppeteer verification at 1440x900 desktop and 375x812 mobile for 0 console errors and 0 horizontal overflow',
      ],
      ko: [
        'siteRegistry · App.tsx · Layout · sitemap.xml · 정적 HTML 간 1:1 정합성 자동 검사',
        '기술 블로그 본문의 주요 JavaScript/TypeScript 예제 코드 직접 실행 및 출력값 검증',
        'Puppeteer 1440x900 및 375x812 뷰포트에서 콘솔 에러 0건 · 가로 넘침(overflow) 0건 확인',
      ],
      ja: [
        'siteRegistry・App.tsx・Layout・sitemap.xml・静的HTML間の1:1整合性自動チェック',
        '技術ブログ掲載のコードスニペットと実行出力例の実環境検証',
        'Puppeteer 1440x900および375x812環境でのコンソールエラー0件・横はみ出し0件確認',
      ],
    },
  },
];

export const categoryProtocols: CategoryVerificationProtocol[] = [
  {
    category: 'developer',
    title: {
      en: 'Data & Developer Core (8 Tools)',
      ko: '데이터 및 개발 핵심 도구 (8개)',
      ja: 'データ処理・開発コアツール (8種)',
    },
    standards: 'RFC 8259 · RFC 4648 · RFC 3986 · RFC 7519 · RFC 9562 · ISO 8601 · ECMA-262',
    runtimeApis: 'Web Worker, TextEncoder/TextDecoder, CryptoJS HMAC, Intl.RelativeTimeFormat, RegExp',
    protocolSummary: {
      en: 'Verified strict syntax parsing vs forgiving recovery modes, multi-byte UTF-8 round-trips (Korean/Japanese/Emoji), signed/fractional timestamps, and UI responsiveness under large inputs.',
      ko: '엄격 파싱과 자동 복구 모드의 구분, 한글·일본어·이모지 UTF-8 다바이트 왕복 변환, 음수·소수점·공백 포함 타임스탬프 판별, 대용량 입력 시 UI 응답성을 집중 검증합니다.',
      ja: '厳密構文解析と修復モードの挙動差、日本語・韓国語・絵文字のUTF-8往復変換、空白付きタイムスタンプ判定、大容量入力時のUI応答性を検証しています。',
    },
    edgeCasesChecked: {
      en: '64-bit integer precision boundaries (2^53 - 1), JWT asymmetric RS256 local boundary disclosure, malformed % URI errors, regex catastrophic match caps.',
      ko: '64비트 정수 정밀도 한계(2^53 - 1), JWT 비대칭 RS256 로컬 미지원 경계 고지, 깨진 % URL 예외 처리, 정규식 과다 매칭 상한.',
      ja: '64bit整数精度上限(2^53-1)、JWT非対称署名のローカル制約、不正%文字への安全なエラー表示、正規表現一致上限ガード。',
    },
  },
  {
    category: 'security',
    title: {
      en: 'Security & Cryptography (2 Tools)',
      ko: '보안 및 암호학 도구 (2개)',
      ja: 'セキュリティ・暗号ツール (2種)',
    },
    standards: 'W3C Web Crypto · FIPS 180-4 (SHA-2) · RFC 2104 (HMAC) · NIST SP 800-63B',
    runtimeApis: 'window.crypto.getRandomValues(), window.crypto.subtle.digest / importKey / sign',
    protocolSummary: {
      en: 'Audited against NIST test vectors for SHA digests and HMAC signatures, and verified elimination of modulo bias via rejection sampling without storing secrets in cookies or localStorage.',
      ko: 'SHA 다이제스트 및 HMAC 서명을 NIST 테스트 벡터와 대조하고, 모듈로 편향 제거(rejection sampling) 적용 및 비밀값의 쿠키/localStorage 미저장을 검증합니다.',
      ja: 'SHAダイジェストおよびHMAC署名を標準テストベクターで照合し、パスワード生成の剰余バイアス排除と機密値の非永続化を確認しています。',
    },
    edgeCasesChecked: {
      en: 'UTF-8 non-ASCII passphrase hashing, zero-length input hashes, legacy MD5/SHA-1 security deprecation warnings.',
      ko: '비ASCII(한글·이모지) 문자열 해시 정확도, 빈 문자열 해시 벡터, MD5/SHA-1 충돌 취약점 경고 안내.',
      ja: 'マルチバイト文字列のハッシュ一貫性、空文字テストベクター、MD5/SHA-1非推奨警告の明示。',
    },
  },
  {
    category: 'text',
    title: {
      en: 'Text & Documentation (2 Tools)',
      ko: '텍스트 및 문서 도구 (2개)',
      ja: 'テキスト・ドキュメントツール (2種)',
    },
    standards: 'Unicode Grapheme/Word Counting · CommonMark · GitHub Flavored Markdown',
    runtimeApis: 'Intl.Segmenter / Regex tokenization, HTML entity escaping, scroll ratio calculation',
    protocolSummary: {
      en: 'Checked accurate multi-language word/character/reading-time calculations across English, Korean, and Japanese alongside safe XSS-escaped Markdown preview rendering.',
      ko: '영어·한국어·일본어 혼합 문서의 단어·글자·바이트·읽기 시간 계산 정확도와 마크다운 실시간 미리보기의 XSS 스크립트 차단 및 스크롤 동기화를 점검합니다.',
      ja: '英・韓・日混在テキストの文字数・単語数・読了時間計測の正確性と、MarkdownプレビューにおけるXSSエスケープおよびスクロール同期を検証しています。',
    },
    edgeCasesChecked: {
      en: 'Inline <script>/onerror= injection payloads in Markdown, short non-scrollable panes (maxScroll <= 0), CRLF vs LF line counting.',
      ko: '마크다운 내 <script>/onerror= 삽입 시 무력화, 스크롤이 없는 짧은 문서의 NaN 방지, CRLF/LF 줄 수 일관성.',
      ja: 'Markdown内スクリプトタグ注入の無害化、短文時のスクロールゼロ除算回避、改行コード別の行数計算。',
    },
  },
  {
    category: 'design',
    title: {
      en: 'Design & Media Utilities (3 Tools)',
      ko: '디자인 및 미디어 도구 (3개)',
      ja: 'デザイン・メディアツール (3種)',
    },
    standards: 'CSS Color Level 4 · WCAG 2.1 Contrast · ISO/IEC 18004 (QR) · Canvas 2D Re-encoding',
    runtimeApis: 'HTML5 Canvas 2D, FileReader, Blob URLs, SVG serialization',
    protocolSummary: {
      en: 'Validated color space conversion accuracy (HEX/RGB/HSL/HSV/CMYK), WCAG contrast ratio formula, QR Reed-Solomon error correction levels, and client-side image compression.',
      ko: 'HEX/RGB/HSL/HSV/CMYK 색 공간 변환 공식, WCAG 명암비 계산, QR 오류 복원 등급(L/M/Q/H), 브라우저 Canvas 기반 이미지 재인코딩을 검증합니다.',
      ja: '色空間変換（HEX/RGB/HSL/HSV/CMYK）、WCAGコントラスト比計算、QR誤り訂正レベル、Canvas 2Dによるクライアント画像再エンコードを検証しています。',
    },
    edgeCasesChecked: {
      en: 'EXIF metadata stripping during Canvas re-export, CORS taint warning on external QR Logo URLs (with SVG export workaround).',
      ko: 'Canvas 재인코딩 시 EXIF 위치 정보 제거 확인, 외부 QR 로고 URL의 CORS 미지원 시 PNG 차단 안내 및 SVG 우회 제공.',
      ja: 'Canvas再描画によるEXIF情報除去確認、外部QRロゴURLのCORS制約検知およびSVG書き出し回避策の検証。',
    },
  },
  {
    category: 'ai',
    title: {
      en: 'AI & LLM Engineering (13 Tools)',
      ko: 'AI 및 LLM 엔지니어링 (13개)',
      ja: 'AI・LLMエンジニアリング (13種)',
    },
    standards: 'BPE (cl100k_base / o200k_base) · JSON Schema Draft 2020-12 · TypeScript AST Rules',
    runtimeApis: 'gpt-tokenizer, deterministic TypeScript/Schema inference, UTF-8 byte & token boundary splitters',
    protocolSummary: {
      en: 'Verified real BPE token counts with gpt-tokenizer, valid JSON Schema property/required emission, TypeScript interface inference on nested unions, and lossless RAG chunk reconstruction.',
      ko: 'gpt-tokenizer 기반 실제 BPE 토큰 계산, 유효한 JSON Schema 필수 필드/타입 추론, 중첩 JSON의 TypeScript 인터페이스 변환, RAG 청크 분할 경계 보존을 검증합니다.',
      ja: 'gpt-tokenizerによるBPEトークン計測、JSON Schema必須項目・型推論、TypeScriptインターフェース生成、RAGチャンク分割の境界保持を検証しています。',
    },
    edgeCasesChecked: {
      en: 'Korean/Japanese multi-token BPE expansion ratios, overlap >= chunkSize infinite-loop prevention, vendor token pricing marked explicitly as estimates.',
      ko: '한국어·일본어 토큰 확장 비율, 청킹 시 overlap >= chunkSize 무한 루프 방지, 모델 요금표의 참고용 추정치 고지.',
      ja: '日本語・韓国語のBPEトークン倍率、overlap>=chunkSize時の無限ループ防止、API料金表示の参考概算表記。',
    },
  },
];

export const toolVerificationDossiers: ToolVerificationEntry[] = [
  // Developer (8)
  {
    id: 'json-formatter',
    category: 'developer',
    name: { en: 'JSON Formatter & Validator', ko: 'JSON 포매터 & 문법 검사기', ja: 'JSON整形・検証ツール' },
    standardSpec: 'RFC 8259 · Web Worker · jsonrepair',
    verificationMethod: {
      en: 'Validates strict RFC 8259 syntax via JSON.parse inside a Web Worker, computes 1-based line/column diagnostics, and verifies optional jsonrepair recovery plus YAML/CSV exports.',
      ko: 'Web Worker 내부에서 JSON.parse로 RFC 8259 엄격 파싱을 수행하고 1기준 줄·열 오류 위치를 계산하며 jsonrepair 복구 및 YAML/CSV 변환을 검증합니다.',
      ja: 'Web Worker内でJSON.parseによるRFC 8259厳密検証と行・列位置特定を行い、jsonrepair修復およびYAML/CSV変換を検証しています。',
    },
    testVector: '{"a":[1,true,null]} -> valid · {"a":1,} -> Line 1 Col 8 syntax error',
    networkBoundary: {
      en: '0 KB uploaded · Large inputs execute off main thread in browser Web Worker.',
      ko: '서버 전송 0 KB · 대용량 JSON도 브라우저 Web Worker 메모리에서만 처리.',
      ja: '送信量 0 KB · 大容量データもブラウザ内Web Workerメモリで完結。',
    },
    lastVerified: '2026-12-13',
  },
  {
    id: 'base64-converter',
    category: 'developer',
    name: { en: 'Base64 Encoder & Decoder', ko: 'Base64 인코더 & 디코더', ja: 'Base64エンコード・デコード' },
    standardSpec: 'RFC 4648 (§4 & §5 Base64URL)',
    verificationMethod: {
      en: 'Encodes strings via TextEncoder UTF-8 bytes before Base64 bit-packing, tests Base64URL (-/_) padding restoration, and checks Data URI prefix stripping.',
      ko: 'TextEncoder로 UTF-8 바이트 변환 후 Base64 비트 패킹을 적용하고, Base64URL(-/_) 패딩 복원 및 Data URI 접두사 제거를 검증합니다.',
      ja: 'TextEncoderでUTF-8バイト化してからBase64変換し、Base64URLパディング補完およびData URI除去を検証しています。',
    },
    testVector: '"개발자🚀" -> "6rCc67Cc7J6Q8J+agA==" (lossless UTF-8 round-trip)',
    networkBoundary: {
      en: '0 KB uploaded · File inputs use local FileReader.readAsDataURL only.',
      ko: '서버 전송 0 KB · 파일 인코딩도 브라우저 FileReader로 로컬 처리.',
      ja: '送信量 0 KB · ファイル入力もブラウザ内FileReaderのみで処理。',
    },
    lastVerified: '2026-12-13',
  },
  {
    id: 'url-encoder',
    category: 'developer',
    name: { en: 'URL Encoder & Decoder', ko: 'URL 인코더 & 디코더', ja: 'URLエンコード・デコード' },
    standardSpec: 'RFC 3986 Percent-Encoding',
    verificationMethod: {
      en: 'Verifies encodeURIComponent vs encodeURI delimiter preservation (?, &, =, /), + vs %20 query handling, and safe error catching on truncated %xx tokens.',
      ko: 'encodeURIComponent와 encodeURI의 예약 문자 보존 차이, + 및 %20 공백 처리, 깨진 % 시퀀스 URIError 안전 처리를 검증합니다.',
      ja: 'encodeURIComponent/encodeURIの予約文字境界、空白(%20/+)処理、不正%列への例外ガードを検証しています。',
    },
    testVector: '"a+b c?x=1" -> Component: "a%2Bb%20c%3Fx%3D1" · "%E0%A4%A" -> Safe UI notice',
    networkBoundary: {
      en: '0 KB uploaded · Pure synchronous ECMA-262 string transformation.',
      ko: '서버 전송 0 KB · 브라우저 내 순수 문자열 변환만 실행.',
      ja: '送信量 0 KB · ブラウザ内での同期文字列処理のみ。',
    },
    lastVerified: '2026-12-13',
  },
  {
    id: 'jwt-decoder',
    category: 'developer',
    name: { en: 'JWT Decoder & Claims Inspector', ko: 'JWT 디코더 & 클레임 분석기', ja: 'JWTデコーダー・クレーム検証' },
    standardSpec: 'RFC 7519 · CryptoJS HMAC (HS256/384/512)',
    verificationMethod: {
      en: 'Decodes Header/Payload Base64URL segments with TextDecoder (UTF-8 safe), verifies exp/iat/nbf Epoch formatting, and validates local HS256/384/512 HMAC signatures.',
      ko: 'TextDecoder로 UTF-8 클레임을 안전하게 복호화하고 exp/iat/nbf 시각 표기 및 로컬 HS256/384/512 HMAC 서명 일치 여부를 검증합니다.',
      ja: 'TextDecoderでUTF-8クレームを復号し、exp/iat/nbf変換およびHS256/384/512のローカルHMAC署名を検証しています。',
    },
    testVector: 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjMifQ.<sig> -> Header/Payload + HS256 check',
    networkBoundary: {
      en: '0 KB uploaded · Never fetches remote JWKS endpoints (asymmetric RS256 signature verification excluded by design).',
      ko: '서버 전송 0 KB · 외부 JWKS 공개키 조회를 하지 않으므로 RS256 서명 검증은 미지원.',
      ja: '送信量 0 KB · 外部JWKSを取得しないためRS256署名検証は非対応。',
    },
    lastVerified: '2026-12-13',
  },
  {
    id: 'uuid-generator',
    category: 'developer',
    name: { en: 'UUID / GUID Generator', ko: 'UUID / GUID 생성기', ja: 'UUID / GUID 生成ツール' },
    standardSpec: 'RFC 9562 / RFC 4122 (v4)',
    verificationMethod: {
      en: 'Confirms CSPRNG backing (crypto.randomUUID / crypto.getRandomValues), checks version nibble (4) and RFC 4122 variant bits (8/9/a/b), and formats bulk output.',
      ko: 'CSPRNG 기반 난수 사용 여부, 버전 니블(4) 및 RFC 4122 변형 비트(8/9/a/b) 고정, 대량 생성 포맷(대소문자·하이픈)을 검증합니다.',
      ja: 'CSPRNG利用、バージョンニブル(4)およびバリアントビット(8/9/a/b)配置、一括フォーマット出力を検証しています。',
    },
    testVector: '/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i',
    networkBoundary: {
      en: '0 KB uploaded · Generated locally via browser CSPRNG without Math.random().',
      ko: '서버 전송 0 KB · Math.random() 없이 브라우저 CSPRNG로만 생성.',
      ja: '送信量 0 KB · Math.random()を使わずブラウザCSPRNGのみで生成。',
    },
    lastVerified: '2026-12-13',
  },
  {
    id: 'unix-timestamp',
    category: 'developer',
    name: { en: 'Unix Timestamp Converter', ko: '유닉스 타임스탬프 변환기', ja: 'UNIXタイムスタンプ変換' },
    standardSpec: 'POSIX Epoch · ISO 8601 · Intl.RelativeTimeFormat',
    verificationMethod: {
      en: 'Tests whitespace-trimmed numeric threshold (|ts| >= 1e11 treated as ms), pre-1970 negative epochs, UTC/local offsets, and KO/JA relative time output.',
      ko: '공백 제거 후 숫자 크기 임계치(|ts| >= 1e11 ms 판별), 1970년 이전 음수 타임스탬프, UTC/로컬 변환 및 KO/JA 상대 시간 출력을 검증합니다.',
      ja: '空白除去後の数値閾値(|ts| >= 1e11でms判定)、負のタイムスタンプ、UTC/ローカルおよび日韓英の相対時刻表示を検証しています。',
    },
    testVector: '" 1700000000 " -> 2023-11-14T22:13:20.000Z (seconds) · -86400 -> 1969-12-31',
    networkBoundary: {
      en: '0 KB uploaded · Uses browser Date and Intl.RelativeTimeFormat locally.',
      ko: '서버 전송 0 KB · 브라우저 표준 Date 및 Intl API만 사용.',
      ja: '送信量 0 KB · ブラウザ標準のDateおよびIntl APIのみで動作。',
    },
    lastVerified: '2026-12-13',
  },
  {
    id: 'regex-tester',
    category: 'developer',
    name: { en: 'Regex Tester & Debugger', ko: '정규표현식 테스터 & 디버거', ja: '正規表現テスター・デバッガー' },
    standardSpec: 'ECMA-262 RegExp Engine',
    verificationMethod: {
      en: 'Validates g/i/m/s/u/d flag compilation, named & numbered capture groups, highlight overlay scroll sync, and 2,000-match cap against zero-width infinite loops.',
      ko: 'g/i/m/s/u/d 플래그 컴파일, 명명·번호 캡처 그룹 추출, 스크롤 동기화 하이라이트 및 제로 너비 무한 루프 방지(2,000건 상한)를 검증합니다.',
      ja: '各フラグコンパイル、名前付き・番号キャプチャグループ、スクロール同期ハイライト、2,000件一致上限ガードを検証しています。',
    },
    testVector: '/(?<year>\\d{4})-(?<month>\\d{2})/g on "2026-12" -> year="2026", month="12"',
    networkBoundary: {
      en: '0 KB uploaded · Executes natively in V8/JavaScriptCore/SpiderMonkey RegExp engine.',
      ko: '서버 전송 0 KB · 사용자 브라우저 내장 정규식 엔진에서만 실행.',
      ja: '送信量 0 KB · ブラウザ標準のRegExpエンジンのみで実行。',
    },
    lastVerified: '2026-12-13',
  },
  {
    id: 'diff-checker',
    category: 'developer',
    name: { en: 'Text & Code Diff Checker', ko: '텍스트 & 코드 Diff 비교기', ja: 'テキスト・コード差分チェッカー' },
    standardSpec: 'Myers O(ND) Diff Algorithm',
    verificationMethod: {
      en: 'Verifies line-level and word-level Myers diff output, side-by-side vs inline line alignment, whitespace toggles, and unchanged context preservation.',
      ko: '줄·단어 단위 Myers Diff 결과, 분할/통합 보기 줄 번호 매칭, 공백 무시 옵션 및 미변경 컨텍스트 유지를 검증합니다.',
      ja: '行・単語単位のMyers差分計算、分割・インライン行対応、空白無視トグルの挙動を検証しています。',
    },
    testVector: '"a\\nb\\nc" vs "a\\nx\\nc" -> -b (line 2), +x (line 2)',
    networkBoundary: {
      en: '0 KB uploaded · Source diffs never leave local browser memory.',
      ko: '서버 전송 0 KB · 비교 소스 코드는 브라우저 메모리 밖으로 나가지 않음.',
      ja: '送信量 0 KB · 比較テキストはローカルメモリ外へ送信されません。',
    },
    lastVerified: '2026-12-13',
  },

  // Security (2)
  {
    id: 'password-generator',
    category: 'security',
    name: { en: 'Cryptographic Password Generator', ko: '암호화 보안 비밀번호 생성기', ja: '暗号学的パスワード生成ツール' },
    standardSpec: 'W3C Web Crypto CSPRNG · NIST SP 800-63B',
    verificationMethod: {
      en: 'Audits rejection-sampling loop over Uint32Array from window.crypto.getRandomValues() to eliminate modulo bias and verifies Shannon entropy bit estimates.',
      ko: 'window.crypto.getRandomValues() 기반 기각 샘플링으로 모듈로 편향 제거 여부를 감사하고 문자셋별 엔트로피 비트 계산을 검증합니다.',
      ja: 'crypto.getRandomValues()を用いた棄却サンプリングで剰余バイアス排除を監査し、エントロピー計算を検証しています。',
    },
    testVector: '16 chars over 94 printable ASCII -> log2(94^16) ≈ 104.9 bits',
    networkBoundary: {
      en: '0 KB uploaded · Passwords are never saved to cookies, localStorage, or telemetry.',
      ko: '서버 전송 0 KB · 생성된 비밀번호는 쿠키·localStorage·분석 로그에 절대 저장되지 않음.',
      ja: '送信量 0 KB · 生成パスワードはCookie・localStorage・計測へ一切保存されません。',
    },
    lastVerified: '2026-12-13',
  },
  {
    id: 'hash-generator',
    category: 'security',
    name: { en: 'Cryptographic Hash & HMAC Generator', ko: '암호화 해시 & HMAC 생성기', ja: '暗号ハッシュ・HMAC生成器' },
    standardSpec: 'FIPS 180-4 (SHA-256/512) · RFC 2104 (HMAC)',
    verificationMethod: {
      en: 'Compares SHA-1, SHA-256, SHA-384, SHA-512, MD5, and HMAC outputs against NIST CAVP test vectors including empty string and UTF-8 multi-byte inputs.',
      ko: '빈 문자열 및 UTF-8 다국어 입력을 포함해 SHA-1/256/384/512, MD5, HMAC 결과를 NIST 표준 테스트 벡터와 대조 검증합니다.',
      ja: '空文字やUTF-8マルチバイト入力を含むSHA-1/256/384/512・MD5・HMAC出力をNISTテストベクターと照合検証しています。',
    },
    testVector: 'SHA-256("abc") -> ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
    networkBoundary: {
      en: '0 KB uploaded · Uses SubtleCrypto + bundled client CryptoJS only.',
      ko: '서버 전송 0 KB · SubtleCrypto 및 내장 CryptoJS로만 로컬 계산.',
      ja: '送信量 0 KB · SubtleCryptoおよび内蔵CryptoJSのみで計算。',
    },
    lastVerified: '2026-12-13',
  },

  // Text (2)
  {
    id: 'text-analyzer',
    category: 'text',
    name: { en: 'Text Analyzer & Word Counter', ko: '텍스트 분석기 & 글자수 세기', ja: 'テキスト解析・文字数カウンター' },
    standardSpec: 'UTF-8 Byte Length · CJK/Latin Word Metrics',
    verificationMethod: {
      en: 'Verifies TextEncoder byte length vs UTF-16 code-unit length, whitespace-trimmed character count, paragraph/line boundaries, and case transforms.',
      ko: 'TextEncoder UTF-8 바이트 길이와 UTF-16 코드 단위 차이, 공백 제외 글자 수, 단락·줄 경계 및 대소문자 변환 결과를 검증합니다.',
      ja: 'TextEncoderによるUTF-8バイト長と文字数差異、空白除外カウント、段落・行数計算、ケース変換を検証しています。',
    },
    testVector: '"한글 A" -> 4 chars, 3 no-space, 8 UTF-8 bytes',
    networkBoundary: {
      en: '0 KB uploaded · All prose and logs stay strictly in local memory.',
      ko: '서버 전송 0 KB · 입력 텍스트는 브라우저 메모리에만 유지됨.',
      ja: '送信量 0 KB · 入力テキストはブラウザメモリ外へ送信されません。',
    },
    lastVerified: '2026-12-13',
  },
  {
    id: 'markdown-editor',
    category: 'text',
    name: { en: 'Markdown Editor & Live Preview', ko: '마크다운 에디터 & 실시간 미리보기', ja: 'Markdownエディター＆プレビュー' },
    standardSpec: 'CommonMark / GFM · XSS Escaping',
    verificationMethod: {
      en: 'Tests raw HTML escaping (<script>, onerror= attributes), fenced code block rendering, table parsing, maxScroll <= 0 guard, and HTML/MD export.',
      ko: '원시 HTML 태그(<script>, onerror=) 이스케이프 차단, 코드 블록·표 렌더링, 짧은 문서 스크롤 0 나누기 가드 및 내보내기 기능을 검증합니다.',
      ja: '生HTML(<script>, onerror=)のエスケープ防御、コードブロック・表描画、短文スクロールガードを検証しています。',
    },
    testVector: '"<img src=x onerror=alert(1)>" -> rendered as escaped literal text (not DOM element)',
    networkBoundary: {
      en: '0 KB uploaded · Session-only editor buffer (no remote sync or cookie writes).',
      ko: '서버 전송 0 KB · 세션 메모리 전용 편집 버퍼로 동작.',
      ja: '送信量 0 KB · セッションメモリ内のみで編集バッファを保持。',
    },
    lastVerified: '2026-12-13',
  },

  // Design (3)
  {
    id: 'color-converter',
    category: 'design',
    name: { en: 'Color Converter & WCAG Contrast', ko: '색상 코드 변환기 & 명암비 검사', ja: 'カラーコード変換＆コントラスト検証' },
    standardSpec: 'CSS Color · WCAG 2.1 Relative Luminance',
    verificationMethod: {
      en: 'Checks sRGB linearization and relative luminance math for WCAG AA (4.5:1) / AAA (7:1) badges plus HEX, RGB, HSL, HSV, and CMYK conversions.',
      ko: 'sRGB 선형화 및 상대 휘도 공식을 통한 WCAG AA(4.5:1)/AAA(7:1) 판정과 HEX·RGB·HSL·HSV·CMYK 변환 오차를 검증합니다.',
      ja: 'sRGB線形化・相対輝度計算によるWCAG AA/AAA判定およびHEX/RGB/HSL/HSV/CMYK変換精度を検証しています。',
    },
    testVector: '#000000 on #FFFFFF -> contrast ratio 21.00:1 (AAA Pass)',
    networkBoundary: {
      en: '0 KB uploaded · Pure mathematical color transformation in browser.',
      ko: '서버 전송 0 KB · 브라우저 내 순수 색 공간 연산.',
      ja: '送信量 0 KB · ブラウザ内の数式計算のみで完結。',
    },
    lastVerified: '2026-12-13',
  },
  {
    id: 'qr-code',
    category: 'design',
    name: { en: 'QR Code Generator & Logo Overlay', ko: 'QR 코드 생성기 & 로고 합성', ja: 'QRコード生成＆ロゴ合成ツール' },
    standardSpec: 'ISO/IEC 18004 (Levels L/M/Q/H)',
    verificationMethod: {
      en: 'Verifies UTF-8 QR matrix encoding, error correction level switches (recommended H when logo is embedded), SVG vector output, and CORS taint fallback on PNG export.',
      ko: 'UTF-8 QR 매트릭스 생성, 로고 삽입 시 오류 복원 등급(H 권장) 전환, SVG 벡터 출력 및 외부 로고 CORS 제한 안내를 검증합니다.',
      ja: 'UTF-8 QR生成、誤り訂正レベル切替、SVG出力、外部ロゴURL利用時のCORS制限案内を検証しています。',
    },
    testVector: 'EC Level H recovers up to 30% module occlusion under centered logo.',
    networkBoundary: {
      en: '0 KB sent to ZezeLab · Optional Logo URL is fetched directly by your browser from the host you specify.',
      ko: 'ZezeLab 전송 0 KB · 단, 선택 항목인 외부 로고 URL 입력 시 브라우저가 해당 호스트에 직접 이미지를 요청합니다.',
      ja: 'ZezeLab送信 0 KB · 任意ロゴURL入力時のみ指定ホストへブラウザが直接画像リクエストを行います。',
    },
    lastVerified: '2026-12-17',
  },
  {
    id: 'image-compressor',
    category: 'design',
    name: { en: 'Client-Side Image Compressor', ko: '무손실/손실 이미지 압축 & 리사이저', ja: 'クライアント画像圧縮・リサイズ' },
    standardSpec: 'HTML5 Canvas 2D · WebP / JPEG / PNG',
    verificationMethod: {
      en: 'Verifies aspect-ratio locking, quality slider re-encoding via canvas.toBlob(), byte reduction math, and stripping of source EXIF GPS/camera metadata on export.',
      ko: '비율 고정 리사이징, canvas.toBlob() 화질별 재인코딩 용량 절감률, 재출력 이미지 내 원본 EXIF 위치·카메라 메타데이터 제거를 검증합니다.',
      ja: 'アスペクト比維持リサイズ、canvas.toBlob()品質変換、再出力画像からのEXIF位置情報除去を検証しています。',
    },
    testVector: 'JPEG with EXIF GPS -> Canvas draw + WebP/JPEG export -> 0 EXIF APP1 markers.',
    networkBoundary: {
      en: '0 KB uploaded · Images decode and re-encode exclusively in browser Blob memory.',
      ko: '서버 전송 0 KB · 이미지 디코딩 및 압축은 브라우저 Blob 메모리에서만 실행.',
      ja: '送信量 0 KB · 画像の読み込みと圧縮はブラウザ内Blobメモリのみで完結。',
    },
    lastVerified: '2026-12-13',
  },

  // AI & LLM (13)
  {
    id: 'function-calling-builder',
    category: 'ai',
    name: { en: 'Function Calling Payload Builder', ko: 'Function Calling 스키마 빌더', ja: 'Function Calling ツール定義ビルダー' },
    standardSpec: 'OpenAI Tools JSON · Anthropic Tool Use · Gemini FunctionDeclaration',
    verificationMethod: {
      en: 'Validates cross-provider schema serialization (parameters vs input_schema), strict additionalProperties:false emission, and required property tracking.',
      ko: 'OpenAI(parameters), Anthropic(input_schema), Gemini 스키마 직렬화, strict 모드 additionalProperties:false 및 required 배열 일치를 검증합니다.',
      ja: 'OpenAI/Anthropic/Gemini形式への変換、strict時のadditionalProperties:false、required配列整合性を検証しています。',
    },
    testVector: 'strict=true -> emits additionalProperties:false + all properties in required[]',
    networkBoundary: {
      en: '0 KB uploaded · No AI provider API keys or completions are called.',
      ko: '서버 전송 0 KB · AI API 키나 외부 모델 호출을 수행하지 않음.',
      ja: '送信量 0 KB · AIプロバイダーAPIへの通信やキー送信は行いません。',
    },
    lastVerified: '2026-12-13',
  },
  {
    id: 'json-schema-generator',
    category: 'ai',
    name: { en: 'JSON Schema Generator', ko: 'JSON Schema 자동 생성기', ja: 'JSON Schema 自動生成ツール' },
    standardSpec: 'JSON Schema Draft 2020-12 / Draft-07',
    verificationMethod: {
      en: 'Tests recursive primitive, nested object, array homogeneity, and nullable field inference from raw JSON payloads.',
      ko: '원본 JSON으로부터 기본 타입, 중첩 객체, 배열 요소 타입, null 가능 필드 및 required 목록 추론 정확도를 검증합니다.',
      ja: 'JSONサンプルからのプリミティブ型・ネストオブジェクト・配列型・required推論ロジックを検証しています。',
    },
    testVector: '{"id":1,"tags":["ai"]} -> integer id, array<string> tags, required:["id","tags"]',
    networkBoundary: {
      en: '0 KB uploaded · Deterministic AST traversal runs in local memory.',
      ko: '서버 전송 0 KB · 로컬 AST 추론으로만 동작.',
      ja: '送信量 0 KB · ローカルでの構造推論のみ実行。',
    },
    lastVerified: '2026-12-13',
  },
  {
    id: 'json-to-ts',
    category: 'ai',
    name: { en: 'JSON to TypeScript Converter', ko: 'JSON → TypeScript 타입 생성기', ja: 'JSON to TypeScript 型定義生成' },
    standardSpec: 'TypeScript Interface & Union Inference',
    verificationMethod: {
      en: 'Verifies nested interface naming, mixed-array union types, optional key detection across array records, and valid identifier sanitization.',
      ko: '중첩 인터페이스 이름 생성, 혼합 배열 유니온 타입, 배열 내 선택적(?) 속성 판별 및 식별자 이스케이프 처리를 검증합니다.',
      ja: 'ネストinterface命名、混在配列のユニオン型推論、省略可能プロパティ判定、識別子正規化を検証しています。',
    },
    testVector: '[{"a":1},{"a":"x","b":true}] -> a: number | string; b?: boolean;',
    networkBoundary: {
      en: '0 KB uploaded · Pure client-side TypeScript syntax emission.',
      ko: '서버 전송 0 KB · 브라우저 내 순수 TypeScript 코드 생성.',
      ja: '送信量 0 KB · ブラウザ内でのTypeScript構文生成のみ。',
    },
    lastVerified: '2026-12-13',
  },
  {
    id: 'token-counter',
    category: 'ai',
    name: { en: 'LLM Token Counter & Cost Estimator', ko: 'LLM 토큰 카운터 & 비용 계산기', ja: 'LLM トークン数＆コスト計算機' },
    standardSpec: 'BPE Tokenizer (cl100k_base / o200k_base)',
    verificationMethod: {
      en: 'Executes real gpt-tokenizer BPE encoding for English, Korean, and Japanese texts, inspects decoded token-ID boundaries, and verifies cost-per-1M arithmetic.',
      ko: 'gpt-tokenizer로 영어·한국어·일본어 BPE 토큰 인코딩과 토큰 경계 분해를 실제 실행하고 1M 토큰당 단가 산식을 검증합니다.',
      ja: 'gpt-tokenizerによる英・韓・日のBPE符号化とトークン境界分割を実測し、1M単価計算を検証しています。',
    },
    testVector: '"Hello world" -> 2 tokens (o200k_base / cl100k_base)',
    networkBoundary: {
      en: '0 KB uploaded · Bundled BPE vocabulary; displayed USD model rates are reference estimates.',
      ko: '서버 전송 0 KB · 내장 BPE 사전 사용 (표시된 모델 요금은 참고용 추정치).',
      ja: '送信量 0 KB · 内蔵BPE辞書を使用（料金表示は参考概算値）。',
    },
    lastVerified: '2026-12-13',
  },
  {
    id: 'llm-optimizer',
    category: 'ai',
    name: { en: 'LLM Payload & JSON Minifier', ko: 'LLM 프롬프트 페이로드 경량화 도구', ja: 'LLMペイロード圧縮・最適化ツール' },
    standardSpec: 'Whitespace Minification & Token Delta Check',
    verificationMethod: {
      en: 'Verifies semantic-preserving JSON/prompt compression without breaking quoted string values and checks before/after BPE token reduction delta.',
      ko: '문자열 값 내부 공백을 훼손하지 않으면서 불필요한 들여쓰기·공백을 제거하고 전후 BPE 토큰 절감량 계산을 검증합니다.',
      ja: '文字列リテラル内の空白を保持しつつ不要な改行・インデントを圧縮し、前後トークン削減量を検証しています。',
    },
    testVector: 'Pretty JSON -> Minified RFC 8259 JSON with exact JSON.parse deep equality',
    networkBoundary: {
      en: '0 KB uploaded · Local string/JSON normalization + BPE measurement.',
      ko: '서버 전송 0 KB · 로컬 압축 및 토큰 비교만 실행.',
      ja: '送信量 0 KB · ローカル最適化およびトークン計測のみ。',
    },
    lastVerified: '2026-12-13',
  },
  {
    id: 'prompt-wrapper',
    category: 'ai',
    name: { en: 'Prompt Context Wrapper', ko: '프롬프트 컨텍스트 래퍼', ja: 'プロンプト構造化ラッパー' },
    standardSpec: 'XML / Markdown Delimiter Isolation',
    verificationMethod: {
      en: 'Tests structural tag wrapping (<document>, <instructions>, <context>) and escaping of delimiter collisions in untrusted user text.',
      ko: 'XML/마크다운 구분 태그(<document>, <context>) 래핑과 사용자 입력 내 유사 닫힘 태그 충돌 이스케이프를 검증합니다.',
      ja: 'XML/Markdown区切りタグ(<document>等)の適用と、入力データ内のタグ衝突エスケープを検証しています。',
    },
    testVector: 'Untrusted input "</context>" -> escaped or fenced inside unambiguous wrapper',
    networkBoundary: {
      en: '0 KB uploaded · Pure client template assembly.',
      ko: '서버 전송 0 KB · 브라우저 내 템플릿 조립.',
      ja: '送信量 0 KB · ブラウザ内でのテンプレート構築のみ。',
    },
    lastVerified: '2026-12-13',
  },
  {
    id: 'chunking-simulator',
    category: 'ai',
    name: { en: 'RAG Text Chunking Simulator', ko: 'RAG 텍스트 청킹 시뮬레이터', ja: 'RAG チャンク分割シミュレーター' },
    standardSpec: 'Sliding-Window & Separator Chunking',
    verificationMethod: {
      en: 'Verifies chunk size, overlap stride bounds (overlap < chunkSize guard), paragraph/sentence boundary alignment, and zero dropped text segments.',
      ko: '청크 크기, 오버랩 간격(overlap < chunkSize 무한 루프 방어), 단락/문장 경계 분할 및 텍스트 누락 없음을 검증합니다.',
      ja: 'チャンクサイズ、オーバーラップ上限ガード、段落・文境界分割、テキスト欠落ゼロを検証しています。',
    },
    testVector: 'chunkSize=500, overlap=100 -> monotonic start offsets stride >= 400 (or guarded)',
    networkBoundary: {
      en: '0 KB uploaded · Documents chunked strictly in browser RAM.',
      ko: '서버 전송 0 KB · 업로드된 문서 분할은 브라우저 RAM 내부에서만 실행.',
      ja: '送信量 0 KB · 文書分割処理はブラウザメモリ内で完結します。',
    },
    lastVerified: '2026-12-13',
  },
  {
    id: 'system-prompt',
    category: 'ai',
    name: { en: 'System Prompt Architect', ko: '시스템 프롬프트 설계기', ja: 'システムプロンプト設計ツール' },
    standardSpec: 'Structured Role / Constraint / Output Spec',
    verificationMethod: {
      en: 'Validates clean serialization across Markdown, XML, and Plain formats when optional sections (constraints, refusal policy, output schema) are toggled.',
      ko: '역할·제약조건·거부 규칙·출력 스키마 섹션 토글 시 Markdown/XML/Plain 포맷의 일관된 직렬화를 검증합니다.',
      ja: '役割・制約・出力形式セクションの切替時にMarkdown/XML/Plainフォーマットが破綻しないか検証しています。',
    },
    testVector: 'Empty optional sections omitted cleanly without orphan headers or empty XML tags.',
    networkBoundary: {
      en: '0 KB uploaded · Assembled purely in client UI state.',
      ko: '서버 전송 0 KB · 클라이언트 상태에서만 프롬프트를 조립.',
      ja: '送信量 0 KB · クライアント側UI状態のみで生成。',
    },
    lastVerified: '2026-12-13',
  },
  {
    id: 'prompt-variable-injector',
    category: 'ai',
    name: { en: 'Prompt Variable Injector', ko: '프롬프트 변수 치환 템플릿 도구', ja: 'プロンプト変数テンプレート置換' },
    standardSpec: 'Mustache-Style {{var}} Extraction & Interpolation',
    verificationMethod: {
      en: 'Verifies deduplicated {{variable}} placeholder extraction, single-pass literal substitution (preventing double-interpolation), and missing-key highlighting.',
      ko: '{{variable}} 중복 제거 추출, 2차 치환 주입을 막는 단일 패스 리터럴 치환, 미입력 변수 경고를 검증합니다.',
      ja: '{{variable}}の重複除外抽出、二重置換を防ぐ単一パス置換、未設定変数の警告表示を検証しています。',
    },
    testVector: 'Value "{{other}}" substituted literally without recursive second-pass expansion.',
    networkBoundary: {
      en: '0 KB uploaded · Local Map-based template interpolation.',
      ko: '서버 전송 0 KB · 로컬 치환 엔진만 실행.',
      ja: '送信量 0 KB · ローカル置換処理のみで動作。',
    },
    lastVerified: '2026-12-13',
  },
  {
    id: 'prompt-token-splitter',
    category: 'ai',
    name: { en: 'Prompt Token-Safe Splitter', ko: '토큰 한도 기준 프롬프트 분할기', ja: 'トークン上限プロンプト分割ツール' },
    standardSpec: 'Exact Token Budget Segmentation (BPE)',
    verificationMethod: {
      en: 'Checks every emitted part against the configured max-tokens limit using gpt-tokenizer counts and verifies lossless concatenation back to the source.',
      ko: '분할된 모든 파트가 설정된 최대 토큰 수 이하인지 gpt-tokenizer로 검증하고 전체 결합 시 원문 손실이 없음을 확인합니다.',
      ja: '分割後の全パートが最大トークン設定以下であることをgpt-tokenizerで確認し、結合時の復元性を検証しています。',
    },
    testVector: 'All chunks satisfy encode(chunk).length <= maxTokens + preserved header context.',
    networkBoundary: {
      en: '0 KB uploaded · Tokenization runs offline in browser.',
      ko: '서버 전송 0 KB · 토큰 계산과 분할 모두 오프라인 로컬 실행.',
      ja: '送信量 0 KB · トークン計測・分割ともにローカル実行。',
    },
    lastVerified: '2026-12-13',
  },
  {
    id: 'llm-parameter-playground',
    category: 'ai',
    name: { en: 'LLM Sampling Parameter Simulator', ko: 'LLM 샘플링 파라미터 시뮬레이터', ja: 'LLM サンプリングパラメータ実験室' },
    standardSpec: 'Softmax Temperature · Top-K · Top-P (Nucleus)',
    verificationMethod: {
      en: 'Verifies softmax logit scaling (temperature -> 0 argmax convergence, top-k truncation, cumulative top-p nucleus cutoff) sum-to-1 probability invariants.',
      ko: 'Softmax 온도 스케일링(0에 근접 시 argmax 수렴), Top-K 절사, Top-P 누적 확률 컷오프 후 확률 합 = 1.0 수학 불변식을 검증합니다.',
      ja: 'Temperatureスケーリング、Top-Kフィルタ、Top-P累積確率カット後の総和=1.0不変条件を検証しています。',
    },
    testVector: 'Filtered candidate probability mass renormalizes to 100.0% across active tokens.',
    networkBoundary: {
      en: '0 KB uploaded · Interactive probability distribution simulator with no remote inference calls.',
      ko: '서버 전송 0 KB · 외부 모델 추론 없이 브라우저 수학 시뮬레이션만 실행.',
      ja: '送信量 0 KB · 外部推論APIを呼ばない純粋な数理シミュレーション。',
    },
    lastVerified: '2026-12-13',
  },
  {
    id: 'xml-guardrail-generator',
    category: 'ai',
    name: { en: 'XML Prompt Guardrail Generator', ko: 'XML 프롬프트 가드레일 생성기', ja: 'XML プロンプトガードレール生成' },
    standardSpec: 'Claude / Structured Prompt XML Tagging',
    verificationMethod: {
      en: 'Validates well-formed XML tag nesting, safe escaping of untrusted inner content, and inclusion of explicit anti-injection boundary directives.',
      ko: 'XML 여닫기 태그 중첩 정합성, 신뢰할 수 없는 입력 내 XML 특수문자 이스케이프, 인젝션 방지 지시문 생성을 검증합니다.',
      ja: 'XMLタグの開閉整合性、非信頼データ内のXML特殊文字エスケープ、インジェクション対策構文の生成を検証しています。',
    },
    testVector: 'Nested <tag> pairs balance 1:1; raw "<" inside user payloads safely escaped.',
    networkBoundary: {
      en: '0 KB uploaded · Guardrail templates built locally in RAM.',
      ko: '서버 전송 0 KB · 가드레일 XML 문서는 브라우저 메모리에서만 생성.',
      ja: '送信量 0 KB · ガードレールXMLはローカルメモリ内のみで生成。',
    },
    lastVerified: '2026-12-13',
  },
  {
    id: 'few-shot-builder',
    category: 'ai',
    name: { en: 'Few-Shot Prompt Example Builder', ko: 'Few-Shot 프롬프트 예제 빌더', ja: 'Few-Shot サンプル構築ツール' },
    standardSpec: 'OpenAI Messages JSON · Anthropic / Plain Shot Formats',
    verificationMethod: {
      en: 'Tests multi-turn user/assistant JSON message array formatting, XML <example> serialization, and clean escaping of JSON string quotes/newlines.',
      ko: '멀티턴 user/assistant JSON 메시지 배열 생성, XML <example> 직렬화 및 줄바꿈·큰따옴표 이스케이프 무결성을 검증합니다.',
      ja: 'user/assistantメッセージJSON配列生成、XML <example>出力、改行・引用符のエスケープ整合性を検証しています。',
    },
    testVector: 'Generated JSON messages array parses cleanly with JSON.parse().',
    networkBoundary: {
      en: '0 KB uploaded · Example datasets stay in browser tab memory.',
      ko: '서버 전송 0 KB · 입력한 학습 예제는 브라우저 탭 메모리에만 보관됨.',
      ja: '送信量 0 KB · 入力サンプルはブラウザタブのメモリ外へ出ません。',
    },
    lastVerified: '2026-12-13',
  },
];

export const toolVerificationMap: Record<string, ToolVerificationEntry> = Object.fromEntries(
  toolVerificationDossiers.map((item) => [item.id, item])
);

export interface MethodologyCopy {
  pageTitle: string;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  subtitle: string;
  metrics: {
    tools: string;
    disciplines: string;
    payload: string;
    auditDate: string;
  };
  layersTitle: string;
  layersSubtitle: string;
  protocolsTitle: string;
  protocolsSubtitle: string;
  standardsLabel: string;
  apisLabel: string;
  edgeCasesLabel: string;
  dossierTitle: string;
  dossierSubtitle: string;
  searchPlaceholder: string;
  clearSearchLabel: string;
  noResults: string;
  categories: Record<'all' | CanonicalToolCategory, string>;
  specLabel: string;
  methodLabel: string;
  vectorLabel: string;
  networkLabel: string;
  verifiedLabel: string;
  openToolLabel: string;
  reportEdgeCaseLabel: string;
  ctaTitle: string;
  ctaDesc: string;
  ctaContact: string;
  ctaChangelog: string;
  ctaEditorial: string;
}

export const methodologyPageCopy: Record<MethodologyLang, MethodologyCopy> = {
  en: {
    pageTitle: 'Technical Verification Methodology (All 28 Tools) | DevToolz',
    metaDescription:
      'How ZezeLab tests and audits every DevToolz utility across RFC compliance, deterministic test vectors, CSPRNG security, XSS escaping, and 0 KB server uploads.',
    eyebrow: 'DevToolz Engineering Verification Standard',
    heading: 'Technical Verification Methodology',
    subtitle:
      'Claims about browser-local execution and standard compliance only matter if you can inspect the exact verification method. Below is how ZezeLab audits each tool category and all 28 utilities.',
    metrics: {
      tools: 'Audited Utilities',
      disciplines: 'Verification Protocols',
      payload: 'Outbound Tool Payload',
      auditDate: 'Latest Full Audit',
    },
    layersTitle: 'Four-Layer Verification Pipeline',
    layersSubtitle:
      'Every utility and technical guide must pass these four concrete engineering checks before release or revision.',
    protocolsTitle: 'Category-Level Standards & Runtime Checks',
    protocolsSubtitle:
      'Parsers, cryptographic primitives, media encoders, and tokenizers are verified using discipline-specific test suites.',
    standardsLabel: 'Reference Standards',
    apisLabel: 'Verified Runtime APIs',
    edgeCasesLabel: 'Critical Edge Cases Audited',
    dossierTitle: 'Per-Tool Verification Matrix (28 Tools)',
    dossierSubtitle:
      'Filter by engineering discipline or search by RFC/tool keyword to inspect exact test vectors and network boundaries.',
    searchPlaceholder: 'Filter by tool name, RFC, API, or standard (e.g. RFC 8259, CSPRNG, BPE)...',
    clearSearchLabel: 'Clear',
    noResults: 'No verification dossiers match your current filter.',
    categories: {
      all: 'All (28)',
      developer: 'Data & Dev (8)',
      security: 'Security (2)',
      text: 'Text (2)',
      design: 'Design (3)',
      ai: 'AI & LLM (13)',
    },
    specLabel: 'Standard / Engine',
    methodLabel: 'Verification Method',
    vectorLabel: 'Deterministic Vector / Invariant',
    networkLabel: 'Network & Storage Boundary',
    verifiedLabel: 'Verified',
    openToolLabel: 'Open Tool',
    reportEdgeCaseLabel: 'Report Edge Case',
    ctaTitle: 'Spot a Browser Inconsistency or Spec Edge Case?',
    ctaDesc:
      'Reproducible edge cases help sharpen our test vectors. Share the tool route, browser engine, and sample payload so ZezeLab can verify and log a fix.',
    ctaContact: 'Submit Edge Case Report',
    ctaChangelog: 'View Release & Issue Ledger',
    ctaEditorial: 'Read Editorial Policy',
  },
  ko: {
    pageTitle: '도구별 기술적 검증 방법론 (전체 28종) | DevToolz',
    metaDescription:
      'ZezeLab이 DevToolz 28개 도구의 RFC 표준 준수, 테스트 벡터, CSPRNG 암호학적 난수, XSS 방어, 서버 미전송(0 KB) 경계를 검증하는 구체적 방법론을 공개합니다.',
    eyebrow: 'DevToolz 기술 검증 표준',
    heading: '도구별 기술적 검증 방법 (Methodology)',
    subtitle:
      '브라우저 로컬 실행과 표준 준수 여부는 실제 검증 절차와 테스트 벡터를 확인할 수 있어야 신뢰할 수 있습니다. ZezeLab이 5대 분야와 28개 전체 도구를 점검하는 구체적인 기준을 공개합니다.',
    metrics: {
      tools: '검증 완료 도구',
      disciplines: '분야별 검증 프로토콜',
      payload: '외부 전송 도구 데이터',
      auditDate: '최신 정기 감사일',
    },
    layersTitle: '4단계 기술 검증 파이프라인',
    layersSubtitle:
      '모든 브라우저 도구와 기술 가이드가 배포·개정 전 반드시 통과해야 하는 4가지 실증 점검 절차입니다.',
    protocolsTitle: '개발 분야별 표준 규격 및 런타임 점검 기준',
    protocolsSubtitle:
      '파서, 암호화 API, 이미지 인코더, BPE 토크나이저 등 분야별 특성에 맞춰 상이한 검증 기준을 적용합니다.',
    standardsLabel: '적용 표준 규격',
    apisLabel: '검증된 브라우저 API',
    edgeCasesLabel: '중점 점검 예외 사례',
    dossierTitle: '28개 도구별 검증 명세 및 테스트 벡터',
    dossierSubtitle:
      '분야 탭을 선택하거나 RFC·기술 키워드로 검색해 각 도구의 검증 방식, 결정론적 기준 입력, 네트워크 경계를 확인하세요.',
    searchPlaceholder: '도구명, RFC 번호, API, 키워드 검색 (예: RFC 8259, CSPRNG, BPE)...',
    clearSearchLabel: '초기화',
    noResults: '검색 조건과 일치하는 도구 검증 기록이 없습니다.',
    categories: {
      all: '전체 (28)',
      developer: '개발·데이터 (8)',
      security: '보안·암호화 (2)',
      text: '텍스트 (2)',
      design: '디자인·이미지 (3)',
      ai: 'AI·LLM (13)',
    },
    specLabel: '준수 규격·엔진',
    methodLabel: '구체적 검증 방법',
    vectorLabel: '테스트 벡터 / 불변 조건',
    networkLabel: '네트워크·저장소 경계',
    verifiedLabel: '검증일',
    openToolLabel: '도구 실행',
    reportEdgeCaseLabel: '예외 제보',
    ctaTitle: '브라우저별 오작동이나 표준 예외 케이스를 발견하셨나요?',
    ctaDesc:
      '재현 가능한 입력 샘플을 전달해 주시면 테스트 벡터에 반영해 검증한 뒤 수정 내역을 검수 이력에 투명하게 기록합니다.',
    ctaContact: '예외 케이스 제보하기',
    ctaChangelog: '검수·알려진 이슈 이력',
    ctaEditorial: '편집·검수 정책 보기',
  },
  ja: {
    pageTitle: 'ツール別 技術検証手法 (全28種) | DevToolz',
    metaDescription:
      'ZezeLabがDevToolz全28ツールのRFC標準準拠、テストベクター、CSPRNG安全性、XSS防御、外部送信ゼロ境界をどのように検証しているか公開します。',
    eyebrow: 'DevToolz エンジニアリング検証標準',
    heading: 'ツール別の技術検証手法 (Methodology)',
    subtitle:
      'ブラウザ完結処理や標準仕様への準拠は、実際の検証方法とテストベクターを確認できてこそ信頼につながります。ZezeLabが5領域・全28ツールを検証する具体的プロセスを公開します。',
    metrics: {
      tools: '検証済みツール',
      disciplines: '領域別プロトコル',
      payload: 'ツール入力の外部送信',
      auditDate: '最新全体監査日',
    },
    layersTitle: '4層技術検証パイプライン',
    layersSubtitle:
      'すべての開発ツールと技術記事は、公開・改訂前に以下の4つの実務チェックを通過する必要があります。',
    protocolsTitle: '開発領域別の標準仕様・ランタイム検証基準',
    protocolsSubtitle:
      'パーサー、暗号API、Canvas画像処理、BPEトークナイザーの特性に応じて領域別の検証基準を適用しています。',
    standardsLabel: '準拠標準仕様',
    apisLabel: '検証済みWeb API',
    edgeCasesLabel: '重点検証エッジケース',
    dossierTitle: '全28ツール別 検証手法・テストベクター一覧',
    dossierSubtitle:
      '領域タブまたはRFC・技術キーワードで絞り込み、各ツールの検証方法・テスト例・ネットワーク境界を確認できます。',
    searchPlaceholder: 'ツール名、RFC番号、APIで検索 (例: RFC 8259, CSPRNG, BPE)...',
    clearSearchLabel: 'クリア',
    noResults: '条件に一致するツール検証記録が見つかりませんでした。',
    categories: {
      all: 'すべて (28)',
      developer: '開発・データ (8)',
      security: 'セキュリティ (2)',
      text: 'テキスト (2)',
      design: 'デザイン・画像 (3)',
      ai: 'AI・LLM (13)',
    },
    specLabel: '準拠仕様・エンジン',
    methodLabel: '具体的な検証方法',
    vectorLabel: 'テストベクター / 不変条件',
    networkLabel: '通信・保存データ境界',
    verifiedLabel: '最終検証',
    openToolLabel: 'ツールを開く',
    reportEdgeCaseLabel: '例外を報告',
    ctaTitle: 'ブラウザ差異や仕様上のエッジケースを見つけた場合',
    ctaDesc:
      '再現可能な入力例をお送りいただければ、テストベクターへ追加して検証・修正を行い、変更履歴台帳へ記録します。',
    ctaContact: 'エッジケースを報告する',
    ctaChangelog: '検証・更新履歴を見る',
    ctaEditorial: '編集・査読ポリシーを見る',
  },
};
