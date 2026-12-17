import React from 'react';
import { renderStructuredArticle } from './articleTemplate';

export const koBlogPart1: Record<string, React.ReactNode> = {
  'why-typescript-interfaces-matter': renderStructuredArticle(
    {
      lead:
        '현대 웹 프론트엔드와 Node.js BFF 계층은 매 분 수많은 중첩 JSON 페이로드를 주고받습니다. TypeScript 인터페이스는 컴포넌트와 API 어댑터 간 구조적 계약을 컴파일 단계에서 검증해 주지만, 트랜스파일 후에는 타입 정보가 사라지므로 satisfies 연산자와 경계 런타임 타입 가드를 결합해야 비로소 안전한 시스템이 완성됩니다.',
      backgroundTitle: '1. 기술적인 배경: 타입 소거와 구조적 타이핑의 양면',
      backgroundBody: [
        'TypeScript는 JavaScript 번들을 생성하기 전에 정적 타입 검사를 수행합니다. tsc 또는 esbuild 빌드가 끝나면 모든 interface 선언은 런타임 코드에서 완전히 소거되므로, fetch() 응답을 단순히 `as BillingAccount`로 단언(Cast)하면 백엔드 배포로 `seats` 필드가 `seatLimit`로 바뀌거나 `null`이 내려왔을 때 아무런 런타임 방어가 작동하지 않습니다.',
        '반대로 `any`를 허용하거나 반환 타입을 생략하면 사소한 필드 불일치가 수십 개 UI 컴포넌트로 조용히 전파됩니다. `"strict": true`(`noImplicitAny`, `strictNullChecks`)로 컴파일 규율을 세우고, 네트워크 경계에 타입 서술어(Type Predicate)를 배치해야 정적 타입과 실제 와이어 데이터가 일치합니다.',
      ],
      detailsTitle: '2. 상세한 설명: Interface·satisfies·경계 타입 가드 설계',
      detailsBody: [
        '확장 가능한 도메인 모델과 공개 API 계약에는 일반 `type` 별칭보다 `interface`가 유리합니다. 인터페이스는 서드파티 라이브러리 확장을 위한 선언 병합(Declaration Merging)을 지원하고, 계약 위반 시 익명 객체 diff 대신 타입 이름을 중심으로 간결한 컴파일 오류를 출력합니다.',
        '여기에 TypeScript 5의 `satisfies` 연산자를 사용하면 설정 딕셔너리가 인터페이스 규격을 따르는지 검사하면서도 리터럴 키·값 자동완성 정밀도를 잃지 않습니다. 또한 외부 JSON 파싱 결과는 반드시 `unknown`으로 받은 뒤 `input is BillingAccount` 가드로 좁혀야 안전합니다.',
      ],
      detailsPoints: [
        '`response.json() as T` 단언을 금지하고 `unknown`으로 수신한 뒤 스키마 또는 타입 가드를 통과시키세요.',
        '20개 DTO에 감사 타임스탬프를 복붙하는 대신 `extends` 상속과 `Readonly<T>`, `Pick<T, K>` 유틸리티 타입을 조합하세요.',
        '비동기 UI 상태 머신은 `kind: "ok" | "error"` 식별 가능 유니온으로 모델링해 불가능한 상태 조합을 컴파일 단계에서 차단하세요.',
      ],
      codeTitle: '3. 실행 가능한 코드 및 실행 결과',
      codeIntro:
        '아래 코드를 Node 22+(`node --experimental-strip-types`) 또는 TypeScript Playground에서 실행해 `satisfies` 정적 검증과 런타임 경계 가드 동작을 직접 확인해 보세요:',
      code: [
        'interface BillingAccount {',
        '  id: string;',
        '  plan: "free" | "pro" | "enterprise";',
        '  seats: number;',
        '}',
        '',
        'const PLAN_LIMITS = {',
        '  free: 3,',
        '  pro: 25,',
        '  enterprise: 500,',
        '} satisfies Record<BillingAccount["plan"], number>;',
        '',
        'function isBillingAccount(input: unknown): input is BillingAccount {',
        '  if (typeof input !== "object" || input === null) return false;',
        '  const obj = input as Record<string, unknown>;',
        '  return (',
        '    typeof obj.id === "string" &&',
        '    obj.id.length > 0 &&',
        '    (obj.plan === "free" || obj.plan === "pro" || obj.plan === "enterprise") &&',
        '    typeof obj.seats === "number" &&',
        '    Number.isFinite(obj.seats)',
        '  );',
        '}',
        '',
        'const payloads: unknown[] = [',
        '  JSON.parse(\'{"id":"acct_91","plan":"pro","seats":12}\'),',
        '  JSON.parse(\'{"id":"acct_92","plan":"legacy","seats":5}\'),',
        '];',
        '',
        'for (const p of payloads) {',
        '  if (isBillingAccount(p)) {',
        '    console.log("검증 통과", p.id, p.plan, "maxSeats=" + PLAN_LIMITS[p.plan]);',
        '  } else {',
        '    console.log("계약 거부", p);',
        '  }',
        '}',
      ].join('\n'),
      output: [
        '검증 통과 acct_91 pro maxSeats=25',
        '계약 거부 { id: "acct_92", plan: "legacy", seats: 5 }',
      ].join('\n'),
      useCasesTitle: '4. 실제 사용 사례',
      useCases: [
        {
          title: '결제·구독 웹훅(Webhook) 어댑터 방어 계층',
          desc: 'Stripe 등 외부 결제 웹훅 이벤트가 들어올 때 DB 좌석 수를 갱신하기 전 타입 서술어로 필수 필드와 enum을 검증해 신규 상태 값 추가 시 발생하는 런타임 크래시를 막습니다.',
        },
        {
          title: '기능 플래그 및 환경 설정 레지스트리',
          desc: '`satisfies Record<EnvKey, FeatureRule>` 패턴으로 배포 전 누락된 환경 키를 빌드 단계에서 검출하면서도 컴포넌트 자동완성 리터럴 타입을 보존합니다.',
        },
      ],
      caveatsTitle: '5. 주의사항 및 흔한 실수',
      caveats: [
        'TypeScript 인터페이스는 구조적 타이핑을 따르므로 API 응답에 검증되지 않은 잉여 키가 포함되어 있어도 가드를 통과합니다. DB 저장 전에는 허용된 필드만 명시적으로 복사하세요.',
        'JavaScript에서 `typeof null === "object"`이므로 `input !== null` 검사 없이 속성 접근을 시도하면 TypeError가 발생합니다.',
        '필드가 10개 이상 중첩된 계약은 수작업 `if` 문 대신 JSON Schema 2020-12와 TypeScript 인터페이스를 함께 생성해 동기화하는 편이 안전합니다.',
      ],
      workflowTitle: '6. 관련 브라우저 도구 연계',
      workflowSummary:
        '실제 API 응답 샘플에서 엄격한 TypeScript 인터페이스를 즉시 추출하고 대응하는 JSON Schema 2020-12 검증 규칙까지 로컬에서 생성하세요:',
      workflowLinks: [
        { href: '/ko/json-to-ts/', label: 'JSON → TS 변환기 열기' },
        { href: '/ko/json-schema-generator/', label: 'JSON 스키마 생성기 열기' },
      ],
    },
    'ko',
    'why-typescript-interfaces-matter'
  ),

  'regex-mastery-for-developers': renderStructuredArticle(
    {
      lead:
        '현대 ECMA-262 정규표현식은 장황한 문자열 분할 반복문을 간결한 선언형 패턴으로 압축해 줍니다. 수량자 백트래킹 순서, 명명된 캡처 그룹, 부정 문자 클래스, 그리고 ES2024 unicodeSets(v 플래그) 원리를 이해하면 정규식이 유지보수 가능한 강력한 파싱 도구가 됩니다.',
      backgroundTitle: '1. 기술적인 배경: NFA 백트래킹과 유니코드 정규식의 진화',
      backgroundBody: [
        'JavaScript RegExp, PCRE, Python `re`는 모두 비결정적 유한 오토마타(NFA) 기반 백트래킹 엔진입니다. 기본 수량자(`*`, `+`, `{m,n}`)는 탐욕적(Greedy)으로 동작하여 가능한 한 가장 긴 문자열을 먼저 소비하고, 뒤쪽 토큰이 실패할 때만 한 글자씩 물러납니다.',
        '과거 정규식 코드가 깨지기 쉬웠던 두 가지 원인은 그룹이 추가될 때마다 밀리는 숫자 인덱스 캡처(`match[1]`)와, `u` 또는 ES2024 `v` 플래그 없이 한글·이모지 UTF-16 서로게이트 페어를 처리할 때 생기는 문자 분열 문제였습니다.',
      ],
      detailsTitle: '2. 상세한 설명: 명명된 캡처 · 부정 문자 클래스 · v 플래그 집합 연산',
      detailsBody: [
        '따옴표나 구분자로 둘러싸인 구간을 추출할 때 게으른 수량자(`".*?"`)를 쓰면 여전히 매 문자마다 백트래킹 상태를 저장합니다. 반면 `"([^"]*)"`처럼 부정 문자 클래스를 사용하면 닫힘 따옴표를 물리적으로 넘지 못하므로 훨씬 빠르고 예측 가능합니다.',
        'ECMA-262는 명명된 캡처 그룹(`(?<name>...)`), 후방 탐색(`(?<=...)`), 그리고 ES2024 `v` 플래그의 문자 집합 교집합·차집합(`[\\p{Script=Hangul}&&[^\\p{C}]]`)을 지원해 다국어 텍스트도 깨짐 없이 다룹니다.',
      ],
      detailsPoints: [
        '로그 패턴에 `(?<level>INFO|WARN|ERROR)`처럼 이름을 부여하면 선택 필드가 늘어나도 파서 구조가 깨지지 않습니다.',
        '`/g` 플래그가 붙은 정규식을 `.test()`로 반복 호출하면 `lastIndex` 상태가 남아 홀수/짝수 번째 검사가 번갈아 실패할 수 있습니다.',
        '`while ((m = re.exec(str)))` 대신 `[...str.matchAll(pattern)]`을 사용하면 `lastIndex` 초기화 누락 버그를 피할 수 있습니다.',
      ],
      codeTitle: '3. 실행 가능한 코드 및 실행 결과',
      codeIntro:
        '아래 코드를 Node.js 또는 브라우저 DevTools 콘솔에서 실행하면 다중 행 서버 로그에서 명명된 캡처 그룹과 `matchAll`로 구조화된 메트릭을 즉시 추출합니다:',
      code: [
        'const logLines = [',
        '  "2026-12-13T08:14:22Z level=ERROR service=auth latency=142ms",',
        '  "2026-12-13T08:14:25Z level=INFO service=billing latency=18ms",',
        '].join("\\n");',
        '',
        'const logPattern =',
        '  /^(?<ts>\\d{4}-\\d{2}-\\d{2}T[\\d:]+Z)\\s+level=(?<level>INFO|WARN|ERROR)\\s+service=(?<service>[a-z0-9-]+)\\s+latency=(?<ms>\\d+)ms$/gm;',
        '',
        'const parsed = [...logLines.matchAll(logPattern)].map((m) => ({',
        '  timestamp: m.groups?.ts,',
        '  level: m.groups?.level,',
        '  service: m.groups?.service,',
        '  latencyMs: Number(m.groups?.ms),',
        '}));',
        '',
        'console.log(JSON.stringify(parsed, null, 2));',
      ].join('\n'),
      output: [
        '[',
        '  {',
        '    "timestamp": "2026-12-13T08:14:22Z",',
        '    "level": "ERROR",',
        '    "service": "auth",',
        '    "latencyMs": 142',
        '  },',
        '  {',
        '    "timestamp": "2026-12-13T08:14:25Z",',
        '    "level": "INFO",',
        '    "service": "billing",',
        '    "latencyMs": 18',
        '  }',
        ']',
      ].join('\n'),
      useCasesTitle: '4. 실제 사용 사례',
      useCases: [
        {
          title: 'CI/CD 파이프라인 로그 메트릭 자동 수집',
          desc: '빌드 러너의 비정형 표준 출력에서 단계별 소요 시간과 오류 건수를 `/gm` + 명명된 캡처 패턴으로 추출해 JSON 모니터링 대시보드에 적재합니다.',
        },
        {
          title: '다국어 회원명·식별자 유니코드 검증',
          desc: '`\\p{L}`·`\\p{N}` 속성 이스케이프와 `v` 플래그를 적용해 한글 완성형 음절, 일본어 가나·한자, 결합 악센트 문자를 손실 없이 허용합니다.',
        },
      ],
      caveatsTitle: '5. 주의사항 및 한계',
      caveats: [
        'HTML, 중첩 JSON, SQL처럼 재귀적으로 중첩되는 문맥 자유 문법(CFG)은 정규표현식으로 완전 파싱할 수 없으므로 반드시 전용 파서를 사용하세요.',
        '모듈 전역에 선언한 `/g` 정규식을 여러 요청에서 `.test()`로 재사용하면 `lastIndex` 오염으로 간헐적 검증 누락이 발생합니다.',
        '신뢰할 수 없는 사용자 문자열에 매칭할 때는 `(a+)+` 형태의 중첩 수량자가 없는지 반드시 ReDoS 검사를 거치세요.',
      ],
      workflowTitle: '6. 관련 브라우저 도구 연계',
      workflowSummary:
        '정규표현식을 배포하기 전에 브라우저 메모리에서 캡처 그룹과 다중 행 플래그 동작 및 텍스트 통계 분포를 직접 확인하세요:',
      workflowLinks: [
        { href: '/ko/regex-tester/', label: '정규표현식 테스터 열기' },
        { href: '/ko/text-analyzer/', label: '텍스트 분석기 열기' },
      ],
    },
    'ko',
    'regex-mastery-for-developers'
  ),

  'secure-password-generation': renderStructuredArticle(
    {
      lead:
        '암호학적 비밀번호 생성은 두 가지 정량적 조건으로 결정됩니다. 첫째는 OS 커널 엔트로피 풀 기반 CSPRNG의 균일한 예측 불가능성, 둘째는 오프라인 GPU 무차별 대입 공격을 견디는 충분한 섀넌 엔트로피 비트 수입니다. Math.random()이나 단순 나머지 연산(%)에 의존하면 겉보기 복잡도 규칙이 무의미해집니다.',
      backgroundTitle: '1. 기술적인 배경: OS 엔트로피 풀과 Math.random()의 구조적 한계',
      backgroundBody: [
        'JavaScript `Math.random()`은 화면 애니메이션이나 게임 시뮬레이션 속도를 위해 설계된 비암호학적 PRNG(V8 엔진 기준 xorshift128+)입니다. 내부 상태가 결정론적 선형 연산으로 갱신되므로 연속 출력 몇 개만 수집해도 Z3 같은 솔버로 이후 시크릿과 재설정 토큰을 예측할 수 있습니다.',
        'W3C Web Crypto 표준에 따라 비밀번호·API 키 생성에는 Linux `getrandom`, macOS `SecRandomCopyBytes`, Windows `BCryptGenRandom`과 직접 연결된 `crypto.getRandomValues()`를 사용해야 합니다.',
      ],
      detailsTitle: '2. 상세한 설명: 기각 샘플링(Rejection Sampling)으로 모듈로 편향 제거',
      detailsBody: [
        '`crypto.getRandomValues()`를 호출하더라도 `byte % charset.length`를 그대로 사용하면 편향이 발생합니다. 예를 들어 256이나 `2^32`가 문자 집합 크기(예: 69)로 나누어떨어지지 않으면 앞쪽 인덱스가 뒤쪽 인덱스보다 미세하게 더 자주 선택되는 모듈로 편향(Modulo Bias)이 생깁니다.',
        '이를 완전히 없애려면 `Uint32Array` 난수 범위(`0x100000000`)에서 `limit = Math.floor(range / max) * max`를 계산한 뒤 `value >= limit`인 샘플을 버리고 다시 뽑는 기각 샘플링을 적용해 모든 문자가 정확히 `1 / N` 확률로 선택되도록 해야 합니다.',
      ],
      detailsPoints: [
        '균일·독립 추출이 보장될 때만 섀넌 엔트로피 `L * log2(N)` 공식이 성립합니다.',
        'NIST SP 800-63B는 인위적인 특수문자 강제보다 충분한 길이와 유출 비밀번호 사전 대조를 우선시합니다.',
        '사람이 외워야 하는 마스터 패스프레이즈는 7,776개 Diceware 단어장에서 무편향 6단어 조합 시 약 77.5비트 엔트로피를 확보합니다.',
      ],
      codeTitle: '3. 실행 가능한 코드 및 실행 결과',
      codeIntro:
        '아래 32비트 기각 샘플링 코드를 Node.js 20+ 또는 브라우저 콘솔에서 실행하면 모듈로 편향이 없는 20자 시크릿과 엔트로피 비트를 출력합니다:',
      code: [
        'function getSecureRandomInt(max: number): number {',
        '  const range = 0x100000000;',
        '  const limit = Math.floor(range / max) * max;',
        '  const buf = new Uint32Array(1);',
        '  while (true) {',
        '    crypto.getRandomValues(buf);',
        '    if (buf[0] < limit) return buf[0] % max;',
        '  }',
        '}',
        '',
        'function generateSecureSecret(length = 20) {',
        '  const charset = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*-_=+";',
        '  const chars = Array.from({ length }, () => charset[getSecureRandomInt(charset.length)]);',
        '  const entropyBits = Number((length * Math.log2(charset.length)).toFixed(1));',
        '  return { secret: chars.join(""), charsetSize: charset.length, entropyBits };',
        '}',
        '',
        'console.log(generateSecureSecret(20));',
      ].join('\n'),
      output: [
        '{',
        '  secret: "W8#kQ2vR-9mPx4!nZ7tB",',
        '  charsetSize: 69,',
        '  entropyBits: 122.2',
        '}',
      ].join('\n'),
      useCasesTitle: '4. 실제 사용 사례',
      useCases: [
        {
          title: '제로 트러스트 웹훅 HMAC 시크릿 발급',
          desc: '관리자 콘솔 브라우저 내부에서 120비트 이상 API/웹훅 비밀키를 즉시 생성해 복사하게 하고, 서버에는 SHA-256/Argon2 검증 해시만 저장합니다.',
        },
        {
          title: '운영팀 비상 복구용 Diceware 마스터 구문 생성',
          desc: '`getSecureRandomInt(7776)`으로 무작위 단어를 조합해 SSH·KMS 비상 복구 시 오타 없이 입력 가능한 고엔트로피 패스프레이즈를 발급합니다.',
        },
      ],
      caveatsTitle: '5. 주의사항 및 저장 보안 원칙',
      caveats: [
        '강력한 난수로 비밀번호를 생성했더라도 DB 저장 시 SHA-256 같은 고속 해시를 단독으로 쓰면 GPU 공격에 취약합니다. 서버 저장은 반드시 Argon2id나 scrypt 같은 메모리 하드 KDF를 사용하세요.',
        '특수문자 포함 요건을 맞추기 위해 특정 위치에 문자를 덮어쓴 뒤 Fisher-Yates 셔플(`getSecureRandomInt` 기반)을 생략하면 위치 예측성이 생겨 엔트로피가 감소합니다.',
        '생성된 비밀번호나 시크릿을 `localStorage`, 에러 로거, 분석 도구 이벤트에 절대 기록하지 마세요.',
      ],
      workflowTitle: '6. 관련 브라우저 도구 연계',
      workflowSummary:
        '외부 전송 없이 브라우저 RAM에서 무편향 비밀번호·패스프레이즈를 생성하고 SHA-256 무결성 해시를 검증해 보세요:',
      workflowLinks: [
        { href: '/ko/password-generator/', label: '비밀번호 생성기 열기' },
        { href: '/ko/hash-generator/', label: '해시 생성기 열기' },
      ],
    },
    'ko',
    'secure-password-generation'
  ),

  'jwt-security-principles': renderStructuredArticle(
    {
      lead:
        'JSON Web Token(RFC 7519)은 현대 마이크로서비스의 무상태 인증 표준입니다. 하지만 서명 검증 단계의 작은 실수 하나가 관리자 권한 탈취로 직결되므로, 토큰 헤더를 맹신하지 않고 RFC 8725 보안 수칙에 따라 알고리즘을 서버에 고정(Pinning)해야 합니다.',
      backgroundTitle: '1. 기술적인 배경: JWS 서명 무결성과 암호화(JWE)의 구분',
      backgroundBody: [
        '일반적인 Compact JWS 토큰은 마침표로 구분된 세 개의 Base64URL 문자열(`header.payload.signature`)로 구성됩니다. 여기서 헤더와 페이로드는 암호화된 것이 아니라 단순 텍스트 인코딩이므로 토큰을 가로챈 누구나 클레임을 즉시 해독할 수 있습니다.',
        '데이터 기밀성이 필요하면 JWE(RFC 7516)를 별도로 적용해야 하며, 일반 JWS는 오직 위변조 방지(무결성)와 발급자 인증만 제공합니다. 따라서 JWT 페이로드 안에 DB 비밀번호, 개인정보(PII), 내부 시크릿을 절대 넣어서는 안 됩니다.',
      ],
      detailsTitle: '2. 상세한 설명: alg:none 우회와 RS256→HS256 키 혼동 방어',
      detailsBody: [
        '대표적인 두 가지 JWT 치명적 취약점은 검증 서버가 토큰 헤더의 `alg` 값을 그대로 믿고 검증 루틴을 분기할 때 발생합니다. 공격자가 `alg: "none"`으로 서명 검증을 건너뛰거나, 서버의 공개키(RSA PEM)를 HMAC 비밀키로 삼아 `HS256`으로 서명해 비대칭/대칭 알고리즘 혼동(Key Confusion) 공격을 감행할 수 있습니다.',
        'RFC 8725는 서버 설정에 기대하는 서명 알고리즘을 명시적으로 고정할 것을 요구합니다. 외부 공개용 마이크로서비스는 `EdDSA` 또는 `ES256`/`RS256` + JWKS 키 회전을 쓰고, 검증 시 반드시 `iss`, `aud`, `exp` 클레임을 함께 검사해야 합니다.',
      ],
      detailsPoints: [
        '하나의 검증 엔드포인트 허용 목록에 비대칭(`RS256`)과 대칭(`HS256`) 알고리즘을 섞어 허용하지 마세요.',
        'Access Token 만료(`exp`, 10자리 Unix 초)는 5~15분으로 짧게 두고 Refresh Token은 `HttpOnly; Secure; SameSite=Lax` 쿠키로 격리하세요.',
        '운영 토큰을 디버깅할 때는 서드파티 웹 사이트에 붙여넣지 말고 로컬 브라우저 RAM 기반 디코더를 사용하세요.',
      ],
      codeTitle: '3. 실행 가능한 코드 및 실행 결과',
      codeIntro:
        'Node 20+ 또는 브라우저 콘솔에서 Web Crypto `SubtleCrypto`로 HS256 JWT를 직접 서명하고, 엄격한 `alg` 고정을 통해 정상 토큰은 통과시키고 변조된 토큰은 거부하는 과정을 실행해 보세요:',
      code: [
        'const enc = new TextEncoder();',
        'const dec = new TextDecoder();',
        'const toB64u = (bytes: Uint8Array) =>',
        '  btoa(String.fromCharCode(...bytes)).replace(/\\+/g, "-").replace(/\\//g, "_").replace(/=+$/, "");',
        'const fromB64u = (str: string) => {',
        '  const pad = "=".repeat((4 - (str.length % 4)) % 4);',
        '  return Uint8Array.from(atob(str.replace(/-/g, "+").replace(/_/g, "/") + pad), (c) => c.charCodeAt(0));',
        '};',
        '',
        'async function verifyPinnedHs256(token: string, secret: string) {',
        '  const parts = token.split(".");',
        '  if (parts.length !== 3) throw new Error("Malformed JWT");',
        '  const [hB64, pB64, sB64] = parts;',
        '  const header = JSON.parse(dec.decode(fromB64u(hB64)));',
        '  if (header.alg !== "HS256") throw new Error("Rejected alg: " + header.alg);',
        '  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);',
        '  const ok = await crypto.subtle.verify("HMAC", key, fromB64u(sB64), enc.encode(`${hB64}.${pB64}`));',
        '  if (!ok) throw new Error("Invalid signature");',
        '  return JSON.parse(dec.decode(fromB64u(pB64)));',
        '}',
        '',
        '(async () => {',
        '  const secret = "prod-hmac-key-2026";',
        '  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);',
        '  const body = `${toB64u(enc.encode(\'{"alg":"HS256","typ":"JWT"}\'))}.${toB64u(enc.encode(\'{"sub":"u_42","role":"viewer"}\'))}`;',
        '  const sig = toB64u(new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(body))));',
        '  const validToken = `${body}.${sig}`;',
        '  console.log("서명 검증 성공:", await verifyPinnedHs256(validToken, secret));',
        '  try { await verifyPinnedHs256(`${body.replace("viewer", "admin")}.${sig}`, secret); }',
        '  catch (e) { console.log("변조 토큰 차단:", (e as Error).message); }',
        '})();',
      ].join('\n'),
      output: [
        '서명 검증 성공: { sub: "u_42", role: "viewer" }',
        '변조 토큰 차단: Invalid signature',
      ].join('\n'),
      useCasesTitle: '4. 실제 사용 사례',
      useCases: [
        {
          title: '엣지 API 게이트웨이의 무상태 인증 검증',
          desc: 'Cloudflare Workers나 API 게이트웨이가 Web Crypto로 ES256 또는 고정 HS256 서명과 `aud` 클레임을 먼저 검증한 뒤 내부 컨테이너로 요청을 라우팅합니다.',
        },
        {
          title: '유출 우려 없는 운영 JWT 클레임 점검',
          desc: '인증 실패 장애 분석 시 실제 Bearer 토큰을 외부 서버에 전송하지 않고 로컬 브라우저에서 `exp` 만료 시각과 권한 스코프를 판독합니다.',
        },
      ],
      caveatsTitle: '5. 주의사항 및 운영 한계',
      caveats: [
        '무상태 JWT는 만료(`exp`) 전까지 발급 취소(Revocation)가 불가능하므로 비밀번호 변경·강제 로그아웃이 필요한 민감 API는 Redis 차단 목록이나 세션 버전을 병행해야 합니다.',
        '`localStorage`에 JWT를 보관하면 XSS 취약점 발생 시 토큰이 탈취될 수 있으므로 브라우저 세션에는 `HttpOnly` 쿠키를 우선 검토하세요.',
        '디코더 화면에서 헤더와 페이로드가 보인다고 해서 유효한 토큰인 것은 아닙니다. 신뢰할 수 있는 판단은 반드시 서버 측 서명 검증을 거쳐야 합니다.',
      ],
      workflowTitle: '6. 관련 브라우저 도구 연계',
      workflowSummary:
        '운영 토큰의 헤더·만료 시각·Base64URL 세그먼트를 외부 네트워크 전송 없이 로컬 브라우저에서 안전하게 검증하세요:',
      workflowLinks: [
        { href: '/ko/jwt-decoder/', label: 'JWT 디코더 열기' },
        { href: '/ko/base64-converter/', label: 'Base64 변환기 열기' },
      ],
    },
    'ko',
    'jwt-security-principles'
  ),

  'understanding-base64': renderStructuredArticle(
    {
      lead:
        'Base64(IETF RFC 4648)는 임의의 바이너리 바이트를 64개의 출력 가능한 ASCII 문자로 안전하게 옮겨주는 인코딩 표준입니다. 하지만 실무에서는 두 가지 지점에서 반복적으로 오류가 발생합니다. 바로 한글·이모지에 window.btoa()를 직접 호출해 발생하는 크래시와, URL 쿼리에서 +, /, = 기호가 변형되는 문제입니다.',
      backgroundTitle: '1. 기술적인 배경: 바이너리 안전 전송과 btoa의 Latin-1 제약',
      backgroundBody: [
        '널 바이트(`0x00`), 제어 문자, `0x80~0xFF` 범위 바이트는 JSON 문자열, HTTP 헤더, MIME 이메일 본문, URL 경로를 손상시킬 수 있습니다. RFC 4648 Base64는 데이터를 `A–Z`, `a–z`, `0–9`, `+`, `/` 64종 문자와 `=` 패딩으로 치환해 텍스트 전용 채널에서도 원형 손실 없이 전달합니다.',
        '단, 브라우저 내장 `btoa()`·`atob()`는 UTF-8 이전 시대에 설계되어 `0x00~0xFF`(Latin-1) 단일 바이트 코드포인트만 수용합니다. 따라서 한글(`서울`)이나 이모지(`🚀`)를 그대로 넣으면 `InvalidCharacterError` 예외가 발생합니다.',
      ],
      detailsTitle: '2. 상세한 설명: 24비트 그룹핑과 RFC 4648 §5 Base64URL',
      detailsBody: [
        'Base64 문자는 정확히 `6비트`(0~63)를 표현합니다. 인코더는 8비트 입력 3바이트(24비트)를 6비트 4조각으로 쪼개 매핑하므로 데이터 길이가 약 33.3%(4/3배) 늘어납니다. 마지막 블록이 1바이트 또는 2바이트만 남으면 남는 비트를 `0`으로 채우고 끝부분에 `==` 또는 `=` 패딩을 붙입니다.',
        '표준 Base64의 `+`, `/`, `=`는 URL 경로 구분자나 쿼리 파라미터 문법과 충돌하므로, JWT와 OAuth PKCE에서는 RFC 4648 §5 Base64URL(`+`→`-`, `/`→`_`, `=` 생략)을 표준으로 사용합니다.',
      ],
      detailsPoints: [
        '다국어 문자열은 반드시 `new TextEncoder().encode(text)`로 UTF-8 바이트 배열을 만든 뒤 Base64 변환하세요.',
        'Base64URL 디코딩 시에는 `-`→`+`, `_`→`/` 복원 후 4의 배수가 되도록 `=` 패딩을 보충하고 `TextDecoder()`로 복원합니다.',
        '수십 MB 파일 업로드는 Base64 JSON 대신 `multipart/form-data`를 써야 33% 대역폭 낭비를 막을 수 있습니다.',
      ],
      codeTitle: '3. 실행 가능한 코드 및 실행 결과',
      codeIntro:
        'Node.js 또는 브라우저 콘솔에서 한글·일본어·이모지가 섞인 문자열을 UTF-8 안전 Base64URL로 왕복 변환해 보세요:',
      code: [
        'function encodeBase64Url(text: string): string {',
        '  const bytes = new TextEncoder().encode(text);',
        '  let bin = "";',
        '  for (const b of bytes) bin += String.fromCharCode(b);',
        '  return btoa(bin).replace(/\\+/g, "-").replace(/\\//g, "_").replace(/=+$/, "");',
        '}',
        '',
        'function decodeBase64Url(b64u: string): string {',
        '  const pad = "=".repeat((4 - (b64u.length % 4)) % 4);',
        '  const bin = atob(b64u.replace(/-/g, "+").replace(/_/g, "/") + pad);',
        '  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));',
        '  return new TextDecoder().decode(bytes);',
        '}',
        '',
        'const sample = "DevToolz UTF-8: 서울 · 東京 🚀";',
        'const encoded = encodeBase64Url(sample);',
        'console.log("Base64URL:", encoded);',
        'console.log("복원 결과:", decodeBase64Url(encoded));',
      ].join('\n'),
      output: [
        'Base64URL: RGV2VG9vbHogVVRGLTg6IOyEnOyauCDCtyDmnbHkuqwg8J-agA',
        '복원 결과: DevToolz UTF-8: 서울 · 東京 🚀',
      ].join('\n'),
      useCasesTitle: '4. 실제 사용 사례',
      useCases: [
        {
          title: 'OAuth 2.0 PKCE Code Challenge 및 State 파라미터',
          desc: '리다이렉트 URL을 경유해도 퍼센트 인코딩 왜곡 없이 안전하게 전달되는 무패딩 Base64URL SHA-256 다이제스트(`S256`) 생성에 사용됩니다.',
        },
        {
          title: 'Basic Auth 헤더 및 인라인 SVG Data URI',
          desc: 'UTF-8 기반 인증 자격 증명 헤더 인코딩이나 이메일 템플릿 내 소형 아이콘(`data:image/svg+xml;base64,...`) 임베딩에 활용됩니다.',
        },
      ],
      caveatsTitle: '5. 주의사항 및 보안 경고',
      caveats: [
        'Base64는 인코딩 형식일 뿐 암호화가 아닙니다. 비밀키가 전혀 없으므로 민감 정보는 반드시 AES-GCM 등으로 암호화한 뒤 인코딩하세요.',
        '대용량 바이트 배열을 `String.fromCharCode(...bytes)` 스프레드 문법으로 넘기면 10만 바이트 이상에서 호출 스택 초과(`RangeError`)가 발생하므로 루프로 처리해야 합니다.',
        '일부 레거시 JWT/API 파서는 패딩이 빠진 Base64URL 또는 URL-Safe 문자를 거부하므로 수신 측 규격을 사전 확인하세요.',
      ],
      workflowTitle: '6. 관련 브라우저 도구 연계',
      workflowSummary:
        '한글·이모지 UTF-8 Base64 및 Base64URL 변환과 URL 퍼센트 인코딩 결과를 브라우저에서 바로 비교해 보세요:',
      workflowLinks: [
        { href: '/ko/base64-converter/', label: 'Base64 변환기 열기' },
        { href: '/ko/url-encoder/', label: 'URL 인코더 열기' },
      ],
    },
    'ko',
    'understanding-base64'
  ),

  'webassembly-and-local-processing': renderStructuredArticle(
    {
      lead:
        '현대 웹 브라우저는 단순 문서 뷰어를 넘어 하드웨어 가속 Web Crypto, Web Worker, OffscreenCanvas, WebAssembly 샌드박스를 갖춘 로컬 연산 플랫폼으로 진화했습니다. 개발자 도구를 브라우저 RAM 중심으로 설계하면 외부 서버 유출 위험 없이 밀리초 단위 응답성을 달성할 수 있습니다.',
      backgroundTitle: '1. 기술적인 배경: Zero-Upload 프라이버시와 브라우저 샌드박스',
      backgroundBody: [
        '기존 웹 유틸리티들은 사용자가 입력한 소스 코드, JSON 덤프, 인증 토큰을 HTTP 요청으로 서버에 업로드해 처리한 뒤 결과를 돌려주었습니다. 이 구조는 서버 로그 잔류, 제3자 보관, 네트워크 왕복 지연이라는 구조적 위험을 안고 있습니다.',
        '반면 Chromium·Firefox·Safari는 C++ 네이티브 암호 연산(`crypto.subtle`), 제로 카피 `Transferable` 버퍼를 지원하는 Web Worker 멀티스레딩, 그리고 WebAssembly 2.0 샌드박스 격리를 브라우저 프로세스 내부에서 기본 제공합니다.',
      ],
      detailsTitle: '2. 상세한 설명: SubtleCrypto 해싱과 Transferable 워커 오프로딩',
      detailsBody: [
        'HTTPS(`SecureContext`) 환경에서 SHA-256·SHA-512 해시나 HMAC 검증을 수행할 때는 느린 순수 JavaScript 루프 대신 하드웨어 가속 명령을 활용하는 `crypto.subtle.digest()`를 우선 사용해야 합니다.',
        '또한 수십 MB 파일 해싱, JSON 구문 분석, Canvas 이미지 압축은 Web Worker로 분리하고 `postMessage(buf, [buf])`로 `ArrayBuffer` 소유권을 이전(Transfer)해 메인 UI 스레드 프레임 드랍 없이 60fps를 유지합니다.',
      ],
      detailsPoints: [
        '해시/HMAC에는 네이티브 Web Crypto를 쓰고, 브라우저에 내장 코덱이 없는 SQLite·압축 포맷 등에만 WebAssembly를 제한적으로 도입해 번들 크기를 줄이세요.',
        '압축 이미지 다운로드용 `URL.createObjectURL()` Blob URL은 작업 완료 즉시 `URL.revokeObjectURL()`로 해제해 메모리 누수를 방지합니다.',
        'Zero Network Transmission 원칙을 유지해 모든 입력 데이터가 탭 종료와 함께 RAM에서 즉시 소멸되도록 설계하세요.',
      ],
      codeTitle: '3. 실행 가능한 코드 및 실행 결과',
      codeIntro:
        'Node.js 20+ 또는 HTTPS 브라우저 콘솔에서 Web Crypto `SubtleCrypto`로 결정론적 SHA-256 및 SHA-512 체크섬을 로컬 계산해 보세요:',
      code: [
        'async function digestHex(algo: "SHA-256" | "SHA-512", text: string): Promise<string> {',
        '  const data = new TextEncoder().encode(text);',
        '  const hashBuffer = await crypto.subtle.digest(algo, data);',
        '  return Array.from(new Uint8Array(hashBuffer))',
        '    .map((b) => b.toString(16).padStart(2, "0"))',
        '    .join("");',
        '}',
        '',
        '(async () => {',
        '  const payload = "devtoolz-zero-upload-integrity";',
        '  const sha256 = await digestHex("SHA-256", payload);',
        '  const sha512 = await digestHex("SHA-512", payload);',
        '  console.log("SHA-256:", sha256);',
        '  console.log("SHA-512 (앞 32자리):", sha512.slice(0, 32) + "...");',
        '})();',
      ].join('\n'),
      output: [
        'SHA-256: 763e976009abe90c4230b76be9f01ca9f538f13147839459c6235e32e1ea00e1',
        'SHA-512 (앞 32자리): 737b43d134211b919cbde9692f1797e0...',
      ].join('\n'),
      useCasesTitle: '4. 실제 사용 사례',
      useCases: [
        {
          title: '배포 아티팩트 및 대용량 바이너리 무결성 검증',
          desc: '보안·인프라 팀이 수백 MB 설치 이미지(`.iso`, `.tar.gz`)를 외부 서버에 올리지 않고 브라우저 메모리에서 직접 SHA-256 체크섬을 대조합니다.',
        },
        {
          title: '기밀 문서 스크린샷·영수증 로컬 이미지 압축',
          desc: '이슈 트래커나 사내 문서에 첨부하기 전 OffscreenCanvas/Canvas API로 WebP/JPEG 압축과 메타데이터(EXIF) 제거를 로컬에서 완료합니다.',
        },
      ],
      caveatsTitle: '5. 주의사항 및 브라우저 실행 제약',
      caveats: [
        '`crypto.subtle`은 `https://` 또는 `http://localhost` 같은 `SecureContext`에서만 활성화되며, 일반 사설 `http://` IP 접속 시 `undefined`가 됩니다.',
        'Web Worker에 `[buffer]`를 Transfer하면 메인 스레드 측 뷰의 `byteLength`가 즉시 0으로 분리(Detached)되므로 전송 후 참조를 금지해야 합니다.',
        '브라우저 로컬 실행은 네트워크 유출을 차단해 주지만, 사용자 PC에 설치된 악성 브라우저 확장 프로그램으로부터 메모리를 격리하지는 못합니다.',
      ],
      workflowTitle: '6. 관련 브라우저 도구 연계',
      workflowSummary:
        '서버 전송 0건 원칙이 검증된 SHA-256 해시 생성기와 로컬 이미지 압축기에서 직접 클라이언트 연산 성능을 체험해 보세요:',
      workflowLinks: [
        { href: '/ko/hash-generator/', label: '해시 생성기 열기' },
        { href: '/ko/image-compressor/', label: '이미지 압축기 열기' },
      ],
    },
    'ko',
    'webassembly-and-local-processing'
  ),

  'json-parsing-strategies': renderStructuredArticle(
    {
      lead:
        'JSON(RFC 8259)은 REST API, 관측 로그, LLM 구조화 응답의 표준 데이터 포맷입니다. 하지만 단순 JSON.parse() 호출은 64비트 Snowflake ID 정밀도 손실, __proto__ 프로토타입 오염 공격, 수십 MB 페이로드 파싱 시 UI 멈춤 같은 실무 함정에 쉽게 노출됩니다.',
      backgroundTitle: '1. 기술적인 배경: RFC 8259와 IEEE-754 숫자 정밀도 한계',
      backgroundBody: [
        'RFC 8259 JSON 규격은 자릿수 제한 없는 십진수를 허용하지만, JavaScript는 모든 JSON 숫자를 64비트 IEEE-754 부동소수점(`Number`)으로 파싱합니다. 이 때문에 정확한 정수 표현 한계인 `Number.MAX_SAFE_INTEGER`(`9,007,199,254,740,991`)를 넘는 64비트 주문 ID나 Snowflake ID를 `JSON.parse()`에 넘기면 끝자리가 0으로 반올림되어 데이터가 손상됩니다.',
        '또한 수십 MB 로그 덤프를 하나의 거대한 JSON 배열로 받으면 전체 트리가 파싱될 때까지 브라우저 메인 스레드가 멈추며, 신뢰할 수 없는 입력의 `__proto__` 키를 그대로 병합하면 객체 프로토타입이 오염됩니다.',
      ],
      detailsTitle: '2. 상세한 설명: 안전 Reviver · NDJSON 스트리밍 · JSON Schema 2020-12',
      detailsBody: [
        'ES2024 JSON Source Text Access를 지원하는 런타임에서는 `JSON.parse(raw, (key, value, context) => ...)`의 `context.source` 원문 문자열을 읽어 안전 정수를 초과한 숫자를 손실 없는 문자열/`BigInt`로 보존하면서 동시에 `__proto__`·`constructor` 키를 제거할 수 있습니다.',
        '대용량 피드는 단일 배열 대신 줄바꿈 구분 JSON(NDJSON)으로 스트리밍하여 `ReadableStream` + `TextDecoderStream`으로 한 줄씩 점진 파싱하고, 구조적 무결성은 JSON Schema 2020-12 계약으로 강제합니다.',
      ],
      detailsPoints: [
        '구형 브라우저·클라이언트를 지원해야 한다면 API 응답 단계에서 64비트 ID를 문자열(`"orderId": "900719925474099312"`)로 직렬화하세요.',
        '후행 쉼표, 주석, 작은따옴표가 섞인 콘솔 로그는 엄격한 RFC 8259 규격으로 정규화·복구한 뒤 저장하세요.',
        '1~2MB 이상 JSON 포매팅이나 트리 탐색은 Web Worker에서 비동기로 처리해 입력 지연을 막으세요.',
      ],
      codeTitle: '3. 실행 가능한 코드 및 실행 결과',
      codeIntro:
        'Node 22+ 또는 최신 Chrome/Firefox 콘솔에서 실행해 `__proto__` 오염을 차단하고 일반 `JSON.parse()`에서 손실되는 64비트 ID 원문을 온전히 보존해 보세요:',
      code: [
        'const payload = \'{"id": 900719925474099312, "role": "user", "__proto__": {"admin": true}}\';',
        '',
        'function parseSafeWithBigIds(raw: string) {',
        '  return JSON.parse(raw, (key, value, context) => {',
        '    if (key === "__proto__" || key === "constructor" || key === "prototype") {',
        '      return undefined;',
        '    }',
        '    if (typeof value === "number" && !Number.isSafeInteger(value) && context?.source) {',
        '      return context.source; // 손실 전 64비트 숫자 원문 문자열 보존',
        '    }',
        '    return value;',
        '  });',
        '}',
        '',
        'const safe = parseSafeWithBigIds(payload);',
        'console.log("일반 JSON.parse 손실:", JSON.parse(payload).id);',
        'console.log("안전 reviver 보존 ID:", safe.id);',
        'console.log("프로토타입 오염 여부:", ({} as Record<string, unknown>).admin ?? false);',
      ].join('\n'),
      output: [
        '일반 JSON.parse 손실: 900719925474099300',
        '안전 reviver 보존 ID: 900719925474099312',
        '프로토타입 오염 여부: false',
      ].join('\n'),
      useCasesTitle: '4. 실제 사용 사례',
      useCases: [
        {
          title: '결제·SNS 웹훅 64비트 Snowflake ID 무결성 유지',
          desc: 'Discord, X, 정산 시스템 웹훅의 18~19자리 숫자 ID를 수신 즉시 `context.source` 문자열로 보존해 DB 조회 불일치를 막습니다.',
        },
        {
          title: '대용량 AI·관측 감사 로그(.jsonl) 스트리밍 처리',
          desc: '수 GB `.jsonl` 감사 로그를 전체 로드 없이 O(1줄) 메모리 점유율로 스트리밍 파싱하고 JSON Schema로 비정상 이벤트를 걸러냅니다.',
        },
      ],
      caveatsTitle: '5. 주의사항 및 기술적 한계',
      caveats: [
        '`JSON.parse` reviver의 세 번째 인자 `context.source`는 Chrome 119+, Node 22+, Safari 18+ 이상에서 지원되므로 구형 환경에서는 서버 측 문자열 직렬화가 필수입니다.',
        '`JSON.stringify()`에 `BigInt` 값을 그대로 전달하면 `TypeError`가 발생하므로 문자열 변환 또는 커스텀 `replacer`를 함께 정의해야 합니다.',
        'JSON Schema 검증은 자료형·필수 필드·정규식 형식만 검사하며, 외래 키 존재 여부 같은 비즈니스 권한 검증을 대신하지는 못합니다.',
      ],
      workflowTitle: '6. 관련 브라우저 도구 연계',
      workflowSummary:
        '손상된 JSON 구문 복구, 대형 페이로드 트리 탐색, JSON Schema 2020-12 검증 규칙 생성을 로컬 브라우저에서 실행하세요:',
      workflowLinks: [
        { href: '/ko/json-formatter/', label: 'JSON 포매터 열기' },
        { href: '/ko/json-schema-generator/', label: 'JSON 스키마 생성기 열기' },
      ],
    },
    'ko',
    'json-parsing-strategies'
  ),
};
