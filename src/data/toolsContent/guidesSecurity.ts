import { SupportedLang, ToolTechnicalGuide } from './types';

export const securityToolGuides: Record<string, Record<SupportedLang, ToolTechnicalGuide>> = {
  'jwt-decoder': {
    en: {
      principles: {
        title: 'RFC 7519 Structure: Header.Payload.Signature',
        body: 'A JWS-formatted JWT chains three Base64URL-encoded segments with dots: a JSON Header (alg, typ, kid), a JSON Payload (sub, iss, aud, exp, nbf, iat), and an HMAC or asymmetric digital signature.',
        points: [
          'Claims such as exp, nbf, and iat use numeric Unix epoch seconds—never milliseconds.',
          'Header and Payload are Base64URL-encoded (using - and _ without = padding), NOT encrypted.'
        ]
      },
      errorAnalysis: {
        title: 'Diagnosing Invalid Format, Alg Confusion & Clock Skew',
        body: 'Decoding failures stem from copying the "Bearer " prefix, encrypted JWE tokens (5 dot-separated parts instead of 3), or UTF-8 corruption when raw atob() fails on Base64URL.',
        points: [
          '401 responses often trace back to exp expiration, aud mismatch, or server clock drift (>60s).',
          'Accepting alg: "none" or verifying RS256 public keys as HS256 secrets is a critical backend bug.'
        ]
      },
      productionCases: {
        title: 'Debugging OIDC, RBAC Scopes & HMAC Local Testing',
        body: 'Inspect user roles inside OAuth2/OIDC ID tokens, compare local server clock against exp/nbf timestamps, and locally verify or sign HS256/HS384/HS512 development tokens with CryptoJS.',
        points: [
          'Decode Auth0, Cognito, or Firebase Auth tokens to confirm custom RBAC claims exist.',
          'Use the built-in HS256/HS384/HS512 encoder/verifier only with local development secrets.'
        ]
      },
      comparison: {
        title: 'Unsafe Unsigned/Missing Expiry Token vs. Compliant RFC 7519 JWT',
        invalidLabel: 'Insecure / Broken Claims (alg none, ms timestamp, PII in payload)',
        invalidCode: `Header:  { "alg": "none", "typ": "JWT" }
Payload: { "sub": "42", "passwordHash": "$2b$10...", "exp": 1760000000000 }`,
        validLabel: 'Compliant Signed JWT Claims',
        validCode: `Header:  { "alg": "RS256", "typ": "JWT", "kid": "key-2026-01" }
Payload: { "iss": "https://auth.example.com", "sub": "usr_42", "role": "editor", "iat": 1760000000, "exp": 1760003600 }`,
        explanation: 'Never store secrets or hashes in a JWT payload, always bind a real signing algorithm (RS256/HS256), and record iat/exp strictly in Unix seconds rather than milliseconds.'
      },
      performance: {
        title: 'Instant Base64URL Splitting & Browser Timing',
        body: 'Splitting dot segments and verifying HMAC digests runs synchronously in under a millisecond via CryptoJS. Keep JWT payloads small (<1 KB) so HTTP Cookie/Authorization headers stay lean.',
        points: [
          'Bloating JWTs with huge permission arrays increases bandwidth on every static asset or API call.',
          'Live expiration countdown evaluates Date.now() / 1000 cleanly against exp and nbf.'
        ]
      },
      security: {
        title: 'Client-Side Session Privacy & Secret Hygiene',
        body: 'Live Bearer tokens grant full account impersonation until exp expires. DevToolz inspects claims strictly in local RAM with zero telemetry, and HS256 verification secrets never touch a network socket.',
        points: [
          'Never paste production RS256 private keys or live HS256 master secrets into any webpage.',
          'Remember: decoding verifies readability only—trusting a token requires backend signature verification.'
        ]
      },
      devEnvironment: {
        title: 'Node.js jose, curl & Browser DevTools Workflow',
        body: 'Copy tokens straight from Chrome DevTools Network Authorization headers, verify expiry here, and enforce issuer/audience/algorithm allowlists in backend libraries like jose or jsonwebtoken.',
        points: [
          'Always pass explicit algorithms: ["RS256"] when calling jwt.verify() in Node.js.',
          'Pair with Unix Timestamp Converter when debugging custom millisecond/second telemetry fields.'
        ]
      },
      limitations: {
        title: 'Asymmetric Signature & JWE Token Scope',
        body: 'Browser verification supports symmetric HMAC algorithms (HS256, HS384, HS512) using a shared secret; asymmetric RS256/ES256 verification and 5-part encrypted JWE decryption are intentionally out of scope.',
        points: [
          'Decoded RS256 payloads remain fully inspectable, while signature validity must be checked against your JWKS endpoint.',
          '5-segment JWE ciphertexts cannot be decoded into plaintext without the private decryption key.'
        ]
      }
    },
    ko: {
      principles: {
        title: 'RFC 7519 3단 구조: Header.Payload.Signature',
        body: 'JWS 기반 JWT는 점(.)으로 구분된 Base64URL 문자열 세 개로 이루어집니다. Header에는 서명 알고리즘(alg)과 키 ID(kid), Payload에는 sub·iss·aud·exp·iat 클레임, Signature에는 무결성 서명이 담깁니다.',
        points: [
          'exp(만료), nbf(활성 시작), iat(발급) 클레임은 밀리초가 아닌 Unix 초(Seconds) 단위 정수를 사용합니다.',
          'Header와 Payload는 암호문이 아니라 누구나 디코딩할 수 있는 단순 Base64URL 인코딩입니다.'
        ]
      },
      errorAnalysis: {
        title: '파싱 실패, 알고리즘 혼동, 401 만료 오류 분석',
        body: '"Bearer " 접두사를 함께 복사하거나, 3조각이 아닌 5조각 암호화 토큰(JWE)을 입력하거나, URL-Safe 기호(-, _)를 처리하지 못할 때 디코딩 오류가 발생합니다.',
        points: [
          '401 Unauthorized의 주원인은 exp 만료, aud/iss 불일치, 또는 서버 간 시계 오차(Clock Skew)입니다.',
          '백엔드가 alg: "none"을 허용하거나 공개키를 HS256 비밀키로 검증하는 알고리즘 혼동 취약점을 경계해야 합니다.'
        ]
      },
      productionCases: {
        title: 'OIDC 권한 점검 및 로컬 HS256/HS512 서명 검증',
        body: 'Auth0·Cognito·Firebase 인증 토큰의 커스텀 역할(roles) 클레임을 확인하고, 로컬 개발 환경에서 HS256·HS384·HS512 비밀키로 서명 무결성을 직접 검증/생성할 수 있습니다.',
        points: [
          '만료 시각(exp)을 현지 시간으로 즉시 변환해 예상치 못한 조기 로그아웃 버그를 진단합니다.',
          'CryptoJS 기반 내장 HS256/384/512 인코더로 테스트용 로컬 JWT를 즉석 발급할 수 있습니다.'
        ]
      },
      comparison: {
        title: '보안에 취약한 잘못된 JWT와 표준 준수 JWT 비교',
        invalidLabel: '취약/오류 클레임 (alg none, 밀리초 exp, 민감정보 포함)',
        invalidCode: `Header:  { "alg": "none", "typ": "JWT" }
Payload: { "sub": "42", "passwordHash": "$2b$10...", "exp": 1760000000000 }`,
        validLabel: '표준 RFC 7519 준수 JWT',
        validCode: `Header:  { "alg": "RS256", "typ": "JWT", "kid": "key-2026-01" }
Payload: { "iss": "https://auth.example.com", "sub": "usr_42", "role": "editor", "iat": 1760000000, "exp": 1760003600 }`,
        explanation: '비밀번호 해시 등 민감 정보는 Payload에 넣지 말고, 반드시 유효한 서명 알고리즘을 사용하며, exp/iat는 밀리초(13자리)가 아닌 초(10자리) 단위로 기록해야 합니다.'
      },
      performance: {
        title: '즉시 로컬 디코딩과 JWT 페이로드 경량화 원칙',
        body: 'Base64URL 분리와 HMAC 검증은 브라우저 메모리에서 1ms 미만으로 실행됩니다. 실무에서는 모든 HTTP 요청 헤더 크기를 줄이기 위해 JWT 페이로드를 1KB 미만으로 작게 유지하는 것이 좋습니다.',
        points: [
          '수십 개의 세부 권한 목록을 JWT에 직접 넣기보다 역할 ID나 최소 식별자만 담으세요.',
          '현재 시스템 시간과 exp/nbf를 대조해 만료 여부를 실시간 표시합니다.'
        ]
      },
      security: {
        title: '세션 토큰 노출 방지와 비밀키 취급 원칙',
        body: '유효한 JWT는 만료 전까지 세션 탈취 수단이 될 수 있습니다. DevToolz는 토큰과 HS256 테스트 시크릿을 외부 서버로 전송하지 않고 브라우저 RAM 안에서만 처리합니다.',
        points: [
          '운영 서버의 RS256 개인키나 실제 서비스 마스터 HMAC 비밀키는 어떤 웹 도구에도 입력하지 마세요.',
          'Payload 디코딩만으로 토큰을 신뢰해서는 안 되며, 백엔드에서 반드시 서명 검증을 거쳐야 합니다.'
        ]
      },
      devEnvironment: {
        title: 'Node.js jose, DevTools Network 탭 연계',
        body: '크롬 개발자 도구의 Authorization 헤더에서 토큰을 복사해 만료·클레임을 확인하고, 서버 코드(jose, jsonwebtoken)에서는 반드시 허용 알고리즘 화이트리스트를 명시하세요.',
        points: [
          'Node.js 검증 시 algorithms: ["RS256"]처럼 알고리즘 배열을 고정해야 다운그레이드 공격을 막습니다.',
          '시간 필드 검증에는 Unix Timestamp 변환기를 함께 활용하면 편리합니다.'
        ]
      },
      limitations: {
        title: '비대칭 서명 검증 및 JWE 암호화 토큰 한계',
        body: '내장 서명 검증/생성은 공유 비밀키 기반 HMAC(HS256·HS384·HS512)을 대상으로 합니다. 비대칭 RS256/ES256 공개키 검증이나 5구간 암호화 JWE 복호화는 지원 범위 밖입니다.',
        points: [
          'RS256 토큰의 Header와 Payload 열람은 가능하지만, 서명 진위는 서비스 JWKS 공개키로 검증해야 합니다.',
          '5개 파트로 나뉜 JWE 토큰은 복호화 개인키 없이는 내용을 읽을 수 없습니다.'
        ]
      }
    },
    ja: {
      principles: {
        title: 'RFC 7519構造：Header.Payload.Signature',
        body: 'JWS形式のJWTはドット区切りの3つのBase64URL文字列で構成されます。Header（alg, kid）、Payload（sub, iss, aud, exp, iat）、Signatureにより成り立ちます。',
        points: [
          'exp・nbf・iatクレームはミリ秒ではなくUnix秒単位の整数を用います。',
          'HeaderとPayloadは暗号ではなくBase64URL符号化であるため誰でも読み取れます。'
        ]
      },
      errorAnalysis: {
        title: 'デコード失敗・アルゴリズム混乱・401エラーの原因',
        body: '「Bearer 」接頭辞を含めたコピー、5分割の暗号化JWEトークン、URLセーフ文字(-, _)非対応のatob()呼び出しなどで解析エラーが起こります。',
        points: [
          '401エラーはexp切れ、aud/iss不一致、サーバー間の時刻ズレ（Clock Skew）が典型原因です。',
          'alg: "none"の許可や公開鍵のHMAC流用は深刻な認証バイパス脆弱性になります。'
        ]
      },
      productionCases: {
        title: 'OIDC権限確認とローカルHS256/HS512検証',
        body: 'Auth0・Cognito等のRBACクレーム検査、exp時刻のローカル日時変換、開発用シークレットを用いたCryptoJSベースのHS256/HS384/HS512署名確認に活用できます。',
        points: [
          'ユーザーロールやAPIスコープが期待通りに発行されているか即座に可視化します。',
          'ローカルテスト用のHS256トークン生成機能も搭載しています。'
        ]
      },
      comparison: {
        title: '危険なクレーム設計と標準準拠JWTの比較',
        invalidLabel: '不備のあるJWT（alg none・ミリ秒exp・機密混入）',
        invalidCode: `Header:  { "alg": "none", "typ": "JWT" }
Payload: { "sub": "42", "passwordHash": "$2b$10...", "exp": 1760000000000 }`,
        validLabel: '適切なRFC 7519準拠JWT',
        validCode: `Header:  { "alg": "RS256", "typ": "JWT", "kid": "key-2026-01" }
Payload: { "iss": "https://auth.example.com", "sub": "usr_42", "role": "editor", "iat": 1760000000, "exp": 1760003600 }`,
        explanation: 'Payloadにパスワードハッシュを含めず、適切な署名アルゴリズムを指定し、exp/iatは必ずUnix秒（10桁）で設定します。'
      },
      performance: {
        title: '高速ローカル処理とトークン肥大化の防止',
        body: 'Base64URL分解とHMAC計算はブラウザ内で1ms未満で完了します。本番APIでは毎リクエストのヘッダー負荷を抑えるためJWTサイズを1KB未満に保つのが理想です。',
        points: [
          '巨大な権限一覧をすべて詰め込むと通信帯域とCookie上限を圧迫します。',
          '現在時刻とexpを比較して有効期限ステータスをリアルタイム判定します。'
        ]
      },
      security: {
        title: 'セッショントークン秘匿と検証原則',
        body: '有効期限内のJWTはセッション乗っ取りに直結します。本ツールはトークンおよびテスト用シークレットを一切外部送信せず、ローカルRAM内で安全に解析します。',
        points: [
          '本番環境のRS256秘密鍵やマスターシークレットはどのWebページにも入力しないでください。',
          'デコードだけで正当性を信じず、必ずサーバー側で署名検証を行ってください。'
        ]
      },
      devEnvironment: {
        title: 'Node.js jose・開発者ツールとの連携',
        body: 'Chrome DevToolsのNetworkタブからトークンをコピーして中身を確認し、バックエンドのjoseやjsonwebtokenライブラリでは許可アルゴリズムを明示指定してください。',
        points: [
          'Node.js検証時はalgorithms: ["RS256"]を指定してダウングレード攻撃を防ぎます。',
          '時刻フィールドの細かな調査にはUnixタイムスタンプ変換ツールも役立ちます。'
        ]
      },
      limitations: {
        title: '非対称署名検証・JWEトークンの制約',
        body: 'ブラウザ上の署名検証・生成は共有シークレット型のHMAC（HS256/HS384/HS512）に対応しており、RS256/ES256公開鍵検証や5分割のJWE復号は対象外です。',
        points: [
          'RS256トークンの中身閲覧は可能ですが、署名検証はJWKS公開鍵で行う必要があります。',
          '暗号化されたJWEトークンは秘密鍵なしでは復号できません。'
        ]
      }
    }
  },
  'password-generator': {
    en: {
      principles: {
        title: 'Cryptographic Entropy & CSPRNG Mathematics',
        body: 'Password strength is quantified in Shannon/uniform entropy bits: E = L × log2(N), where L is character length and N is pool size. This generator draws uniform random integers via window.crypto.getRandomValues().',
        points: [
          'Random mode spans uppercase, lowercase, digits, and symbols (up to ~90+ pool symbols).',
          'Passphrase mode picks diceware-style words with configurable separators, capitalization, and digits.'
        ]
      },
      errorAnalysis: {
        title: 'Modulo Bias, Weak RNGs & Policy Collisions',
        body: 'Naive implementations using Math.random() leak predictable PRNG state, while naive % poolLength introduces subtle modulo bias favoring early characters.',
        points: [
          'Strict legacy corporate policies often reject spaces or require starting with a letter.',
          'Lookalike glyphs (0/O, 1/l/I) trigger transcription mistakes on printed or terminal credentials.'
        ]
      },
      productionCases: {
        title: 'Provisioning Cloud Secrets, DB Passwords & Passphrases',
        body: 'DevOps teams generate bulk database passwords, internal webhook secrets, Wi-Fi WPA3 keys, QR code handoffs for mobile login, and memorable passphrases for human operators.',
        points: [
          'Enable "Exclude Ambiguous" and "Start with Letter" when provisioning POSIX/DB accounts with strict validators.',
          'Generate QR codes on screen to transfer a 24-char secret securely onto a phone without typing.'
        ]
      },
      comparison: {
        title: 'Predictable Math.random() Pattern vs. CSPRNG Uniform Selection',
        invalidLabel: 'Insecure (non-cryptographic Math.random)',
        invalidCode: `// Vulnerable PRNG: predictable output sequence
const pass = Array.from({ length: 16 }, () =>
  chars[Math.floor(Math.random() * chars.length)]
).join("");`,
        validLabel: 'Cryptographically Secure Web Crypto CSPRNG',
        validCode: `const buf = new Uint32Array(16);
window.crypto.getRandomValues(buf);
const pass = Array.from(buf, v => chars[v % chars.length]).join("");`,
        explanation: 'window.crypto.getRandomValues pulls entropy from the OS kernel CSPRNG instead of fast, reversible PRNG formulas used for UI animations.'
      },
      performance: {
        title: 'Sub-Millisecond Bulk Generation & Zero Storage',
        body: 'OS hardware entropy pools handle single and bulk password batches effortlessly inside browser memory. Generated passwords are never written to localStorage or cookies.',
        points: [
          'Passphrase mode optimizes human memorability with 4–6 words (~44–66+ bits) while random 20-char mode exceeds 125 bits.',
          'Avoid storing live generated credentials in plaintext scratchpads; commit directly into a password vault.'
        ]
      },
      security: {
        title: 'Browser-Only Entropy & Clipboard Hygiene',
        body: 'Credentials leave no server logs because no network call ever fires during generation. Remember that OS clipboard managers may retain copied strings unless cleared or managed by a vault.',
        points: [
          'Avoid generating permanent production credentials while screen-sharing or recording.',
          'Prefer 16–32 character random secrets for API tokens and master DB users.'
        ]
      },
      devEnvironment: {
        title: 'CLI OpenSSL Alternatives & Password Vaults',
        body: 'In Linux/macOS CI scripts, pair openssl rand -base64 24 or python3 -c "import secrets..." with your team vault (1Password, Bitwarden, AWS Secrets Manager).',
        points: [
          'Store application secrets in bcrypt/Argon2id hashes rather than fast SHA digests when authenticating users.',
          'Check character allowlists in PostgreSQL connection URIs—reserved symbols like @ or / still need URL encoding.'
        ]
      },
      limitations: {
        title: 'Target System Character Rules & QR Transfer Tradeoffs',
        body: 'Certain legacy appliances cap passwords at 16 characters or forbid specific punctuation symbols; verify target system rules before bulk-generating credentials.',
        points: [
          'Strict no-sequential / must-start-with-letter filters slightly narrow theoretical keyspace while preserving practical compliance.',
          'Display QR handoff only in physically private spaces—anyone seeing your screen can scan it.'
        ]
      }
    },
    ko: {
      principles: {
        title: '암호학적 엔트로피 계산과 CSPRNG 원리',
        body: '비밀번호 강도는 엔트로피 비트 E = L × log2(N)로 측정됩니다(L: 길이, N: 문자 집합 크기). 본 도구는 운영체제 커널 난수 풀을 참조하는 window.crypto.getRandomValues()로 난수를 추출합니다.',
        points: [
          '랜덤 모드는 대소문자·숫자·특수문자 조합을, 패스프레이즈 모드는 기억하기 쉬운 단어 조합을 생성합니다.',
          '모호한 문자(0/O, 1/l/I) 제외 및 영문자 시작, 연속 문자 차단 정책을 세밀하게 지원합니다.'
        ]
      },
      errorAnalysis: {
        title: 'Math.random() 예측 취약점과 특수문자 정책 충돌',
        body: '일반 JS Math.random()은 내부 상태를 역추적할 수 있어 보안 키 생성에 치명적입니다. 또한 레거시 DB나 방화벽 장비는 특정 특수문자나 길이 초과 시 등록을 거부하는 경우가 많습니다.',
        points: [
          'DB 접속 URI에 @, /, # 같은 기호가 들어가면 URL 인코딩 없이 연결 문자열 파싱이 깨집니다.',
          '혼동되는 0과 O, 1과 l이 포함되면 콘솔 수기 입력 시 계정 잠금 오류를 유발하기 쉽습니다.'
        ]
      },
      productionCases: {
        title: '클라우드 시크릿, DB 루트 계정, QR 모바일 전달',
        body: 'PostgreSQL 마스터 비밀번호, 내부 웹훅 비밀키 대량 발급, 직원이 외우기 쉬운 패스프레이즈 생성, 그리고 생성 즉시 QR 코드로 스마트폰에 안전하게 옮기는 워크플로우에 쓰입니다.',
        points: [
          '엄격한 사내 정책에 맞춰 "영문으로 시작" 및 "연속 문자 제외" 옵션을 함께 켜세요.',
          '모바일 기기 로그인 시 긴 24자리 암호를 타이핑하는 대신 QR 전송 기능으로 오타 없이 옮길 수 있습니다.'
        ]
      },
      comparison: {
        title: '예측 가능한 Math.random()과 Web Crypto CSPRNG 비교',
        invalidLabel: '취약한 난수 (예측 가능한 Math.random)',
        invalidCode: `// 보안용 부적합: 시드 기반 유사 난수
const pass = Array.from({ length: 16 }, () =>
  chars[Math.floor(Math.random() * chars.length)]
).join("");`,
        validLabel: '안전한 Web Crypto CSPRNG 생성',
        validCode: `const buf = new Uint32Array(16);
window.crypto.getRandomValues(buf);
const pass = Array.from(buf, v => chars[v % chars.length]).join("");`,
        explanation: 'window.crypto.getRandomValues는 OS 커널의 암호학적 엔트로피 풀을 사용해 다음 생성 문자열을 수학적으로 예측할 수 없게 만듭니다.'
      },
      performance: {
        title: '밀리초 단위 대량 생성과 무상태(Zero-Storage) 설계',
        body: '커널 CSPRNG 호출은 대량 배치 생성 시에도 즉각 완료됩니다. 보안상 생성된 비밀번호는 localStorage나 쿠키에 일절 저장하지 않으므로 탭을 닫으면 즉시 사라집니다.',
        points: [
          '20자리 전체 조합은 125비트 이상, 4~6단어 패스프레이즈는 기억성과 고강도를 동시에 확보합니다.',
          '대량 생성 목록은 복사 직후 안전한 비밀번호 관리자(Vault)로 이관하세요.'
        ]
      },
      security: {
        title: '클라이언트 오프라인 생성과 클립보드 관리 주의',
        body: '생성 과정에서 네트워크 요청이 전혀 발생하지 않으며 서버 로그에도 남지 않습니다. 다만 OS 클립보드 히스토리 기능이 켜져 있다면 복사한 비밀번호가 남을 수 있으니 주의하세요.',
        points: [
          '화면 공유나 화상 회의 중에는 비밀번호 표시(Show)나 QR 팝업을 켜지 마세요.',
          '서비스 백엔드 DB에 비밀번호를 저장할 때는 빠른 해시 대신 bcrypt나 Argon2id를 사용하세요.'
        ]
      },
      devEnvironment: {
        title: '터미널 OpenSSL/Python 대체 명령 및 패스워드 매니저',
        body: 'CI/CD 스크립트에서는 openssl rand -base64 24나 Python secrets 모듈을 사용하고, 팀 공유 계정 자격 증명은 1Password·Bitwarden·AWS Secrets Manager에 보관하세요.',
        points: [
          'PostgreSQL·Redis 접속 문자열에 특수문자를 넣을 때는 URL 인코더를 함께 점검하세요.',
          'API 인증용 Bearer 시크릿은 특수문자 없는 32자 이상 영숫자 조합이 이스케이프 오류가 적습니다.'
        ]
      },
      limitations: {
        title: '대상 시스템 문자 제한 및 정책 필터 트레이드오프',
        body: '일부 구형 장비나 금융 사이트는 최대 길이를 16자로 제한하거나 특정 기호를 금지합니다. 또한 엄격한 제약 필터를 켜면 이론상 가능한 조합 공간이 소폭 줄어듭니다.',
        points: [
          '타깃 시스템의 허용 문자셋을 먼저 확인하고 기호 포함 여부를 조절하세요.',
          'QR 코드 전송 기능은 주변에 타인이 없는 개인 공간에서만 사용하는 것이 안전합니다.'
        ]
      }
    },
    ja: {
      principles: {
        title: '暗号論的エントロピーとCSPRNGの仕組み',
        body: 'パスワード強度はE = L × log2(N)ビットで計算されます（L: 長さ、N: 文字種数）。本ツールはOSカーネルの乱数源を参照するwindow.crypto.getRandomValues()で一様乱数を生成します。',
        points: [
          'ランダム文字生成に加え、単語区切りのパスフレーズモードも備えています。',
          '紛らわしい文字（0/O, 1/l/I）の除外や先頭英字・連続禁止ルールに対応します。'
        ]
      },
      errorAnalysis: {
        title: 'Math.random()のリスクとシステム側の制約衝突',
        body: '通常のMath.random()は内部状態が推測可能で認証鍵には不適切です。また一部データベースやレガシー機器は記号文字種や最大長に厳しい制限があります。',
        points: [
          'DB接続URIに@や/を含めるとURLパーセントエンコードなしでは接続文字列が壊れます。',
          '0とO、1とlの混在は手入力や電話口での伝達ミスを招きます。'
        ]
      },
      productionCases: {
        title: 'クラウドシークレット・DB鍵・QRモバイル転送',
        body: 'DBマスター認証情報、Webhook用APIシークレットの一括発行、覚えやすいパスフレーズ作成、QRコードによるスマホへの安全な受け渡しに利用できます。',
        points: [
          '厳格な社内ポリシー向けに先頭英字・連続文字禁止フィルタを活用できます。',
          '長い24文字パスワードを手打ちせずQR読み取りで誤入力ゼロに移行できます。'
        ]
      },
      comparison: {
        title: '予測可能なMath.random()とWeb Crypto CSPRNGの比較',
        invalidLabel: '脆弱なコード（非暗号論的PRNG）',
        invalidCode: `// セキュリティ用途に不適：出力パターンが推測可能
const pass = Array.from({ length: 16 }, () =>
  chars[Math.floor(Math.random() * chars.length)]
).join("");`,
        validLabel: '安全なWeb Crypto CSPRNG実装',
        validCode: `const buf = new Uint32Array(16);
window.crypto.getRandomValues(buf);
const pass = Array.from(buf, v => chars[v % chars.length]).join("");`,
        explanation: 'window.crypto.getRandomValuesはOSハードウェア由来の乱数源を利用するため、生成数列の逆算や予測が不可能です。'
      },
      performance: {
        title: '高速一括生成と無保存（Zero-Storage）方針',
        body: '複数個の一括生成もミリ秒単位で完了します。セキュリティ確保のため生成結果はlocalStorageやCookieに一切保存されず、画面を閉じると即座に破棄されます。',
        points: [
          '20文字フルセットは125ビット超の強度、パスフレーズは記憶性と長さを両立します。',
          '生成直後にBitwardenや1Password等のパスワードマネージャーへ登録してください。'
        ]
      },
      security: {
        title: '完全ローカル生成とクリップボード履歴の注意',
        body: '外部通信を一切行わないため生成中の傍受リスクはありません。ただしOSのクリップボード履歴が有効な場合はコピーした文字列が履歴に残る点にご留意ください。',
        points: [
          '画面共有や録画中にパスワード表示やQRコードを開かないようにしてください。',
          'ユーザーパスワードのサーバー保存にはSHA単体ではなくbcryptやArgon2idを使用してください。'
        ]
      },
      devEnvironment: {
        title: 'CLI代替手段（OpenSSL/Python）とVault運用',
        body: 'CI/CD環境ではopenssl rand -base64 24やPythonのsecretsモジュールを用い、発行した鍵はAWS Secrets Managerや1Passwordで一元管理するのが定石です。',
        points: [
          '接続文字列に特殊記号を含める場合はURLエンコーダでエスケープ要否を確認してください。',
          'APIベアラートークンには記号なしの32文字以上英数字を選ぶとシェル記述が安定します。'
        ]
      },
      limitations: {
        title: '導入先システムの仕様制限とフィルタの影響',
        body: '古い業務システムでは16文字上限や記号禁止が存在する場合があります。また制約フィルタを強めるほど理論エントロピー空間は若干縮小します。',
        points: [
          '対象サービスのパスワードポリシーを事前に確認して文字種を調整してください。',
          'QRコード転送は周囲から画面が見えないプライベート空間でのみ使用してください。'
        ]
      }
    }
  },
  'hash-generator': {
    en: {
      principles: {
        title: 'One-Way Cryptographic Digests & HMAC Keying',
        body: 'Hash functions map arbitrary text or binary bytes to fixed-length bit digests (128-bit MD5, 160-bit SHA-1/RIPEMD-160, 256-bit SHA-256, 512-bit SHA-512, SHA-3) with strong avalanche sensitivity. HMAC mixes a secret key to verify authenticity.',
        points: [
          'Supports both Hexadecimal and Base64 output encodings in Text and File modes.',
          'Keyed HMAC mode computes HmacMD5 through HmacSHA512/HmacSHA3 locally.'
        ]
      },
      errorAnalysis: {
        title: 'Trailing Newlines, Encoding Mismatch & Collision Misuse',
        body: 'Mismatched digests between CLI tools and web calculators almost always trace back to an unintended trailing newline (\\n) or CRLF (\\r\\n) vs LF line endings rather than broken math.',
        points: [
          'Using echo "hello" | sha256sum hashes "hello\\n", differing completely from "hello".',
          'Using MD5 or SHA-1 for digital signatures or token security invites practical collision attacks.'
        ]
      },
      productionCases: {
        title: 'Artifact Verification, Webhook Signatures & Cache Keys',
        body: 'Verify downloaded ISO/binary checksums in File mode, inspect GitHub/Stripe HMAC-SHA256 webhook signatures during local testing, and compute stable content-addressable cache keys.',
        points: [
          'Drop local installer files directly into File mode without uploading large binaries.',
          'Validate HMAC-SHA256 webhook signatures using Base64 or lowercase Hex formatting.'
        ]
      },
      comparison: {
        title: 'Weak Unsalted/Legacy Digest vs. Keyed HMAC-SHA256',
        invalidLabel: 'Insecure (unsalted MD5 for auth or password storage)',
        invalidCode: `// Broken: fast unsalted MD5 falls to rainbow tables & collisions
const tokenDigest = CryptoJS.MD5(secretPayload).toString();`,
        validLabel: 'Secure Keyed HMAC-SHA256 Integrity Check',
        validCode: `// Authentic & collision-resistant webhook signature
const sig = CryptoJS.HmacSHA256(rawBody, webhookSecret).toString(CryptoJS.enc.Hex);`,
        explanation: 'MD5 suffers from fast GPU brute-forcing and chosen-prefix collisions. Use SHA-256/SHA-512 for integrity checksums and HMAC-SHA256 for message authentication.'
      },
      performance: {
        title: 'In-Memory File Hashing & Chunk Tradeoffs',
        body: 'CryptoJS computes hashes smoothly in memory for text payloads and multi-megabyte documents without touching a server. Extremely large disk images (>500 MB) are faster via native OS CLI binaries.',
        points: [
          'Prefer Hex output for sha256sum comparisons and Base64 for HTTP Integrity (SRI) attributes.',
          'Clear sensitive HMAC secrets immediately after debugging webhook signatures.'
        ]
      },
      security: {
        title: 'Do Not Use Fast Hashes for Passwords',
        body: 'Fast digests like SHA-256 and SHA-512 execute billions of times per second on GPUs—ideal for file integrity, dangerous for user password storage without memory-hard KDFs.',
        points: [
          'Always hash user passwords with Argon2id, scrypt, or bcrypt—never plain SHA-256.',
          'All text, files, and HMAC secret keys stay strictly inside local browser memory.'
        ]
      },
      devEnvironment: {
        title: 'CLI sha256sum, shasum & OpenSSL Verification',
        body: 'Match local browser output against printf "%s" "DevToolz" | sha256sum on Linux, shasum -a 256 on macOS, or openssl dgst -sha256 -hmac "secret" when building CI pipelines.',
        points: [
          'In Node.js use crypto.createHmac("sha256", key).update(payload).digest("hex").',
          'For Subresource Integrity (<script integrity="sha384-...">), switch digest encoding to Base64.'
        ]
      },
      limitations: {
        title: 'Unreversible Design & Browser RAM Bounds for Giant Files',
        body: 'Cryptographic digests are strictly one-way—this tool cannot "decrypt" a hash back to plaintext. File hashing also loads the selected file into an ArrayBuffer inside browser RAM.',
        points: [
          'Files larger than available tab memory (e.g., 2 GB VM images) should use native sha256sum.',
          'MD5, SHA-1, and RIPEMD-160 are provided for legacy checksum compatibility, not new cryptographic designs.'
        ]
      }
    },
    ko: {
      principles: {
        title: '단방향 해시 다이제스트와 HMAC 키 인증 원리',
        body: '해시 함수는 임의 길이의 입력을 고정 길이 비트열(MD5, SHA-1, SHA-256, SHA-512, SHA-3, RIPEMD-160)로 압축하며 1비트만 달라져도 결과가 완전히 뒤바뀝니다. HMAC 모드는 비밀키를 결합해 메시지 위변조 여부를 검증합니다.',
        points: [
          '텍스트 및 로컬 파일 모드를 모두 지원하며, Hex(16진수)와 Base64 인코딩 출력을 선택할 수 있습니다.',
          'HMAC 키를 입력하면 HmacMD5부터 HmacSHA512·HmacSHA3까지 즉시 산출됩니다.'
        ]
      },
      errorAnalysis: {
        title: 'CLI와 웹 해시 결과가 다를 때: 줄바꿈과 충돌 취약점',
        body: '터미널 결과와 웹 도구 해시가 다르면 대부분 줄 끝의 보이지 않는 개행 문자(\\n 또는 \\r\\n) 차이 때문입니다. 보안 용도에 MD5·SHA-1을 쓰는 실수도 흔합니다.',
        points: [
          '리눅스에서 echo "text" | sha256sum을 실행하면 보이지 않는 \\n이 함께 해시됩니다.',
          'MD5와 SHA-1은 충돌 공격(Collision)이 입증되었으므로 신규 인증·무결성 용도에 사용하면 안 됩니다.'
        ]
      },
      productionCases: {
        title: '설치 파일 검증, 웹훅 HMAC 서명 디버깅, 캐시 키',
        body: '대용량 업로드 없이 로컬 파일의 SHA-256 체크섬을 대조하고, GitHub·Stripe 스타일의 HMAC-SHA256 웹훅 서명을 테스트하며, 콘텐츠 주소 지정 캐시 키를 생성합니다.',
        points: [
          'File 탭에 설치 파일을 드롭하면 브라우저 메모리에서 직접 파일 해시를 계산합니다.',
          'HMAC 키를 넣고 Hex/Base64 포맷을 전환하며 백엔드 서명 로직 불일치를 빠르게 찾아냅니다.'
        ]
      },
      comparison: {
        title: '취약한 단일 MD5 해시와 HMAC-SHA256 무결성 검증 비교',
        invalidLabel: '취약한 방식 (충돌 취약 및 키 없는 MD5)',
        invalidCode: `// 비권장: 충돌 공격 및 고속 GPU 무차별 대입에 취약
const tokenDigest = CryptoJS.MD5(secretPayload).toString();`,
        validLabel: '안전한 HMAC-SHA256 서명 계산',
        validCode: `// 키 기반 무결성 및 출처 인증
const sig = CryptoJS.HmacSHA256(rawBody, webhookSecret).toString(CryptoJS.enc.Hex);`,
        explanation: '단순 MD5는 충돌 취약점이 있어 데이터 위변조를 막지 못합니다. 무결성 검증은 SHA-256/512를, 발신자 인증이 필요한 웹훅에는 HMAC-SHA256을 사용하세요.'
      },
      performance: {
        title: '브라우저 인메모리 연산과 출력 인코딩 선택',
        body: 'CryptoJS 엔진은 텍스트와 수십 MB 이하 문서를 서버 통신 없이 빠르게 해시합니다. 수백 MB 이상의 초대용량 ISO 파일은 OS 네이티브 CLI 바이너리가 메모리 효율적입니다.',
        points: [
          '체크섬 대조에는 Hex(소문자 16진수)를, HTML SRI(integrity 속성) 확인에는 Base64 출력을 활용하세요.',
          '테스트 후 민감한 HMAC 비밀키는 즉시 입력창에서 지우는 습관이 좋습니다.'
        ]
      },
      security: {
        title: '비밀번호 저장에 일반 SHA-256을 쓰지 마세요',
        body: 'SHA-256·SHA-512는 속도가 극도로 빠르도록 설계되어 GPU로 초당 수십억 회 대입이 가능합니다. 파일 무결성에는 적합하지만 사용자 비밀번호 DB 저장에는 부적합합니다.',
        points: [
          '사용자 비밀번호 해싱에는 반드시 메모리 하드 KDF인 Argon2id, bcrypt, scrypt를 쓰세요.',
          '파일, 원문 텍스트, HMAC 비밀키는 모두 브라우저 RAM 내부에서만 연산됩니다.'
        ]
      },
      devEnvironment: {
        title: 'sha256sum, Node.js crypto, OpenSSL 호환 확인',
        body: '로컬 터미널과 대조할 때는 echo 대신 printf "%s" "DevToolz" | sha256sum(macOS는 shasum -a 256)을 써야 개행 오차를 없앨 수 있습니다.',
        points: [
          'Node.js 서버 구현: crypto.createHmac("sha256", key).update(body).digest("hex")',
          '타이밍 공격 방지를 위해 서버 서명 비교 시 === 대신 crypto.timingSafeEqual()을 사용하세요.'
        ]
      },
      limitations: {
        title: '복호화 불가능 원리와 대용량 파일 메모리 제한',
        body: '단방향 해시는 정보 손실 압축이므로 해시값으로 원문을 복원(복호화)할 수 없습니다. 또한 파일 해시 모드는 파일을 브라우저 ArrayBuffer 메모리에 적재합니다.',
        points: [
          '1GB 이상의 가상머신 이미지 등은 브라우저 메모리 한계상 OS 기본 sha256sum 명령을 권장합니다.',
          'MD5, SHA-1, RIPEMD-160은 레거시 시스템 및 Git/블록체인 호환 확인용으로만 유지됩니다.'
        ]
      }
    },
    ja: {
      principles: {
        title: '一方向ハッシュ関数とHMAC鍵付き認証',
        body: '任意長データを固定長ダイジェスト（MD5・SHA-1・SHA-256・SHA-512・SHA-3・RIPEMD-160）へ変換します。HMACモードでは秘密鍵を組み合わせ、メッセージの改ざん検知と認証を行います。',
        points: [
          'テキスト・ファイル両モードに加え、Hex（16進数）とBase64の出力切替に対応しています。',
          'HMACキー入力によりHmacSHA256やHmacSHA512等の署名を即座に算出します。'
        ]
      },
      errorAnalysis: {
        title: 'CLIとの不一致原因（改行コード）と衝突脆弱性',
        body: 'ターミナルとWebツールでハッシュが一致しない原因の大半は末尾の改行コード（\\nや\\r\\n）の有無です。またMD5やSHA-1のセキュリティ用途での流用も典型的な設計ミスです。',
        points: [
          'echo "text" | sha256sum は見えない改行文字を含めてハッシュ化します。',
          'MD5・SHA-1は衝突攻撃が現実的であり、署名や整合性保証には利用できません。'
        ]
      },
      productionCases: {
        title: '配布ファイル検証・Webhook HMAC確認・キャッシュキー',
        body: 'ファイルをアップロードせずにSHA-256チェックサムをローカル検証したり、GitHub/Stripe等のWebhook HMAC-SHA256署名をテスト環境で照合したりできます。',
        points: [
          'Fileモードへインストーラ等をドロップするだけで安全にチェックサムを確認可能です。',
          'HMAC鍵を指定しHex/Base64を切り替えながらバックエンド署名ロジックを検証できます。'
        ]
      },
      comparison: {
        title: '脆弱なMD5単体とHMAC-SHA256署名検証の比較',
        invalidLabel: '非推奨（鍵なし・衝突脆弱性のあるMD5）',
        invalidCode: `// 危険：衝突攻撃および高速総当たりに脆弱
const tokenDigest = CryptoJS.MD5(secretPayload).toString();`,
        validLabel: '安全なHMAC-SHA256署名計算',
        validCode: `// 鍵による改ざん検知と認証
const sig = CryptoJS.HmacSHA256(rawBody, webhookSecret).toString(CryptoJS.enc.Hex);`,
        explanation: 'MD5は改ざん耐性が失われています。ファイル整合性にはSHA-256/512、送信元認証を伴うAPI検証にはHMAC-SHA256を使用してください。'
      },
      performance: {
        title: 'ブラウザメモリ処理とエンコード選択',
        body: 'CryptoJSエンジンによりテキストや数MB規模のファイルを通信なしで高速ハッシュ化できます。数百MB超の巨大ISO等はOS標準CLIコマンドの方がメモリ負荷を抑えられます。',
        points: [
          'sha256sumとの照合にはHex、HTML SRI属性の確認にはBase64出力を選んでください。',
          '検証後は入力欄のHMAC秘密鍵を消去しておくと安心です。'
        ]
      },
      security: {
        title: 'ユーザーパスワード保存にSHA単体を使わない',
        body: 'SHA-256やSHA-512は高速演算向けに設計されているため、GPUによる総当たり攻撃を受けやすい性質があります。パスワード保管には必ず低速なKDFを用いてください。',
        points: [
          'パスワード保存にはArgon2id、bcrypt、scryptの使用が必須です。',
          '入力テキスト・ファイル・HMAC秘密鍵はブラウザRAMから外部へ送信されません。'
        ]
      },
      devEnvironment: {
        title: 'sha256sum・Node.js crypto・OpenSSL検証',
        body: 'Linux/macOSのCLIと比較する際はechoではなく printf "%s" "DevToolz" | sha256sum を使うと改行差による不一致を防げます。',
        points: [
          'Node.js実装例: crypto.createHmac("sha256", key).update(body).digest("hex")',
          'サーバー側の署名比較ではタイミング攻撃対策としてcrypto.timingSafeEqual()を使用してください。'
        ]
      },
      limitations: {
        title: '不可逆性と巨大ファイル処理のメモリ上限',
        body: '暗号学的ハッシュは不可逆なためハッシュ値から元の文字列へ復号することはできません。またファイル処理はブラウザRAM上のArrayBufferに読み込んで実行されます。',
        points: [
          '1GBを超えるイメージファイル等はOSネイティブのsha256sum / shasumコマンドをご利用ください。',
          'MD5・SHA-1・RIPEMD-160は既存システムや互換性確認目的でのみ提供しています。'
        ]
      }
    }
  },
  'uuid-generator': {
    en: {
      principles: {
        title: 'RFC 9562 / RFC 4122 Bit Layout Across Versions',
        body: 'A UUID packs 128 bits rendered as 8-4-4-4-12 hex characters. This generator implements RFC versions v1 (timestamp + node), v3 (MD5 namespace), v4 (122-bit random), v5 (SHA-1 namespace), and v7 (Unix ms time-ordered) alongside validation/decoding.',
        points: [
          'Version bits occupy the 13th hex digit (4 for v4, 7 for v7); variant bits occupy the 17th digit (8, 9, a, or b).',
          'UUID v7 starts with a 48-bit millisecond timestamp, sorting monotonically in B-tree indexes.'
        ]
      },
      errorAnalysis: {
        title: 'UUID Malformation, Case Sensitivity & Non-Canonical Strings',
        body: 'API failures arise when passing 32-char hyphenless hex strings to strict RFC validators, generating v3/v5 without a valid namespace UUID, or mixing non-hex characters.',
        points: [
          'Use the built-in Decode / Validate inspector to verify both structure and exact version number.',
          'v3 and v5 require a valid 128-bit Namespace UUID (such as the standard DNS namespace) plus a name.'
        ]
      },
      productionCases: {
        title: 'Database Primary Keys (v7 vs v4) & Deterministic IDs (v5)',
        body: 'Switch from random v4 to sequential v7 for PostgreSQL/MySQL B-tree primary keys to cut page fragmentation, use v5 for deterministic idempotency keys from natural names, and batch-export quoted lists.',
        points: [
          'Batch generate up to 100 UUIDs with comma/newline separators and single/double quotes for SQL seeds.',
          'Use v5 deterministic UUIDs when migrating legacy entity names into conflict-free global IDs.'
        ]
      },
      comparison: {
        title: 'Random v4 Index Fragmentation vs. Time-Ordered UUID v7',
        invalidLabel: 'Suboptimal for high-insert B-tree PKs (random UUID v4)',
        invalidCode: `// Random leading bits scatter inserts across B-tree pages
550e8400-e29b-41d4-a716-446655440000
a1b2c3d4-0912-4abc-9def-1234567890ab`,
        validLabel: 'Chronologically Sortable UUID v7',
        validCode: `// Leading 48-bit Unix ms prefix appends sequentially
0193c8a1-2f40-7b12-8c01-9f3a4e5b6c7d
0193c8a1-2f41-7088-a210-4c9d1e2f3a4b`,
        explanation: 'Both satisfy 128-bit uniqueness, but UUID v7 embeds increasing millisecond timestamps in the high bits—preserving sequential database index locality like auto-increment IDs.'
      },
      performance: {
        title: 'Storage Footprint: CHAR(36) vs BINARY(16)',
        body: 'Generating batches up to 100 UUIDs runs in microseconds in your browser. In relational databases, storing native uuid types (PostgreSQL 16 bytes) or BINARY(16) cuts index RAM in half compared to VARCHAR(36).',
        points: [
          'Disable hyphens inside the generator only when targeting compact 32-char external APIs.',
          'Prefer UUID v7 over v4 on tables ingesting thousands of inserts per second.'
        ]
      },
      security: {
        title: 'Privacy Leakage in v1/v7 vs. Unpredictability in v4',
        body: 'UUID v4 reveals zero timing or hardware information, preventing enumeration or creation-time inference. By contrast, v1 leaks timestamps/node bits and v7 exposes millisecond creation timestamps.',
        points: [
          'Never expose sequential or v7 internal IDs as public password-reset or share-link secrets; use v4 or longer CSPRNG tokens.',
          'v3/v5 deterministic outputs allow anyone guessing the namespace + name to recompute the same UUID.'
        ]
      },
      devEnvironment: {
        title: 'Node.js crypto.randomUUID(), uuid Package & PostgreSQL 18',
        body: 'In Node.js 19+, crypto.randomUUID() produces standard v4 with zero dependencies, while the npm uuid package (used inside DevToolz) adds v1/v3/v5/v7 and validation helpers.',
        points: [
          'SQL seed quick-export: turn on single quotes + comma separator to paste directly into IN (...).',
          'PostgreSQL gen_random_uuid() outputs v4 natively; v7 extensions or app-side uuid.v7() pair cleanly.'
        ]
      },
      limitations: {
        title: 'v1 MAC Address Constraints & Custom Format Validation',
        body: 'Browser-generated v1 UUIDs cannot read physical OS NIC MAC addresses due to browser sandboxing and substitute a random multicast node ID as permitted by RFC.',
        points: [
          'Stripping hyphens or wrapping in quotes disables standard validator recognition until hyphens are restored.',
          'v3 (MD5) and v5 (SHA-1) hashing exist for deterministic mapping only, not cryptographic secrecy.'
        ]
      }
    },
    ko: {
      principles: {
        title: 'RFC 9562 / RFC 4122 128비트 구조와 버전별 차이',
        body: 'UUID는 128비트를 8-4-4-4-12 16진수로 표기합니다. 본 도구는 v1(시간+노드), v3(MD5 네임스페이스), v4(122비트 난수), v5(SHA-1 네임스페이스), v7(시간 순차 정렬) 생성과 유효성 디코딩을 모두 지원합니다.',
        points: [
          '3번째 블록 첫 글자가 버전 번호(4 또는 7), 4번째 블록 첫 글자가 Variant(8, 9, a, b)를 나타냅니다.',
          'UUID v7은 상위 48비트에 Unix 밀리초 타임스탬프를 배치해 B-tree 인덱스 순차 삽입에 최적화되어 있습니다.'
        ]
      },
      errorAnalysis: {
        title: '형식 오류 및 v3/v5 네임스페이스 누락 진단',
        body: '하이픈 없는 32자리 문자열을 표준 UUID 컬럼에 넣거나, v3·v5 생성 시 유효하지 않은 네임스페이스 UUID를 지정할 때 검증 오류가 발생합니다.',
        points: [
          '하단 UUID 디코드/분석 영역에 값을 붙여넣으면 표준 준수 여부와 정확한 버전(v1~v7)을 즉시 판별합니다.',
          'v3와 v5는 동일한 네임스페이스 + 이름 입력 시 항상 같은 UUID가 결정론적으로 생성됩니다.'
        ]
      },
      productionCases: {
        title: 'DB 기본키(v7 vs v4)와 SQL 시드 일괄 생성',
        body: '대량 INSERT 테이블의 인덱스 파편화를 막기 위해 v4 대신 v7을 선택하거나, v5로 결정론적 멱등성 키를 만들고, 쉼표·따옴표 옵션을 켜 SQL IN 절이나 JSON 배열을 바로 조립합니다.',
        points: [
          '한 번에 최대 100개까지 생성하며 작은따옴표/큰따옴표, 줄바꿈/쉼표 구분자를 즉시 적용할 수 있습니다.',
          '마이크로서비스 분산 추적 헤더(X-Request-ID)에는 난수 기반 v4가 가장 깔끔합니다.'
        ]
      },
      comparison: {
        title: '랜덤 UUID v4 인덱스 분산과 시간 정렬 UUID v7 비교',
        invalidLabel: '고빈도 INSERT B-tree에서 불리한 무작위 v4',
        invalidCode: `// 앞자리 비트가 무작위라 디스크 페이지 분할(Page Split) 유발
550e8400-e29b-41d4-a716-446655440000
a1b2c3d4-0912-4abc-9def-1234567890ab`,
        validLabel: '시간 순차 정렬되는 UUID v7',
        validCode: `// 상위 48비트 Unix ms 타임스탬프로 순차 추가
0193c8a1-2f40-7b12-8c01-9f3a4e5b6c7d
0193c8a1-2f41-7088-a210-4c9d1e2f3a4b`,
        explanation: '두 버전 모두 전역 유일성을 보장하지만, UUID v7은 상위 비트가 시간순으로 증가해 B-tree 인덱스 지역성과 쓰기 성능을 크게 높여줍니다.'
      },
      performance: {
        title: 'DB 저장 타입 선택: BINARY(16) vs VARCHAR(36)',
        body: '브라우저 내 다량 생성은 마이크로초 단위로 완료됩니다. 실제 DB 설계에서는 문자열 VARCHAR(36) 대신 PostgreSQL 네이티브 uuid 타입이나 MySQL BINARY(16)를 써야 인덱스가 절반으로 줄어듭니다.',
        points: [
          '레거시 시스템이 하이픈 없는 32자리를 요구할 때만 하이픈 포함 옵션을 끄세요.',
          '대량 트랜잭션 테이블 PK에는 무작위 v4보다 v7 도입을 우선 검토하세요.'
        ]
      },
      security: {
        title: 'v1·v7 생성 시각 노출과 v4 비예측성 구분',
        body: 'v4는 내부 정보가 전혀 없어 추측 공격에 강합니다. 반면 v1은 타임스탬프·노드 비트를, v7은 밀리초 생성 시각을 그대로 드러내므로 보안 토큰 용도에는 적합하지 않습니다.',
        points: [
          '비밀번호 재설정 링크나 비공개 공유 URL 토큰에는 v7 대신 v4 또는 고엔트로피 난수 문자열을 쓰세요.',
          'v3/v5는 네임스페이스와 이름 규칙이 노출되면 타인도 동일 UUID를 재계산할 수 있습니다.'
        ]
      },
      devEnvironment: {
        title: 'Node.js crypto.randomUUID(), SQL 쿼리 연계',
        body: 'Node.js 19+ 환경에서는 내장 crypto.randomUUID()로 v4를 생성할 수 있고, v7이나 네임스페이스 기반 v5가 필요할 때는 npm uuid 패키지를 활용합니다.',
        points: [
          'SQL IN 조건 테스트 시 구분자(쉼표) + 작은따옴표 옵션을 켜면 편집 없이 바로 복사 가능합니다.',
          'PostgreSQL gen_random_uuid()는 v4를 기본 생성하며 애플리케이션 단 v7 생성과 자연스럽게 병행됩니다.'
        ]
      },
      limitations: {
        title: '브라우저 샌드박스 환경의 v1 노드 ID 제약',
        body: '웹 브라우저는 보안상 호스트 PC의 실제 MAC 주소를 읽을 수 없으므로, v1 UUID 생성 시 RFC 표준이 허용하는 무작위 멀티캐스트 노드 비트를 대체 생성합니다.',
        points: [
          '하이픈 제거·따옴표 래핑 상태의 출력은 일부 외부 파서에서 표준 UUID로 인식되지 않을 수 있습니다.',
          'v3(MD5)와 v5(SHA-1)는 고유 식별자 매핑용이지 암호학적 비밀 보호 수단이 아닙니다.'
        ]
      }
    },
    ja: {
      principles: {
        title: 'RFC 9562 / RFC 4122 の128ビット構造とバージョン比較',
        body: 'UUIDは128ビットを8-4-4-4-12形式の16進数で表します。本ツールはv1（時刻＋ノード）、v3（MD5名前空間）、v4（122ビット乱数）、v5（SHA-1名前空間）、v7（時刻ソート可能）の生成と解析・検証に対応しています。',
        points: [
          '第3ブロック先頭がバージョン（4や7）、第4ブロック先頭がバリアント（8, 9, a, b）を示します。',
          'UUID v7は先頭48ビットにUnixミリ秒時刻を持ち、DBのB-treeインデックスへ順次追記できます。'
        ]
      },
      errorAnalysis: {
        title: 'フォーマット不備とv3/v5名前空間エラーの診断',
        body: 'ハイフンなしの32文字HEXを厳格なUUID型カラムへ渡した場合や、v3/v5生成時に有効な名前空間UUIDを指定しなかった場合にエラーとなります。',
        points: [
          'デコード／解析機能を使えば入力文字列が正しいRFC仕様か、どのバージョンかを即座に判定できます。',
          'v3とv5は同じNamespaceとNameの組み合わせから常に同一のUUIDを再現します。'
        ]
      },
      productionCases: {
        title: 'DB主キー選定（v7 vs v4）とSQLテストデータ一括生成',
        body: '高頻度INSERTテーブルの断片化を抑えるv7採用、べき等キー向けの決定的v5生成、引用符・カンマ付きでのSQL IN句やテストJSON配列の一括出力に最適です。',
        points: [
          '最大100件を一括生成し、クォートや区切り文字を環境に合わせてワンクリック切替できます。',
          '分散トレーシングのX-Request-IDには時刻情報を含まないv4が適しています。'
        ]
      },
      comparison: {
        title: 'ランダムv4のインデックス断片化と時系列UUID v7の比較',
        invalidLabel: '大規模INSERTで断片化しやすいランダムv4',
        invalidCode: `// 先頭ビットがランダムでB-treeページ分割が多発
550e8400-e29b-41d4-a716-446655440000
a1b2c3d4-0912-4abc-9def-1234567890ab`,
        validLabel: '時系列順に並ぶUUID v7',
        validCode: `// 先頭48ビットのUnixミリ秒により末尾へ順次追加
0193c8a1-2f40-7b12-8c01-9f3a4e5b6c7d
0193c8a1-2f41-7088-a210-4c9d1e2f3a4b`,
        explanation: 'どちらも世界一意性を保ちますが、UUID v7は先頭ビットが単調増加するため、連番IDに近い高いインデックス挿入性能を発揮します。'
      },
      performance: {
        title: 'DB格納型：BINARY(16)とVARCHAR(36)の差',
        body: 'ブラウザ内での一括生成は数マイクロ秒で完了します。RDBMSへ保存する際はVARCHAR(36)ではなくPostgreSQL標準uuid型やMySQL BINARY(16)にすると容量とキャッシュ効率が大幅に向上します。',
        points: [
          '外部連携先が32桁固定HEXを求める場合のみハイフン出力をオフにしてください。',
          '書き込み負荷の高い主キー設計にはv4よりv7を第一候補として検討してください。'
        ]
      },
      security: {
        title: 'v1・v7の時刻露出とv4の予測困難性',
        body: 'v4は乱数のみで時刻情報を持たないため生成順序の推測を防げます。一方v1やv7は生成タイムスタンプが読み取れるため、秘匿が必要なトークン用途には向きません。',
        points: [
          'パスワード再設定URLや限定公開トークンにはv7ではなくv4または高エントロピー乱数を使用してください。',
          'v3/v5は名前空間と名前の法則が推測されると他者でも同一UUIDを再計算できます。'
        ]
      },
      devEnvironment: {
        title: 'Node.js crypto.randomUUID()とSQLシード連携',
        body: 'Node.js 19以降は標準のcrypto.randomUUID()でv4を生成でき、v7や名前空間v5が必要な場合はnpmのuuidパッケージを利用するのが一般的です。',
        points: [
          'SQLのIN句を素早く作るには、区切り「カンマ」＋「シングルクォート」設定が便利です。',
          'PostgreSQL標準のgen_random_uuid()はv4を生成するため、v7はアプリ層または拡張で発行します。'
        ]
      },
      limitations: {
        title: 'ブラウザ環境におけるv1ノードIDの仕様',
        body: 'Webブラウザはセキュリティ制限により端末のMACアドレスを取得できないため、v1生成時はRFC仕様で許可されたランダムマルチキャストノードIDが代用されます。',
        points: [
          'ハイフンなし・クォート付き出力は一部の標準UUIDバリデータでエラーと判定されます。',
          'v3（MD5）・v5（SHA-1）は決定的マッピング用途であり、暗号秘匿用途ではありません。'
        ]
      }
    }
  }
};
