export type MaintenanceLang = 'en' | 'ko' | 'ja';
export type IssueStatus = 'fixed' | 'limitation' | 'verified';

export interface LocalizedText {
  en: string;
  ko: string;
  ja: string;
}

export interface ToolMaintenanceRecord {
  id: string;
  name: LocalizedText;
  category: 'developer' | 'security' | 'text' | 'design' | 'ai';
  lastFunctionalCheck: string;
  lastDocReview: string;
  verificationScope: LocalizedText;
  recentChange: LocalizedText;
  issueStatus: IssueStatus;
  issueSummary: LocalizedText;
}

export interface ReleaseUpdateEntry {
  date: string;
  type: 'feature' | 'fix' | 'docs' | 'audit';
  title: LocalizedText;
  summary: LocalizedText;
  affectedTools: string[];
}

export interface KnownIssueLedgerEntry {
  id: string;
  toolId: string;
  toolLabel: LocalizedText;
  status: IssueStatus;
  reportedOrFoundDate: string;
  resolvedDate?: string;
  title: LocalizedText;
  detail: LocalizedText;
  resolution: LocalizedText;
}

export const MAINTENANCE_LATEST_DATE = '2026-12-17';

export const toolMaintenanceRecords: ToolMaintenanceRecord[] = [
  {
    id: 'json-formatter',
    name: { en: 'JSON Formatter & Validator', ko: 'JSON 포매터 & 문법 검사기', ja: 'JSON整形・検証ツール' },
    category: 'developer',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-13',
    verificationScope: {
      en: 'Verified Web Worker parsing, jsonrepair recovery, YAML/CSV conversion, and line/column error reporting against RFC 8259.',
      ko: 'RFC 8259 기준으로 Web Worker 파싱, jsonrepair 복구, YAML/CSV 변환 및 오류 줄·열 위치 계산을 점검했습니다.',
      ja: 'RFC 8259に準拠したWeb Worker解析、jsonrepair修復、YAML/CSV変換、行・列エラー位置特定を検証済みです。',
    },
    recentChange: {
      en: 'Added 8-part technical reference guide with invalid/valid JSON examples and large-payload Web Worker notes.',
      ko: '잘못된/올바른 JSON 비교 예제와 대용량 Web Worker 처리 주의사항을 포함한 8파트 기술 심층 가이드를 추가했습니다.',
      ja: '誤った例・正しい例の比較と大容量Web Worker処理ガイドを含む8パートの技術リファレンスを追加しました。',
    },
    issueStatus: 'limitation',
    issueSummary: {
      en: 'Integers larger than Number.MAX_SAFE_INTEGER (2^53 - 1) lose precision in native JS JSON.parse; convert big IDs to strings first.',
      ko: '브라우저 표준 JSON.parse 특성상 2^53 - 1을 초과하는 큰 정수는 정밀도가 손실되므로 문자열 처리 권장.',
      ja: '標準JSON.parseの仕様上、2^53 - 1を超える整数は精度が失われるため文字列での受け渡しを推奨します。',
    },
  },
  {
    id: 'base64-converter',
    name: { en: 'Base64 Encoder & Decoder', ko: 'Base64 인코더 & 디코더', ja: 'Base64エンコード・デコード' },
    category: 'developer',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-12',
    verificationScope: {
      en: 'Verified RFC 4648 Base64/Base64URL padding restoration, UTF-8 multi-byte round-trips, and data URI stripping.',
      ko: 'RFC 4648 표준 Base64/Base64URL 패딩 복원, UTF-8 한글·이모지 왕복 변환 및 Data URI 접두사 처리를 검증했습니다.',
      ja: 'RFC 4648のパディング補完、UTF-8マルチバイト相互変換、Data URI接頭辞の除去処理を検証済みです。',
    },
    recentChange: {
      en: 'Verified live-mode state sync when toggling URL-safe mode and updated RFC 4648 engineering guide.',
      ko: 'URL-Safe 모드 전환 시 실시간 변환 동작을 점검하고 RFC 4648 기준 기술 가이드를 보강했습니다.',
      ja: 'URL-Safe切替時のリアルタイム変換挙動を確認し、RFC 4648解説ガイドを更新しました。',
    },
    issueStatus: 'verified',
    issueSummary: {
      en: 'No active defects. Binary file uploads process client-side via FileReader.readAsDataURL without network calls.',
      ko: '확인된 결함 없음. 파일 인코딩은 FileReader.readAsDataURL로 브라우저 내부에서만 수행됩니다.',
      ja: '既知の不具合はありません。ファイル変換もFileReader経由でブラウザ内完結します。',
    },
  },
  {
    id: 'url-encoder',
    name: { en: 'URL Encoder & Decoder', ko: 'URL 인코더 & 디코더', ja: 'URLエンコード・デコード' },
    category: 'developer',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-13',
    verificationScope: {
      en: 'Verified encodeURIComponent vs encodeURI handling of reserved delimiters (?, &, =, /) and malformed % sequences.',
      ko: '예약 문자(?, &, =, /) 구분 기준(encodeURIComponent/encodeURI) 및 잘못된 % 시퀀스 예외 처리를 점검했습니다.',
      ja: '予約文字(?, &, =, /)の扱いと不正な%エンコード列に対する例外処理を検証済みです。',
    },
    recentChange: {
      en: 'Published RFC 3986 percent-encoding error diagnostics and query-string edge-case examples.',
      ko: 'RFC 3986 퍼센트 인코딩 오류 사례(이중 인코딩, 공백 + vs %20) 가이드를 보강했습니다.',
      ja: 'RFC 3986に基づく二重エンコードや空白(%20と+)の違いに関する技術解説を追加しました。',
    },
    issueStatus: 'verified',
    issueSummary: {
      en: 'No active defects. Malformed % sequences safely display a parse notice instead of throwing uncaught URIError.',
      ko: '확인된 결함 없음. 잘못된 % 인코딩 입력 시 URIError 중단 없이 안내 메시지를 표시합니다.',
      ja: '既知の不具合はありません。不正な%文字列でもクラッシュせず安全なエラー表示を行います。',
    },
  },
  {
    id: 'jwt-decoder',
    name: { en: 'JWT Decoder & Claims Inspector', ko: 'JWT 디코더 & 클레임 분석기', ja: 'JWTデコーダー・クレーム検証' },
    category: 'developer',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-13',
    verificationScope: {
      en: 'Verified UTF-8 Base64URL claim decoding via TextDecoder, HS256/384/512 local HMAC verification, and exp/iat/nbf timestamp rendering.',
      ko: 'TextDecoder 기반 UTF-8 클레임 디코딩, HS256/384/512 로컬 HMAC 서명 검증 및 exp/iat/nbf 시간 표시를 점검했습니다.',
      ja: 'TextDecoderによるUTF-8クレーム復号、HS256/384/512ローカル検証、exp/iat/nbf表示を検証済みです。',
    },
    recentChange: {
      en: 'Replaced deprecated unescape() with TextEncoder/TextDecoder for UTF-8 tokens and fixed broken card border classes.',
      ko: '비권장 unescape()를 표준 TextEncoder/TextDecoder로 교체하고 카드 테두리 클래스 오타를 수정했습니다.',
      ja: '非推奨のunescape()をTextEncoder/TextDecoderへ置換し、UIボーダー崩れを修正しました。',
    },
    issueStatus: 'fixed',
    issueSummary: {
      en: 'Fixed (2026-12-12): UTF-8 Base64URL encoding/decoding modernization & header/payload border styles. Asymmetric RS256/ES256 verification intentionally requires external JWKS keys.',
      ko: '수정 완료(2026-12-12): UTF-8 클레임 처리 현대화 및 UI 테두리 수정. 비대칭 RS256/ES256 서명 검증은 외부 공개키 미조회 원칙상 클레임 열람만 지원합니다.',
      ja: '修正済み(2026-12-12)：UTF-8復号方式の改善とボーダー表示修正。RS256/ES256署名検証は外部鍵を取得しない設計上、クレーム解析のみ対応しています。',
    },
  },
  {
    id: 'uuid-generator',
    name: { en: 'UUID / GUID Generator', ko: 'UUID / GUID 생성기', ja: 'UUID / GUID 生成ツール' },
    category: 'developer',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-12',
    verificationScope: {
      en: 'Verified RFC 9562 / RFC 4122 Version 4 bit layout, CSPRNG backing, and bulk export formatting.',
      ko: 'RFC 9562/4122 v4 비트 규격, 암호학적 난수 기반 생성 및 대량 복사·서식 옵션을 검증했습니다.',
      ja: 'RFC 9562/4122準拠のUUID v4ビット配置、CSPRNG利用、一括生成フォーマットを検証済みです。',
    },
    recentChange: {
      en: 'Added RFC 9562 technical deep dive comparing UUID v4 vs UUID v7 index locality for relational databases.',
      ko: 'RFC 9562 기준 UUID v4와 v7의 DB 인덱스 단편화 차이를 설명하는 심층 가이드를 추가했습니다.',
      ja: 'RFC 9562に基づくUUID v4とv7のDBインデックス性能比較ガイドを追加しました。',
    },
    issueStatus: 'verified',
    issueSummary: {
      en: 'No active defects. Generates RFC 9562 compliant Version 4 UUIDs locally without Math.random().',
      ko: '확인된 결함 없음. Math.random() 없이 브라우저 CSPRNG로 RFC 규격 UUID v4를 생성합니다.',
      ja: '既知の不具合はありません。Math.random()を使用せず安全にUUID v4を生成します。',
    },
  },
  {
    id: 'unix-timestamp',
    name: { en: 'Unix Timestamp Converter', ko: '유닉스 타임스탬프 변환기', ja: 'UNIXタイムスタンプ変換' },
    category: 'developer',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-12',
    verificationScope: {
      en: 'Verified trimmed numeric threshold (|ts| >= 1e11 for ms), negative pre-1970 epochs, ISO 8601 parsing, and batch line conversion.',
      ko: '공백 포함·음수·소수점 타임스탬프(|ts| >= 1e11 ms 판별), ISO 8601 파싱 및 일괄 변환 오류 처리를 검증했습니다.',
      ja: '空白除去・負数・小数タイムスタンプ(|ts| >= 1e11でms判定)およびISO 8601・一括変換を検証済みです。',
    },
    recentChange: {
      en: 'Fixed whitespace-padded seconds misdetection, localized RelativeTimeFormat to active UI language, and added invalid-input alerts.',
      ko: '공백 포함 초 단위 오판정 수정, 상대 시간 다국어(KO/JA) 현지화 적용 및 잘못된 입력 오류 안내를 추가했습니다.',
      ja: '空白付き秒タイムスタンプ誤判定の修正、相対時刻の多言語化、入力エラー表示を追加しました。',
    },
    issueStatus: 'fixed',
    issueSummary: {
      en: 'Fixed (2026-12-12): Padded 10-digit timestamp precision & localized relative time. Browser numeric parser treats |ts| >= 10^11 as milliseconds.',
      ko: '수정 완료(2026-12-12): 공백 포함 타임스탬프 판별 오류 및 한국어·일본어 상대 시간 출력 수정.',
      ja: '修正済み(2026-12-12)：空白付き秒数値の誤判定および日本語・韓国語での相対時間表示を修正。',
    },
  },
  {
    id: 'regex-tester',
    name: { en: 'Regex Tester & Debugger', ko: '정규표현식 테스터 & 디버거', ja: '正規表現テスター・デバッガー' },
    category: 'developer',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-12',
    verificationScope: {
      en: 'Verified capture groups, flag toggles, replace mode, scroll-synced highlights, and 2,000-match cap on high-frequency patterns.',
      ko: '캡처 그룹, 플래그 전환, 치환 모드, 스크롤 동기화 하이라이트 및 과다 매칭(2,000건 상한) 방어를 점검했습니다.',
      ja: 'キャプチャグループ、フラグ切替、置換、スクロール同期ハイライト、2,000件上限制御を検証済みです。',
    },
    recentChange: {
      en: 'Added highlight overlay scroll synchronization and capped match extraction at 2,000 results to prevent UI hangs.',
      ko: '긴 텍스트 스크롤 시 하이라이트 어긋남을 수정하고 브라우저 멈춤 방지를 위해 매칭 결과 상한(2,000건)을 적용했습니다.',
      ja: '長文スクロール時のハイライトずれを修正し、フリーズ防止のため一致抽出上限(2,000件)を実装しました。',
    },
    issueStatus: 'fixed',
    issueSummary: {
      en: 'Fixed (2026-12-12): Highlight scroll desync and match-loop UI lag. Uses native JS RegExp (PCRE possessive quantifiers unsupported).',
      ko: '수정 완료(2026-12-12): 하이라이트 스크롤 밀림 및 다중 매칭 지연 해결. JS 내장 RegExp 기준(PCRE 전용 문법 미지원).',
      ja: '修正済み(2026-12-12)：ハイライト位置ずれと大量一致時の遅延を解消。JS標準RegExp仕様に準拠します。',
    },
  },
  {
    id: 'diff-checker',
    name: { en: 'Text & Code Diff Checker', ko: '텍스트 & 코드 차이 비교기 (Diff Checker)', ja: 'テキスト・コード差分チェッカー' },
    category: 'developer',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-12',
    verificationScope: {
      en: 'Verified Myers diff line/word comparison, side-by-side & inline views, and whitespace preservation.',
      ko: 'Myers Diff 알고리즘 기반 줄·단어 비교, 분할/통합 보기 및 공백 차이 표기를 점검했습니다.',
      ja: 'Myers差分アルゴリズムの行・単語比較、左右分割・インライン表示、空白差分表示を検証済みです。',
    },
    recentChange: {
      en: 'Expanded Myers diff technical guide with EOL (CRLF vs LF) false-positive troubleshooting.',
      ko: '줄바꿈 문자(CRLF vs LF) 차이로 인한 전체 변경 오인식 해결 가이드를 추가했습니다.',
      ja: '改行コード(CRLF/LF)の違いによる全体差分誤検出の回避ガイドを追加しました。',
    },
    issueStatus: 'verified',
    issueSummary: {
      en: 'No active defects. Normalize mixed CRLF/LF line endings beforehand when comparing cross-OS files.',
      ko: '확인된 결함 없음. OS 간 파일 비교 시 줄바꿈 형식(CRLF/LF)을 일치시키면 정확한 비교가 가능합니다.',
      ja: '既知の不具合はありません。OS間でファイルを比較する際は改行コードの統一を推奨します。',
    },
  },
  {
    id: 'password-generator',
    name: { en: 'Strong Password Generator', ko: '안전한 비밀번호 생성기', ja: '強力なパスワード自動生成' },
    category: 'security',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-13',
    verificationScope: {
      en: 'Verified window.crypto.getRandomValues unbiased modulo sampling, passphrase entropy, and zero localStorage persistence.',
      ko: 'window.crypto.getRandomValues 편향 제거 난수 샘플링, 패스프레이즈 엔트로피 및 저장소 미기록을 검증했습니다.',
      ja: 'window.crypto.getRandomValuesのバイアス除去サンプリングとストレージ非保存を検証済みです。',
    },
    recentChange: {
      en: 'Verified zero persistence across cookies/localStorage and enriched NIST SP 800-63B password entropy guide.',
      ko: '생성된 비밀번호의 쿠키·localStorage 미저장 검증 및 NIST SP 800-63B 엔트로피 해설을 보강했습니다.',
      ja: '生成結果のストレージ非保存を再確認し、NIST SP 800-63Bエントロピー解説を充実させました。',
    },
    issueStatus: 'verified',
    issueSummary: {
      en: 'No active defects. Secrets exist only in volatile memory until copied or closed.',
      ko: '확인된 결함 없음. 생성된 비밀번호는 탭 종료 시 휘발성 메모리에서 즉시 삭제됩니다.',
      ja: '既知の不具合はありません。生成されたパスワードはメモリ上のみに存在し保存されません。',
    },
  },
  {
    id: 'hash-generator',
    name: { en: 'Hash Generator (MD5, SHA-256, SHA-512)', ko: '해시 생성기 (MD5, SHA-256, SHA-512)', ja: 'ハッシュ値生成 (MD5, SHA-256)' },
    category: 'security',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-12',
    verificationScope: {
      en: 'Verified MD5, SHA-1, SHA-256, SHA-512 output vectors against NIST test vectors and UTF-8 byte encoding.',
      ko: 'NIST 테스트 벡터 기준 MD5, SHA-1, SHA-256, SHA-512 다이제스트 출력 및 UTF-8 바이트 인코딩을 검증했습니다.',
      ja: 'NISTテストベクトルに照らしたMD5・SHA-1・SHA-256・SHA-512出力とUTF-8処理を検証済みです。',
    },
    recentChange: {
      en: 'Added security warning clarifying why MD5/SHA-1 are for checksums only while SHA-256+/Argon2 are required for passwords.',
      ko: 'MD5/SHA-1은 체크섬 용도로만 사용하고 비밀번호 해싱에는 Argon2id/bcrypt를 사용해야 하는 보안 가이드를 추가했습니다.',
      ja: 'MD5/SHA-1はチェックサム専用でありパスワード保護には適さない旨の技術ガイドを追加しました。',
    },
    issueStatus: 'verified',
    issueSummary: {
      en: 'No active defects. Very large binary files (>200MB) are subject to single-tab browser memory limits.',
      ko: '확인된 결함 없음. 매우 큰 단일 입력은 브라우저 탭 메모리 한도에 영향을 받을 수 있습니다.',
      ja: '既知の不具合はありません。極端に大きな単一入力はブラウザのメモリ制限に依存します。',
    },
  },
  {
    id: 'text-analyzer',
    name: { en: 'Text Analyzer & Word Counter', ko: '글자수 세기 & 텍스트 분석기', ja: '文字数カウント・テキスト分析' },
    category: 'text',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-12',
    verificationScope: {
      en: 'Verified UTF-8 byte size calculation (3-byte CJK vs 1-byte ASCII), word splitting, and reading-time estimates.',
      ko: 'UTF-8 바이트 계산(한글 3바이트 vs 영문 1바이트), 공백 포함/제외 글자 수 및 읽기 시간 산출을 점검했습니다.',
      ja: 'UTF-8バイト数(日本語3バイト計算)、文字数・単語数カウントおよび読了時間算出を検証済みです。',
    },
    recentChange: {
      en: 'Updated multi-byte UTF-8 vs EUC-KR byte counting guidance for Korean/Japanese forms.',
      ko: '국내 공공·채용 시스템의 UTF-8 vs EUC-KR 바이트 계산 차이 설명을 보강했습니다.',
      ja: 'UTF-8とShift_JIS/EUC-JPのバイト数差異に関する開発者向け解説を更新しました。',
    },
    issueStatus: 'verified',
    issueSummary: {
      en: 'No active defects. Note that compound emoji (ZWJ sequences) may report multiple UTF-16 code units in JavaScript .length.',
      ko: '확인된 결함 없음. 결합 이모지(ZWJ 시퀀스)는 JS 문자열 길이(.length) 특성상 복수 코드 유닛으로 집계될 수 있습니다.',
      ja: '既知の不具合はありません。結合絵文字(ZWJ)はJSのUTF-16コード単位仕様により複数文字扱いとなる場合があります。',
    },
  },
  {
    id: 'markdown-editor',
    name: { en: 'Markdown Live Editor & Previewer', ko: '마크다운 실시간 에디터 & 미리보기', ja: 'Markdown リアルタイムエディター' },
    category: 'text',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-12',
    verificationScope: {
      en: 'Verified GFM table/task-list rendering, XSS HTML escaping, MD/HTML export blobs, and short-document scroll sync.',
      ko: 'GFM 표·체크박스 렌더링, XSS HTML 이스케이프 처리, MD/HTML 내보내기 및 짧은 문서 스크롤 동기화를 점검했습니다.',
      ja: 'GFM表・タスクリスト表示、XSS対策エスケープ、MD/HTML出力、短文スクロール同期を検証済みです。',
    },
    recentChange: {
      en: 'Fixed division-by-zero in scroll sync on non-overflowing documents and aligned FAQ copy with actual XSS escaping behavior.',
      ko: '스크롤 영역이 없는 짧은 문서의 NaN 스크롤 버그를 수정하고, FAQ 설명을 실제 XSS 이스케이프 및 세션 저장 동작과 일치시켰습니다.',
      ja: '非スクロール時のゼロ除算バグを修正し、FAQ記載を実際のXSSエスケープ・セッション動作に一致させました。',
    },
    issueStatus: 'fixed',
    issueSummary: {
      en: 'Fixed (2026-12-12): Scroll sync NaN guard & FAQ accuracy. Raw HTML tags are intentionally escaped for XSS protection; drafts are session-only unless exported.',
      ko: '수정 완료(2026-12-12): 스크롤 0 나누기 방지 및 FAQ 일치화. XSS 보안상 원시 HTML 태그는 의도적으로 이스케이프됩니다.',
      ja: '修正済み(2026-12-12)：スクロール同期のゼロ除算対策とFAQ整合性改善。生HTMLはXSS防止のためエスケープされます。',
    },
  },
  {
    id: 'color-converter',
    name: { en: 'Color Code Converter (HEX, RGB, HSL)', ko: '컬러 코드 변환기 (HEX, RGB, HSL)', ja: 'カラーコード変換ツール' },
    category: 'design',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-12',
    verificationScope: {
      en: 'Verified colord HEX/RGB/HSL/CMYK math and WCAG AA/AAA relative luminance contrast ratios.',
      ko: 'colord 기반 HEX/RGB/HSL/CMYK 색공간 변환 및 WCAG AA/AAA 명도 대비 계산을 검증했습니다.',
      ja: 'colordによるHEX/RGB/HSL/CMYK変換およびWCAG AA/AAAコントラスト比計算を検証済みです。',
    },
    recentChange: {
      en: 'Added WCAG 2.1 contrast accessibility guidelines and CSS custom property formatting examples.',
      ko: 'WCAG 2.1 웹 접근성 명도 대비 기준 및 CSS 변수 활용 가이드를 추가했습니다.',
      ja: 'WCAG 2.1コントラスト基準およびCSSカスタムプロパティ解説を追加しました。',
    },
    issueStatus: 'verified',
    issueSummary: {
      en: 'No active defects. CMYK values use standard mathematical conversion without print ICC color profiles.',
      ko: '확인된 결함 없음. CMYK 변환은 수식 기반 근사치이며 인쇄용 ICC 프로파일은 별도 확인이 필요합니다.',
      ja: '既知の不具合はありません。CMYKは標準換算値であり、印刷入稿時はICCプロファイルの確認が必要です。',
    },
  },
  {
    id: 'qr-code',
    name: { en: 'QR Code Generator', ko: 'QR 코드 생성기', ja: 'QRコード作成ツール' },
    category: 'design',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-17',
    verificationScope: {
      en: 'Verified Reed-Solomon L/M/Q/H error correction rendering, Wi-Fi/vCard payload formatting, and PNG/SVG export.',
      ko: 'Reed-Solomon L/M/Q/H 오류 정정 단계, Wi-Fi/vCard 포맷 및 PNG/SVG 내보내기를 점검했습니다.',
      ja: 'Reed-Solomon誤り訂正レベル、Wi-Fi/vCard形式、PNG/SVGダウンロード動作を検証済みです。',
    },
    recentChange: {
      en: 'Updated Privacy Policy disclosure to note optional remote Logo URL fetching directly from browser canvas.',
      ko: '선택적 로고 URL 입력 시 브라우저가 해당 외부 이미지에 직접 접근하는 동작을 개인정보 처리방침에 명확히 공개했습니다.',
      ja: '任意ロゴURL指定時のブラウザ直接画像取得についてプライバシーポリシーへ明記しました。',
    },
    issueStatus: 'limitation',
    issueSummary: {
      en: 'Known browser CORS rule: If an external Logo URL lacks Access-Control-Allow-Origin headers, PNG canvas export may be tainted by browser security (SVG export still works).',
      ko: '브라우저 CORS 제한: CORS 헤더가 없는 외부 로고 URL 사용 시 PNG 다운로드가 브라우저에서 차단될 수 있으며, 이 경우 SVG 내보내기를 권장합니다.',
      ja: 'CORS制約：CORS未対応の外部ロゴURLを指定するとPNG保存がブロックされる場合があります（SVG保存は利用可能）。',
    },
  },
  {
    id: 'image-compressor',
    name: { en: 'Image Compressor & Optimizer', ko: '이미지 압축 & 용량 최적화기', ja: '画像圧縮・軽量化ツール' },
    category: 'design',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-12',
    verificationScope: {
      en: 'Verified Canvas JPEG/PNG/WebP re-encoding, EXIF metadata stripping via canvas draw, and zero upload calls.',
      ko: 'Canvas 기반 JPEG/PNG/WebP 재인코딩, EXIF 메타데이터 자동 제거 및 서버 업로드 없음을 검증했습니다.',
      ja: 'Canvas再エンコードによるJPEG/PNG/WebP圧縮、EXIF削除、サーバー非送信を検証済みです。',
    },
    recentChange: {
      en: 'Documented browser WebP/PNG lossless vs lossy quality behavior and memory limits for 4K+ assets.',
      ko: 'WebP/JPEG 손실 압축과 PNG 비손실 특성 및 고해상도 이미지 처리 한계 가이드를 추가했습니다.',
      ja: 'WebP/JPEG/PNGの圧縮特性と高解像度画像処理時のメモリガイドを追加しました。',
    },
    issueStatus: 'limitation',
    issueSummary: {
      en: 'Browser Canvas draws flatten animated GIF/WebP frames to a single still frame and strip EXIF metadata automatically.',
      ko: 'HTML5 Canvas 재인코딩 특성상 애니메이션 GIF/WebP는 첫 프레임 정지 이미지로 변환되며 EXIF 정보는 제거됩니다.',
      ja: 'HTML5 Canvas仕様によりアニメーション画像のアニメーションは保持されず、EXIF情報も自動削除されます。',
    },
  },
  {
    id: 'function-calling-builder',
    name: { en: 'Function Calling Payload Builder', ko: '함수 호출 페이로드 빌더', ja: 'Function Calling ペイロードビルダー' },
    category: 'ai',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-13',
    verificationScope: {
      en: 'Verified OpenAI tools[], Anthropic input_schema, and Gemini functionDeclarations JSON schema generation.',
      ko: 'OpenAI tools[], Anthropic input_schema, Gemini functionDeclarations JSON 스키마 생성을 점검했습니다.',
      ja: 'OpenAI tools[]・Anthropic input_schema・Gemini functionDeclarations形式の出力構造を検証済みです。',
    },
    recentChange: {
      en: 'Updated cross-provider tool calling documentation with strict-mode schema constraints.',
      ko: '프로바이더별 Strict Schema 제약 조건을 다룬 실무 가이드를 보강했습니다.',
      ja: '各プロバイダーのStrictスキーマ制約に関する実装ガイドを更新しました。',
    },
    issueStatus: 'verified',
    issueSummary: {
      en: 'No active defects. Always keep additionalProperties: false when targeting OpenAI Structured Outputs strict mode.',
      ko: '확인된 결함 없음. OpenAI Strict Mode 사용 시 additionalProperties: false 옵션을 함께 검증하세요.',
      ja: '既知の不具合はありません。OpenAI Strictモード利用時はadditionalProperties: falseの指定を確認してください。',
    },
  },
  {
    id: 'json-schema-generator',
    name: { en: 'JSON Schema Generator', ko: 'JSON 스키마 생성기', ja: 'JSONスキーマジェネレーター' },
    category: 'ai',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-12',
    verificationScope: {
      en: 'Verified Draft-07 schema inference from nested objects/arrays and required field toggling.',
      ko: '중첩 객체·배열 샘플로부터 Draft-07 스키마 추론 및 required 속성 자동 생성을 검증했습니다.',
      ja: 'ネストされたオブジェクト・配列からのDraft-07スキーマ推論とrequired属性生成を検証済みです。',
    },
    recentChange: {
      en: 'Added Structured Outputs nullable vs optional property examples in technical reference.',
      ko: '구조화 출력(Structured Outputs)용 nullable과 optional 속성 구분 가이드를 추가했습니다.',
      ja: '構造化出力におけるnullable型と任意プロパティの使い分けガイドを追加しました。',
    },
    issueStatus: 'verified',
    issueSummary: {
      en: 'No active defects. Null values in single-item samples infer type null until union types are manually refined.',
      ko: '확인된 결함 없음. 단일 샘플의 null 필드는 수동으로 유니온 타입(["string", "null"]) 보완이 필요할 수 있습니다.',
      ja: '既知の不具合はありません。単一サンプル内のnull値は必要に応じて手動でUnion型に調整してください。',
    },
  },
  {
    id: 'json-to-ts',
    name: { en: 'JSON to TypeScript Converter', ko: 'JSON to TypeScript 인터페이스 변환기', ja: 'JSON to TypeScript 型定義変換' },
    category: 'ai',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-12',
    verificationScope: {
      en: 'Verified recursive interface extraction, mixed array union typing, and optional property formatting.',
      ko: '재귀 인터페이스 분리, 혼합 배열 유니온 타입 추론 및 선택적 속성 표기를 점검했습니다.',
      ja: '再帰インターフェース抽出、混合配列のUnion型推論、オプショナル表現を検証済みです。',
    },
    recentChange: {
      en: 'Removed unused legacy backup component from pages directory and updated Zod/TS boundary guide.',
      ko: '페이지 디렉터리 내 미사용 레거시 백업 파일을 정리하고 런타임 검증(Zod) 연계 가이드를 보강했습니다.',
      ja: '未使用だったレガシーバックアップファイルを削除し、Zod実行時検証のガイドを追加しました。',
    },
    issueStatus: 'verified',
    issueSummary: {
      en: 'No active defects. Empty arrays infer any[] or unknown[] because runtime sample elements are absent.',
      ko: '확인된 결함 없음. 빈 배열([]) 샘플은 요소 정보가 없어 타입 추론 후 구체 타입 지정이 권장됩니다.',
      ja: '既知の不具合はありません。空配列([])サンプルは要素情報がないため出力後に具体的な型を指定してください。',
    },
  },
  {
    id: 'token-counter',
    name: { en: 'AI Token Counter & Cost Calculator', ko: 'AI 토큰 계산기 및 비용 예측기', ja: 'AIトークン計算機・コスト見積もり' },
    category: 'ai',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-13',
    verificationScope: {
      en: 'Verified client-bundled gpt-tokenizer BPE counting and 1,000-request USD projection arithmetic.',
      ko: '클라이언트 내장 gpt-tokenizer BPE 토큰 계산 및 1,000건 호출 기준 USD 예상 비용 산출을 점검했습니다.',
      ja: '内蔵gpt-tokenizerによるローカルBPE計算および1,000回呼出あたりのコスト算出を検証済みです。',
    },
    recentChange: {
      en: 'Updated Terms and technical guide clarifying BPE baseline accuracy vs non-OpenAI SentencePiece tokenizers.',
      ko: '타사 토크나이저(SentencePiece 등)와의 근사치 차이와 요금 단가 변동 주의사항을 이용약관 및 가이드에 명시했습니다.',
      ja: '他社トークナイザーとの概算差およびAPI料金改定に関する注記を規約・技術ガイドに明記しました。',
    },
    issueStatus: 'limitation',
    issueSummary: {
      en: 'Uses OpenAI BPE tokenizer locally; Claude and Gemini token counts and USD pricing table figures are approximations subject to vendor changes.',
      ko: 'OpenAI BPE 기준 로컬 토크나이저를 사용하므로 Claude·Gemini 토큰 수와 요금 표는 참고용 근사치입니다.',
      ja: 'OpenAI BPEベースの計算のため、ClaudeやGeminiのトークン数および料金表は概算値となります。',
    },
  },
  {
    id: 'llm-optimizer',
    name: { en: 'LLM Context Optimizer', ko: 'LLM 컨텍스트 압축 및 최적화기', ja: 'LLMコンテキストオプティマイザー' },
    category: 'ai',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-12',
    verificationScope: {
      en: 'Verified comment stripping, whitespace normalization, and Markdown bundle output.',
      ko: '주석 제거, 불필요한 공백 정규화 및 Markdown 코드 컨텍스트 병합 동작을 점검했습니다.',
      ja: 'コメント除去・余白圧縮・Markdownコンテキスト結合の出力ロジックを検証済みです。',
    },
    recentChange: {
      en: 'Added semantic vs syntactic compression trade-off guide to prevent accidental string-literal corruption.',
      ko: '문자열 리터럴 내 주석 패턴 손상을 피하기 위한 압축 수준별 주의사항을 가이드에 반영했습니다.',
      ja: '文字列リテラル内の誤削除を防ぐための圧縮レベル選択ガイドを追加しました。',
    },
    issueStatus: 'verified',
    issueSummary: {
      en: 'No active defects. Review code blocks before passing aggressive comment-stripped output to production builds.',
      ko: '확인된 결함 없음. 정규식 기반 주석 제거 후 코드 문자열 리터럴 유지 여부를 최종 확인하세요.',
      ja: '既知の不具合はありません。積極的なコメント除去を行う場合は文字列内記法の保持を確認してください。',
    },
  },
  {
    id: 'prompt-wrapper',
    name: { en: 'Prompt Wrapper & XML Tag Formatter', ko: '프롬프트 래퍼 & XML 태그 포매터', ja: 'プロンプトラッパー & XMLタグ整形' },
    category: 'ai',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-12',
    verificationScope: {
      en: 'Verified XML boundary wrapping for system instructions, context blocks, and user queries.',
      ko: '시스템 지침, 컨텍스트 문서, 사용자 질의 영역의 XML 태그 경계 래핑을 점검했습니다.',
      ja: 'システム指示・参照コンテキスト・ユーザー入力のXML境界タグ生成を検証済みです。',
    },
    recentChange: {
      en: 'Added Anthropic/Claude XML boundary delimiter comparison and injection mitigation guide.',
      ko: 'XML 경계 구분자를 활용한 지시사항·데이터 분리 및 프롬프트 인젝션 완화 가이드를 보강했습니다.',
      ja: 'XMLタグ境界による指示と入力データの分離およびインジェクション対策ガイドを追加しました。',
    },
    issueStatus: 'verified',
    issueSummary: {
      en: 'No active defects. Escape matching closing tags inside untrusted user data when embedding into XML blocks.',
      ko: '확인된 결함 없음. 신뢰할 수 없는 사용자 입력 내부에 동일 닫는 태그가 포함되면 별도 이스케이프가 필요합니다.',
      ja: '既知の不具合はありません。外部入力内に同名の閉じタグが含まれる場合はエスケープ処理を推奨します。',
    },
  },
  {
    id: 'chunking-simulator',
    name: { en: 'RAG Text Chunking Simulator', ko: 'RAG 텍스트 청킹 시뮬레이터', ja: 'RAG テキストチャンキングシミュレーター' },
    category: 'ai',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-13',
    verificationScope: {
      en: 'Verified chunk size, overlap window stepping, and visual boundary highlight calculation.',
      ko: '청크 크기, 오버랩 윈도우 슬라이딩 및 경계 시각화 하이라이트 계산을 검증했습니다.',
      ja: 'チャンクサイズ・オーバーラップ幅の分割処理および視覚ハイライトを検証済みです。',
    },
    recentChange: {
      en: 'Updated RAG chunking trade-off guide covering overlap dilution and table splitting risks.',
      ko: 'RAG 검색 시 오버랩 과다로 인한 중복 및 Markdown 표 분리 깨짐 방지 가이드를 보강했습니다.',
      ja: 'RAG検索時のオーバーラップ過多やMarkdown表分断を防ぐ設計ガイドを追加しました。',
    },
    issueStatus: 'verified',
    issueSummary: {
      en: 'No active defects. Uses character/token sliding windows visually; production pipelines should preserve Markdown headings.',
      ko: '확인된 결함 없음. 실무 RAG 파이프라인에서는 제목 계층 메타데이터 보존 전략을 병행하세요.',
      ja: '既知の不具合はありません。実運用のRAGでは見出し階層メタデータの付与をあわせて検討してください。',
    },
  },
  {
    id: 'system-prompt',
    name: { en: 'System Prompt Generator', ko: '시스템 프롬프트 생성기', ja: 'システムプロンプトジェネレーター' },
    category: 'ai',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-12',
    verificationScope: {
      en: 'Verified role, tone, constraints, and JSON output format template assembly.',
      ko: '역할(Persona), 톤, 제약 조건 및 JSON 출력 형식 템플릿 조립 동작을 점검했습니다.',
      ja: 'ペルソナ・トーン・制約・JSON出力テンプレートの組み立て動作を検証済みです。',
    },
    recentChange: {
      en: 'Updated System Prompt engineering guide with negative-constraint conflict diagnostics.',
      ko: '상충되는 부정 제약 조건 방지 및 역할 고정 지침 가이드를 보강했습니다.',
      ja: '競合する制約条件の回避および出力形式固定のための技術ガイドを追加しました。',
    },
    issueStatus: 'verified',
    issueSummary: {
      en: 'No active defects.',
      ko: '확인된 결함 없음.',
      ja: '既知の不具合はありません。',
    },
  },
  {
    id: 'prompt-variable-injector',
    name: { en: 'Prompt Variable Injector', ko: '프롬프트 변수 주입기 (템플릿)', ja: 'プロンプト変数インジェクター' },
    category: 'ai',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-12',
    verificationScope: {
      en: 'Verified {{variable}} placeholder detection and dynamic substitution across multi-line templates.',
      ko: '{{variable}} 플레이스홀더 자동 추출 및 다중 줄 템플릿 동적 치환을 검증했습니다.',
      ja: '{{変数}}プレースホルダーの自動抽出と複数行テンプレート置換を検証済みです。',
    },
    recentChange: {
      en: 'Documented double-brace escaping when embedding JSON objects alongside Mustache variables.',
      ko: '템플릿 내부에 JSON 예시와 Mustache 변수를 함께 쓸 때의 중괄호 충돌 예제를 추가했습니다.',
      ja: 'JSONコードとMustache変数を併用する際の中括弧エスケープ例を技術ガイドに追加しました。',
    },
    issueStatus: 'verified',
    issueSummary: {
      en: 'No active defects.',
      ko: '확인된 결함 없음.',
      ja: '既知の不具合はありません。',
    },
  },
  {
    id: 'prompt-token-splitter',
    name: { en: 'Prompt Token Splitter', ko: '프롬프트 토큰 분할기', ja: 'プロンプトトークン分割ツール' },
    category: 'ai',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-12',
    verificationScope: {
      en: 'Verified token-budgeted document partitioning and individual chunk copy actions.',
      ko: '토큰 예산 기준 장문 분할 및 파트별 복사 동작을 검증했습니다.',
      ja: 'トークン予算ベースの長文分割と各チャンクのコピー動作を検証済みです。',
    },
    recentChange: {
      en: 'Added context-window budget calculation tips reserving headroom for system instructions and completion tokens.',
      ko: '시스템 프롬프트와 응답 출력 토큰 여유분을 확보하는 컨텍스트 예산 설계 가이드를 추가했습니다.',
      ja: 'システム指示や出力トークン分の余白を確保するコンテキスト予算配分ガイドを追加しました。',
    },
    issueStatus: 'verified',
    issueSummary: {
      en: 'No active defects.',
      ko: '확인된 결함 없음.',
      ja: '既知の不具合はありません。',
    },
  },
  {
    id: 'llm-parameter-playground',
    name: { en: 'LLM Parameter Playground', ko: 'LLM 파라미터 플레이그라운드', ja: 'LLMパラメータプレイグラウンド' },
    category: 'ai',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-12',
    verificationScope: {
      en: 'Verified Temperature, Top-P, Frequency Penalty, and Presence Penalty simulation controls.',
      ko: 'Temperature, Top-P, Frequency/Presence Penalty 파라미터 시뮬레이션 제어를 점검했습니다.',
      ja: 'Temperature・Top-P・各種ペナルティのシミュレーション操作を検証済みです。',
    },
    recentChange: {
      en: 'Updated production guidance recommending adjusting either Temperature or Top-P independently.',
      ko: '실무에서 Temperature와 Top-P를 동시에 극단적으로 조정하지 않는 모범 사례 가이드를 보강했습니다.',
      ja: 'TemperatureとTop-Pを同時に極端変更しない運用ベストプラクティスを追加しました。',
    },
    issueStatus: 'verified',
    issueSummary: {
      en: 'No active defects. Output presets are educational behavioral simulations rather than live LLM API inference calls.',
      ko: '확인된 결함 없음. 외부 LLM API를 호출하지 않는 교육용 로컬 파라미터 시뮬레이터입니다.',
      ja: '既知の不具合はありません。外部APIを呼び出さないローカル挙動シミュレーターです。',
    },
  },
  {
    id: 'xml-guardrail-generator',
    name: { en: 'XML Guardrail Generator', ko: 'XML 가드레일 생성기', ja: 'XMLガードレールジェネレーター' },
    category: 'ai',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-12',
    verificationScope: {
      en: 'Verified structured guardrail XML generation for role, rules, output format, and few-shot boundaries.',
      ko: '역할·제약 규칙·출력 형식·예시를 분리하는 XML 가드레일 생성 로직을 점검했습니다.',
      ja: '役割・禁止事項・出力形式・例文を構造化するXMLガードレール生成を検証済みです。',
    },
    recentChange: {
      en: 'Added prompt-injection defense architecture guide alongside XML boundary templates.',
      ko: '프롬프트 인젝션 방어를 위한 지시·입력 격리 아키텍처 가이드를 보강했습니다.',
      ja: 'プロンプトインジェクション対策のためのXML境界分離ガイドを追加しました。',
    },
    issueStatus: 'verified',
    issueSummary: {
      en: 'No active defects. Application-level schema validation should always complement prompt-level guardrails.',
      ko: '확인된 결함 없음. 프롬프트 가드레일은 애플리케이션 서버 단의 JSON 스키마 검증과 함께 적용하세요.',
      ja: '既知の不具合はありません。プロンプト制御と並行してアプリ側でのスキーマ検証も実施してください。',
    },
  },
  {
    id: 'few-shot-builder',
    name: { en: 'Few-Shot Example Builder', ko: '퓨샷 예시 빌더 (Few-Shot Builder)', ja: 'Few-Shot 例文ビルダー' },
    category: 'ai',
    lastFunctionalCheck: '2026-12-12',
    lastDocReview: '2026-12-12',
    verificationScope: {
      en: 'Verified multi-pair example authoring and JSON/XML compilation with dynamic addition/removal.',
      ko: '다중 입출력 예시 쌍 편집 및 JSON/XML 포맷 컴파일 동작을 점검했습니다.',
      ja: '複数の入出力サンプル編集およびJSON/XMLフォーマット変換を検証済みです。',
    },
    recentChange: {
      en: 'Added edge-case label balance guidance to avoid class-imbalance bias in Few-Shot classification prompts.',
      ko: 'Few-Shot 분류 프롬프트의 레이블 편향을 줄이기 위한 균형 예시 구성 가이드를 추가했습니다.',
      ja: 'Few-Shot分類におけるラベル偏りを防ぐサンプルバランス設計ガイドを追加しました。',
    },
    issueStatus: 'verified',
    issueSummary: {
      en: 'No active defects.',
      ko: '확인된 결함 없음.',
      ja: '既知の不具合はありません。',
    },
  },
];

