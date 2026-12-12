import React from 'react';

const CODE_CLASS =
  'not-prose overflow-x-auto rounded-lg bg-slate-900 text-slate-100 p-4 text-xs sm:text-sm font-mono leading-relaxed border border-slate-800 my-5';
const CALLOUT_CLASS =
  'not-prose bg-slate-50 dark:bg-slate-900/60 p-5 sm:p-6 rounded-xl border border-slate-200 dark:border-slate-700/80 my-6';
const LINK_CLASS =
  'text-blue-600 dark:text-blue-400 underline underline-offset-2 font-medium hover:text-blue-700 dark:hover:text-blue-300';

export const koBlogPart1: Record<string, React.ReactNode> = {
  'why-typescript-interfaces-matter': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        현대 웹 프론트엔드와 풀스택 애플리케이션은 매 분 수많은 중첩 JSON 페이로드를 주고받습니다. TypeScript 인터페이스는 JavaScript가 실제로 실행되기 전 컴파일 단계에서 필드 이름, 선택적 속성 여부, 리터럴 유니온 타입이 모든 컴포넌트와 API 어댑터 간에 일치하는지 검증해 주는 구조적 계약서 역할을 합니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">1. &apos;any&apos;와 암시적 타입이 대규모 코드베이스에서 무너지는 이유</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        빠른 프로토타이핑을 이유로 HTTP 응답에 <code>any</code>를 지정하거나 반환 타입을 생략하면, 데이터 구조의 작은 어긋남이 수십 개 컴포넌트로 조용히 전파됩니다. 백엔드에서 <code>user.firstName</code>을 <code>user.givenName</code>으로 변경해도 컴파일은 그대로 통과하지만, 실제 결제나 프로필 화면에서는 치명적인 런타임 에러가 발생합니다. <code>&quot;strict&quot;: true</code> 환경에서 암시적 <code>any</code>를 금지하면 모든 모듈 경계가 명확한 계약을 선언하게 됩니다.
      </p>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        인터페이스는 일반 <code>type</code> 별칭과 달리 라이브러리 확장을 위한 선언 병합(Declaration Merging)을 지원하고, 계약 위반 시 타입 이름을 중심으로 훨씬 읽기 쉬운 컴파일 에러 메시지를 제공합니다. 여기에 TypeScript 5의 <code>satisfies</code> 연산자를 결합하면 설정 객체가 인터페이스를 준수하는지 검사하면서도 리터럴 자동완성 타입 정보까지 손실 없이 유지할 수 있습니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2. 실행 예제: API 경계 계약과 런타임 타입 가드</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        TypeScript 인터페이스는 JavaScript로 트랜스파일될 때 모두 제거됩니다. 따라서 외부 네트워크 응답처럼 신뢰할 수 없는 입력 경계에서는 인터페이스와 가벼운 타입 서술어(Type Guard)를 함께 배치해야 안전합니다. 아래 코드는 Node.js(<code>--experimental-strip-types</code>)나 TypeScript Playground에서 바로 실행할 수 있습니다:
      </p>
      <pre className={CODE_CLASS}>
        <code>
          {[
            'interface ApiError {',
            '  code: "RATE_LIMIT" | "UNAUTHORIZED";',
            '  retryAfterSec?: number;',
            '}',
            '',
            'interface BillingAccount {',
            '  id: string;',
            '  plan: "free" | "pro" | "enterprise";',
            '  seats: number;',
            '}',
            '',
            'function isBillingAccount(input: unknown): input is BillingAccount {',
            '  if (typeof input !== "object" || input === null) return false;',
            '  const obj = input as Record<string, unknown>;',
            '  return (',
            '    typeof obj.id === "string" &&',
            '    (obj.plan === "free" || obj.plan === "pro" || obj.plan === "enterprise") &&',
            '    typeof obj.seats === "number" && Number.isFinite(obj.seats)',
            '  );',
            '}',
            '',
            'const rawPayload: unknown = JSON.parse(\'{"id":"acct_91","plan":"pro","seats":12}\');',
            'if (isBillingAccount(rawPayload)) {',
            '  console.log(`활성 요금제: ${rawPayload.plan} (${rawPayload.seats}석)`);',
            '}',
            '// 실행 결과 -> 활성 요금제: pro (12석)',
          ].join('\n')}
        </code>
      </pre>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">3. 인터페이스 조합과 계약 기반 실무 워크플로우</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        공통 감사 필드를 수십 개 모델에 복붙하는 대신 <code>extends</code>로 기본 <code>TimestampedEntity</code> 인터페이스를 상속하거나 <code>Readonly&lt;T&gt;</code>, <code>Pick&lt;T, K&gt;</code>로 읽기 전용 DTO를 파생하세요. 신규 REST·GraphQL 엔드포인트를 연동할 때는 샘플 JSON을{' '}
        <a href="/ko/json-to-ts/" className={LINK_CLASS}>
          JSON → TypeScript 변환기
        </a>
        로 즉시 인터페이스화하고,{' '}
        <a href="/ko/json-schema-generator/" className={LINK_CLASS}>
          JSON 스키마 생성기
        </a>
        로 런타임 검증 규칙까지 일원화할 수 있습니다.
      </p>

      <div className={CALLOUT_CLASS}>
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">실무 설계 원칙</h3>
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          공개 객체 계약과 계층형 도메인 모델에는 <code>interface</code>를, 상태 머신 분기에는 식별 가능한 유니온(<code>status: &quot;ok&quot; | &quot;error&quot;</code>)을 사용하며, 신뢰할 수 없는 JSON은 단언(<code>as</code>) 전에 반드시 경계 검증을 통과시키세요.
        </p>
      </div>
    </div>
  ),

  'regex-mastery-for-developers': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        정규표현식(Regex)은 수십 줄의 문자열 분할 반복문을 단 몇 글자의 선언적 패턴으로 압축해 줍니다. 하지만 수량자 탐색 순서, 캡처 그룹, 유니코드 플래그의 동작 원리를 정확히 모른 채 작성하면 미묘한 추출 버그나 심각한 성능 저하를 유발하기 쉽습니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">1. 탐욕적(Greedy) vs 게으른(Lazy) 수량자와 부정 문자 클래스</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        기본 수량자(<code>*</code>, <code>+</code>, <code>{'{m,n}'}</code>)는 가능한 한 가장 긴 구간을 먼저 삼킨 뒤 뒤쪽 토큰이 실패할 때만 한 글자씩 물러납니다. 뒤에 <code>?</code>를 붙인 게으른 수량자(<code>*?</code>, <code>+?</code>)는 최소 일치를 시도하지만, 따옴표나 구분자로 둘러싸인 구간을 파싱할 때는 <code>&quot;([^&quot;]*)&quot;</code>처럼 부정 문자 클래스를 쓰는 편이 닫힘 기호를 절대 넘지 않아 훨씬 빠르고 안전합니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2. 실행 예제: 명명된 캡처 그룹과 matchAll 로그 파서</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        최신 ECMA-262 정규표현식은 명명된 캡처 그룹(<code>(?&lt;name&gt;...)</code>), 후방 탐색(<code>(?&lt;=...)</code>), 유니코드 속성 이스케이프(<code>\p{'{L}'}</code>)를 네이티브로 지원합니다. 아래 코드를 브라우저 콘솔이나 Node.js에서 실행하면 서버 로그를 구조화된 객체 배열로 즉시 추출할 수 있습니다:
      </p>
      <pre className={CODE_CLASS}>
        <code>
          {[
            'const logLines = [',
            '  "2026-12-12T08:14:22Z level=ERROR service=auth latency=142ms",',
            '  "2026-12-12T08:14:25Z level=INFO service=billing latency=18ms"',
            '].join("\\n");',
            '',
            'const logPattern =',
            '  /^(?<ts>\\d{4}-\\d{2}-\\d{2}T[\\d:]+Z)\\s+level=(?<level>INFO|WARN|ERROR)\\s+service=(?<service>[a-z0-9-]+)\\s+latency=(?<ms>\\d+)ms$/gm;',
            '',
            'const parsed = [...logLines.matchAll(logPattern)].map((m) => ({',
            '  ...m.groups,',
            '  ms: Number(m.groups?.ms),',
            '}));',
            '',
            'console.log(parsed);',
            '// 실행 결과 -> [{ ts: "2026-12-12T08:14:22Z", level: "ERROR", service: "auth", ms: 142 }, ...]',
          ].join('\n')}
        </code>
      </pre>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">3. 유니코드 v 플래그와 안전한 패턴 검증</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        ES2024에서 도입된 <code>v</code>(<code>unicodeSets</code>) 플래그를 사용하면 집합 교집합·차집합 연산과 다중 코드포인트 이모지 매칭까지 서로게이트 페어 깨짐 없이 처리할 수 있습니다. 프로덕션에 패턴을 반영하기 전에는 클라이언트 로컬에서 동작하는{' '}
        <a href="/ko/regex-tester/" className={LINK_CLASS}>
          정규표현식 테스터
        </a>
        로 경계 문자열을 점검하고,{' '}
        <a href="/ko/text-analyzer/" className={LINK_CLASS}>
          텍스트 분석기
        </a>
        로 문자열 통계와 패턴 분포를 확인해 보세요.
      </p>

      <div className={CALLOUT_CLASS}>
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">정규표현식을 피해야 하는 경우</h3>
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          HTML, 중첩 JSON, SQL처럼 재귀적으로 중첩되는 문법 트리는 정규표현식으로 완전하게 파싱할 수 없습니다. 구문 트리 분석에는 전용 파서를 쓰고, 정규표현식은 어휘 토큰, 로그 행 추출, 길이 제한 검증에 집중하세요.
        </p>
      </div>
    </div>
  ),

  'secure-password-generation': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        안전한 비밀번호는 &quot;대문자 1개, 특수문자 1개&quot; 같은 형식적 규칙이 아니라 두 가지 정량적 조건에서 결정됩니다. 첫째는 암호학적으로 예측 불가능한 난수 생성기(CSPRNG)의 균일성, 둘째는 오프라인 GPU 무차별 대입 공격을 버틸 수 있는 충분한 엔트로피 비트 수입니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">1. Math.random()이 인증 보안에 치명적인 이유</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        JavaScript의 <code>Math.random()</code>은 애니메이션이나 통계 시뮬레이션 속도를 위해 설계된 비암호학적 유사 난수 생성기(V8 기준 xorshift128+)입니다. 내부 상태가 결정론적으로 갱신되므로 연속된 출력 몇 개가 노출되면 과거·미래의 토큰을 역산할 수 있습니다. W3C Web Crypto 표준에 따라 인증 정보는 반드시 운영체제 커널 엔트로피 풀을 직접 참조하는 <code>crypto.getRandomValues()</code>로 생성해야 합니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2. 실행 예제: 기각 샘플링으로 모듈로 편향을 없앤 생성기</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        <code>crypto.getRandomValues()</code>를 쓰더라도 <code>byte % charset.length</code>를 그대로 적용하면 256이 문자 집합 크기로 나누어떨어지지 않을 때 특정 문자가 미세하게 더 자주 뽑히는 모듈로 편향(Modulo Bias)이 생깁니다. 아래 코드는 기각 샘플링(Rejection Sampling)으로 완벽히 균일한 분포를 보장하고 엔트로피 비트를 계산합니다:
      </p>
      <pre className={CODE_CLASS}>
        <code>
          {[
            'function generateSecurePassword(length = 20): { password: string; entropyBits: number } {',
            '  const charset = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*-_=+";',
            '  const maxUnbiased = Math.floor(256 / charset.length) * charset.length;',
            '  const result: string[] = [];',
            '  const buf = new Uint8Array(64);',
            '',
            '  while (result.length < length) {',
            '    crypto.getRandomValues(buf);',
            '    for (const byte of buf) {',
            '      if (byte < maxUnbiased) {',
            '        result.push(charset[byte % charset.length]);',
            '        if (result.length === length) break;',
            '      }',
            '    }',
            '  }',
            '  const entropyBits = Number((length * Math.log2(charset.length)).toFixed(1));',
            '  return { password: result.join(""), entropyBits };',
            '}',
            '',
            'console.log(generateSecurePassword(20));',
            '// 실행 예시 -> { password: "K9$pM2xW-7vQr8!nL4zB", entropyBits: 123.4 }',
          ].join('\n')}
        </code>
      </pre>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">3. NIST SP 800-63B 권고안과 패스프레이즈 전략</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        NIST SP 800-63B는 무의미한 주기적 강제 변경보다 충분한 길이 확보(서비스 계정 및 마스터 비밀번호 15자 이상 권장)와 유출 비밀번호 사전 대조를 핵심으로 삼습니다. 사람이 직접 기억해야 하는 마스터 키는 7,776단어 Diceware 목록에서 무작위 6단어를 조합해 약 77.5비트의 엔트로피를 확보하는 방식이 실용적입니다. 로컬 환경에서 안전하게 생성하려면{' '}
        <a href="/ko/password-generator/" className={LINK_CLASS}>
          비밀번호 생성기
        </a>
        를, 해시 무결성 검증에는{' '}
        <a href="/ko/hash-generator/" className={LINK_CLASS}>
          해시 생성기
        </a>
        를 활용하세요.
      </p>
    </div>
  ),

  'jwt-security-principles': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        JSON Web Token(RFC 7519)은 무상태 REST API와 마이크로서비스 인증의 표준으로 널리 쓰입니다. 그러나 서명과 암호화의 차이를 혼동하거나 검증 시 토큰 헤더의 알고리즘 필드를 무비판적으로 신뢰하면 권한 상승이나 인증 우회 취약점으로 이어질 수 있습니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">1. JWS 서명은 &apos;무결성&apos;을 보장할 뿐 &apos;기밀성&apos;이 아닙니다</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        일반적인 JWT(JWS)는 점으로 구분된 <code>header.payload.signature</code> 세 조각의 Base64URL 문자열입니다. Header와 Payload는 암호화된 것이 아니라 <strong>누구나 즉시 디코딩해 읽을 수 있는 평문 인코딩</strong>입니다. 기밀성이 필요하면 JWE(RFC 7516)를 사용해야 하며, 일반 JWT Payload에는 비밀번호, 주민등록번호, 내부 API 시크릿을 절대 포함하지 않아야 합니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2. 실행 예제: Web Crypto 기반 엄격한 HS256 검증</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        수신한 토큰의 <code>header.alg</code> 값을 믿고 검증 함수를 분기하면 <code>alg: &quot;none&quot;</code> 우회나 RS256 공개키를 HMAC 비밀키로 착각하게 만드는 키 혼동 공격에 노출됩니다. 서버 측에서 허용 알고리즘을 고정하고 <code>iss</code>, <code>aud</code>, <code>exp</code> 클레임을 반드시 대조하세요:
      </p>
      <pre className={CODE_CLASS}>
        <code>
          {[
            'const b64uToBytes = (str: string) => {',
            '  const pad = "=".repeat((4 - (str.length % 4)) % 4);',
            '  const bin = atob(str.replace(/-/g, "+").replace(/_/g, "/") + pad);',
            '  return Uint8Array.from(bin, (c) => c.charCodeAt(0));',
            '};',
            '',
            'async function verifyHs256Jwt(token: string, secret: string) {',
            '  const parts = token.split(".");',
            '  if (parts.length !== 3) throw new Error("잘못된 JWT 형식");',
            '  const [hB64, pB64, sB64] = parts;',
            '  const header = JSON.parse(new TextDecoder().decode(b64uToBytes(hB64)));',
            '  if (header.alg !== "HS256") throw new Error(`허용되지 않은 alg: ${header.alg}`);',
            '',
            '  const key = await crypto.subtle.importKey(',
            '    "raw", new TextEncoder().encode(secret),',
            '    { name: "HMAC", hash: "SHA-256" }, false, ["verify"]',
            '  );',
            '  const valid = await crypto.subtle.verify(',
            '    "HMAC", key, b64uToBytes(sB64), new TextEncoder().encode(`${hB64}.${pB64}`)',
            '  );',
            '  if (!valid) throw new Error("서명 검증 실패");',
            '  const claims = JSON.parse(new TextDecoder().decode(b64uToBytes(pB64)));',
            '  if (claims.exp && claims.exp < Math.floor(Date.now() / 1000)) {',
            '    throw new Error("만료된 토큰");',
            '  }',
            '  return claims;',
            '}',
          ].join('\n')}
        </code>
      </pre>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">3. RFC 8725 보안 수칙과 로컬 디버깅</h2>
      <ul className="list-disc pl-6 space-y-2 text-slate-700 dark:text-slate-300 mb-4">
        <li><strong>비대칭 서명과 JWKS 키 회전:</strong> 마이크로서비스 아키텍처에서는 검증 서비스가 개인 서명 키를 갖지 않도록 EdDSA(Ed25519) 또는 ES256/RS256과 JWKS 엔드포인트를 조합하세요.</li>
        <li><strong>짧은 수명과 HttpOnly Refresh 전략:</strong> Access Token 만료는 5~15분 이내로 제한하고, Refresh Token은 <code>HttpOnly</code>·<code>Secure</code>·<code>SameSite=Lax</code> 쿠키로 분리 관리합니다.</li>
        <li><strong>외부 전송 없는 로컬 분석:</strong> 운영 토큰을 외부 서버에 붙여넣지 말고 브라우저에서만 동작하는{' '}
          <a href="/ko/jwt-decoder/" className={LINK_CLASS}>
            JWT 디코더
          </a>
          와{' '}
          <a href="/ko/base64-converter/" className={LINK_CLASS}>
            Base64 변환기
          </a>
          로 안전하게 클레임을 검증하세요.
        </li>
      </ul>
    </div>
  ),

  'understanding-base64': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        Base64(IETF RFC 4648)는 임의의 8비트 바이너리 데이터를 64개의 출력 가능한 ASCII 문자로 변환해 이메일(MIME), JSON 페이로드, Data URI, JWT 같은 텍스트 기반 전송 채널을 손실 없이 통과하게 해 주는 핵심 인코딩 규격입니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">1. 24비트 그룹 분할과 패딩(=) 원리</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        Base64 문자 하나는 정확히 <code>6비트</code>(0~63)의 값을 담습니다. 인코더는 입력 바이트 3개(24비트)를 묶어 6비트씩 4조각으로 나눈 뒤 <code>A–Z</code>, <code>a–z</code>, <code>0–9</code>, <code>+</code>, <code>/</code> 테이블에 매핑합니다. 3바이트가 4문자로 확장되므로 데이터 크기는 약 33.3% 증가하며, 입력 길이가 3의 배수가 아닐 때는 부족한 비트를 0으로 채우고 끝에 <code>=</code> 패딩 문자를 1~2개 붙여 원래 바이트 경계를 복원할 수 있게 합니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2. 실행 예제: 한글/이모지 안전 UTF-8 Base64URL 구현</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        브라우저 내장 함수 <code>btoa(&quot;한글&quot;)</code>은 Latin-1 범위를 벗어나는 문자에서 즉시 예외(<code>InvalidCharacterError</code>)를 발생시킵니다. 또한 표준 Base64의 <code>+</code>, <code>/</code>, <code>=</code> 기호는 URL 쿼리 파라미터에서 예약어로 해석되므로, 먼저 <code>TextEncoder</code>로 UTF-8 바이트 배열을 얻은 뒤 RFC 4648 §5 규격의 <strong>Base64URL</strong>로 변환해야 합니다:
      </p>
      <pre className={CODE_CLASS}>
        <code>
          {[
            'function encodeBase64Url(text: string): string {',
            '  const bytes = new TextEncoder().encode(text);',
            '  let binary = "";',
            '  for (const b of bytes) binary += String.fromCharCode(b);',
            '  return btoa(binary).replace(/\\+/g, "-").replace(/\\//g, "_").replace(/=+$/, "");',
            '}',
            '',
            'function decodeBase64Url(b64u: string): string {',
            '  const pad = "=".repeat((4 - (b64u.length % 4)) % 4);',
            '  const binary = atob(b64u.replace(/-/g, "+").replace(/_/g, "/") + pad);',
            '  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));',
            '  return new TextDecoder().decode(bytes);',
            '}',
            '',
            'const encoded = encodeBase64Url("DevToolz UTF-8: 서울 · 東京 🚀");',
            'console.log(encoded);',
            'console.log(decodeBase64Url(encoded));',
            '// 실행 결과 -> DevToolz UTF-8: 서울 · 東京 🚀',
          ].join('\n')}
        </code>
      </pre>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">3. 인코딩과 암호화의 명확한 구분</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        Base64에는 비밀키가 전혀 없으므로 누구나 1밀리초 이내에 원문을 복원할 수 있습니다. 민감한 데이터는 반드시 AES-GCM 등 인증된 암호화를 먼저 적용한 후 전송 포맷으로 Base64를 사용해야 합니다. UTF-8 문자열 변환과 Data URI 점검은{' '}
        <a href="/ko/base64-converter/" className={LINK_CLASS}>
          Base64 변환기
        </a>
        에서, 퍼센트 인코딩 비교는{' '}
        <a href="/ko/url-encoder/" className={LINK_CLASS}>
          URL 인코더
        </a>
        에서 바로 실험할 수 있습니다.
      </p>
    </div>
  ),

  'webassembly-and-local-processing': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        웹 브라우저는 단순한 문서 뷰어를 넘어 고성능 로컬 연산 플랫폼으로 진화했습니다. WebAssembly(Wasm), Web Worker, OffscreenCanvas, Web Crypto API를 결합하면 이미지 압축, 대용량 diff 비교, 해시 계산을 외부 서버 전송 없이 사용자 기기 내부에서 네이티브에 가까운 속도로 완결할 수 있습니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">1. 클라이언트 로컬 처리가 프라이버시와 속도를 모두 잡는 이유</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        사내 소스 코드, 운영 환경 JSON 덤프, 출시 전 제품 이미지를 서드파티 클라우드 유틸리티로 업로드하면 네트워크 지연은 물론 서버 로그 잔존 및 보안 컴플라이언스 위험이 따릅니다. 반면 클라이언트 사이드 연산은 <strong>데이터 전송 제로(Zero Data Transmission)</strong> 프라이버시, 업로드 대기 없는 즉각 응답, 동시 사용자 증가에도 서버 컴퓨팅 비용이 늘지 않는 무한 확장성을 동시에 제공합니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2. 실행 예제: Zero-Copy Transferable과 Web Crypto SHA-256</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        수 MB 이상의 데이터를 다룰 때도 브라우저 UI 스레드를 60fps로 유지하려면 <code>Transferable ArrayBuffer</code>로 복사 비용 없이 워커에 메모리 소유권을 넘기고, 암호학적 다이제스트는 네이티브 C++로 가속되는 <code>crypto.subtle.digest</code>에 맡기는 것이 정석입니다:
      </p>
      <pre className={CODE_CLASS}>
        <code>
          {[
            'async function sha256Hex(buffer: ArrayBuffer): Promise<string> {',
            '  const hashBuffer = await crypto.subtle.digest("SHA-256", buffer);',
            '  return Array.from(new Uint8Array(hashBuffer))',
            '    .map((b) => b.toString(16).padStart(2, "0"))',
            '    .join("");',
            '}',
            '',
            '// Transferable 목록을 전달하면 메모리 복사 없이 워커로 소유권만 이전됩니다:',
            '// worker.postMessage({ bytes }, [bytes.buffer]);',
            '',
            'const sample = new TextEncoder().encode("local-first-privacy").buffer;',
            'sha256Hex(sample).then((hex) => console.log("SHA-256:", hex));',
            '// 실행 결과 -> SHA-256: e309... (네트워크 요청 없이 로컬 RAM에서 계산)',
          ].join('\n')}
        </code>
      </pre>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">3. Wasm과 표준 Web API의 균형 잡힌 선택</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        SQLite 엔진, 특수 이미지 코덱, AST 파서처럼 브라우저 내장 기능이 없는 영역에는 Rust/C++ 기반 WebAssembly가 빛을 발하지만, 일반적인 해싱이나 이미지 리사이징은 이미 내장된 Web Crypto와 Canvas 2D API를 우선 활용하면 번들 크기를 크게 줄일 수 있습니다. 실제 브라우저 로컬 처리는{' '}
        <a href="/ko/image-compressor/" className={LINK_CLASS}>
          이미지 압축기
        </a>
        와{' '}
        <a href="/ko/hash-generator/" className={LINK_CLASS}>
          해시 생성기
        </a>
        에서 직접 확인해 보세요.
      </p>
    </div>
  ),

  'json-parsing-strategies': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        JSON(RFC 8259)은 웹 API와 AI 구조화 출력의 표준 데이터 형식입니다. 그러나 수 MB 이상의 로그 스트림, IEEE-754 부동소수점 정밀도를 초과하는 64비트 ID, LLM 출력의 후행 쉼표, 프로토타입 오염 키 앞에서는 단순한 <code>JSON.parse()</code> 호출만으로는 한계에 부딪힙니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">1. 실무에서 자주 만나는 JSON 파싱의 3가지 함정</h2>
      <ul className="list-disc pl-6 space-y-2 text-slate-700 dark:text-slate-300 mb-4">
        <li><strong>메인 스레드 블로킹:</strong> 25MB짜리 JSON 로그를 UI 스레드에서 동기 파싱하면 화면 스크롤과 클릭 이벤트가 수 초간 멈춥니다.</li>
        <li><strong>큰 정수 정밀도 손실:</strong> <code>Number.MAX_SAFE_INTEGER</code>(<code>9007199254740991</code>)를 넘는 Snowflake ID는 JavaScript 숫자로 파싱되는 순간 끝자리가 반올림되어 변질됩니다.</li>
        <li><strong>프로토타입 오염(Prototype Pollution):</strong> 외부 JSON에 포함된 <code>__proto__</code>나 <code>constructor</code> 키를 검증 없이 객체 병합 함수에 넘기면 전역 객체 프로토타입이 변조될 수 있습니다.</li>
      </ul>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2. 실행 예제: 안전한 Reviver와 NDJSON 스트리밍 파서</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        대용량 피드는 거대한 단일 배열 대신 줄바꿈 구분 JSON(NDJSON)으로 전송해 <code>ReadableStream</code>으로 한 줄씩 점진 파싱하고, <code>reviver</code> 콜백에서 위험한 키를 차단하는 패턴이 안정적입니다:
      </p>
      <pre className={CODE_CLASS}>
        <code>
          {[
            'function safeParseJson<T = unknown>(raw: string): T {',
            '  return JSON.parse(raw, (key, value) => {',
            '    if (key === "__proto__" || key === "constructor") return undefined;',
            '    return value;',
            '  }) as T;',
            '}',
            '',
            'async function* readNdjsonStream(stream: ReadableStream<Uint8Array>) {',
            '  const reader = stream.pipeThrough(new TextDecoderStream()).getReader();',
            '  let buffer = "";',
            '  while (true) {',
            '    const { value, done } = await reader.read();',
            '    if (done) break;',
            '    buffer += value;',
            '    const lines = buffer.split("\\n");',
            '    buffer = lines.pop() ?? "";',
            '    for (const line of lines) {',
            '      if (line.trim()) yield safeParseJson(line);',
            '    }',
            '  }',
            '  if (buffer.trim()) yield safeParseJson(buffer);',
            '}',
          ].join('\n')}
        </code>
      </pre>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">3. 비표준 JSON 복구와 JSON Schema 계약 검증</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        디버그 콘솔이나 AI 응답에서 복사한 작은따옴표·후행 쉼표 포함 JSON은 표준 RFC 8259 형태로 정규화한 뒤, JSON Schema 2020-12 규칙으로 필수 필드와 타입을 검증해야 안전합니다. 손상된 구문 점검 및 정렬은{' '}
        <a href="/ko/json-formatter/" className={LINK_CLASS}>
          JSON 포매터
        </a>
        에서, 스키마 초안 설계는{' '}
        <a href="/ko/json-schema-generator/" className={LINK_CLASS}>
          JSON 스키마 생성기
        </a>
        에서 바로 처리할 수 있습니다.
      </p>
    </div>
  ),
};
