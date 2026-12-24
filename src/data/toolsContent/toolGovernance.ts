import type { CanonicalToolId } from '../siteRegistry';
import type { ToolGovernanceMeta } from './types';

export const toolGovernanceMap: Record<CanonicalToolId, ToolGovernanceMeta> = {
  'json-formatter': {
    createdAt: '2026-04-12',
    lastModified: '2026-12-13',
    lastReviewed: '2026-12-13',
    testedVersion: 'Web Worker · JSON.parse (ECMA-262) · jsonrepair 3.13.x · js-yaml 4.1.x',
    reviewStatus: 'limitation',
    references: [
      {
        code: 'IETF RFC 8259',
        title: 'The JavaScript Object Notation (JSON) Data Interchange Format',
        url: 'https://datatracker.ietf.org/doc/html/rfc8259',
      },
      {
        code: 'MDN Web Docs',
        title: 'Web Workers API — Dedicated Background Execution',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API',
      },
    ],
    knownIssues: [
      {
        id: 'KI-JSON-01',
        status: 'limitation',
        foundDate: '2026-09-18',
        title: {
          en: 'IEEE 754 precision loss above Number.MAX_SAFE_INTEGER (2^53 - 1)',
          ko: 'Number.MAX_SAFE_INTEGER(2^53 - 1) 초과 64비트 정수 정밀도 손실',
          ja: 'Number.MAX_SAFE_INTEGER (2^53 - 1) を超える整数の精度丸め',
        },
        summary: {
          en: 'Native browser JSON.parse stores numbers as IEEE 754 double-precision floats; 19-digit Snowflake IDs round unless transmitted as quoted strings.',
          ko: '브라우저 표준 JSON.parse는 모든 숫자를 IEEE 754 배정밀도 부동소수점으로 변환하므로 19자리 Snowflake ID 등은 문자열로 전달해야 정밀도가 보존됩니다.',
          ja: '標準JSON.parseは数値をIEEE 754倍精度浮動小数点として扱うため、19桁のSnowflake ID等は文字列として扱う必要があります。',
        },
      },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'audit',
        summary: {
          en: 'Published RFC 8259 boundary test vector and 64-bit integer reviver cross-reference under /methodology/.',
          ko: '/methodology/에 RFC 8259 경계 테스트 벡터와 64비트 정수 보존 기술 가이드를 연계했습니다.',
          ja: '/methodology/にRFC 8259テストベクターと64bit整数保持ガイドを連携公開しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'docs',
        summary: {
          en: 'Added invalid-vs-valid JSON diagnostic examples and large-payload Web Worker notes.',
          ko: '잘못된/올바른 JSON 비교 예제와 대용량 Web Worker 처리 주의사항을 추가했습니다.',
          ja: '不正例・正常例の比較と大容量Web Worker処理ガイドを追加しました。',
        },
      },
      {
        date: '2026-09-18',
        type: 'feature',
        summary: {
          en: 'Offloaded formatting and syntax recovery to an isolated browser Web Worker.',
          ko: '대용량 JSON 파싱 및 구문 복구를 전용 브라우저 Web Worker로 분리했습니다.',
          ja: '大容量JSON解析および構文修復を専用Web Workerへ分離しました。',
        },
      },
      {
        date: '2026-04-12',
        type: 'feature',
        summary: {
          en: 'Initial release with strict formatter, minifier, and tree inspector.',
          ko: 'JSON 포매터, 압축기, 트리 뷰 초판 출시.',
          ja: 'JSON整形・圧縮・ツリーインスペクター初版を公開。',
        },
      },
    ],
  },

  'base64-converter': {
    createdAt: '2026-04-12',
    lastModified: '2026-12-12',
    lastReviewed: '2026-12-13',
    testedVersion: 'TextEncoder / TextDecoder · FileReader · RFC 4648 (§4/§5)',
    reviewStatus: 'verified',
    references: [
      {
        code: 'IETF RFC 4648',
        title: 'The Base16, Base32, and Base64 Data Encodings (§4 Base64 & §5 Base64URL)',
        url: 'https://datatracker.ietf.org/doc/html/rfc4648',
      },
      {
        code: 'WHATWG Encoding',
        title: 'TextEncoder / TextDecoder UTF-8 Standard',
        url: 'https://encoding.spec.whatwg.org/',
      },
    ],
    knownIssues: [],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'audit',
        summary: {
          en: 'Verified lossless UTF-8 multi-byte round-trip vectors in methodology ledger.',
          ko: '다국어 UTF-8 왕복 변환 테스트 벡터 및 로컬 FileReader 경계를 검증했습니다.',
          ja: 'マルチバイトUTF-8往復変換テストベクターとローカルFileReader境界を検証しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'docs',
        summary: {
          en: 'Verified URL-safe (- / _) padding restoration and published RFC 4648 bit-packing guide.',
          ko: 'URL-Safe(- / _) 패딩 복원 동작을 점검하고 RFC 4648 비트 패킹 가이드를 보강했습니다.',
          ja: 'URLセーフ(- / _)パディング補完を確認し、RFC 4648技術ガイドを拡充しました。',
        },
      },
      {
        date: '2026-04-12',
        type: 'feature',
        summary: {
          en: 'Initial Base64 & Data URI encoder/decoder release.',
          ko: 'Base64 및 Data URI 변환기 초판 출시.',
          ja: 'Base64・Data URI変換ツール初版を公開。',
        },
      },
    ],
  },

  'url-encoder': {
    createdAt: '2026-04-12',
    lastModified: '2026-12-13',
    lastReviewed: '2026-12-13',
    testedVersion: 'ECMA-262 encodeURIComponent / encodeURI · WHATWG URLSearchParams',
    reviewStatus: 'verified',
    references: [
      {
        code: 'IETF RFC 3986',
        title: 'Uniform Resource Identifier (URI): Generic Syntax (§2.1 Percent-Encoding)',
        url: 'https://datatracker.ietf.org/doc/html/rfc3986#section-2.1',
      },
      {
        code: 'WHATWG URL',
        title: 'URL Standard — application/x-www-form-urlencoded',
        url: 'https://url.spec.whatwg.org/',
      },
    ],
    knownIssues: [],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'docs',
        summary: {
          en: 'Cross-linked API double-encoding and UTF-8 query incident guide.',
          ko: '실무 API 이중 인코딩 및 UTF-8 쿼리 장애 분석 아티클을 연계했습니다.',
          ja: 'API二重エンコード・UTF-8クエリ障害解析記事を連携公開しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'docs',
        summary: {
          en: 'Added RFC 3986 reserved delimiter breakdown and malformed % sequence safety check.',
          ko: 'RFC 3986 예약 문자 구분 및 잘못된 % 시퀀스 URIError 예외 방어를 점검했습니다.',
          ja: 'RFC 3986予約文字区分と不正%列に対する例外ガードを検証・追記しました。',
        },
      },
      {
        date: '2026-04-12',
        type: 'feature',
        summary: {
          en: 'Initial RFC 3986 URL encoder/decoder release.',
          ko: 'URL 인코더/디코더 초판 출시.',
          ja: 'URLエンコード・デコード初版を公開。',
        },
      },
    ],
  },

  'jwt-decoder': {
    createdAt: '2026-04-12',
    lastModified: '2026-12-13',
    lastReviewed: '2026-12-13',
    testedVersion: 'TextDecoder UTF-8 · CryptoJS 4.2.x HMAC (HS256/384/512)',
    reviewStatus: 'fixed',
    references: [
      {
        code: 'IETF RFC 7519',
        title: 'JSON Web Token (JWT)',
        url: 'https://datatracker.ietf.org/doc/html/rfc7519',
      },
      {
        code: 'IETF RFC 8725',
        title: 'JSON Web Token Best Current Practices',
        url: 'https://datatracker.ietf.org/doc/html/rfc8725',
      },
    ],
    knownIssues: [
      {
        id: 'KI-2026-01',
        status: 'fixed',
        foundDate: '2026-12-12',
        resolvedDate: '2026-12-12',
        title: {
          en: 'Deprecated unescape() UTF-8 helper & broken card divider borders',
          ko: '비권장 unescape() UTF-8 처리 및 카드 구분선 CSS 클래스 오타 수정',
          ja: '非推奨unescape()処理およびカード境界線CSSクラスの修正',
        },
        summary: {
          en: 'Replaced unescape(encodeURIComponent()) with standard TextEncoder/TextDecoder and fixed Header/Payload border styling.',
          ko: 'TextEncoder/TextDecoder 표준 API로 교체하고 Header/Payload 카드 테두리 CSS를 수정 완료했습니다.',
          ja: 'TextEncoder/TextDecoder標準APIへ置き換え、ヘッダー・ペイロード枠線スタイルを修正しました。',
        },
      },
      {
        id: 'KI-2026-06',
        status: 'limitation',
        foundDate: '2026-09-18',
        title: {
          en: 'Asymmetric RS256/ES256 signature verification unavailable offline',
          ko: 'RS256/ES256 비대칭 키 서명 검증은 오프라인 로컬 구조상 미지원',
          ja: '非対称アルゴリズム(RS256/ES256)の署名検証はローカル完結設計上非対応',
        },
        summary: {
          en: 'Verifies symmetric HS256/384/512 locally when a secret is entered; remote JWKS public keys are never fetched.',
          ko: '외부 JWKS 공개키 조회를 하지 않는 보안 설계상 대칭키(HS256/384/512) 로컬 검증과 클레임 디코딩만 지원합니다.',
          ja: '外部JWKSへの通信を行わない方針上、対称鍵(HS256/384/512)の検証とクレーム解析のみ対応しています。',
        },
      },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'audit',
        summary: {
          en: 'Cross-verified CryptoJS HMAC-SHA256/384/512 verification vectors and offline JWKS network boundary.',
          ko: 'CryptoJS HMAC-SHA256/384/512 검증 벡터와 외부 JWKS 미조회 네트워크 경계를 감사했습니다.',
          ja: 'CryptoJS HMAC-SHA256/384/512検証ベクターと外部JWKS非通信境界を監査しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'fix',
        summary: {
          en: 'Migrated UTF-8 Base64URL helpers to TextEncoder/TextDecoder and fixed broken card borders.',
          ko: '비권장 unescape()를 TextEncoder/TextDecoder로 교체하고 카드 테두리 클래스 오타를 수정했습니다.',
          ja: '非推奨unescape()をTextEncoder/TextDecoderへ置換し、枠線クラスを修正しました。',
        },
      },
      {
        date: '2026-04-12',
        type: 'feature',
        summary: {
          en: 'Initial JWT header, payload, and HS256 signature inspector release.',
          ko: 'JWT 헤더/페이로드 디코더 및 HS256 검증기 초판 출시.',
          ja: 'JWTデコーダーおよびHS256署名検証機能初版を公開。',
        },
      },
    ],
  },

  'uuid-generator': {
    createdAt: '2026-04-12',
    lastModified: '2026-12-12',
    lastReviewed: '2026-12-13',
    testedVersion: 'uuid 13.x · crypto.randomUUID() · RFC 9562 v4',
    reviewStatus: 'verified',
    references: [
      {
        code: 'IETF RFC 9562',
        title: 'Universally Unique IDentifiers (UUIDs) — Superseding RFC 4122',
        url: 'https://datatracker.ietf.org/doc/html/rfc9562',
      },
      {
        code: 'MDN Web Docs',
        title: 'Crypto.randomUUID() Secure Context Specification',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/Crypto/randomUUID',
      },
    ],
    knownIssues: [],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'audit',
        summary: {
          en: 'Audited RFC 9562 version (4) and variant (8/9/a/b) nibble invariants without Math.random().',
          ko: 'Math.random() 배제 및 RFC 9562 버전·변형 비트 레이아웃 준수를 검증했습니다.',
          ja: 'Math.random()未使用およびRFC 9562バージョン・バリアントビット配置を検証しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'docs',
        summary: {
          en: 'Added RFC 9562 UUID v4 vs UUID v7 B-tree index locality engineering guide.',
          ko: 'RFC 9562 기준 UUID v4와 v7의 DB 인덱스 지역성 비교 가이드를 보강했습니다.',
          ja: 'RFC 9562準拠のUUID v4とv7のDBインデックス性能比較ガイドを追加しました。',
        },
      },
      {
        date: '2026-04-12',
        type: 'feature',
        summary: {
          en: 'Initial bulk CSPRNG UUID v4 generator release.',
          ko: '암호학적 난수 기반 대량 UUID v4 생성기 초판 출시.',
          ja: 'CSPRNGによる一括UUID v4生成ツール初版を公開。',
        },
      },
    ],
  },

  'unix-timestamp': {
    createdAt: '2026-04-12',
    lastModified: '2026-12-12',
    lastReviewed: '2026-12-13',
    testedVersion: 'ECMA-262 Date · Intl.RelativeTimeFormat · ISO 8601',
    reviewStatus: 'fixed',
    references: [
      {
        code: 'IETF RFC 3339',
        title: 'Date and Time on the Internet: Timestamps',
        url: 'https://datatracker.ietf.org/doc/html/rfc3339',
      },
      {
        code: 'MDN Web Docs',
        title: 'Intl.RelativeTimeFormat Locale Formatting',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat',
      },
    ],
    knownIssues: [
      {
        id: 'KI-2026-02',
        status: 'fixed',
        foundDate: '2026-12-12',
        resolvedDate: '2026-12-12',
        title: {
          en: 'Whitespace-padded seconds misparsed as milliseconds & English-only relative time',
          ko: '공백 포함 초 단위 타임스탬프 오판정 및 상대 시간 영어 고정 문제',
          ja: '空白付き秒タイムスタンプの誤判定および相対時間の英語固定問題',
        },
        summary: {
          en: 'Fixed with trimmed numeric threshold (|ts| >= 1e11 treated as ms), KO/JA RelativeTimeFormat, and inline error notices.',
          ko: 'trim 이후 숫자 크기 임계치(|ts| >= 1e11 ms) 판별, KO/JA 상대 시간 적용 및 입력 오류 안내로 해결 완료했습니다.',
          ja: 'trim後の数値閾値(|ts| >= 1e11でms判定)、多言語相対時刻表示、エラー表示追加により修正しました。',
        },
      },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'audit',
        summary: {
          en: 'Confirmed padded-seconds and negative pre-1970 epoch test vectors in methodology table.',
          ko: '공백 포함 초 단위 및 1970년 이전 음수 에포크 테스트 벡터를 검증했습니다.',
          ja: '空白付き秒および負のUNIXエポックのテストベクターを検証しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'fix',
        summary: {
          en: 'Fixed whitespace-padded 10-digit timestamp misdetection and localized RelativeTimeFormat.',
          ko: '공백 포함 10자리 초 단위 오판정 수정 및 한국어/일본어 상대 시간 현지화를 적용했습니다.',
          ja: '空白付き10桁秒の誤判定修正および日韓相対時刻ローカライズを実装しました。',
        },
      },
      {
        date: '2026-04-12',
        type: 'feature',
        summary: {
          en: 'Initial Unix Epoch seconds/ms & ISO 8601 converter release.',
          ko: '유닉스 타임스탬프 초/밀리초 및 ISO 8601 변환기 초판 출시.',
          ja: 'UNIXタイムスタンプ・ISO 8601変換ツール初版を公開。',
        },
      },
    ],
  },

  'regex-tester': {
    createdAt: '2026-04-12',
    lastModified: '2026-12-12',
    lastReviewed: '2026-12-13',
    testedVersion: 'ECMA-262 RegExp (g/i/m/s/u/d) · 2,000-Match UI Cap',
    reviewStatus: 'fixed',
    references: [
      {
        code: 'ECMA-262 §22.2',
        title: 'RegExp (Regular Expression) Objects Specification',
        url: 'https://tc39.es/ecma262/multipage/text-processing.html#sec-regexp-regular-expression-objects',
      },
      {
        code: 'OWASP Guide',
        title: 'Regular Expression Denial of Service (ReDoS) Prevention',
        url: 'https://owasp.org/www-community/attacks/Regular_expression_Denial_of_Service_-_ReDoS',
      },
    ],
    knownIssues: [
      {
        id: 'KI-2026-03',
        status: 'fixed',
        foundDate: '2026-12-12',
        resolvedDate: '2026-12-12',
        title: {
          en: 'Highlight overlay scroll drift & UI lag on high match counts',
          ko: '긴 텍스트 스크롤 시 하이라이트 어긋남 및 과다 매칭 렌더링 지연',
          ja: '長文スクロール時のハイライトずれおよび大量一致時のUI遅延',
        },
        summary: {
          en: 'Added synchronized scroll tracking between textarea and highlight backdrop plus a 2,000-match cap badge.',
          ko: '입력창·하이라이트 레이어 스크롤 동기화 및 2,000건 매칭 상한 방어를 적용해 해결했습니다.',
          ja: '入力欄とハイライト層のスクロール同期および2,000件一致上限キャップで解消しました。',
        },
      },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'audit',
        summary: {
          en: 'Audited named capture groups and zero-width infinite-loop safety bounds.',
          ko: '명명 캡처 그룹과 제로 너비 무한 루프 방지 가드를 검수했습니다.',
          ja: '名前付きキャプチャグループとゼロ幅無限ループ防止ガードを検証しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'fix',
        summary: {
          en: 'Fixed highlight scroll desync and capped rendered match extraction at 2,000 items.',
          ko: '하이라이트 스크롤 밀림 수정 및 2,000건 매칭 상한 처리를 도입했습니다.',
          ja: 'ハイライト位置ずれの修正および一致抽出2,000件上限を実装しました。',
        },
      },
      {
        date: '2026-04-12',
        type: 'feature',
        summary: {
          en: 'Initial interactive RegExp debugger with capture groups and replace mode.',
          ko: '캡처 그룹 및 치환 모드를 지원하는 정규표현식 디버거 초판 출시.',
          ja: 'キャプチャグループ・置換機能付き正規表現テスター初版を公開。',
        },
      },
    ],
  },

  'diff-checker': {
    createdAt: '2026-04-12',
    lastModified: '2026-12-12',
    lastReviewed: '2026-12-13',
    testedVersion: 'diff 8.0.x (Myers O(ND)) · react-diff-viewer-continued 4.2.x',
    reviewStatus: 'verified',
    references: [
      {
        code: 'Myers 1986 Paper',
        title: 'An O(ND) Difference Algorithm and Its Variations (Eugene W. Myers)',
        url: 'https://neil.fraser.name/writing/diff/myers.pdf',
      },
      {
        code: 'jsdiff',
        title: 'JavaScript Text Differencing Library Specification',
        url: 'https://github.com/kpdecker/jsdiff',
      },
    ],
    knownIssues: [],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'audit',
        summary: {
          en: 'Verified line/word Myers diff output alignment and memory isolation.',
          ko: '줄·단어 단위 Myers Diff 출력 정렬 및 로컬 메모리 처리 경계를 검증했습니다.',
          ja: '行・単語単位のMyers差分出力整合とローカルメモリ処理を検証しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'docs',
        summary: {
          en: 'Expanded cross-OS CRLF vs LF line-ending diff troubleshooting guide.',
          ko: 'OS 간 줄바꿈 문자(CRLF vs LF) 차이로 인한 전체 변경 오탐 해결 가이드를 추가했습니다.',
          ja: '改行コード(CRLF/LF)差による全体差分誤検出の回避ガイドを追加しました。',
        },
      },
      {
        date: '2026-04-12',
        type: 'feature',
        summary: {
          en: 'Initial side-by-side & inline diff checker release.',
          ko: '분할/통합 코드 Diff 비교기 초판 출시.',
          ja: '左右分割・インライン差分チェッカー初版を公開。',
        },
      },
    ],
  },

  'password-generator': {
    createdAt: '2026-04-12',
    lastModified: '2026-12-13',
    lastReviewed: '2026-12-13',
    testedVersion: 'W3C Web Crypto window.crypto.getRandomValues() · Rejection Sampling',
    reviewStatus: 'verified',
    references: [
      {
        code: 'W3C Web Crypto',
        title: 'Crypto.getRandomValues() Cryptographically Strong Random Generator',
        url: 'https://www.w3.org/TR/WebCryptoAPI/#Crypto-method-getRandomValues',
      },
      {
        code: 'NIST SP 800-63B',
        title: 'Digital Identity Guidelines — Authentication & Memorized Secrets',
        url: 'https://pages.nist.gov/800-63-3/sp800-63b.html',
      },
    ],
    knownIssues: [],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'audit',
        summary: {
          en: 'Re-audited rejection-sampling loop and confirmed zero cookie/localStorage writes.',
          ko: '모듈로 편향 제거 기각 샘플링 및 쿠키·localStorage 무기록 상태를 재감사했습니다.',
          ja: '剰余バイアス除去ループとCookie・localStorageへの非保存を再監査しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'docs',
        summary: {
          en: 'Updated NIST SP 800-63B Shannon entropy guide and zero-persistence guarantees.',
          ko: 'NIST SP 800-63B 엔트로피 기준 및 메모리 휘발성 보안 가이드를 보강했습니다.',
          ja: 'NIST SP 800-63Bエントロピー解説および非永続化仕様を更新しました。',
        },
      },
      {
        date: '2026-04-12',
        type: 'feature',
        summary: {
          en: 'Initial Web Crypto CSPRNG password & passphrase generator release.',
          ko: 'Web Crypto CSPRNG 비밀번호 생성기 초판 출시.',
          ja: 'Web Crypto CSPRNGパスワード生成ツール初版を公開。',
        },
      },
    ],
  },

  'hash-generator': {
    createdAt: '2026-04-12',
    lastModified: '2026-12-12',
    lastReviewed: '2026-12-13',
    testedVersion: 'W3C Web Crypto SubtleCrypto · crypto-js 4.2.x (SHA-2/SHA-1/MD5/HMAC)',
    reviewStatus: 'verified',
    references: [
      {
        code: 'FIPS 180-4',
        title: 'Secure Hash Standard (SHA-1, SHA-256, SHA-384, SHA-512)',
        url: 'https://csrc.nist.gov/pubs/fips/180-4/upd1/final',
      },
      {
        code: 'IETF RFC 2104',
        title: 'HMAC: Keyed-Hashing for Message Authentication',
        url: 'https://datatracker.ietf.org/doc/html/rfc2104',
      },
    ],
    knownIssues: [
      {
        id: 'KI-HASH-01',
        status: 'limitation',
        foundDate: '2026-05-10',
        title: {
          en: 'MD5 & SHA-1 retained for legacy checksum verification only',
          ko: 'MD5·SHA-1은 레거시 파일 체크섬 확인 전용 (비밀번호 저장 부적합)',
          ja: 'MD5およびSHA-1はレガシーチェックサム確認専用（パスワード用途非推奨）',
        },
        summary: {
          en: 'Use SHA-256/512 for integrity digests and memory-hard Argon2id/scrypt/bcrypt for password storage.',
          ko: '무결성 검증에는 SHA-256 이상, 비밀번호 저장에는 반드시 솔트와 Argon2id/bcrypt 등 KDF를 사용하세요.',
          ja: '改ざん検知にはSHA-256以上、パスワード保護には必ずArgon2id/bcrypt等のKDFをご利用ください。',
        },
      },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'audit',
        summary: {
          en: 'Cross-checked SHA-256/512 & HMAC digests against NIST CAVP test vectors.',
          ko: 'NIST CAVP 테스트 벡터와 SHA-256/512 및 HMAC 다이제스트 출력을 대조 검증했습니다.',
          ja: 'NIST CAVPテストベクターとSHA-256/512・HMAC出力を照合検証しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'docs',
        summary: {
          en: 'Added MD5/SHA-1 collision warning and Argon2id password-hashing guidance.',
          ko: 'MD5/SHA-1 충돌 경고 및 Argon2id/bcrypt 비밀번호 해싱 가이드를 추가했습니다.',
          ja: 'MD5/SHA-1の衝突脆弱性警告およびArgon2id推奨ガイドを追加しました。',
        },
      },
      {
        date: '2026-04-12',
        type: 'feature',
        summary: {
          en: 'Initial multi-algorithm hash & HMAC generator release.',
          ko: '다중 알고리즘 해시 및 HMAC 생성기 초판 출시.',
          ja: 'マルチアルゴリズムハッシュ・HMAC生成器初版を公開。',
        },
      },
    ],
  },

  'text-analyzer': {
    createdAt: '2026-04-12',
    lastModified: '2026-12-12',
    lastReviewed: '2026-12-13',
    testedVersion: 'TextEncoder UTF-8 Bytes · CJK/Latin Word Metrics',
    reviewStatus: 'verified',
    references: [
      {
        code: 'UAX #29',
        title: 'Unicode Text Segmentation (Grapheme & Word Boundaries)',
        url: 'https://unicode.org/reports/tr29/',
      },
      {
        code: 'WHATWG Encoding',
        title: 'TextEncoder.encode() UTF-8 Byte Length',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/TextEncoder/encode',
      },
    ],
    knownIssues: [],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'audit',
        summary: {
          en: 'Verified TextEncoder UTF-8 byte count accuracy for Korean/Japanese/Emoji strings.',
          ko: '한글·일본어·이모지 혼합 텍스트의 TextEncoder UTF-8 바이트 산출 정확도를 검증했습니다.',
          ja: '韓・日・絵文字混在文字列のTextEncoder UTF-8バイト計測精度を検証しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'docs',
        summary: {
          en: 'Clarified UTF-8 (3B CJK) vs EUC-KR/Shift_JIS (2B) form validation differences.',
          ko: 'UTF-8(한글 3바이트)과 EUC-KR(2바이트) 기반 시스템의 글자수 제한 차이 설명을 보강했습니다.',
          ja: 'UTF-8(3バイト)とShift_JIS/EUC-JP(2バイト)のバイト数差異解説を更新しました。',
        },
      },
      {
        date: '2026-04-12',
        type: 'feature',
        summary: {
          en: 'Initial character, word, UTF-8 byte, and reading-time analyzer release.',
          ko: '글자수·단어수·UTF-8 바이트·읽기 시간 분석기 초판 출시.',
          ja: '文字数・単語数・UTF-8バイト・読了時間解析ツール初版を公開。',
        },
      },
    ],
  },

  'markdown-editor': {
    createdAt: '2026-04-12',
    lastModified: '2026-12-12',
    lastReviewed: '2026-12-13',
    testedVersion: 'react-markdown 10.1.x · remark-gfm 4.0.x · XSS HTML Escaping',
    reviewStatus: 'fixed',
    references: [
      {
        code: 'GitHub GFM',
        title: 'GitHub Flavored Markdown Spec (Tables, Task Lists, Autolinks)',
        url: 'https://github.github.com/gfm/',
      },
      {
        code: 'OWASP XSS',
        title: 'Cross-Site Scripting Prevention Cheat Sheet',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html',
      },
    ],
    knownIssues: [
      {
        id: 'KI-2026-04',
        status: 'fixed',
        foundDate: '2026-12-12',
        resolvedDate: '2026-12-12',
        title: {
          en: 'Division by zero in scroll sync & outdated FAQ draft-storage wording',
          ko: '짧은 문서 스크롤 동기화 NaN 계산 및 FAQ 내 로컬 저장 설명 불일치',
          ja: '非スクロール時のゼロ除算およびFAQ記載の不一致解消',
        },
        summary: {
          en: 'Guarded maxScroll <= 0 division and aligned FAQ text with real XSS HTML escaping and session-only RAM buffers.',
          ko: 'maxScroll <= 0 예외 가드 추가 및 실제 XSS HTML 이스케이프·세션 메모리 유지 동작에 맞게 FAQ를 일치시켰습니다.',
          ja: 'maxScroll <= 0の除算ガードを追加し、XSSエスケープとメモリ保持の実仕様に合わせてFAQを修正しました。',
        },
      },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'audit',
        summary: {
          en: 'Tested inline script/onerror payload neutralization inside live preview.',
          ko: '미리보기 창 내 <script>/onerror= 인젝션 무력화 테스트를 완료했습니다.',
          ja: 'ライブプレビュー内でのスクリプト注入無効化テストを実施しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'fix',
        summary: {
          en: 'Fixed short-document scroll sync NaN bug and synchronized FAQ security descriptions.',
          ko: '스크롤 없는 짧은 문서의 NaN 스크롤 오류를 수정하고 XSS 방어 FAQ 문구를 정정했습니다.',
          ja: '短文スクロール時のNaNバグを修正し、XSSエスケープに関するFAQを最新化しました。',
        },
      },
      {
        date: '2026-04-12',
        type: 'feature',
        summary: {
          en: 'Initial GFM Markdown live editor and MD/HTML exporter release.',
          ko: 'GFM 마크다운 실시간 에디터 및 내보내기 도구 초판 출시.',
          ja: 'GFM対応Markdownリアルタイムエディター初版を公開。',
        },
      },
    ],
  },

  'color-converter': {
    createdAt: '2026-04-12',
    lastModified: '2026-12-12',
    lastReviewed: '2026-12-13',
    testedVersion: 'colord 2.9.x · CSS Color Level 4 · WCAG 2.1 Contrast',
    reviewStatus: 'verified',
    references: [
      {
        code: 'W3C WCAG 2.1',
        title: 'Contrast (Minimum & Enhanced) & Relative Luminance Formula',
        url: 'https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html',
      },
      {
        code: 'W3C CSS Color 4',
        title: 'CSS Color Module Level 4',
        url: 'https://www.w3.org/TR/css-color-4/',
      },
    ],
    knownIssues: [],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'audit',
        summary: {
          en: 'Verified WCAG 2.1 relative luminance contrast ratios across AA (4.5:1) and AAA (7.0:1).',
          ko: 'WCAG 2.1 상대 휘도 공식 기반 AA(4.5:1)·AAA(7.0:1) 명암비 판정을 검증했습니다.',
          ja: 'WCAG 2.1相対輝度に基づくAA/AAAコントラスト比判定を検証しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'docs',
        summary: {
          en: 'Added WCAG contrast accessibility table and CSS custom property guide.',
          ko: 'WCAG 웹 접근성 명도 대비 기준 및 CSS 변수 활용 가이드를 추가했습니다.',
          ja: 'WCAGアクセシビリティ基準とCSSカスタムプロパティ活用ガイドを追加しました。',
        },
      },
      {
        date: '2026-04-12',
        type: 'feature',
        summary: {
          en: 'Initial HEX/RGB/HSL/CMYK converter & contrast checker release.',
          ko: '컬러 코드 변환기 및 명암비 검사기 초판 출시.',
          ja: 'カラーコード変換＆コントラスト検証初版を公開。',
        },
      },
    ],
  },

  'qr-code': {
    createdAt: '2026-04-12',
    lastModified: '2026-12-17',
    lastReviewed: '2026-12-17',
    testedVersion: 'qrcode.react 4.2.x · HTML5 Canvas 2D · ISO/IEC 18004 (L/M/Q/H)',
    reviewStatus: 'limitation',
    references: [
      {
        code: 'ISO/IEC 18004',
        title: 'Information Technology — Automatic Identification — QR Code Bar Code Symbology',
        url: 'https://www.iso.org/standard/62021.html',
      },
      {
        code: 'MDN Web Docs',
        title: 'CORS Enabled Image & Tainted Canvas Security Rules',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/CORS_enabled_image',
      },
    ],
    knownIssues: [
      {
        id: 'KI-2026-05',
        status: 'limitation',
        foundDate: '2026-12-12',
        title: {
          en: 'Browser CORS taint blocks PNG canvas download for third-party Logo URLs',
          ko: 'CORS 미지원 외부 로고 URL 입력 시 브라우저 보안상 PNG 다운로드 제한',
          ja: 'CORS未設定の外部ロゴURL使用時におけるPNGエクスポート制約',
        },
        summary: {
          en: 'Use SVG download when embedding external logo URLs without Access-Control-Allow-Origin headers.',
          ko: 'Access-Control-Allow-Origin 헤더가 없는 외부 로고 URL 사용 시 PNG 대신 SVG 내보내기를 권장합니다.',
          ja: 'CORSヘッダーを返さない外部ロゴURL利用時はSVG書き出しまたはCORS対応画像の利用を推奨します。',
        },
      },
    ],
    revisionHistory: [
      {
        date: '2026-12-17',
        type: 'audit',
        summary: {
          en: 'Aligned Privacy Policy disclosure covering optional direct browser fetching of external Logo URLs.',
          ko: '선택적 외부 로고 URL 입력 시 브라우저 직접 이미지 요청 동작을 개인정보 처리방침과 일치화했습니다.',
          ja: '任意ロゴURL指定時のブラウザ直接リクエスト動作についてプライバシーポリシー記載と整合化しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'docs',
        summary: {
          en: 'Documented Reed-Solomon Level H recovery (~30%) and Canvas CORS PNG export fallback.',
          ko: 'Reed-Solomon H등급(30% 복원) 권장 기준 및 CORS 제한 시 SVG 우회 방법을 명시했습니다.',
          ja: 'Reed-Solomon誤り訂正レベルHおよびCORS制約時のSVG回避策を明記しました。',
        },
      },
      {
        date: '2026-04-12',
        type: 'feature',
        summary: {
          en: 'Initial QR Code generator supporting URL, Wi-Fi, vCard, SVG, and PNG.',
          ko: 'URL·Wi-Fi·vCard QR 코드 생성기(SVG/PNG) 초판 출시.',
          ja: 'URL・Wi-Fi・vCard対応QRコード生成ツール初版を公開。',
        },
      },
    ],
  },

  'image-compressor': {
    createdAt: '2026-04-12',
    lastModified: '2026-12-12',
    lastReviewed: '2026-12-13',
    testedVersion: 'HTML5 Canvas 2D canvas.toBlob() · WebP / JPEG / PNG',
    reviewStatus: 'limitation',
    references: [
      {
        code: 'MDN Web Docs',
        title: 'HTMLCanvasElement.toBlob() Image Re-encoding Specification',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob',
      },
      {
        code: 'CIPA EXIF',
        title: 'EXIF Metadata Privacy Considerations on Canvas Redraw',
        url: 'https://www.w3.org/TR/PNG/',
      },
    ],
    knownIssues: [
      {
        id: 'KI-IMG-01',
        status: 'limitation',
        foundDate: '2026-05-10',
        title: {
          en: 'Animated GIF/WebP inputs flatten to a single still frame on Canvas re-encoding',
          ko: 'HTML5 Canvas 재인코딩 특성상 애니메이션 GIF/WebP는 첫 프레임 정지 이미지로 변환됨',
          ja: 'HTML5 Canvas再描画の仕様によりアニメーションGIF/WebPは静止画として出力されます',
        },
        summary: {
          en: 'Canvas redraws naturally strip all EXIF/GPS tags for privacy while flattening multi-frame animations.',
          ko: 'Canvas 재출력 과정에서 EXIF 위치·카메라 메타데이터는 개인정보 보호를 위해 자동 제거됩니다.',
          ja: 'Canvas再エンコードに伴いEXIF位置情報等は自動除去され、複数フレームは単一フレーム化されます。',
        },
      },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'audit',
        summary: {
          en: 'Verified 0-byte upload isolation and complete EXIF APP1 marker removal on exported blobs.',
          ko: '압축 결과물의 EXIF APP1 메타데이터 완전 제거 및 서버 미전송 동작을 검증했습니다.',
          ja: '出力ファイルからのEXIF完全削除とサーバー非送信を検証しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'docs',
        summary: {
          en: 'Added WebP/JPEG lossy vs PNG lossless characteristics and 4K+ memory boundary guide.',
          ko: 'WebP/JPEG 손실 vs PNG 비손실 특성 및 고해상도 브라우저 메모리 한계 가이드를 추가했습니다.',
          ja: 'WebP/JPEGとPNGの圧縮特性および高解像度処理時のメモリ上限ガイドを追加しました。',
        },
      },
      {
        date: '2026-04-12',
        type: 'feature',
        summary: {
          en: 'Initial browser-only Canvas image compressor & resizer release.',
          ko: '브라우저 Canvas 기반 이미지 압축기 초판 출시.',
          ja: 'ブラウザ完結Canvas画像圧縮ツール初版を公開。',
        },
      },
    ],
  },

  'function-calling-builder': {
    createdAt: '2026-09-18',
    lastModified: '2026-12-13',
    lastReviewed: '2026-12-13',
    testedVersion: 'OpenAI Tools · Anthropic Tool Use · Gemini functionDeclarations',
    reviewStatus: 'verified',
    references: [
      {
        code: 'JSON Schema 2020-12',
        title: 'JSON Schema Specification — Object Properties & additionalProperties',
        url: 'https://json-schema.org/draft/2020-12/schema',
      },
      {
        code: 'OpenAI Docs',
        title: 'Function Calling & Structured Outputs Strict Mode',
        url: 'https://platform.openai.com/docs/guides/function-calling',
      },
      {
        code: 'Google AI Docs',
        title: 'Gemini API Function Calling Reference',
        url: 'https://ai.google.dev/gemini-api/docs/function-calling',
      },
    ],
    knownIssues: [],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'docs',
        summary: {
          en: 'Linked new deep-dive blog guide on Strict Mode additionalProperties: false & runtime validation.',
          ko: 'Strict Mode additionalProperties: false 및 런타임 검증 심층 블로그 문서를 연계했습니다.',
          ja: 'Strictモードと実行時スキーマ検証を扱う新規技術記事と連携しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'docs',
        summary: {
          en: 'Expanded cross-provider schema mapping guide (parameters vs input_schema vs parametersJsonSchema).',
          ko: '프로바이더별 스키마 차이 및 Strict 제약 조건 실무 가이드를 보강했습니다.',
          ja: 'プロバイダー別のスキーマ差異・Strict制約ガイドを拡充しました。',
        },
      },
      {
        date: '2026-09-18',
        type: 'feature',
        summary: {
          en: 'Initial Function Calling payload builder release.',
          ko: 'Function Calling 페이로드 빌더 초판 출시.',
          ja: 'Function Calling ペイロードビルダー初版を公開。',
        },
      },
    ],
  },

  'json-schema-generator': {
    createdAt: '2026-09-18',
    lastModified: '2026-12-12',
    lastReviewed: '2026-12-13',
    testedVersion: 'Recursive Schema Inference (type, properties, required, additionalProperties: false)',
    reviewStatus: 'verified',
    references: [
      {
        code: 'JSON Schema',
        title: 'Understanding JSON Schema — Object, Array, and Required Keywords',
        url: 'https://json-schema.org/understanding-json-schema/',
      },
      {
        code: 'IETF RFC 8259',
        title: 'JSON Data Interchange Format',
        url: 'https://datatracker.ietf.org/doc/html/rfc8259',
      },
    ],
    knownIssues: [],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'audit',
        summary: {
          en: 'Verified recursive primitive/array inference and required array emission.',
          ko: '재귀적 원시 타입·배열 추론 및 required 배열 생성 로직을 검수했습니다.',
          ja: '再帰的なプリミティブ型・配列型推論およびrequired出力を検証しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'docs',
        summary: {
          en: 'Added Structured Outputs nullable vs optional property examples.',
          ko: '구조화 출력용 nullable과 optional 속성 구분 예제를 추가했습니다.',
          ja: '構造化出力向けのnullable型と任意プロパティの比較例を追加しました。',
        },
      },
      {
        date: '2026-09-18',
        type: 'feature',
        summary: {
          en: 'Initial JSON Schema generator release.',
          ko: 'JSON Schema 생성기 초판 출시.',
          ja: 'JSON Schema生成ツール初版を公開。',
        },
      },
    ],
  },

  'json-to-ts': {
    createdAt: '2026-05-10',
    lastModified: '2026-12-12',
    lastReviewed: '2026-12-13',
    testedVersion: 'TypeScript 5.8 Interface & Union Inference Emitter',
    reviewStatus: 'verified',
    references: [
      {
        code: 'TypeScript Handbook',
        title: 'Object Types, Interfaces & Union Types Reference',
        url: 'https://www.typescriptlang.org/docs/handbook/2/objects.html',
      },
      {
        code: 'Zod',
        title: 'TypeScript-First Runtime Schema Validation',
        url: 'https://zod.dev/',
      },
    ],
    knownIssues: [],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'audit',
        summary: {
          en: 'Verified nested interface extraction and mixed-array optional key inference.',
          ko: '중첩 인터페이스 분리 및 혼합 배열 내 선택적(?) 속성 추론을 검수했습니다.',
          ja: 'ネストされたinterface抽出および混在配列の省略可能プロパティ推論を検証しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'docs',
        summary: {
          en: 'Added TypeScript runtime boundary guide and removed obsolete backup page artifact.',
          ko: '미사용 레거시 파일을 정리하고 런타임 검증(Zod) 연계 가이드를 보강했습니다.',
          ja: '未使用ファイルを整理し、Zodランタイム検証ガイドを追加しました。',
        },
      },
      {
        date: '2026-05-10',
        type: 'feature',
        summary: {
          en: 'Initial JSON-to-TypeScript interface converter release.',
          ko: 'JSON to TypeScript 인터페이스 변환기 초판 출시.',
          ja: 'JSON to TypeScript型定義変換ツール初版を公開。',
        },
      },
    ],
  },

  'token-counter': {
    createdAt: '2026-05-10',
    lastModified: '2026-12-13',
    lastReviewed: '2026-12-13',
    testedVersion: 'gpt-tokenizer 3.4.x (o200k_base BPE)',
    reviewStatus: 'limitation',
    references: [
      {
        code: 'OpenAI Tiktoken',
        title: 'Byte Pair Encoding (BPE) Tokenization Overview',
        url: 'https://github.com/openai/tiktoken',
      },
      {
        code: 'Anthropic Docs',
        title: 'Token Counting & Context Window Budgeting',
        url: 'https://docs.anthropic.com/en/docs/build-with-claude/token-counting',
      },
    ],
    knownIssues: [
      {
        id: 'KI-TOK-01',
        status: 'limitation',
        foundDate: '2026-12-12',
        title: {
          en: 'Uses OpenAI BPE locally; Claude/Gemini counts & USD table rates are approximations',
          ko: 'OpenAI BPE 로컬 계산 기반이므로 Claude·Gemini 토큰 수와 요금 표는 근사치입니다',
          ja: 'OpenAI BPEローカル計算のためClaude・Geminiのトークン数と料金表は参考概算値です',
        },
        summary: {
          en: 'Check vendor count_tokens API endpoints before committing exact production billing budgets.',
          ko: '정확한 과금·한도 산정이 필요한 경우 각 모델 프로바이더의 공식 count_tokens API로 교차 확인하세요.',
          ja: '正確な請求見積りには各プロバイダー公式のcount_tokens APIの併用を推奨します。',
        },
      },
    ],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'docs',
        summary: {
          en: 'Linked trilingual BPE tokenization & Korean/Japanese byte-expansion deep-dive article.',
          ko: '한국어·일본어 BPE 토큰 확장 비율과 컨텍스트 예산 설계 심층 아티클을 연계했습니다.',
          ja: '日本語・韓国語のBPE倍率とコンテキスト予算設計の技術記事と連携しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'docs',
        summary: {
          en: 'Clarified approximation scope for non-OpenAI models and USD API pricing in Terms & guides.',
          ko: '타사 모델 근사치 한계와 요금 단가 변동 주의사항을 약관 및 가이드에 명시했습니다.',
          ja: '他社トークナイザーとの概算差および料金表の参考表示について規約・ガイドへ明記しました。',
        },
      },
      {
        date: '2026-05-10',
        type: 'feature',
        summary: {
          en: 'Initial client-side BPE token counter & 1,000-call cost estimator release.',
          ko: '브라우저 내장 BPE 토큰 카운터 및 비용 예측기 초판 출시.',
          ja: 'ローカルBPEトークン数＆コスト計算機初版を公開。',
        },
      },
    ],
  },

  'llm-optimizer': {
    createdAt: '2026-05-10',
    lastModified: '2026-12-12',
    lastReviewed: '2026-12-13',
    testedVersion: 'JSON Minifier · Whitespace Normalizer · gpt-tokenizer 3.4.x',
    reviewStatus: 'verified',
    references: [
      {
        code: 'IETF RFC 8259',
        title: 'JSON Serialization & Insignificant Whitespace',
        url: 'https://datatracker.ietf.org/doc/html/rfc8259',
      },
      {
        code: 'OpenAI Best Practices',
        title: 'Prompt Engineering — Reducing Latency & Input Tokens',
        url: 'https://platform.openai.com/docs/guides/prompt-engineering',
      },
    ],
    knownIssues: [],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'audit',
        summary: {
          en: 'Verified deep-equality preservation on minified JSON payloads and before/after BPE delta math.',
          ko: 'JSON 경량화 전후 JSON.parse 동등성 보존 및 BPE 토큰 절감량 산출을 검증했습니다.',
          ja: 'JSON圧縮前後のデータ等価性保持とBPE削減トークン計測を検証しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'docs',
        summary: {
          en: 'Added syntactic vs semantic compression trade-off guide for string literals.',
          ko: '문자열 리터럴 손상을 방지하기 위한 구문 압축 vs 의미 압축 주의사항을 추가했습니다.',
          ja: '文字列リテラル保持のための圧縮レベル選択ガイドを追加しました。',
        },
      },
      {
        date: '2026-05-10',
        type: 'feature',
        summary: {
          en: 'Initial LLM context minifier & token-savings calculator release.',
          ko: 'LLM 컨텍스트 경량화 및 토큰 절감 도구 초판 출시.',
          ja: 'LLMコンテキスト圧縮・削減ツール初版を公開。',
        },
      },
    ],
  },

  'prompt-wrapper': {
    createdAt: '2026-05-10',
    lastModified: '2026-12-12',
    lastReviewed: '2026-12-13',
    testedVersion: 'XML / Markdown Structural Boundary Formatter',
    reviewStatus: 'verified',
    references: [
      {
        code: 'Anthropic Docs',
        title: 'Use XML Tags to Structure Prompts & Isolate Untrusted Data',
        url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/use-xml-tags',
      },
      {
        code: 'OWASP LLM01',
        title: 'OWASP Top 10 for LLM Applications — Prompt Injection Mitigation',
        url: 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/',
      },
    ],
    knownIssues: [],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'audit',
        summary: {
          en: 'Checked delimiter collision risks when untrusted user text contains matching closing tags.',
          ko: '신뢰할 수 없는 입력 내 동일 닫힘 태그 충돌 시 이스케이프 권고 경계를 검증했습니다.',
          ja: '非信頼入力内の閉じタグ衝突に対する境界保護とエスケープ要件を検証しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'docs',
        summary: {
          en: 'Added Anthropic XML tag hierarchy and instruction-data isolation guide.',
          ko: 'XML 경계 구분자를 활용한 지시사항·컨텍스트 격리 가이드를 보강했습니다.',
          ja: 'XML境界タグを用いた指示・コンテキスト分離ガイドを拡充しました。',
        },
      },
      {
        date: '2026-05-10',
        type: 'feature',
        summary: {
          en: 'Initial Prompt Context Wrapper release.',
          ko: '프롬프트 컨텍스트 래퍼 초판 출시.',
          ja: 'プロンプト構造化ラッパー初版を公開。',
        },
      },
    ],
  },

  'chunking-simulator': {
    createdAt: '2026-09-18',
    lastModified: '2026-12-13',
    lastReviewed: '2026-12-13',
    testedVersion: 'Sliding-Window & Separator Stride Simulator (overlap < chunkSize)',
    reviewStatus: 'verified',
    references: [
      {
        code: 'RAG Architecture',
        title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (Lewis et al.)',
        url: 'https://arxiv.org/abs/2005.11401',
      },
      {
        code: 'LangChain Docs',
        title: 'Recursive Character Text Splitters & Chunk Overlap Concepts',
        url: 'https://python.langchain.com/docs/concepts/text_splitters/',
      },
    ],
    knownIssues: [],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'docs',
        summary: {
          en: 'Connected dedicated RAG chunking strategy & overlap tuning blog guide.',
          ko: 'RAG 청크 크기·오버랩 비율 설계 및 Markdown 표 보존 아티클을 연계했습니다.',
          ja: 'RAGチャンク設計・オーバーラップ比率調整に関する新規技術記事と連携しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'docs',
        summary: {
          en: 'Added overlap >= chunkSize loop guard verification and heading-hierarchy guidelines.',
          ko: 'overlap >= chunkSize 무한 루프 방어 점검 및 제목 계층 보존 가이드를 추가했습니다.',
          ja: 'overlap >= chunkSize無限ループ防御確認および見出し階層保持ガイドを追加しました。',
        },
      },
      {
        date: '2026-09-18',
        type: 'feature',
        summary: {
          en: 'Initial RAG chunking visualizer with live overlap highlighting release.',
          ko: '오버랩 하이라이트를 지원하는 RAG 청킹 시뮬레이터 초판 출시.',
          ja: 'オーバーラップ可視化機能付きRAGチャンキングシミュレーター初版を公開。',
        },
      },
    ],
  },

  'system-prompt': {
    createdAt: '2026-05-10',
    lastModified: '2026-12-12',
    lastReviewed: '2026-12-13',
    testedVersion: 'Structured Persona, Constraint & Output Format Compiler',
    reviewStatus: 'verified',
    references: [
      {
        code: 'Anthropic Docs',
        title: 'System Prompts — Giving Claude a Role & Constraints',
        url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/system-prompts',
      },
      {
        code: 'OpenAI Model Spec',
        title: 'Instruction Hierarchy & Developer Messages',
        url: 'https://platform.openai.com/docs/guides/text-generation',
      },
    ],
    knownIssues: [],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'audit',
        summary: {
          en: 'Confirmed clean omission of empty optional sections across Markdown, XML, and Plain outputs.',
          ko: 'Markdown·XML·Plain 출력 시 빈 선택 섹션이 공백 헤더 없이 깔끔히 생략되는지 검증했습니다.',
          ja: 'Markdown・XML・Plain出力時に空の任意セクションが不要な見出しを残さず省略されるか検証しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'docs',
        summary: {
          en: 'Added negative-constraint conflict diagnostics and role-grounding guide.',
          ko: '상충되는 부정 제약 조건 방지 및 역할 고정 지침 가이드를 보강했습니다.',
          ja: '競合制約の回避および出力フォーマット固定ガイドを拡充しました。',
        },
      },
      {
        date: '2026-05-10',
        type: 'feature',
        summary: {
          en: 'Initial System Prompt builder release.',
          ko: '시스템 프롬프트 생성기 초판 출시.',
          ja: 'システムプロンプト設計ツール初版を公開。',
        },
      },
    ],
  },

  'prompt-variable-injector': {
    createdAt: '2026-05-10',
    lastModified: '2026-12-12',
    lastReviewed: '2026-12-13',
    testedVersion: 'Single-Pass {{variable}} Placeholder Extractor & Interpolator',
    reviewStatus: 'verified',
    references: [
      {
        code: 'Mustache Spec',
        title: 'Mustache(5) — Logic-less Template Variable Interpolation',
        url: 'https://mustache.github.io/mustache.5.html',
      },
      {
        code: 'OWASP LLM01',
        title: 'Separating Untrusted User Inputs from Prompt Templates',
        url: 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/',
      },
    ],
    knownIssues: [],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'audit',
        summary: {
          en: 'Verified single-pass literal substitution prevents secondary {{var}} injection.',
          ko: '변수 값 내부에 {{other}} 문자열이 포함되어도 재치환되지 않는 단일 패스 보안을 검증했습니다.',
          ja: '変数値内の{{other}}が再展開されないシングルパス置換の安全性を検証しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'docs',
        summary: {
          en: 'Added JSON double-brace escaping examples alongside Mustache placeholders.',
          ko: 'JSON 객체와 {{변수}}를 함께 쓸 때의 중괄호 충돌 예제를 추가했습니다.',
          ja: 'JSON表記と{{変数}}を併用する際の二重中括弧衝突例を追加しました。',
        },
      },
      {
        date: '2026-05-10',
        type: 'feature',
        summary: {
          en: 'Initial dynamic {{variable}} prompt template injector release.',
          ko: '프롬프트 변수 주입기 초판 출시.',
          ja: 'プロンプト変数テンプレート置換ツール初版を公開。',
        },
      },
    ],
  },

  'prompt-token-splitter': {
    createdAt: '2026-09-18',
    lastModified: '2026-12-12',
    lastReviewed: '2026-12-13',
    testedVersion: 'gpt-tokenizer 3.4.x Budget-Bounded Partitioner',
    reviewStatus: 'verified',
    references: [
      {
        code: 'OpenAI Tiktoken',
        title: 'Token Budgeting for Long-Document Map-Reduce Pipelines',
        url: 'https://github.com/openai/tiktoken',
      },
      {
        code: 'MDN TextEncoder',
        title: 'UTF-8 Multi-byte Boundary Considerations',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/TextEncoder',
      },
    ],
    knownIssues: [],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'audit',
        summary: {
          en: 'Verified strict per-part token ceiling compliance and lossless full-text reassembly.',
          ko: '분할된 모든 파트가 설정 토큰 예산을 초과하지 않으며 원본 텍스트 손실이 없는지 검증했습니다.',
          ja: '分割された全パートが上限予算内に収まり元テキストが欠損しないことを検証しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'docs',
        summary: {
          en: 'Added headroom budgeting guide for system prompt and max_tokens output reserves.',
          ko: '시스템 프롬프트와 응답 출력 토큰 여유분을 확보하는 예산 설계 가이드를 추가했습니다.',
          ja: 'システム指示と出力トークン余白を考慮した予算設計ガイドを追加しました。',
        },
      },
      {
        date: '2026-09-18',
        type: 'feature',
        summary: {
          en: 'Initial token-budgeted long document splitter release.',
          ko: '토큰 예산 기준 장문 분할기 초판 출시.',
          ja: 'トークン予算ベースの長文分割ツール初版を公開。',
        },
      },
    ],
  },

  'llm-parameter-playground': {
    createdAt: '2026-05-10',
    lastModified: '2026-12-12',
    lastReviewed: '2026-12-13',
    testedVersion: 'Deterministic Sampling Parameter Simulator (Temp / Top-P / Penalties)',
    reviewStatus: 'verified',
    references: [
      {
        code: 'Holtzman et al.',
        title: 'The Curious Case of Neural Text Degeneration (Top-P Nucleus Sampling)',
        url: 'https://arxiv.org/abs/1904.09751',
      },
      {
        code: 'OpenAI API Ref',
        title: 'Chat Completions — temperature, top_p, frequency_penalty & presence_penalty',
        url: 'https://platform.openai.com/docs/api-reference/chat/create',
      },
    ],
    knownIssues: [],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'audit',
        summary: {
          en: 'Verified strict [0,2] temperature and [0,1] top_p clamp bounds without remote API calls.',
          ko: '외부 API 호출 없이 로컬에서 Temperature·Top-P 허용 범위 클램핑과 JSON 내보내기를 검증했습니다.',
          ja: '外部APIを呼ばずTemperature/Top-Pの範囲制限とJSONエクスポート整合性を検証しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'docs',
        summary: {
          en: 'Added guidance on tuning Temperature or Top-P independently in production.',
          ko: '실무에서 Temperature와 Top-P를 동시에 극단값으로 변경하지 않는 모범 사례 가이드를 보강했습니다.',
          ja: 'TemperatureとTop-Pを同時に極端変更しない運用ベストプラクティスを追加しました。',
        },
      },
      {
        date: '2026-05-10',
        type: 'feature',
        summary: {
          en: 'Initial interactive LLM sampling parameter playground release.',
          ko: 'LLM 파라미터 플레이그라운드 초판 출시.',
          ja: 'LLMパラメータプレイグラウンド初版を公開。',
        },
      },
    ],
  },

  'xml-guardrail-generator': {
    createdAt: '2026-09-18',
    lastModified: '2026-12-12',
    lastReviewed: '2026-12-13',
    testedVersion: 'Structured XML Guardrail & Refusal Boundary Template Compiler',
    reviewStatus: 'verified',
    references: [
      {
        code: 'Anthropic Docs',
        title: 'Mitigate Jailbreaks & Keep Prompts in Character with XML Boundaries',
        url: 'https://docs.anthropic.com/en/docs/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks',
      },
      {
        code: 'NIST AI 100-2',
        title: 'Adversarial Machine Learning — Prompt Injection Mitigations',
        url: 'https://csrc.nist.gov/pubs/ai/100/2/e2025/final',
      },
    ],
    knownIssues: [],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'audit',
        summary: {
          en: 'Audited balanced closing XML tags and layered application-side schema validation caveats.',
          ko: '생성된 XML 닫힘 태그 일관성과 애플리케이션 단 스키마 검증 병행 주의사항을 검수했습니다.',
          ja: '生成XMLタグの整合性とアプリ側スキーマ検証併用の注意書きを監査しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'docs',
        summary: {
          en: 'Added prompt-injection defense architecture guide alongside guardrail templates.',
          ko: '프롬프트 인젝션 방어용 지시·입력 격리 아키텍처 가이드를 보강했습니다.',
          ja: 'プロンプトインジェクション防御アーキテクチャガイドを追加しました。',
        },
      },
      {
        date: '2026-09-18',
        type: 'feature',
        summary: {
          en: 'Initial XML Guardrail policy builder release.',
          ko: 'XML 가드레일 생성기 초판 출시.',
          ja: 'XMLガードレール生成器初版を公開。',
        },
      },
    ],
  },

  'few-shot-builder': {
    createdAt: '2026-05-10',
    lastModified: '2026-12-12',
    lastReviewed: '2026-12-13',
    testedVersion: 'Multi-Pair Few-Shot JSON / XML Compiler',
    reviewStatus: 'verified',
    references: [
      {
        code: 'Brown et al. (GPT-3)',
        title: 'Language Models are Few-Shot Learners (In-Context Demonstrations)',
        url: 'https://arxiv.org/abs/2005.14165',
      },
      {
        code: 'Anthropic Docs',
        title: 'Use Examples (Multishot Prompting) for Format Consistency',
        url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/multishot-prompting',
      },
    ],
    knownIssues: [],
    revisionHistory: [
      {
        date: '2026-12-13',
        type: 'audit',
        summary: {
          en: 'Verified dynamic add/remove serialization stability across JSON message arrays and XML tags.',
          ko: '예시 쌍 동적 추가·삭제 시 JSON 메시지 배열과 XML 태그 직렬화 안정성을 검증했습니다.',
          ja: 'サンプルペア追加・削除時のJSON配列・XMLタグシリアライズ安定性を検証しました。',
        },
      },
      {
        date: '2026-12-12',
        type: 'docs',
        summary: {
          en: 'Added label-balance and edge-case diversity guidance to avoid classification bias.',
          ko: '분류 작업의 레이블 편향을 방지하기 위한 균형 예시 구성 가이드를 추가했습니다.',
          ja: '分類タスクのバイアスを防ぐサンプルバランス設計ガイドを追加しました。',
        },
      },
      {
        date: '2026-05-10',
        type: 'feature',
        summary: {
          en: 'Initial Few-Shot example compiler release.',
          ko: 'Few-Shot 예시 빌더 초판 출시.',
          ja: 'Few-Shot 例文ビルダー初版を公開。',
        },
      },
    ],
  },
};