export const toolMaintenanceMap: Record<string, ToolMaintenanceRecord> = toolMaintenanceRecords.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<string, ToolMaintenanceRecord>
);

export const siteReleaseHistory: ReleaseUpdateEntry[] = [
  {
    date: '2026-12-17',
    type: 'audit',
    title: {
      en: 'Real Prior-Consent Script Gating for Analytics & Ads + Privacy Policy Alignment',
      ko: '쿠키 동의 기반 광고·분석 스크립트 사전 차단 구현 및 개인정보 처리방침 정합성 개선',
      ja: '事前Cookie同意による広告・解析スクリプト制御の実装およびプライバシーポリシー整合化',
    },
    summary: {
      en: 'Removed unconditional head/body loading of Google AdSense, Kakao AdFit, GA4, Microsoft Clarity, and Naver Analytics. Added explicit Accept All vs. Essential Only controls, footer & Privacy Policy revocation UI, and clearly separated local tool input processing from consent-gated visit telemetry.',
      ko: '페이지 로드 시 자동 실행되던 Google 애드센스, 카카오 애드핏, GA4, Microsoft Clarity, 네이버 애널리틱스 스크립트를 실제 쿠키 동의 상태(devtoolz-cookie-consent === accepted) 이후에만 로드되도록 전환했습니다. 또한 푸터·개인정보방침 내 동의 변경/철회 기능과 도구 입력 데이터 vs 사이트 방문 정보 구분 고지를 반영했습니다.',
      ja: 'Google AdSense・Kakao AdFit・GA4・Microsoft Clarity・Naver Analyticsの無条件読み込みを廃止し、明示的同意後にのみ動的ロードするよう改修しました。フッターとポリシーページに同意撤回UIを追加し、ツール入力データと閲覧情報の区分を明確化しました。',
    },
    affectedTools: ['qr-code', 'privacy', 'home'],
  },
  {
    date: '2026-12-13',
    type: 'audit',
    title: {
      en: 'Trust & Governance Architecture: Editorial Policy, 28-Tool Methodology & Structured Bug Reporting',
      ko: '신뢰성 및 운영 거버넌스 고도화: 편집·검수 정책, 28개 도구 검증 방법론 및 오류 제보 작성기 도입',
      ja: '信頼性・運用ガバナンス拡充：編集ポリシー、全28ツール技術検証手法、構造化バグ報告の導入',
    },
    summary: {
      en: 'Published dedicated Editorial Policy (/editorial-policy/) and Verification Methodology (/methodology/) pages detailing spec vectors, CSPRNG/XSS safeguards, and 0 KB network boundaries for all 28 utilities. Upgraded Contact with a local structured bug-report builder and synchronized operator disclosures across About, Privacy, Terms, and static crawler HTML.',
      ko: '콘텐츠 작성·검수 기준을 명시한 편집 정책(/editorial-policy/)과 28개 전체 도구의 표준 테스트 벡터·보안 가드·네트워크 경계를 공개하는 기술 검증 방법론(/methodology/) 페이지를 신설했습니다. 또한 문의하기에 구조화된 오류 제보 작성기를 추가하고 소개·개인정보방침·약관의 2026-12-13 정기 감사 내용을 React와 정적 HTML에 동기화했습니다.',
      ja: '執筆・査読基準を定めた編集ポリシー（/editorial-policy/）と全28ツールの検証手法・テストベクターを公開する技術検証ページ（/methodology/）を新設しました。お問い合わせ画面に構造化バグ報告ビルダーを追加し、会社情報・プライバシー・規約の2026-12-13監査内容を静的HTMLとも完全同期しました。',
    },
    affectedTools: ['json-formatter', 'jwt-decoder', 'password-generator', 'token-counter'],
  },
  {
    date: '2026-12-13',
    type: 'docs',
    title: {
      en: 'Technical Blog Overhaul: 5 Core Categories & 18 Trilingual Engineering Articles',
      ko: '기술 블로그 전면 개편: 5대 전문 카테고리 체계화 및 18편 3개국어 아티클 확충',
      ja: '技術ブログ全面刷新：5つの専門カテゴリ体系化＆18本の3言語エンジニアリング記事公開',
    },
    summary: {
      en: 'Reorganized the engineering blog into 5 numbered disciplines (Data & JSON, Web Security, Programming, AI Engineering, Production Troubleshooting), audited all 14 existing articles across EN/KO/JA with verified execution outputs, and published 4 new deep dives on BPE tokenization, RAG chunking overlap, strict Function Calling schemas, and API encoding/64-bit ID incidents.',
      ko: '기술 블로그를 01~05 5대 전문 분야로 재편하고 기존 14개 아티클을 작성 목적·작성자/검수자·실행 결과·공식 출처 기준으로 EN/KO/JA 동등 품질로 재작성했습니다. 또한 BPE 토크나이저 예산, RAG 청킹 오버랩, Function Calling 스키마 검증, API 인코딩·64비트 ID 장애 사례 4편을 신규 발행해 총 18편을 구축했습니다.',
      ja: '技術ブログを01〜05の5領域へ再編し、既存14記事を執筆目的・著者/査読者・独立実行結果・公式出典付きで3言語同水準に刷新しました。さらにBPEトークン予算、RAGチャンク分割、Function Calling検証、API文字コード/64bit ID障害の4記事を追加し全18本を公開しました。',
    },
    affectedTools: ['token-counter', 'chunking-simulator', 'function-calling-builder', 'url-encoder'],
  },
  {
    date: '2026-12-12',
    type: 'fix',
    title: {
      en: 'Tool Runtime Bugfixes & Per-Tool Maintenance Ledger Launch',
      ko: '도구 런타임 오류 수정 및 도구별 검수·알려진 이슈 추적 체계 도입',
      ja: 'ツール実行バグ修正およびツール別検証・既知課題台帳の公開',
    },
    summary: {
      en: 'Fixed UTF-8 Base64URL decoding and broken card borders in JWT Decoder, whitespace-padded timestamp millisecond misdetection & KO/JA relative time localization in Unix Timestamp Converter, division-by-zero scroll sync in Markdown Editor, and highlight scroll sync + 2,000-match cap in Regex Tester. Published per-tool verification dates and the /changelog/ audit registry.',
      ko: 'JWT 디코더의 UTF-8 Base64URL 복호화 및 테두리 스타일 오류 수정, 유닉스 타임스탬프 공백 포함 초 단위 오판정 수정 및 다국어 상대 시간 적용, 마크다운 에디터 짧은 문서 스크롤 0 나누기 방어, 정규식 테스터 하이라이트 스크롤 동기화 및 2,000건 매칭 상한을 실제 수정하고 도구별 검수 이력·오류 제보 체계를 구축했습니다.',
      ja: 'JWTデコーダーのUTF-8復号改善と枠線修正、UNIXタイムスタンプの空白付き秒判定修正と相対時刻の多言語化、Markdownエディターのスクロールゼロ除算対策、正規表現テスターのハイライト同期と2,000件上限制御を実施し、ツール別検証履歴を公開しました。',
    },
    affectedTools: ['jwt-decoder', 'unix-timestamp', 'markdown-editor', 'regex-tester'],
  },
  {
    date: '2026-12-12',
    type: 'audit',
    title: {
      en: 'Single Canonical Tool Registry & Policy/Static HTML Unification',
      ko: '단일 도구 레지스트리 통합 및 약관·개인정보처리방침 정적 HTML 100% 일치화',
      ja: '単一ツールレジストリ統合およびポリシー・静的HTMLの完全一致化',
    },
    summary: {
      en: 'Unified sitemap.xml, static pre-rendered HTML, React Router, and Home/Sidebar navigation on one canonical 28-tool registry with build-time link validation. Audited network behavior across all 28 tools and aligned Privacy Policy, About, Terms, and Contact across EN/KO/JA with full disclosure of AdSense, Kakao AdFit, GA4, Microsoft Clarity, and Naver Analytics.',
      ko: '28개 도구·14개 블로그의 라우팅·사이트맵·정적 HTML을 단일 기준(siteRegistry)으로 통합하고 빌드 시 깨진 링크를 자동 검증하도록 개선했습니다. 전 도구 네트워크 점검 결과와 5개 외부 광고·분석 서비스 내역을 소개·개인정보방침·약관의 React 화면과 정적 HTML에 동일하게 반영했습니다.',
      ja: '全28ツール・14記事のルーティング、サイトマップ、静的HTMLを単一レジストリへ統合しビルド時リンク検証を導入しました。全ツールの通信監査に基づき、広告・解析パートナー情報を含むポリシー文面をReactと静的HTMLで完全一致させました。',
    },
    affectedTools: ['qr-code', 'markdown-editor', 'json-to-ts'],
  },
  {
    date: '2026-12-12',
    type: 'docs',
    title: {
      en: '8-Part Engineering Deep Guides & 14 Trilingual Blog Rewrites',
      ko: '28개 도구 8파트 기술 심층 가이드 & 14개 기술 블로그 3개국어 전면 개편',
      ja: '全28ツールの8パート技術詳細ガイド＆14本の技術ブログ3言語全面改訂',
    },
    summary: {
      en: 'Expanded all 28 developer & AI utilities with specification references, failure analysis, invalid-vs-valid comparisons, scale/security boundaries, and IDE workflows; rewrote all 14 blog articles in Korean, Japanese, and English with executable code samples and RFC citations.',
      ko: '전체 28개 도구에 표준 규격, 오류 원인, 잘못된/올바른 예 비교, 성능·보안 주의사항, 개발 환경 연계를 추가하고 14개 기술 블로그 아티클을 실행 코드 예제와 RFC/W3C 출처 기준으로 한국어·일본어·영어 동등 품질로 재작성했습니다.',
      ja: '全28ツールに仕様解説・エラー解析・比較例・セキュリティ限界・開発環境連携を追加し、14本の技術記事を3言語とも実行可能コード例とRFC引用付きで刷新しました。',
    },
    affectedTools: ['json-formatter', 'regex-tester', 'password-generator', 'token-counter'],
  },
  {
    date: '2026-09-18',
    type: 'feature',
    title: {
      en: 'AI Prompt Engineering Suite & Web Worker JSON Pipeline',
      ko: 'AI 프롬프트 엔지니어링 도구 13종 확장 및 JSON Web Worker 비동기 처리',
      ja: 'AIプロンプトエンジニアリングツール13種拡充＆JSON Web Worker処理対応',
    },
    summary: {
      en: 'Added Function Calling Builder, JSON Schema Generator, Prompt Token Splitter, XML Guardrail Generator, and RAG Chunking Simulator; offloaded large JSON parsing to a dedicated browser Web Worker.',
      ko: '함수 호출 빌더, JSON 스키마 생성기, 토큰 분할기, XML 가드레일, RAG 청킹 시뮬레이터를 추가하고 대용량 JSON 파싱을 전용 Web Worker로 분리했습니다.',
      ja: 'Function CallingビルダーやJSONスキーマ生成などAI向けツールを拡充し、大容量JSON処理をWeb Worker化しました。',
    },
    affectedTools: ['function-calling-builder', 'json-schema-generator', 'json-formatter', 'chunking-simulator'],
  },
  {
    date: '2026-05-10',
    type: 'feature',
    title: {
      en: 'Trilingual Localization (EN/KO/JA) & Technical Blog Series Launch',
      ko: '영어·한국어·일본어 3개국어 지원 및 엔지니어링 블로그 시리즈 오픈',
      ja: '英語・韓国語・日本語の3言語対応および技術ブログシリーズ公開',
    },
    summary: {
      en: 'Launched localized URL routing (/, /ko/, /ja/), static SEO pre-rendering, and 14 core web engineering & cryptography articles.',
      ko: '다국어 경로(/, /ko/, /ja/), 정적 프리렌더링, 웹 표준 및 암호화 관련 14편의 기술 블로그를 정식 출시했습니다.',
      ja: '多言語URLルーティングと静的プリレンダリング、Web開発・暗号技術に関する14本の技術記事を公開しました。',
    },
    affectedTools: ['base64-converter', 'uuid-generator', 'diff-checker'],
  },
];

