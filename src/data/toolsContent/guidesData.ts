import { SupportedLang, ToolTechnicalGuide } from './types';

export const dataToolGuides: Record<string, Record<SupportedLang, ToolTechnicalGuide>> = {
  'json-formatter': {
    en: {
      principles: {
        title: 'JSON Grammar & Data Types (RFC 8259)',
        body: 'JSON serializes structured data using six exact primitives and containers: objects ({key: value}), ordered arrays ([...]), double-quoted UTF-8 strings, finite IEEE 754 numbers, booleans (true/false), and null.',
        points: [
          'Object keys must always be double-quoted strings followed by a colon.',
          'Trailing commas, NaN/Infinity literals, and comments are illegal in strict RFC 8259 JSON.',
          'Unlike JavaScript objects, JSON does not distinguish integer vs float types at syntax level.'
        ]
      },
      errorAnalysis: {
        title: 'Diagnosing Syntax & Serialization Failures',
        body: 'Most parser crashes occur when copying JavaScript literals, shell strings, or truncated logs rather than true RFC 8259 payloads. DevToolz highlights exact error offsets and can repair recoverable syntax via jsonrepair.',
        points: [
          'Missing or trailing commas between sibling object members or array items.',
          'Single-quoted keys/values or unescaped control characters inside multiline strings.',
          'Unbalanced curly braces or square brackets caused by truncated curl output.'
        ]
      },
      productionCases: {
        title: 'Production Engineering Workflows',
        body: 'Engineers format raw telemetry logs from CloudWatch or Sentry, compare key-sorted API responses across staging and production, and convert JSON payloads directly into YAML manifests or TypeScript interfaces.',
        points: [
          'Inspect nested webhook event bodies and mask credential fields before pasting into tickets.',
          'Sort object keys alphabetically to run clean line-by-line diffs on environment configs.',
          'Bidirectionally convert between JSON and YAML for Kubernetes or GitHub Actions configs.'
        ]
      },
      comparison: {
        title: 'Malformed JS-Style Object vs. Valid RFC 8259 JSON',
        invalidLabel: 'Invalid JSON (single quotes, trailing comma, comment)',
        invalidCode: `{
  // Staging gateway timeout
  'service': 'auth-api',
  "timeoutMs": 3000,
}`,
        validLabel: 'Valid RFC 8259 JSON',
        validCode: `{
  "service": "auth-api",
  "timeoutMs": 3000
}`,
        explanation: 'Strict parsers reject // comments, single quotes, and the trailing comma after 3000. Use quotes for all keys/strings and strip trailing delimiters before deployment.'
      },
      performance: {
        title: 'Web Worker Execution & Large Payload Memory',
        body: 'Parsing multi-megabyte JSON on the main UI thread freezes React rendering and typing. DevToolz offloads formatting, repair, and key sorting to an isolated Web Worker thread.',
        points: [
          'Avoid expanding deep recursive Tree Views simultaneously on files above 5 MB.',
          'Use Minify mode to strip indentation bytes when preparing fixtures for unit tests.',
          'For 50 MB+ NDJSON log exports, stream line-by-line via jq or Node readline instead of full-DOM editors.'
        ]
      },
      security: {
        title: 'Sensitive Data Masking & Local Sandboxing',
        body: 'API dumps routinely carry Bearer tokens, PII, and internal DSNs. Every byte stays in your local browser memory, and built-in Sensitive Data Masking redacts password, token, and secret fields before sharing.',
        points: [
          'Run Sensitive Field Masking before screenshotting payloads for Slack or Jira.',
          'Never paste production customer PII into third-party servers that log HTTP POST bodies.'
        ]
      },
      devEnvironment: {
        title: 'Integrating with VS Code, Node.js & curl',
        body: 'Validate payloads locally with node -e "JSON.parse(...)" or pipe HTTP responses from curl directly through jq before pasting excerpts here for visual Tree View inspection and TypeScript generation.',
        points: [
          'VS Code: switch language mode from JSON to JSONC only when editing tsconfig.json comments.',
          'Node.js: wrap JSON.parse inside try/catch or migrate to Zod/JSON Schema boundary checks.'
        ]
      },
      limitations: {
        title: 'Unsupported Extensions & Precision Bounds',
        body: 'Strict formatting targets RFC 8259 JSON and YAML 1.2 (via js-yaml); JSON5 expressions, BSON binary blobs, and 64-bit integers beyond Number.MAX_SAFE_INTEGER (2^53 - 1) lose precision in JavaScript.',
        points: [
          '64-bit Snowflake IDs or financial amounts exceeding 9007199254740991 should be serialized as strings.',
          'Auto-repair guesses intent on broken quotes—always verify repaired production configs manually.'
        ]
      }
    },
    ko: {
      principles: {
        title: 'JSON 문법 구조와 데이터 타입 (RFC 8259)',
        body: 'JSON은 객체({key: value}), 순서 있는 배열([...]), 큰따옴표 UTF-8 문자열, 유한 숫자, 불리언(true/false), null 등 6가지 표준 타입으로 데이터를 직렬화합니다.',
        points: [
          '객체의 모든 키(Key)는 반드시 큰따옴표로 감싼 문자열이어야 하며 콜론(:)으로 구분합니다.',
          '표준 RFC 8259에서는 후행 쉼표(Trailing Comma), 주석(//), NaN/Infinity 리터럴을 허용하지 않습니다.',
          'JavaScript 객체 리터럴과 달리 JSON 문법 수준에서는 정수와 부동소수점을 별도 키워드로 구분하지 않습니다.'
        ]
      },
      errorAnalysis: {
        title: '자주 발생하는 파싱 오류 패턴 분석',
        body: '대부분의 문법 오류는 콘솔 로그나 자바스크립트 객체를 그대로 복사할 때 발생합니다. 본 도구는 오류 위치 진단뿐 아니라 jsonrepair 엔진으로 복구 가능한 구문을 자동 수정합니다.',
        points: [
          '마지막 속성 뒤 불필요한 쉼표(,) 또는 속성 간 쉼표 누락으로 인한 Unexpected token 오류.',
          '작은따옴표(\') 사용, 따옴표 없는 키 이름, 줄바꿈 문자가 이스케이프되지 않은 문자열.',
          'curl 응답이 중간에 잘려 닫는 괄호(} 또는 ])가 누락된 불완전한 페이로드.'
        ]
      },
      productionCases: {
        title: '실무 API 디버깅 및 설정 검증 사례',
        body: 'CloudWatch·Datadog 로그 분석, 배포 전 config.json 검증, 스테이징/운영 응답의 키 정렬 후 Diff 비교, 그리고 YAML·TypeScript 상호 변환에 일상적으로 활용됩니다.',
        points: [
          '웹훅 페이로드에서 민감 필드를 마스킹한 뒤 이슈 트래커 공유용 샘플을 제작합니다.',
          '키 정렬(Sort Keys) 기능으로 속성 순서를 통일해 환경설정 변경분만 정확히 비교합니다.',
          'Docker Compose나 GitHub Actions용 YAML과 JSON 설정을 손실 없이 상호 변환합니다.'
        ]
      },
      comparison: {
        title: '잘못된 JS 스타일 JSON과 올바른 표준 JSON 비교',
        invalidLabel: '오류 JSON (주석, 작은따옴표, 마지막 쉼표 포함)',
        invalidCode: `{
  // 스테이징 타임아웃 설정
  'service': 'auth-api',
  "timeoutMs": 3000,
}`,
        validLabel: '올바른 RFC 8259 표준 JSON',
        validCode: `{
  "service": "auth-api",
  "timeoutMs": 3000
}`,
        explanation: '표준 파서는 주석(//), 작은따옴표, 그리고 3000 뒤의 마지막 쉼표를 즉시 거부합니다. 모든 키와 문자열은 큰따옴표로 감싸고 마지막 쉼표를 제거해야 합니다.'
      },
      performance: {
        title: 'Web Worker 분리 연산과 대용량 메모리 관리',
        body: '수 MB 규모의 JSON을 메인 UI 스레드에서 동기 파싱하면 화면이 멈춥니다. DevToolz는 별도 Web Worker 스레드에서 포맷팅과 복구를 처리해 브라우저 응답성을 유지합니다.',
        points: [
          '5MB 이상의 파일에서는 전체 Tree View 펼치기보다 텍스트/축소(Minify) 모드가 훨씬 빠릅니다.',
          '테스트 픽스처 저장 시 Minify로 불필요한 공백 바이트를 제거하면 번들 부담을 줄일 수 있습니다.',
          '50MB를 넘는 초대형 NDJSON 로그는 브라우저 대신 jq나 Node 스트림으로 줄 단위 처리하세요.'
        ]
      },
      security: {
        title: '민감 정보 마스킹과 로컬 메모리 격리',
        body: '실무 API 응답에는 액세스 토큰이나 개인정보가 포함되기 쉽습니다. 모든 처리는 브라우저 RAM 내부에서만 실행되며 내장 마스킹 기능으로 password·token·secret 값을 가릴 수 있습니다.',
        points: [
          '동료에게 에러 로그를 공유하기 전 민감 데이터 마스킹 버튼을 먼저 실행하세요.',
          '프로덕션 고객 개인정보가 담긴 페이로드는 외부 서버로 POST 전송하는 도구를 피해야 합니다.'
        ]
      },
      devEnvironment: {
        title: 'VS Code, Node.js, curl 연동 팁',
        body: '터미널에서 curl 응답을 jq로 1차 필터링하거나 Node.js의 JSON.parse로 사전 확인한 뒤, 복잡한 중첩 구조 시각화나 TypeScript 타입 추출 시 이 워크스페이스를 연계하세요.',
        points: [
          'VS Code에서 주석이 있는 tsconfig.json을 다룰 때만 파일 모드를 JSON with Comments(JSONC)로 설정하세요.',
          'Node.js 서버에서는 JSON.parse 예외 처리와 함께 런타임 스키마 검증을 병행해야 안전합니다.'
        ]
      },
      limitations: {
        title: '지원 제외 규격 및 JavaScript 수치 정밀도 한계',
        body: '표준 RFC 8259 JSON과 js-yaml 기반 YAML 변환만 지원하며, JSON5 표현식·이진 BSON·64비트 초거대 정수는 JavaScript 숫자 한계로 손실될 수 있습니다.',
        points: [
          'Number.MAX_SAFE_INTEGER(9,007,199,254,740,991)를 넘는 Snowflake ID나 금액은 문자열로 직렬화하세요.',
          'Auto Repair 기능은 깨진 구문을 추측 보정하므로 중요 운영 설정은 수정 결과를 반드시 재검토하세요.'
        ]
      }
    },
    ja: {
      principles: {
        title: 'JSON構文とデータ型仕様（RFC 8259）',
        body: 'JSONはオブジェクト（{key: value}）、配列（[...]）、二重引用符のUTF-8文字列、有限数値、真偽値（true/false）、nullの6種類のみで構造化データを表現します。',
        points: [
          'オブジェクトのキーは必ず二重引用符で囲み、値とはコロン（:）で区切ります。',
          'RFC 8259では末尾のカンマ、コメント、NaN/Infinityリテラルは構文エラーとなります。',
          'JavaScriptのオブジェクトと異なり、整数と浮動小数点を構文上で区別しません。'
        ]
      },
      errorAnalysis: {
        title: '典型的な構文エラーの解析と修復',
        body: '多くのエラーはJSリテラルや途中切れのログをそのまま貼り付けた際に発生します。本ツールはエラー行の特定に加え、jsonrepairによる破損構文の自動修復にも対応しています。',
        points: [
          '要素末尾の余分なカンマ（Trailing Comma）や要素間のカンマ欠落。',
          'シングルクォート（\'）の使用、キーの引用符漏れ、未エスケープの改行文字。',
          '通信切断などで閉じ括弧（} や ]）が欠損した不完全なAPIレスポンス。'
        ]
      },
      productionCases: {
        title: '実務でのAPI検証・設定ファイル運用例',
        body: 'CloudWatchログの可読化、デプロイ前の設定検証、キー順ソートを用いたステージング/本番の差分比較、YAMLやTypeScript型定義への変換に活用されています。',
        points: [
          'Webhookペイロード内の秘密鍵やトークンをマスクしてから障害チケットへ共有。',
          'Sort Keysでキー順を揃え、環境間の差分比較（Diff）でノイズを排除。',
          'KubernetesやCI設定向けにJSONとYAMLを双方向で素早く変換。'
        ]
      },
      comparison: {
        title: '不正なJS風記法と有効なRFC 8259 JSONの比較',
        invalidLabel: '無効なJSON（コメント・単一引用符・末尾カンマ）',
        invalidCode: `{
  // ステージング環境タイムアウト
  'service': 'auth-api',
  "timeoutMs": 3000,
}`,
        validLabel: '有効なRFC 8259 JSON',
        validCode: `{
  "service": "auth-api",
  "timeoutMs": 3000
}`,
        explanation: '厳格なパーサーはコメント、シングルクォート、3000の後ろのカンマを拒否します。すべて二重引用符で統一し、末尾カンマを取り除く必要があります。'
      },
      performance: {
        title: 'Web Workerによる非同期処理とメモリ境界',
        body: '数MB規模のJSONをUIスレッドで同期パースすると画面がフリーズします。本ツールは整形・修復・キーソートをWeb Workerへオフロードし操作性を保ちます。',
        points: [
          '5MB以上のファイルでは全ツリー展開よりMinifyやテキスト表示が高速です。',
          'テスト用フィクスチャ保存時はMinifyで不要なインデント文字数を削減できます。',
          '50MB超のNDJSONログはブラウザではなくjqやNodeストリームで逐次処理してください。'
        ]
      },
      security: {
        title: '機密データマスクとブラウザ完結の安全性',
        body: '実務ペイロードには認証トークンや個人情報が含まれがちです。処理はすべてブラウザ内メモリで完結し、内蔵のマスク機能でpasswordやsecret項目を自動伏せ字化できます。',
        points: [
          'ログ抜粋をチャットや課題管理ツールへ貼る前に必ず機密マスクを実行してください。',
          '本番顧客データを含むJSONを外部サーバーへ送信するオンライン整形ツールは避けてください。'
        ]
      },
      devEnvironment: {
        title: 'VS Code・Node.js・curlとの連携フロー',
        body: 'curlで取得した生レスポンスをローカル確認した上で、階層ツリーの俯瞰やYAML・TypeScript変換が必要な箇所を本ツールで効率よく仕上げられます。',
        points: [
          'VS Codeでコメント付き設定を扱う場合はJSONではなくJSONCモードを選択します。',
          'Node.jsアプリケーション境界ではJSON.parseとスキーマ検証を組み合わせてください。'
        ]
      },
      limitations: {
        title: '非対応仕様と64bit数値の精度制約',
        body: 'RFC 8259 JSONとYAML 1.2変換を対象としており、JSON5拡張やバイナリBSON、JavaScriptの安全整数範囲を超える64bit整数は精度が失われる点に注意が必要です。',
        points: [
          'Number.MAX_SAFE_INTEGER（2^53 - 1）を超えるIDや金融数値は文字列型で保持してください。',
          '自動修復（Repair）は構文を推測補完するため、重要な本番設定は修正結果を必ず目視確認してください。'
        ]
      }
    }
  },
  'base64-converter': {
    en: {
      principles: {
        title: '6-Bit Alphabet Mapping & Padding Mechanics',
        body: 'Base64 converts every 3 raw bytes (24 bits) into 4 ASCII characters from a 64-symbol alphabet (A-Z, a-z, 0-9, +, /). URL-Safe mode (RFC 4648 Section 5) substitutes + and / with - and _.',
        points: [
          'UTF-8 text is converted to byte sequences via TextEncoder before 6-bit grouping, preventing Korean/Japanese corruption.',
          'Trailing = padding aligns the final 24-bit quantum when byte length is not divisible by 3.'
        ]
      },
      errorAnalysis: {
        title: 'Decoding Failures & Mojibake Root Causes',
        body: 'InvalidCharacterError exceptions stem from mixing Base64URL characters (-, _) into standard decoders, whitespace line breaks in PEM blocks, or legacy Latin-1 atob() calls on multi-byte UTF-8 text.',
        points: [
          'Raw window.atob() corrupts Korean, Japanese, and emoji sequences unless decoded through Uint8Array + TextDecoder.',
          'Stripped = padding or stray URL-encoded %3D breaks strict decoders.'
        ]
      },
      productionCases: {
        title: 'Real-World Integration Scenarios',
        body: 'Used daily for HTTP Basic Auth headers, inline SVG/PNG Data URIs in CSS, Kubernetes Secret YAML values, and decoding binary payloads in REST webhooks.',
        points: [
          'Kubernetes Secret manifests store environment secrets as Base64 strings, not encrypted ciphertext.',
          'Convert uploaded binary blobs or decode Base64 strings directly back to downloadable files.'
        ]
      },
      comparison: {
        title: 'Unsafe window.atob() ASCII Assumption vs. UTF-8 Safe Decoding',
        invalidLabel: 'Broken decoding (atob without UTF-8 byte decoding)',
        invalidCode: `const raw = atob("7JWI64WV7ZWY7IS47JqU");
// Outputs garbled Latin-1 bytes instead of Korean text`,
        validLabel: 'UTF-8 Safe Byte Array Decoding',
        validCode: `const bytes = Uint8Array.from(atob("7JWI64WV7ZWY7IS47JqU"), c => c.charCodeAt(0));
const text = new TextDecoder("utf-8").decode(bytes);
// Outputs: "안녕하세요"`,
        explanation: 'atob() returns binary string code points one byte per character. Reassembling bytes into Uint8Array and passing to TextDecoder preserves multi-byte UTF-8 intact.'
      },
      performance: {
        title: '33% Payload Expansion & Browser Memory',
        body: 'Expanding 3 bytes to 4 characters adds ~33% size overhead (plus MIME line wrapping if present). Live mode handles short strings immediately, while large binary files use FileReader in client RAM.',
        points: [
          'Do not inline images larger than ~10 KB as Data URIs; Base64 disables HTTP caching and bloats CSS parse time.',
          'Binary download lets you inspect decoded images or certificates without server roundtrips.'
        ]
      },
      security: {
        title: 'Encoding Is Not Encryption',
        body: 'Anyone intercepting a Base64 token can reverse it in one microsecond with zero keys. Treat Base64 strings identically to plaintext when handling API keys or HTTP Basic credentials.',
        points: [
          'Always wrap HTTP Basic Authentication inside HTTPS/TLS.',
          'Encode Kubernetes Secrets locally before committing sealed or encrypted secrets.'
        ]
      },
      devEnvironment: {
        title: 'CLI, Node.js & Kubernetes Usage',
        body: 'In Node.js, prefer Buffer.from(str, "utf8").toString("base64url") for URL tokens, or echo -n "user:pass" | base64 in POSIX shells (note -n omits the accidental trailing newline).',
        points: [
          'POSIX echo without -n appends a newline byte (0x0A), silently invalidating auth tokens.',
          'Base64URL strips or neutralizes + and / so query parameters do not need percent-encoding.'
        ]
      },
      limitations: {
        title: 'Binary Rendering & Charset Constraints',
        body: 'Decoding arbitrary compressed files (ZIP, PDF) into a text box displays replacement glyphs because they are not UTF-8 strings; use the Download File action to save raw decoded bytes.',
        points: [
          'Non-UTF-8 legacy charsets like EUC-KR or Shift_JIS appear corrupted if the source bytes were not UTF-8.',
          'Very large files (>50 MB) may hit browser string allocation limits during live preview.'
        ]
      }
    },
    ko: {
      principles: {
        title: '6비트 알파벳 매핑과 패딩 원리 (RFC 4648)',
        body: 'Base64는 3바이트(24비트) 이진 데이터를 4개의 6비트 ASCII 문자(A-Z, a-z, 0-9, +, /)로 변환합니다. URL-Safe 모드는 URL 충돌 문자인 +와 /를 -와 _로 치환합니다.',
        points: [
          '한글·일본어 등 UTF-8 문자열은 TextEncoder로 바이트 시퀀스로 먼저 변환한 뒤 인코딩해야 깨지지 않습니다.',
          '총 바이트 길이가 3의 배수가 아닐 때 남는 비트를 맞추기 위해 끝에 1~2개의 = 패딩이 붙습니다.'
        ]
      },
      errorAnalysis: {
        title: '디코딩 실패 및 한글 깨짐 원인',
        body: '디코딩 오류는 표준 Base64 입력에 URL-Safe(-, _) 문자열이 섞이거나, PEM 인증서의 줄바꿈 공백, 또는 멀티바이트 UTF-8에 구형 atob()만 단독 호출할 때 발생합니다.',
        points: [
          '브라우저 내장 atob()는 바이트당 1문자로 해석하므로 Uint8Array + TextDecoder를 거치지 않으면 한글이 손상됩니다.',
          '패딩(=)이 잘렸거나 %3D로 이중 URL 인코딩된 문자열은 먼저 정규화해야 디코딩됩니다.'
        ]
      },
      productionCases: {
        title: '실무 활용 사례: Auth 헤더, K8s Secret, Data URI',
        body: 'HTTP Basic 인증 헤더 생성, 작은 SVG/PNG 아이콘의 CSS 인라인 삽입, 쿠버네티스 Secret 매니페스트 작성, 웹훅 바이너리 페이로드 복원에 폭넓게 쓰입니다.',
        points: [
          'Kubernetes Secret YAML의 data 필드는 암호문이 아니라 단순 Base64 인코딩 값입니다.',
          '바이너리 파일 업로드 인코딩 및 Base64 문자열의 원본 파일 다운로드를 바로 지원합니다.'
        ]
      },
      comparison: {
        title: '깨지는 atob() 호출과 UTF-8 안전 디코딩 비교',
        invalidLabel: '잘못된 디코딩 (UTF-8 바이트 재조립 누락)',
        invalidCode: `const raw = atob("7JWI64WV7ZWY7IS47JqU");
// 한글 대신 깨진 Latin-1 문자열이 출력됨`,
        validLabel: '올바른 UTF-8 바이트 디코딩',
        validCode: `const bytes = Uint8Array.from(atob("7JWI64WV7ZWY7IS47JqU"), c => c.charCodeAt(0));
const text = new TextDecoder("utf-8").decode(bytes);
// 정상 출력: "안녕하세요"`,
        explanation: 'atob()는 멀티바이트 문자를 인식하지 못합니다. 각 문자 코드를 Uint8Array로 모은 뒤 TextDecoder("utf-8")로 해독해야 한글과 이모지가 원형 그대로 복원됩니다.'
      },
      performance: {
        title: '33% 용량 증가와 인라인 임베딩 기준',
        body: '3바이트가 4문자로 늘어나므로 데이터 크기가 약 33% 커집니다. 실시간 모드는 짧은 텍스트에서 즉시 반응하며, 큰 파일은 브라우저 FileReader로 로컬 메모리에서 처리합니다.',
        points: [
          '10KB가 넘는 이미지는 Data URI로 넣지 마세요. HTTP 캐시가 무력화되고 CSS 파싱이 느려집니다.',
          '텍스트 박스에 넣기 큰 바이너리는 파일 업로드/다운로드 경로를 이용하세요.'
        ]
      },
      security: {
        title: '인코딩은 암호화가 아닙니다',
        body: 'Base64 문자열은 비밀키 없이 누구나 즉시 해독할 수 있는 가역 변환입니다. 비밀번호나 API 시크릿을 Base64로 숨기는 것은 평문 노출과 같습니다.',
        points: [
          'Authorization: Basic 헤더는 반드시 HTTPS(TLS) 암호화 채널 위에서만 전송하세요.',
          '실무 환경 변수를 디버깅할 때도 외부 서버가 아닌 브라우저 로컬 도구만 사용해야 안전합니다.'
        ]
      },
      devEnvironment: {
        title: 'Node.js Buffer 및 터미널 echo -n 주의사항',
        body: 'Node.js에서는 Buffer.from(str, "utf8").toString("base64url")을 사용하고, 리눅스 셸에서는 echo에 -n 옵션을 붙이지 않으면 줄바꿈(\\n)까지 인코딩되어 인증 실패를 유발합니다.',
        points: [
          '올바른 셸 명령: printf "%s" "user:pass" | base64',
          'URL 쿼리에 실을 때는 반드시 URL-Safe 옵션을 켜서 + 기호가 공백으로 오인되지 않게 하세요.'
        ]
      },
      limitations: {
        title: '비텍스트 바이너리 및 레거시 인코딩 한계',
        body: 'ZIP·PDF 같은 압축 바이너리를 디코딩해 텍스트 에디터로 출력하면 치환 문자가 보입니다. 이 경우 텍스트 복사 대신 파일 다운로드 버튼으로 원본 바이너리를 저장하세요.',
        points: [
          '원본 바이트가 EUC-KR이나 Shift_JIS인 경우 UTF-8 텍스트 디코더에서 깨져 보일 수 있습니다.',
          '수십 MB 이상의 초대형 파일은 브라우저 문자열 할당 한계로 지연될 수 있습니다.'
        ]
      }
    },
    ja: {
      principles: {
        title: '6ビット符号化とパディング仕様（RFC 4648）',
        body: 'Base64は3バイト（24ビット）を4つの6ビットASCII文字（A-Z, a-z, 0-9, +, /）に変換します。URLセーフ形式では+と/を-と_に置き換えます。',
        points: [
          '日本語UTF-8文字列は事前にTextEncoderでバイト列化してエンコードするため文字化けしません。',
          'データ長が3の倍数でない場合は末尾に=パディングが付与されます。'
        ]
      },
      errorAnalysis: {
        title: 'デコードエラーと文字化けの原因',
        body: 'URLセーフ文字列（-, _）を標準デコーダへ渡した場合や、PEM改行の混入、日本語バイト列にブラウザ標準atob()をそのまま適用した場合に失敗します。',
        points: [
          'atob()単体は1文字1バイト前提のため、Uint8Array + TextDecoderを介さないと日本語が破損します。',
          '末尾=の欠損やURL二重エンコード（%3D）があると厳格なパーサーでエラーになります。'
        ]
      },
      productionCases: {
        title: '実務活用例：Basic認証・K8s Secret・Data URI',
        body: 'HTTP Basic認証ヘッダー作成、CSSへの軽量アイコン埋め込み、Kubernetes Secretマニフェスト確認、Webhookバイナリの復元に広く利用されます。',
        points: [
          'Kubernetes Secretの値は暗号化ではなく単なるBase64表現である点に留意してください。',
          'ファイルアップロード変換およびデコード結果のバイナリダウンロードに対応しています。'
        ]
      },
      comparison: {
        title: '文字化けするatob()とUTF-8安全デコードの比較',
        invalidLabel: '失敗例（UTF-8バイト再構成なし）',
        invalidCode: `const raw = atob("44GT44KT44Gr44Gh44Gv");
// 日本語ではなく壊れたLatin-1文字列になる`,
        validLabel: '正しいUTF-8デコード',
        validCode: `const bytes = Uint8Array.from(atob("44GT44KT44Gr44Gh44Gv"), c => c.charCodeAt(0));
const text = new TextDecoder("utf-8").decode(bytes);
// 正常出力: "こんにちは"`,
        explanation: 'atob()はマルチバイト文字を扱えません。バイト配列へ戻してからTextDecoder("utf-8")へ渡すことで日本語や絵文字を正確に復元できます。'
      },
      performance: {
        title: '33%サイズ増加とData URIの境界線',
        body: '6ビット分割によりデータ量は約1.33倍に膨らみます。リアルタイム変換は軽量テキストに最適で、大容量ファイルはFileReader経由でローカルメモリ処理されます。',
        points: [
          '10KB超の画像をData URI埋め込みするとキャッシュが効かず描画遅延を招きます。',
          'バイナリの確認にはファイルダウンロード機能を活用してください。'
        ]
      },
      security: {
        title: 'エンコードは暗号化ではない',
        body: 'Base64は鍵なしで即座に元に戻せる可逆符号化です。APIキーや資格情報の保護手段としては絶対に使用しないでください。',
        points: [
          'Basic認証ヘッダーは必ずHTTPS（TLS）通信上で運用してください。',
          '認証情報を変換する際は通信を発生させないローカル実行環境が必須です。'
        ]
      },
      devEnvironment: {
        title: 'Node.js Bufferとシェルコマンドの注意点',
        body: 'Node.jsではBuffer.from(str, "utf8").toString("base64url")を使用し、Linuxシェルではechoに-nを付けないと末尾改行までエンコードされ認証失敗します。',
        points: [
          '安全なCLI例: printf "%s" "user:pass" | base64',
          'URLパラメータ用にはURL-Safeオプションを有効にして記号衝突を防いでください。'
        ]
      },
      limitations: {
        title: '非テキストバイナリと文字コード制約',
        body: 'ZIPや画像バイナリをテキスト欄へデコードすると制御文字として表示されます。生バイナリが必要な場合はファイルダウンロード機能で保存してください。',
        points: [
          '元の文字コードがShift_JIS等の場合、UTF-8テキスト表示では文字化けします。',
          '極端に巨大なファイルはブラウザの文字列長上限により処理負荷が高くなります。'
        ]
      }
    }
  },
  'url-encoder': {
    en: {
      principles: {
        title: 'RFC 3986 Reserved Characters & Percent-Encoding',
        body: 'URIs restrict unencoded characters to ASCII unreserved symbols. Any UTF-8 character or delimiter (?, &, =, #, /) inside a parameter value must become %XX hex octets.',
        points: [
          'encodeURI preserves structural URL delimiters (: / ? # & =) for whole addresses.',
          'encodeURIComponent encodes all delimiters too, making it mandatory for query values and redirect_uri.'
        ]
      },
      errorAnalysis: {
        title: 'Double Encoding & Plus-Sign Ambiguities',
        body: 'Passing an already encoded %20 through encodeURIComponent a second time produces %2520, breaking signature verification and OAuth callbacks. URIError triggers when bare % lacks two hex digits.',
        points: [
          'Unescaped & inside a parameter value splits one variable into two truncated backend parameters.',
          'HTML form encoding represents spaces as +, whereas RFC 3986 path/query standards require %20.'
        ]
      },
      productionCases: {
        title: 'OAuth2 Callbacks, Search Queries & UTM Inspection',
        body: 'Developers encode nested returnUrl/redirect_uri values cleanly, reconstruct parsed Query String key-value tables, and decode unreadable analytics logs back to UTF-8.',
        points: [
          'Encode AWS S3 pre-signed key names or webhook URLs passed as query parameters.',
          'Inspect parsed hostname, pathname, hash fragment, and individual searchParams simultaneously.'
        ]
      },
      comparison: {
        title: 'Broken Whole-URL Delimiter Leakage vs. Scoped Parameter Encoding',
        invalidLabel: 'Wrong (using encodeURI on a nested redirect URL)',
        invalidCode: `const cb = encodeURI("https://app.com/done?tab=2&ok=true");
// Keeps ? and & unencoded, corrupting outer ?redirect= parsing`,
        validLabel: 'Correct (encodeURIComponent for parameter values)',
        validCode: `const cb = encodeURIComponent("https://app.com/done?tab=2&ok=true");
// Result: https%3A%2F%2Fapp.com%2Fdone%3Ftab%3D2%26ok%3Dtrue`,
        explanation: 'Using encodeURI on a query parameter value leaves &ok=true exposed, causing the outer server to treat ok=true as a top-level parameter instead of part of cb.'
      },
      performance: {
        title: 'Instant Query Parser & URLSearchParams Alignment',
        body: 'Parsing and encoding execute synchronously inside browser memory using native URL and encodeURIComponent engines in sub-millisecond time even on long tracking URLs.',
        points: [
          'Avoid hand-rolled regex splitters for query strings; native URL.searchParams handles edge cases reliably.',
          'Percent-encoding triples the byte footprint of Korean/Japanese text (3 UTF-8 bytes become 9 ASCII chars).'
        ]
      },
      security: {
        title: 'URL Hygiene & Open Redirect Awareness',
        body: 'Percent-encoding prevents syntax breakage, not security flaws. All URLs and query values pasted here stay strictly local and are never logged remotely.',
        points: [
          'Never rely on URL encoding to neutralize XSS or SQL injection; validate URL schemes (allowlist https:) server-side.',
          'Scrub auth codes, password reset tokens, and API keys from decoded OAuth URLs before sharing.'
        ]
      },
      devEnvironment: {
        title: 'JavaScript URLSearchParams, curl & Python urllib',
        body: 'In modern Node.js and browsers, construct query strings via new URLSearchParams({ q: value }) instead of string concatenation, or use curl --data-urlencode from the terminal.',
        points: [
          'curl --get --data-urlencode "q=개발자 도구" handles spaces and non-ASCII cleanly.',
          'Notice URLSearchParams encodes spaces as + (application/x-www-form-urlencoded), unlike encodeURIComponent (%20).'
        ]
      },
      limitations: {
        title: 'Browser Address Bar Auto-Decoding & Size Limits',
        body: 'Modern browsers visually decode UTF-8 in the address bar even when transmitting %XX over the wire. Also, HTTP servers and CDNs typically reject URLs longer than 2 KB–8 KB.',
        points: [
          'Move large JSON payloads or long multi-language filters from GET query parameters into POST request bodies.',
          'Malformed lone % signs trigger URIError during strict decodeURIComponent.'
        ]
      }
    },
    ko: {
      principles: {
        title: 'RFC 3986 퍼센트 인코딩과 예약 문자 체계',
        body: 'URI 표준은 안전 문자 외의 한글·공백·구분 기호를 UTF-8 바이트 단위 %XX 16진수로 치환합니다. 전체 주소 구조 유지에는 encodeURI, 개별 파라미터 값 보호에는 encodeURIComponent를 씁니다.',
        points: [
          'encodeURI는 :, /, ?, #, &, = 기호를 남겨두어 완전한 URL 형태를 보존합니다.',
          'encodeURIComponent는 구분 기호까지 모두 치환해 파라미터 내부 값 손상을 방지합니다.'
        ]
      },
      errorAnalysis: {
        title: '이중 인코딩(%2520) 및 URIError 원인 분석',
        body: '이미 %20으로 인코딩된 문자열을 다시 인코딩하면 %2520이 되어 서명 검증이나 OAuth 콜백이 실패합니다. 또한 % 뒤에 2자리 16진수가 없으면 decodeURIComponent가 URIError를 발생시킵니다.',
        points: [
          '값 내부에 인코딩되지 않은 &가 있으면 서버가 뒷부분을 별도 파라미터로 잘못 파싱합니다.',
          'HTML 폼(x-www-form-urlencoded)의 + 공백 치환과 RFC 3986의 %20 규칙 차이를 구분해야 합니다.'
        ]
      },
      productionCases: {
        title: 'OAuth 콜백, 한글 검색 API, 쿼리 파라미터 분해',
        body: '소셜 로그인 redirect_uri 구성, UTM 추적 링크 파싱 테이블 점검, 로그 속 외계어 한글 쿼리 복원에 즉시 활용됩니다.',
        points: [
          'AWS S3 Pre-signed URL이나 중첩된 returnUrl 파라미터를 안전하게 인코딩합니다.',
          '호스트, 경로, 해시, 쿼리 키-값 목록을 한 화면에서 구조적으로 분해해 검증합니다.'
        ]
      },
      comparison: {
        title: '잘못된 encodeURI 남용과 올바른 파라미터 인코딩 비교',
        invalidLabel: '오류 (파라미터 값에 encodeURI 사용)',
        invalidCode: `const cb = encodeURI("https://app.com/done?tab=2&ok=true");
// ?와 &가 그대로 남아 외부 ?redirect= 쿼리가 중간에 잘림`,
        validLabel: '올바른 코드 (encodeURIComponent 적용)',
        validCode: `const cb = encodeURIComponent("https://app.com/done?tab=2&ok=true");
// 결과: https%3A%2F%2Fapp.com%2Fdone%3Ftab%3D2%26ok%3Dtrue`,
        explanation: '파라미터 값에 encodeURI를 쓰면 내부 &ok=true가 바깥 URL의 독립 파라미터로 누수됩니다. 값 단위는 반드시 encodeURIComponent로 감싸야 합니다.'
      },
      performance: {
        title: '네이티브 URL 파서 성능과 다국어 길이 팽창',
        body: '브라우저 내장 URL API와 인코딩 함수를 사용해 긴 트래킹 링크도 지연 없이 분해·변환합니다. 단, 한글 1글자(3바이트)는 %XX 형태 9문자로 늘어나 URL 길이가 급증합니다.',
        points: [
          '정규식 split 대신 표준 URL.searchParams를 써야 특수문자 경계 버그가 없습니다.',
          '한글·일본어가 긴 검색 필터는 GET 쿼리 길이 제한에 주의해야 합니다.'
        ]
      },
      security: {
        title: '인코딩의 보안 한계와 민감 토큰 보호',
        body: 'URL 인코딩은 문법 보존용이지 XSS·SQL 인젝션·Open Redirect 방어 수단이 아닙니다. 디코딩한 OAuth 코드나 비밀번호 재설정 토큰은 로컬 메모리에서만 처리되어 안전합니다.',
        points: [
          '리다이렉트 URL은 서버 측에서 반드시 허용 도메인 화이트리스트로 검증하세요.',
          '네트워크 로그에 남는 민감한 API 키는 쿼리스트링 대신 Authorization 헤더로 보내세요.'
        ]
      },
      devEnvironment: {
        title: 'URLSearchParams와 curl --data-urlencode 활용',
        body: 'Node.js/프론트엔드에서는 문자열 더하기(+) 대신 new URLSearchParams()로 쿼리를 조립하고, CLI 테스트 시 curl --data-urlencode 옵션을 사용하면 인코딩 실수를 없앨 수 있습니다.',
        points: [
          '예시: curl -G "https://api.example.com/search" --data-urlencode "q=개발자 도구"',
          'URLSearchParams는 공백을 +로 직렬화하므로 %20이 엄격히 필요한 API는 encodeURIComponent를 쓰세요.'
        ]
      },
      limitations: {
        title: '주소창 자동 디코딩과 HTTP 길이 제한',
        body: '크롬·사파리 주소창은 시각적으로 한글을 복원해 보여주지만 실제 통신은 %XX로 전송됩니다. 또한 대부분 웹 서버·프록시는 2KB~8KB를 초과하는 URL 요청을 414 오류로 차단합니다.',
        points: [
          '대규모 JSON 필터나 긴 프롬프트 데이터는 GET URL 대신 POST 요청 본문(Body)으로 전달하세요.',
          '단독 % 문자가 섞인 불완전 문자열은 엄격 디코딩 시 오류를 반환합니다.'
        ]
      }
    },
    ja: {
      principles: {
        title: 'RFC 3986 パーセントエンコードと予約文字',
        body: 'URI標準ではASCII非予約文字以外の日本語・空白・区切り記号を%XX形式へ変換します。URL全体にはencodeURI、パラメータ値にはencodeURIComponentを使い分けます。',
        points: [
          'encodeURIは「: / ? # & =」を残し、URL全体の構造を維持します。',
          'encodeURIComponentは区切り記号も含めてすべて変換し、値の分割バグを防ぎます。'
        ]
      },
      errorAnalysis: {
        title: '二重エンコード（%2520）とURIErrorの原因',
        body: 'エンコード済みの%20を再度変換すると%2520となり署名やOAuth遷移が壊れます。また16進数2桁が後続しない孤立した%はURIErrorを引き起こします。',
        points: [
          'パラメータ値内の未エンコード&は後続を別パラメータとして誤認識させます。',
          'フォーム送信の空白「+」とRFC 3986の「%20」の違いに注意が必要です。'
        ]
      },
      productionCases: {
        title: 'OAuthリダイレクト・日本語検索・クエリ解析',
        body: '認証コールバックURLのエンコード、UTMパラメータの一覧分解、アクセスログ内の%E3...文字列の可読化に活用できます。',
        points: [
          'S3署名付きURLや入れ子のreturnUrlを壊さずに渡す前処理に最適です。',
          'ホスト名・パス・ハッシュ・クエリ辞書を同時に可視化して検証できます。'
        ]
      },
      comparison: {
        title: '誤ったencodeURI適用と適切なパラメータエンコードの比較',
        invalidLabel: '失敗例（値にencodeURIを使用）',
        invalidCode: `const cb = encodeURI("https://app.com/done?tab=2&ok=true");
// ?や&が残り外側の?redirect=パラメータが破損する`,
        validLabel: '正しいコード（encodeURIComponentを使用）',
        validCode: `const cb = encodeURIComponent("https://app.com/done?tab=2&ok=true");
// 結果: https%3A%2F%2Fapp.com%2Fdone%3Ftab%3D2%26ok%3Dtrue`,
        explanation: '値に対してencodeURIを使うと内部の&ok=trueが上位URLのパラメータとして解釈されます。値には必ずencodeURIComponentを使用してください。'
      },
      performance: {
        title: 'ネイティブURLパーサーの速度と文字数膨張',
        body: 'ブラウザ標準のURL APIで瞬時に分解・変換します。なお日本語1文字（3バイト）は%XX形式で9文字に膨張するため、長文クエリのサイズに注意してください。',
        points: [
          '手書きの正規表現分割ではなく標準URL.searchParamsの利用を推奨します。',
          '日本語パラメータを多用する場合はURL長の上限を監視してください。'
        ]
      },
      security: {
        title: 'エンコードの限界と機密クエリの扱い',
        body: 'パーセントエンコードは構文保護であり、XSSやオープンリダイレクト防御ではありません。デコードした認証コード類は外部送信されずブラウザ内で完結します。',
        points: [
          'リダイレクト先URLはサーバー側で必ず許可ドメインリストを検証してください。',
          '機密トークンをURLクエリへ載せずAuthorizationヘッダーで送信する設計が安全です。'
        ]
      },
      devEnvironment: {
        title: 'URLSearchParamsとcurlコマンド実践',
        body: 'JavaScript/Node.jsでは文字列連結を避けnew URLSearchParams()を使用し、curlテスト時は--data-urlencodeオプションで安全に送信できます。',
        points: [
          'CLI例: curl -G "https://api.example.com/search" --data-urlencode "q=開発者ツール"',
          'URLSearchParamsは空白を+に変換するため、%20必須のAPIではencodeURIComponentを使います。'
        ]
      },
      limitations: {
        title: 'アドレスバー自動復元とHTTP URL長制限',
        body: '現代のブラウザはアドレスバー上で日本語を自動表示しますが実通信は%XXです。また多くのサーバーやCDNは2KB〜8KB超のURLを414エラーで拒否します。',
        points: [
          '巨大なJSON検索条件はGETクエリではなくPOSTボディで送信してください。',
          '不完全な%シーケンスが含まれる場合、厳格デコードはエラーとなります。'
        ]
      }
    }
  },
  'json-to-ts': {
    en: {
      principles: {
        title: 'Recursive Structural Type Inference',
        body: 'The converter walks parsed JSON objects depth-first, maps primitives (string, number, boolean), extracts nested objects into named sub-interfaces, and derives union types across array elements.',
        points: [
          'Root arrays automatically emit type Root = Item[] while root objects emit export interface Root { ... }.',
          'Duplicate shapes or heterogeneous arrays generate union types such as (string | number)[].'
        ]
      },
      errorAnalysis: {
        title: 'Handling Incomplete Samples & Nullable Fields',
        body: 'JSON instances represent one runtime snapshot, not a full schema. Single-sample objects with null fields or empty arrays ([]) cannot reveal concrete runtime element types on their own.',
        points: [
          'Empty arrays [] default to any[] until supplemented with at least one representative element.',
          'Keys with hyphens or spaces (e.g., "content-type") require quoted interface property names.'
        ]
      },
      productionCases: {
        title: 'Frontend-Backend Contract Acceleration',
        body: 'Use Postman or browser Network tab payloads to scaffold DTO interfaces for fetch/Axios clients, React Query hooks, Redux slices, and Zod migration baselines in seconds.',
        points: [
          'Generate strict TypeScript contracts immediately after backend Swagger specs change.',
          'Combine generated interfaces with JSON Formatter when debugging snake_case vs camelCase APIs.'
        ]
      },
      comparison: {
        title: 'Untyped Implicit any vs. Extracted Nested Interfaces',
        invalidLabel: 'Unsafe / Weakly Typed Client Response',
        invalidCode: `const data: any = await res.json();
console.log(data.author.emial); // Typo undetected at compile time`,
        validLabel: 'Generated Modular TypeScript Interfaces',
        validCode: `export interface Author {
  name: string;
  email: string;
}
export interface ArticleResponse {
  id: number;
  author: Author;
}`,
        explanation: 'Extracting Author and ArticleResponse catches misspelled fields (emial vs email) and missing null checks inside the IDE before code ever ships.'
      },
      performance: {
        title: 'Browser-Side Recursive AST Generation',
        body: 'Type extraction executes synchronously via recursive JavaScript object traversal in milliseconds, producing clean TypeScript declarations ready for immediate IDE type checking.',
        points: [
          'Merge multiple realistic sample objects manually when optional fields appear conditionally across endpoints.',
          'Zero network dependency means private enterprise API responses can be modeled offline.'
        ]
      },
      security: {
        title: 'Zero Payload Exposure for Internal Schemas',
        body: 'Internal financial, medical, or enterprise API responses reveal database design and business rules. All parsing happens purely inside your local browser session.',
        points: [
          'Strip customer identifiers before committing generated example mocks into public repositories.',
          'Treat generated TypeScript types as compile-time aids—never skip server/client runtime validation.'
        ]
      },
      devEnvironment: {
        title: 'Combining TypeScript Types with Zod & OpenAPI',
        body: 'Paste the exported interfaces into src/types/api.ts, then enforce optionality (?) or branded ID types (type UserId = string) in VS Code with strict: true in tsconfig.json.',
        points: [
          'For runtime safety over untrusted APIs, pair static interfaces with JSON Schema or Zod validators.',
          'TypeScript erases all interfaces during compilation—zero runtime JS bundle cost.'
        ]
      },
      limitations: {
        title: 'Static Snapshot & Runtime Erasure Limits',
        body: 'JSON-to-TS infers types strictly from the pasted sample: it cannot automatically distinguish ISO date strings from plain strings, or mark fields optional unless sample variants are provided.',
        points: [
          'Null values emit null or any | null; replace them with concrete optional types like string | null manually.',
          'Discriminated unions (e.g., status: "ok" | "error") require narrowing string literals afterward.'
        ]
      }
    },
    ko: {
      principles: {
        title: '재귀적 구조 분석과 TypeScript 타입 추론 원리',
        body: '파싱된 JSON 객체를 깊이 우선으로 순회하며 원시 타입(string, number, boolean)을 매핑하고, 중첩 객체는 별도 서브 인터페이스로 분리하며 배열 요소의 공통/유니온 타입을 도출합니다.',
        points: [
          '루트가 객체면 export interface Root로, 루트가 배열이면 Item[] 타입 별칭으로 자동 분기합니다.',
          '하이픈(-)이나 공백이 포함된 키는 유효한 TS 문법에 맞게 따옴표 프로퍼티명으로 처리합니다.'
        ]
      },
      errorAnalysis: {
        title: '단일 샘플의 null·빈 배열 추론 한계 진단',
        body: 'JSON 인스턴스 하나에는 선택적(Optional) 필드나 빈 배열의 실제 타입 정보가 들어있지 않아, 불완전한 샘플 입력 시 any[] 또는 any | null이 도출될 수 있습니다.',
        points: [
          '빈 배열([])은 요소 타입을 알 수 없으므로 실제 요소가 1개 이상 담긴 샘플을 넣는 것이 정확합니다.',
          '먼저 JSON 문법이 유효해야(JSON Formatter 검증) AST 순회 변환이 실패하지 않습니다.'
        ]
      },
      productionCases: {
        title: '실무 API DTO 스캐폴딩 및 마이그레이션',
        body: '개발자 도구 Network 탭의 API 응답 JSON을 붙여넣어 TanStack Query, Axios, Redux 상태 타입과 프론트엔드 DTO 파일을 순식간에 생성합니다.',
        points: [
          '백엔드 스펙 변경 시 변경된 응답 샘플만으로 새 인터페이스를 즉시 재생성할 수 있습니다.',
          '기존 JavaScript 레거시 프로젝트를 TypeScript로 점진 전환할 때 모델 초안 작성 시간을 줄여줍니다.'
        ]
      },
      comparison: {
        title: '무타입 any 응답 처리와 구조화된 인터페이스 비교',
        invalidLabel: '취약한 코드 (any 남용으로 오타 미검출)',
        invalidCode: `const data: any = await res.json();
console.log(data.author.emial); // 오타가 있어도 컴파일 통과`,
        validLabel: '자동 생성된 모듈형 TS 인터페이스',
        validCode: `export interface Author {
  name: string;
  email: string;
}
export interface ArticleResponse {
  id: number;
  author: Author;
}`,
        explanation: 'Author와 ArticleResponse 인터페이스를 추출해 두면 IDE와 tsc가 속성명 오타(emial)와 잘못된 속성 접근을 빌드 단계에서 즉시 차단합니다.'
      },
      performance: {
        title: '클라이언트 재귀 변환과 IDE 타입 체크 효율',
        body: '중첩 JSON 트리도 브라우저 메모리에서 밀리초 단위로 변환되며, 과도한 인라인 중첩 대신 분리된 인터페이스를 출력해 TypeScript 컴파일러(tsc) 가독성과 성능을 높입니다.',
        points: [
          '서브 인터페이스로 분리하면 컴포넌트 Props나 유틸 함수에서 부분 타입 재사용이 쉬워집니다.',
          'TypeScript 타입 선언은 컴파일 시 완전히 제거되므로 런타임 번들 크기를 늘리지 않습니다.'
        ]
      },
      security: {
        title: '비공개 엔터프라이즈 API 명세 보호',
        body: '사내 API 페이로드는 테이블 구조와 도메인 로직을 그대로 드러냅니다. DevToolz는 입력 JSON을 외부 서버로 전송하지 않고 브라우저에서만 분석합니다.',
        points: [
          '공개 저장소에 샘플 JSON 픽스처를 커밋하기 전 실제 고객 데이터는 더미 값으로 치환하세요.',
          '정적 TS 타입은 컴파일 검증일 뿐이므로 외부 API 경계에서는 런타임 스키마 검증을 병행해야 합니다.'
        ]
      },
      devEnvironment: {
        title: 'tsconfig strict 모드와 런타임 검증 병행 팁',
        body: '생성된 코드를 src/types/api.ts에 붙여넣은 뒤, 비즈니스 규칙에 따라 optional(?) 기호나 string literal 유니온("PENDING" | "PAID")을 보강해 strict: true 환경에 맞추세요.',
        points: [
          '런타임 파싱 안전성까지 보장하려면 JSON Schema Generator 또는 Zod 스키마를 함께 사용하세요.',
          'ESLint @typescript-eslint/consistent-type-definitions 규칙에 따라 interface/type을 통일할 수 있습니다.'
        ]
      },
      limitations: {
        title: '샘플 기반 추론의 구조적 한계',
        body: '단일 JSON 샘플만으로는 선택적 속성 여부(?), ISO 날짜 포맷과 일반 문자열 구분, 정확한 Enum 리터럴 범위를 자동으로 알 수 없습니다.',
        points: [
          '값이 null로 온 필드는 실제 가능한 타입(예: string | null)으로 수동 보정이 필요합니다.',
          '동적 키(Map/Dictionary 형태 UUID 키 등)는 고정 키 대신 Record<string, ValueType>으로 다듬으세요.'
        ]
      }
    },
    ja: {
      principles: {
        title: '再帰的構造解析とTypeScript型推論',
        body: 'パース済みJSONを深さ優先で走査し、プリミティブ型（string, number, boolean）の判定、ネストオブジェクトの個別インターフェース分割、配列要素の共用体型抽出を行います。',
        points: [
          'ルートがオブジェクトならexport interface、配列ならItem[]エイリアスを出力します。',
          'ハイフン等を含むキー名も適切な引用符付きプロパティとして正しく宣言します。'
        ]
      },
      errorAnalysis: {
        title: '不完全なサンプルによる推論の落とし穴',
        body: 'JSONの1サンプルには任意項目や空配列（[]）の型情報が含まれないため、null値や空配列のみを渡すとany | nullやany[]として出力されます。',
        points: [
          '配列には代表的な要素を1件以上含めたサンプルを入力すると正確な型が得られます。',
          '変換前にJSON構文がRFC 8259として有効であることを確認してください。'
        ]
      },
      productionCases: {
        title: 'API DTO作成・TS移行の高速化',
        body: 'ブラウザ開発者ツールやPostmanで取得したレスポンスJSONから、fetch/Axiosクライアント、React Queryフック、状態ストア用の型定義を数秒で用意できます。',
        points: [
          'API仕様変更時にレスポンス例から型定義を即座にアップデート可能です。',
          'JSプロジェクトをTypeScriptへ段階移行する際のベースコード生成に活躍します。'
        ]
      },
      comparison: {
        title: '危険なany利用と構造化インターフェースの比較',
        invalidLabel: '型安全性がないコード（anyによるタイプミス見逃し）',
        invalidCode: `const data: any = await res.json();
console.log(data.author.emial); // 綴りミスをコンパイル時に検知できない`,
        validLabel: '生成されたモジュール型TS定義',
        validCode: `export interface Author {
  name: string;
  email: string;
}
export interface ArticleResponse {
  id: number;
  author: Author;
}`,
        explanation: 'AuthorとArticleResponseを定義しておけば、エディタとtscがプロパティ名のタイプミスをビルド前に即座にエラーとして検出します。'
      },
      performance: {
        title: 'ローカルAST走査とコンパイラ可読性',
        body: '深いネスト構造もサブインターフェースへ分割することで、型定義の再利用性とTypeScriptコンパイラの型チェック可読性を高めます。',
        points: [
          '分割された子インターフェースはコンポーネントのProps型としてそのまま流用できます。',
          '型定義はビルド時に完全に消去されるため、本番JSバンドルサイズに影響しません。'
        ]
      },
      security: {
        title: '社内API構造データの保護',
        body: 'APIレスポンス構造はDBスキーマや業務仕様そのものです。解析はブラウザ内のメモリ上のみで実行され、外部サーバーへの送信は一切発生しません。',
        points: [
          'サンプルJSONを公開リポジトリに保存する際は機密値をダミー化してください。',
          'TSの型チェックは実行時には消えるため、外部入力には実行時スキーマ検証も併用しましょう。'
        ]
      },
      devEnvironment: {
        title: 'VS Code strictモードとJSON Schema連携',
        body: '生成されたコードをtypes/api.tsへ貼り付けた後、業務仕様に応じてオプショナル（?）や文字列リテラル共用体を追記すると堅牢な型契約が完成します。',
        points: [
          '実行時の検証も必要な場合はJSON Schema GeneratorやZodを併用してください。',
          'プロジェクト方針に合わせてinterfaceをtypeエイリアスへ置換して運用できます。'
        ]
      },
      limitations: {
        title: '単一サンプル推論の限界',
        body: '1つのJSON例からはオプショナル属性の有無や、ISO日時文字列と通常文字列の区別、有限Enumリテラルまでは自動判定できません。',
        points: [
          'nullを含むフィールドは実際の想定型（例: string | null）へ手動調整してください。',
          '動的IDがキーになる辞書オブジェクトはRecord<string, T>へ書き換えるのが適切です。'
        ]
      }
    }
  },
  'json-schema-generator': {
    en: {
      principles: {
        title: 'JSON Schema Draft-07 Structure & Type System',
        body: 'JSON Schema defines machine-verifiable data contracts using $schema, type, properties, items, and required arrays. Unlike TypeScript interfaces, JSON Schema strictly distinguishes integer from floating-point number.',
        points: [
          'Draft-07 (http://json-schema.org/draft-07/schema#) offers universal compatibility with OpenAPI 3.0 and Ajv.',
          'Whole numbers like 42 infer "type": "integer", while 42.5 infers "type": "number".'
        ]
      },
      errorAnalysis: {
        title: 'Common Validation Mismatches in API Contracts',
        body: 'Auto-generated schemas mirror the pasted sample strictly: marking every sample property in required[] or allowing additionalProperties by default can cause unexpected 400 or silent pass-through errors.',
        points: [
          'Forgetting additionalProperties: false lets unknown typo keys pass validation silently.',
          'Numeric sample 100 infers integer, rejecting 99.5 later unless widened to number.'
        ]
      },
      productionCases: {
        title: 'Runtime API Gateways, OpenAPI & LLM Structured Outputs',
        body: 'Backend engineers embed generated schemas into Ajv middleware, OpenAPI 3.0 component blocks, Kafka schema registries, and OpenAI/Gemini JSON Schema structured output configs.',
        points: [
          'Enforce request body constraints at API gateways before data touches business logic.',
          'Use generated schemas directly inside OpenAI response_format: { type: "json_schema" }.'
        ]
      },
      comparison: {
        title: 'Unvalidated Request Parsing vs. Explicit Draft-07 Contract',
        invalidLabel: 'Risky (no schema constraints, integer/float ambiguity)',
        invalidCode: `// Sample passes unvalidated to controller
app.post("/orders", (req, res) => saveOrder(req.body));`,
        validLabel: 'Draft-07 JSON Schema Contract',
        validCode: `{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "quantity": { "type": "integer", "minimum": 1 },
    "email": { "type": "string", "format": "email" }
  },
  "required": ["quantity", "email"],
  "additionalProperties": false
}`,
        explanation: 'Adding Draft-07 constraints (integer vs number, minimum, format, required, additionalProperties) blocks malformed client inputs cleanly before persistence.'
      },
      performance: {
        title: 'Pre-Compiled Validators & Fast Schema Drafting',
        body: 'Schema generation runs instantaneously on the client. In production Node.js/Go servers, compile the generated JSON Schema once at startup (e.g., ajv.compile(schema)) rather than per HTTP request.',
        points: [
          'Compiling Ajv schemas once at boot yields microsecond-level request validation.',
          'Flatten excessively deep nested examples into reusable $defs / definitions blocks.'
        ]
      },
      security: {
        title: 'Input Mass Assignment Protection & Local Privacy',
        body: 'Setting additionalProperties: false prevents attackers from smuggling unexpected fields (like role: "admin") into database models. Generating schemas locally keeps internal API models confidential.',
        points: [
          'Pair string fields with maxLength and arrays with maxItems to mitigate payload-bloat DoS.',
          'Avoid embedding overly complex regex patterns inside pattern keywords to prevent ReDoS.'
        ]
      },
      devEnvironment: {
        title: 'Ajv (Node.js), Pydantic & Swagger Integration',
        body: 'Drop the output into schema.json, validate locally with npx ajv-cli validate -s schema.json -d payload.json, or paste into Swagger Editor for live OpenAPI documentation.',
        points: [
          'Use ajv-formats alongside Ajv when adding "format": "email", "uuid", or "date-time".',
          'Combine with our JSON to TypeScript tool to keep static compile types and runtime schemas aligned.'
        ]
      },
      limitations: {
        title: 'Inferred Baseline vs. Business Constraint Rules',
        body: 'A single JSON instance cannot reveal domain bounds such as minimum/maximum values, enum allowlists, optional vs required distinction, or cross-field dependencies (if/then/else).',
        points: [
          'Audit the generated required[] list manually to remove truly optional fields.',
          'Replace Draft-07 $schema URI with Draft-2020-12 only if your target validator supports it.'
        ]
      }
    },
    ko: {
      principles: {
        title: 'JSON Schema Draft-07 구조와 타입 체계',
        body: 'JSON Schema는 $schema, type, properties, items, required로 데이터 계약을 명세합니다. TypeScript와 달리 정수(integer)와 실수(number)를 엄격히 구분하는 것이 핵심 특징입니다.',
        points: [
          'Draft-07 표준은 Ajv, OpenAPI 3.0, 각종 언어별 검증기와 가장 폭넓게 호환됩니다.',
          '샘플 값 42는 integer로, 42.5는 number로 추론되어 수치 규격을 세밀히 제어합니다.'
        ]
      },
      errorAnalysis: {
        title: 'API 계약 검증에서 흔한 스키마 불일치 오류',
        body: '샘플 기반 자동 생성 스키마는 모든 필드를 required로 묶고 additionalProperties를 허용하므로, 실무 적용 시 의도치 않은 400 에러나 검증 누락이 발생할 수 있습니다.',
        points: [
          'additionalProperties: false를 지정하지 않으면 오타가 난 여분의 키가 검증을 통과해 버립니다.',
          '샘플 값이 100이라 integer로 잡힌 필드에 추후 99.5가 들어오면 검증이 실패합니다.'
        ]
      },
      productionCases: {
        title: '백엔드 미들웨어, OpenAPI, LLM Structured Output 활용',
        body: 'Express/Fastify의 Ajv 요청 검증기, Swagger/OpenAPI 3.0 문서 모델, Kafka 메시지 스키마, 그리고 OpenAI·Gemini Structured Outputs 응답 스키마 정의에 곧바로 투입됩니다.',
        points: [
          '비즈니스 로직 실행 전 API 게이트웨이 단에서 비정상 페이로드를 원천 차단합니다.',
          'AI 에이전트의 json_schema 응답 규격을 샘플 JSON으로부터 10초 만에 초안 작성할 수 있습니다.'
        ]
      },
      comparison: {
        title: '무검증 요청 수신과 Draft-07 계약 검증 비교',
        invalidLabel: '취약한 수신 (스키마 제약 없음)',
        invalidCode: `// 검증 없이 요청 본문을 그대로 처리
app.post("/orders", (req, res) => saveOrder(req.body));`,
        validLabel: '보강된 Draft-07 JSON Schema',
        validCode: `{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "quantity": { "type": "integer", "minimum": 1 },
    "email": { "type": "string", "format": "email" }
  },
  "required": ["quantity", "email"],
  "additionalProperties": false
}`,
        explanation: 'integer 제한, minimum, format, required, additionalProperties: false를 적용하면 잘못된 자료형이나 의도치 않은 필드 주입을 저장 전 단계에서 즉시 차단할 수 있습니다.'
      },
      performance: {
        title: '사전 컴파일(Compile Once) 검증 전략',
        body: '브라우저 내 스키마 초안 생성은 즉시 완료됩니다. 실제 서버(Ajv 등)에 적용할 때는 매 HTTP 요청마다 스키마를 컴파일하지 말고 서버 부팅 시 1회만 컴파일해 재사용하세요.',
        points: [
          '사전 컴파일된 Ajv 검증 함수는 요청당 마이크로초 수준으로 동작합니다.',
          '거대한 스키마의 반복 하위 객체는 definitions/$defs로 추출해 재사용성을 높이세요.'
        ]
      },
      security: {
        title: '대량 할당(Mass Assignment) 공격 방어',
        body: 'additionalProperties: false를 명시하면 공격자가 role: "admin" 같은 비인가 필드를 몰래 끼워 넣는 것을 막을 수 있습니다. 스키마 생성 과정은 100% 브라우저 내부에서만 실행됩니다.',
        points: [
          '문자열에는 maxLength, 배열에는 maxItems를 추가해 대용량 페이로드 DoS를 예방하세요.',
          'pattern 속성에 복잡한 중첩 정규식을 넣으면 ReDoS 위험이 커지므로 단순 패턴을 쓰세요.'
        ]
      },
      devEnvironment: {
        title: 'ajv-cli, Swagger Editor, TS 워크플로우',
        body: '생성 결과를 schema.json으로 저장해 npx ajv-cli validate 명령으로 로컬 테스트하거나 Swagger Editor에 붙여넣어 OpenAPI 문서를 즉시 완성할 수 있습니다.',
        points: [
          'Ajv에서 email, uuid, date-time 포맷을 검사하려면 ajv-formats 플러그인을 추가해야 합니다.',
          'JSON to TypeScript 도구와 함께 쓰면 컴파일 타입과 런타임 스키마를 일관되게 유지할 수 있습니다.'
        ]
      },
      limitations: {
        title: '비즈니스 도메인 규칙 자동 추론의 한계',
        body: '단일 샘플 JSON만으로는 최소/최대값(minimum), 허용 Enum 목록, 선택적 필드 구분, 조건부(if/then/else) 필드 규칙을 알 수 없으므로 후속 편집이 필요합니다.',
        points: [
          '선택 항목은 생성된 required 배열에서 수동으로 제거해야 합니다.',
          'Draft-2020-12가 필요한 경우 사용 중인 검증 라이브러리 지원 여부를 먼저 확인하세요.'
        ]
      }
    },
    ja: {
      principles: {
        title: 'JSON Schema Draft-07構造と型定義',
        body: '$schema・type・properties・items・requiredを用いて機械検証可能な契約を定義します。TypeScriptと異なり整数（integer）と小数（number）を厳密に区別します。',
        points: [
          'Draft-07はAjvやOpenAPI 3.0を含む主要ライブラリで最も広くサポートされています。',
          'サンプル値42はinteger、42.5はnumberとして推論されます。'
        ]
      },
      errorAnalysis: {
        title: 'APIバリデーションで起きやすいスキーマ不整合',
        body: 'サンプルから自動生成した直後のスキーマは全キーをrequiredにし、additionalPropertiesを許可するため、本番運用では400エラーや未定義キー通過が起きやすくなります。',
        points: [
          'additionalProperties: falseを指定しないとスペルミスした余分なキーが検証を通過します。',
          'サンプルが整数100のためinteger推論された項目に99.5が来ると拒否されます。'
        ]
      },
      productionCases: {
        title: 'APIゲートウェイ・OpenAPI・LLM構造化出力での活用',
        body: 'Ajvミドルウェア、Swagger/OpenAPI 3.0コンポーネント定義、Kafkaスキーマ管理、OpenAI/Geminiのjson_schema出力設定の雛形作成に活用できます。',
        points: [
          '業務ロジックへ到達する前に不正ペイロードをエッジで遮断します。',
          'LLM向け構造化出力（Structured Outputs）のスキーマ雛形をサンプルから即座に生成できます。'
        ]
      },
      comparison: {
        title: '無検証の受信処理とDraft-07契約定義の比較',
        invalidLabel: '危険な受信処理（スキーマ制約なし）',
        invalidCode: `// リクエストボディを検証せずそのまま保存処理へ渡す
app.post("/orders", (req, res) => saveOrder(req.body));`,
        validLabel: '厳格化したDraft-07 JSON Schema',
        validCode: `{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "quantity": { "type": "integer", "minimum": 1 },
    "email": { "type": "string", "format": "email" }
  },
  "required": ["quantity", "email"],
  "additionalProperties": false
}`,
        explanation: 'integer・minimum・format・required・additionalProperties: falseを設定することで、型不一致や想定外フィールドの混入を保存前にブロックできます。'
      },
      performance: {
        title: 'サーバー起動時コンパイルによる高速検証',
        body: 'ブラウザでのスキーマ生成は即座に完了します。サーバー導入時はリクエストごとにコンパイルせず、起動時にajv.compile()で1度だけコンパイルして再利用してください。',
        points: [
          '事前コンパイル済みの検証関数はマイクロ秒オーダーで実行できます。',
          '重複する大きなサブ構造は$defs / definitionsにまとめて再利用しましょう。'
        ]
      },
      security: {
        title: 'マスアサインメント防御とローカル秘匿性',
        body: 'additionalProperties: falseにより攻撃者がrole: "admin"などの不正属性を注入するのを防げます。スキーマ生成自体はブラウザ内完結のため社内API設計も外部へ漏れません。',
        points: [
          '文字列にmaxLength、配列にmaxItemsを付与して巨大ペイロードDoSを防止します。',
          'pattern属性に複雑な正規表現を書くとReDoSの原因になるため簡潔に保ってください。'
        ]
      },
      devEnvironment: {
        title: 'ajv-cli・Swagger Editor・TS連携',
        body: '出力をschema.jsonに保存しnpx ajv-cli validateで検証したり、Swagger Editorへ貼り付けてOpenAPI仕様書を整備できます。',
        points: [
          'emailやuuid、date-timeのformat検証にはajv-formatsプラグインの導入が必要です。',
          'JSON to TypeScriptと併用し、静的型と実行時スキーマの乖離を防ぎましょう。'
        ]
      },
      limitations: {
        title: 'ドメイン制約・任意項目判定の限界',
        body: '単一のJSON例からは最小/最大値（minimum）、許可リスト（enum）、任意項目の区別、条件付き制約（if/then）までは自動導出できないため手動補完が必要です。',
        points: [
          'オプショナル項目は生成後のrequired配列から削除して調整してください。',
          'Draft-2020-12を使う場合は対象バリデータの対応バージョンを確認してください。'
        ]
      }
    }
  }
};