export const knownIssuesLedger: KnownIssueLedgerEntry[] = [
  {
    id: 'KI-2026-01',
    toolId: 'jwt-decoder',
    toolLabel: { en: 'JWT Decoder', ko: 'JWT 디코더', ja: 'JWTデコーダー' },
    status: 'fixed',
    reportedOrFoundDate: '2026-12-12',
    resolvedDate: '2026-12-12',
    title: {
      en: 'Deprecated unescape() UTF-8 helper & broken card divider borders',
      ko: '비권장 unescape() UTF-8 처리 및 카드 구분선 CSS 클래스 오타 수정',
      ja: '非推奨unescape()処理およびカード境界線CSSクラスの修正',
    },
    detail: {
      en: 'JWT encode/decode previously used unescape(encodeURIComponent()) and contained invalid Tailwind border utility names on Header/Payload cards.',
      ko: '기존 UTF-8 인코딩/디코딩이 deprecated 함수에 의존하고 있었으며 Header/Payload 영역 테두리 클래스명에 오타가 있었습니다.',
      ja: 'UTF-8変換に非推奨関数が使用されており、ヘッダー・ペイロード表示枠のTailwindクラス名に誤記がありました。',
    },
    resolution: {
      en: 'Fixed on 2026-12-12 using standard TextEncoder/TextDecoder and valid Tailwind border-*-100 classes.',
      ko: '2026-12-12 표준 TextEncoder/TextDecoder로 마이그레이션하고 border 클래스 오타를 수정 완료했습니다.',
      ja: '2026-12-12にTextEncoder/TextDecoderへ移行し、ボーダークラスを修正しました。',
    },
  },
  {
    id: 'KI-2026-02',
    toolId: 'unix-timestamp',
    toolLabel: { en: 'Unix Timestamp', ko: '유닉스 타임스탬프', ja: 'UNIXタイムスタンプ' },
    status: 'fixed',
    reportedOrFoundDate: '2026-12-12',
    resolvedDate: '2026-12-12',
    title: {
      en: 'Whitespace-padded seconds misparsed as milliseconds & English-only relative time',
      ko: '공백 포함 초 단위 타임스탬프 오판정 및 상대 시간 영어 고정 문제',
      ja: '空白付き秒タイムスタンプの誤判定および相対時間の英語固定問題',
    },
    detail: {
      en: 'Checking raw string length > 11 misclassified space-padded 10-digit seconds timestamps as milliseconds, and RelativeTimeFormat ignored /ko/ and /ja/ locales.',
      ko: '입력 문자열 길이가 11자를 넘으면 무조건 ms로 판정해 앞뒤 공백이 들어간 10자리 초 값에 오류가 있었고, 상대 시간이 항상 영어로만 표시되었습니다.',
      ja: '文字列長のみでミリ秒判定していたため空白を含む10桁秒入力が誤変換され、相対時間も英語固定でした。',
    },
    resolution: {
      en: 'Fixed on 2026-12-12 using trimmed numeric threshold (|ts| >= 1e11), active locale formatting, and inline error feedback.',
      ko: '2026-12-12 trim + 숫자 크기 임계치(|ts| >= 1e11) 판별, KO/JA 현지화, 오류 안내 표시로 해결했습니다.',
      ja: '2026-12-12に数値閾値(|ts| >= 1e11)判定・多言語フォーマット・エラー表示を追加して解消しました。',
    },
  },
  {
    id: 'KI-2026-03',
    toolId: 'regex-tester',
    toolLabel: { en: 'Regex Tester', ko: '정규표현식 테스터', ja: '正規表現テスター' },
    status: 'fixed',
    reportedOrFoundDate: '2026-12-12',
    resolvedDate: '2026-12-12',
    title: {
      en: 'Highlight overlay scroll drift & UI lag on ultra-high match counts',
      ko: '긴 텍스트 스크롤 시 하이라이트 위치 어긋남 및 대량 매칭 UI 지연',
      ja: '長文スクロール時のハイライトずれおよび大量一致時のUI遅延',
    },
    detail: {
      en: 'Scrolling inside the regex test textarea left the syntax highlight layer misaligned, and patterns like .* or \\w on large inputs could iterate indefinitely.',
      ko: '테스트 입력창을 스크롤할 때 배경 하이라이트 레이어가 함께 이동하지 않았고, 고빈도 패턴에서 UI 렌더링 부하가 발생할 수 있었습니다.',
      ja: '入力欄スクロール時に背景ハイライトが追従せず、高頻度一致パターンで描画負荷が増大する課題がありました。',
    },
    resolution: {
      en: 'Fixed on 2026-12-12 with synchronized textarea/overlay scrolling and a safe 2,000-match cap indicator.',
      ko: '2026-12-12 스크롤 위치 동기화 및 최대 2,000건 매칭 상한 표기를 적용해 해결했습니다.',
      ja: '2026-12-12にスクロール同期および2,000件の上限キャップ表示を実装しました。',
    },
  },
  {
    id: 'KI-2026-04',
    toolId: 'markdown-editor',
    toolLabel: { en: 'Markdown Editor', ko: '마크다운 에디터', ja: 'Markdownエディター' },
    status: 'fixed',
    reportedOrFoundDate: '2026-12-12',
    resolvedDate: '2026-12-12',
    title: {
      en: 'Division by zero in scroll sync & outdated FAQ draft-storage wording',
      ko: '짧은 문서 스크롤 동기화 NaN 계산 및 FAQ 내 로컬 저장 설명 불일치',
      ja: '非スクロール時のゼロ除算およびFAQ記載の不一致解消',
    },
    detail: {
      en: 'Short documents with scrollHeight === clientHeight produced NaN in scroll sync math, and two FAQ entries claimed raw HTML rendering / localStorage persistence.',
      ko: '스크롤바가 없는 짧은 문서에서 0 나누기가 발생했고, FAQ에 원시 HTML 허용 및 localStorage 임시 저장이라는 부정확한 문구가 있었습니다.',
      ja: 'スクロール不要な短文でゼロ除算が発生しており、FAQに実動作と異なる記述が含まれていました。',
    },
    resolution: {
      en: 'Fixed on 2026-12-12: guarded scroll calculation against maxScroll <= 0 and updated FAQ to reflect real XSS escaping and RAM-only state.',
      ko: '2026-12-12 maxScroll <= 0 예외 가드를 추가하고 실제 XSS 이스케이프·세션 메모리 유지 동작에 맞게 FAQ를 수정했습니다.',
      ja: '2026-12-12にスクロール上限ガードを追加し、実挙動に合わせてFAQを正確に修正しました。',
    },
  },
  {
    id: 'KI-2026-05',
    toolId: 'qr-code',
    toolLabel: { en: 'QR Code Generator', ko: 'QR 코드 생성기', ja: 'QRコード生成ツール' },
    status: 'limitation',
    reportedOrFoundDate: '2026-12-12',
    title: {
      en: 'Browser CORS taint blocks PNG canvas download for third-party Logo URLs',
      ko: 'CORS 미지원 외부 로고 URL 입력 시 브라우저 보안상 PNG 다운로드 제한',
      ja: 'CORS未設定の外部ロゴURL使用時におけるPNGエクスポート制約',
    },
    detail: {
      en: 'When pasting an external logo image URL that omits Access-Control-Allow-Origin headers, browsers block canvas.toDataURL() for PNG export.',
      ko: '외부 로고 이미지 서버가 CORS 헤더를 반환하지 않을 경우 브라우저 보안 정책상 PNG 추출(toDataURL)이 차단됩니다.',
      ja: '外部ロゴサーバーがCORS許可ヘッダーを返さない場合、ブラウザのセキュリティ仕様によりPNG変換が制限されます。',
    },
    resolution: {
      en: 'Active Workaround: Use SVG Download for external logos or host the logo image with CORS enabled.',
      ko: '권장 우회 방법: SVG 다운로드 버튼을 사용하거나 CORS가 허용된 이미지 URL을 사용하세요.',
      ja: '回避策：外部ロゴ併用時は「SVGダウンロード」ボタンをご利用いただくか、CORS許可済みのURLをご指定ください。',
    },
  },
  {
    id: 'KI-2026-06',
    toolId: 'jwt-decoder',
    toolLabel: { en: 'JWT Decoder', ko: 'JWT 디코더', ja: 'JWTデコーダー' },
    status: 'limitation',
    reportedOrFoundDate: '2026-09-18',
    title: {
      en: 'Asymmetric RS256/ES256 signature verification unavailable offline',
      ko: 'RS256/ES256 비대칭 키 서명 검증은 오프라인 로컬 구조상 미지원',
      ja: '非対称アルゴリズム(RS256/ES256)の署名検証はローカル完結設計上非対応',
    },
    detail: {
      en: 'DevToolz verifies symmetric HMAC (HS256/HS384/HS512) locally when a secret is entered; asymmetric JWKS endpoints are not fetched over the network.',
      ko: '보안상 JWKS 외부 서버 조회를 수행하지 않으므로 대칭키(HS256/384/512) 서명 검증과 Header/Payload 디코딩만 제공합니다.',
      ja: '外部JWKSサーバーへの通信を行わない方針のため、対称鍵(HS256/384/512)の検証とペイロード解析のみに対応しています。',
    },
    resolution: {
      en: 'Intentional security boundary documented in Terms of Service and JWT technical guide.',
      ko: '이용약관 및 JWT 기술 가이드에 명시된 의도된 보안 경계입니다.',
      ja: '利用規約およびJWT技術ガイドに明記された設計上のセキュリティ境界です。',
    },
  },
  {
    id: 'KI-JSON-01',
    toolId: 'json-formatter',
    toolLabel: { en: 'JSON Formatter', ko: 'JSON 포매터', ja: 'JSON整形ツール' },
    status: 'limitation',
    reportedOrFoundDate: '2026-09-18',
    title: {
      en: 'IEEE 754 precision loss above Number.MAX_SAFE_INTEGER (2^53 - 1)',
      ko: 'Number.MAX_SAFE_INTEGER(2^53 - 1) 초과 64비트 정수 정밀도 손실',
      ja: 'Number.MAX_SAFE_INTEGER (2^53 - 1) を超える整数の精度丸め',
    },
    detail: {
      en: 'Native browser JSON.parse stores all numbers as IEEE 754 double-precision floats, so 19-digit Snowflake IDs or int64 database keys can lose precision.',
      ko: '브라우저 표준 JSON.parse는 모든 숫자를 IEEE 754 배정밀도 부동소수점으로 변환하므로 19자리 Snowflake ID 등은 정밀도가 손실될 수 있습니다.',
      ja: '標準JSON.parseは数値をIEEE 754倍精度浮動小数点として扱うため、19桁のSnowflake ID等は精度が失われます。',
    },
    resolution: {
      en: 'Known JS runtime boundary: serialize 64-bit integer IDs as quoted JSON strings before parsing.',
      ko: 'JavaScript 런타임 표준 한계입니다. 64비트 정수 ID는 문자열로 직렬화하여 전달하세요.',
      ja: 'JavaScript標準仕様の制約です。64bit整数IDは文字列として受け渡してください。',
    },
  },
  {
    id: 'KI-HASH-01',
    toolId: 'hash-generator',
    toolLabel: { en: 'Hash Generator', ko: '해시 생성기', ja: 'ハッシュ生成ツール' },
    status: 'limitation',
    reportedOrFoundDate: '2026-05-10',
    title: {
      en: 'MD5 & SHA-1 retained for legacy checksum verification only',
      ko: 'MD5·SHA-1은 레거시 파일 체크섬 확인 전용 (비밀번호 저장 부적합)',
      ja: 'MD5およびSHA-1はレガシーチェックサム確認専用（パスワード用途非推奨）',
    },
    detail: {
      en: 'Both MD5 and SHA-1 are vulnerable to practical collision attacks and must not be used for digital signatures or password hashing.',
      ko: 'MD5와 SHA-1은 충돌 취약점이 알려져 있어 전자서명이나 비밀번호 저장 용도로 사용하면 안 됩니다.',
      ja: 'MD5およびSHA-1は衝突攻撃に脆弱なため、電子署名やパスワード保護には使用できません。',
    },
    resolution: {
      en: 'Use SHA-256/512 for integrity digests and salted Argon2id/scrypt/bcrypt for password storage.',
      ko: '무결성 검증에는 SHA-256 이상, 비밀번호 저장에는 반드시 솔트와 Argon2id/bcrypt 등 KDF를 사용하세요.',
      ja: '改ざん検知にはSHA-256以上、パスワード保護には必ずArgon2id/bcrypt等のKDFをご利用ください。',
    },
  },
  {
    id: 'KI-IMG-01',
    toolId: 'image-compressor',
    toolLabel: { en: 'Image Compressor', ko: '이미지 압축기', ja: '画像圧縮ツール' },
    status: 'limitation',
    reportedOrFoundDate: '2026-05-10',
    title: {
      en: 'Animated GIF/WebP inputs flatten to a single still frame on Canvas re-encoding',
      ko: 'HTML5 Canvas 재인코딩 특성상 애니메이션 GIF/WebP는 첫 프레임 정지 이미지로 변환됨',
      ja: 'HTML5 Canvas再描画の仕様によりアニメーションGIF/WebPは静止画として出力されます',
    },
    detail: {
      en: 'Re-drawing source images onto an HTML5 2D Canvas encodes only the initial frame and discards multi-frame animation timelines and EXIF tags.',
      ko: 'HTML5 2D Canvas에 다시 그리는 방식으로 재인코딩하므로 다중 프레임 애니메이션과 EXIF 메타데이터가 제거됩니다.',
      ja: 'HTML5 2D Canvasへ再描画して出力するため、複数フレームアニメーションとEXIF情報が失われます。',
    },
    resolution: {
      en: 'EXIF GPS/camera metadata stripping is intentional for privacy; keep animated GIF/WebP files outside Canvas compression.',
      ko: 'EXIF 위치·카메라 메타데이터 제거는 개인정보 보호를 위한 의도된 동작입니다. 움직이는 이미지는 원본을 유지하세요.',
      ja: 'EXIF位置情報の削除はプライバシー保護仕様です。アニメーション画像はそのまま保存してください。',
    },
  },
  {
    id: 'KI-TOK-01',
    toolId: 'token-counter',
    toolLabel: { en: 'Token Counter', ko: '토큰 계산기', ja: 'トークン計算機' },
    status: 'limitation',
    reportedOrFoundDate: '2026-12-12',
    title: {
      en: 'Uses OpenAI BPE locally; Claude/Gemini counts & USD table rates are approximations',
      ko: 'OpenAI BPE 로컬 계산 기반이므로 Claude·Gemini 토큰 수와 요금 표는 근사치입니다',
      ja: 'OpenAI BPEローカル計算のためClaude・Geminiのトークン数と料金表は参考概算値です',
    },
    detail: {
      en: 'Client-side counting executes gpt-tokenizer locally with zero API calls; non-OpenAI models use distinct tokenizers and vendor pricing tables change over time.',
      ko: '외부 API 호출 없이 내장 gpt-tokenizer로 계산하므로 타사 토크나이저와 차이가 날 수 있으며 모델 요금표는 변동될 수 있습니다.',
      ja: '外部API通信ゼロで内蔵gpt-tokenizerを実行するため、他社トークナイザーとの差分や料金改定の可能性があります。',
    },
    resolution: {
      en: 'Check vendor count_tokens API endpoints before committing exact production billing budgets.',
      ko: '정확한 과금·한도 산정이 필요한 경우 각 모델 프로바이더의 공식 count_tokens API로 교차 확인하세요.',
      ja: '正確な請求見積りには各プロバイダー公式のcount_tokens APIの併用を推奨します。',
    },
  },
];
