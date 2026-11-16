import React from 'react';

export const blogArticlesKo: Record<string, React.ReactNode> = {
  'why-typescript-interfaces-matter': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        최신 웹 애플리케이션을 구축할 때 데이터 구조의 무결성과 예측 가능성은 매우 중요합니다. TypeScript 인터페이스는 객체가 예상되는 형태와 일치한다는 구조화된 컴파일 타임 보장을 제공합니다. 이러한 간단한 추가 기능은 개발자가 대규모 코드베이스와 상호 작용하는 방식을 근본적으로 바꾸어 디버깅 프로세스를 런타임 'undefined' 오류에서 편집기 수준의 즉각적인 피드백으로 이동시킵니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">'Any'와 암시적 타입의 위험성</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        TypeScript 이전의 JavaScript 개발자들은 데이터의 무결성을 보장하기 위해 문서와 런타임 검사에 크게 의존했습니다. REST API나 데이터베이스 쿼리에서 JSON 페이로드를 가져올 때 데이터의 형태는 실행 전까지 기본적으로 블랙박스였습니다. 초기 TypeScript 도입에 'any'가 도입되면서 팀이 유형 검사기를 우회할 수 있는 허점이 생겼습니다. 그러나 any를 활용하면 언어의 목적 자체를 완전히 무효화합니다. 이는 구조적 불일치를 마스킹하여 프로덕션 환경에서 치명적인 "undefined의 속성을 읽을 수 없음" 등과 같은 시스템 오류로 이어집니다. 인터페이스를 통한 엄격한 타이핑은 이러한 모호성을 제거합니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">계약 주도 개발 (Contract-Driven Development)</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        TypeScript 인터페이스는 코드베이스 내에서 구속력 있는 API 계약 역할을 합니다. 백엔드가 JSON 스키마를 노출하면 프론트엔드 엔지니어는 즉시 해당 스키마를 대응하는 TypeScript 인터페이스에 매핑할 수 있습니다. DevToolz의 JSON to TS 변환기와 같은 도구는 이 프로세스를 자동화하여 API에서 반환된 원격 객체가 React 컴포넌트에서 소비되는 인터페이스와 완벽하게 일치하도록 보장합니다. API가 버전 변경을 거쳐 필드를 제거하는 경우 TypeScript 컴파일러는 해당 제거된 필드를 렌더링하려는 모든 UI 구성 요소를 즉시 감지하여 오류를 방지합니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">개발자 경험(DX) 향상과 확장성</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        TypeScript 인터페이스의 즉각적인 이점은 IntelliSense를 통한 자동 완성과 안전한 리팩토링입니다. VS Code와 같은 편집기는 인터페이스 정의를 실시간으로 구문 분석하여 중첩 속성의 오타를 작성 즉시 차단합니다. 또한 <code>extends</code> 키워드를 활용하면 기본 <code>User</code> 인터페이스를 상속해 권한을 추가한 <code>AdminUser</code> 인터페이스를 정의하는 등 계층적 도메인 모델을 깔끔하게 유지할 수 있습니다.
      </p>

      <div className="bg-slate-100 dark:bg-slate-900/50 p-6 rounded-xl border border-slate-200 dark:border-slate-800 my-8">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">실무 적용 팁: 컴파일 타임 + 런타임 검증 결합</h3>
        <p className="text-slate-700 dark:text-slate-300">
          TypeScript 인터페이스는 컴파일 시점에 소거되므로, 외부 API 응답처럼 신뢰할 수 없는 입력 경계에서는 JSON Schema 검증이나 타입 가드를 함께 사용하면 백엔드 스키마 변경으로 인한 런타임 장애를 사실상 0으로 줄일 수 있습니다.
        </p>
      </div>
    </div>
  ),
  'regex-mastery-for-developers': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        정규표현식(Regex)은 로그 파싱, 입력 검증, 대량 텍스트 치환에서 가장 강력한 선언적 도구입니다. 백슬래시와 기호가 얽혀 어렵게 느껴지지만, 메타문자와 캡처 그룹, 그리고 엔진의 탐색 원리를 이해하면 수십 줄의 문자열 처리 코드를 단 한 줄로 대체할 수 있습니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">수량자와 캡처 그룹의 올바른 사용</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        <code>*</code>(0회 이상), <code>+</code>(1회 이상), <code>?</code>(0 또는 1회)는 기본적으로 탐욕적(Greedy)으로 동작해 가능한 한 긴 문자열을 일치시키려 합니다. HTML 태그나 따옴표 내부 텍스트를 추출할 때는 <code>.*?</code>처럼 게으른(Lazy) 수량자를 사용하거나 <code>[^"]+</code> 같은 부정 문자 클래스를 쓰는 편이 훨씬 안전하고 빠릅니다.
      </p>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        또한 최신 JavaScript/TypeScript에서는 <code>(?&lt;year&gt;\d&#123;4&#125;)</code> 형태의 명명된 캡처 그룹(Named Capture Group)을 지원하므로, 매칭 결과를 인덱스 번호 대신 의미 있는 키 이름으로 구조화해 코드 가독성을 크게 높일 수 있습니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">치명적인 백트래킹(Catastrophic Backtracking) 방지</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        <code>(a+)+$</code>처럼 중첩된 수량자가 포함된 패턴은 일치하지 않는 긴 문자열을 만났을 때 엔진이 모든 경우의 수를 되돌아가며 탐색하면서 CPU를 100% 점유하는 ReDoS 취약점을 유발합니다. 실무 적용 전에는 반드시 다양한 실패 케이스 문자열로 테스트해 매칭 속도가 선형적으로 유지되는지 검증해야 합니다.
      </p>
    </div>
  ),
  'secure-password-generation': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        크리덴셜 스터핑과 GPU 기반 무차별 대입 공격이 일상화된 오늘날, 사람이 직관적으로 만든 비밀번호는 몇 초 만에 해독될 수 있습니다. 진정한 보안은 단순한 특수문자 강제가 아니라 충분한 비밀번호 길이와 암호학적으로 안전한 난수 생성(CSPRNG)에서 나옵니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">Math.random()이 보안에 치명적인 이유</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        자바스크립트의 <code>Math.random()</code>은 통계적 시뮬레이션이나 애니메이션용 유사 난수 생성기(PRNG)입니다. 내부 상태 크기와 알고리즘이 예측 가능하므로 공격자가 연속된 몇 개의 출력값만 관찰해도 이후 생성될 토큰이나 비밀번호 패턴을 역산할 수 있습니다. 따라서 인증 토큰, API 키, 임시 비밀번호 생성에 절대 사용해서는 안 됩니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">Web Crypto API와 엔트로피 비트 계산</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        브라우저 환경에서는 <code>window.crypto.getRandomValues()</code>가 운영체제의 커널 엔트로피 풀을 직접 참조해 암호학적으로 안전한 난수를 제공합니다. 비밀번호 강도는 문자 집합 크기(N)와 길이(L)에 대해 <code>L × log2(N)</code> 비트로 계산되며, 94개 출력 가능 문자를 16자리로 조합하면 약 105비트의 엔트로피를 확보해 현재의 컴퓨팅 연산으로는 현실적인 시간 내 해독이 불가능합니다.
      </p>
    </div>
  ),
  'jwt-security-principles': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        JSON Web Token(JWT)은 REST API와 마이크로서비스 간 무상태(Stateless) 인증의 사실상 표준으로 자리 잡았습니다. 하지만 토큰의 구조와 서명 검증 원리를 오해한 채 사용하면 치명적인 권한 상승이나 개인정보 노출 사고로 이어질 수 있습니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">JWT 세 영역: Header, Payload, Signature</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        JWT는 점(<code>.</code>)으로 구분된 세 개의 Base64URL 문자열로 구성됩니다. 중요한 점은 Header와 Payload가 <strong>암호화된 것이 아니라 단순히 인코딩되어 있다</strong>는 사실입니다. 누구나 디코딩해 내부 클레임(<code>sub</code>, <code>role</code>, <code>exp</code>)을 읽을 수 있으므로, 비밀번호나 주민등록번호, 내부 API 키 같은 민감 정보는 절대 Payload에 담아서는 안 됩니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">실무 보안 체크리스트: alg 검증과 만료 정책</h2>
      <ul className="list-disc pl-6 space-y-2 text-slate-700 dark:text-slate-300 mb-4">
        <li><strong>알고리즘 화이트리스트 고정:</strong> 토큰 헤더의 <code>alg: "none"</code>이나 RS256→HS256 다운그레이드 공격을 막기 위해 서버 검증 시 허용 알고리즘을 명시적으로 고정해야 합니다.</li>
        <li><strong>짧은 만료 시간(exp)과 Refresh 전략:</strong> Access Token 수명은 15분~1시간 이내로 짧게 두고 HttpOnly Secure 쿠키 기반 Refresh Token으로 회전(Rotation)시키는 구조가 안전합니다.</li>
        <li><strong>클라이언트 로컬 디버깅:</strong> 운영 토큰을 외부 서버에 업로드하는 디버거 대신 브라우저 내에서만 디코딩되는 로컬 도구를 사용해야 토큰 유출을 막을 수 있습니다.</li>
      </ul>
    </div>
  ),
  'understanding-base64': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        Base64는 임의의 바이너리 데이터를 이메일(MIME), JSON 페이로드, HTML Data URI처럼 텍스트만 안전하게 전달할 수 있는 채널을 통해 손상 없이 전송하기 위한 인코딩 규격입니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">6비트 분할과 패딩(=)의 원리</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        Base64는 원본 바이너리 3바이트(24비트)를 6비트씩 4조각으로 나눈 뒤, 각 6비트 값(0~63)을 <code>A–Z</code>, <code>a–z</code>, <code>0–9</code>, <code>+</code>, <code>/</code> 64개 ASCII 문자로 치환합니다. 입력 바이트 수가 3의 배수가 아닐 때는 부족한 자리를 <code>=</code> 패딩 문자로 채우며, 결과 문자열 길이는 원본 대비 약 33% 증가합니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">Base64URL과 암호화와의 차이점</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        표준 Base64의 <code>+</code>, <code>/</code>, <code>=</code> 기호는 URL 경로 또는 쿼리 파라미터에서 특수한 의미를 가지므로 퍼센트 인코딩 없이는 안전하게 쓸 수 없습니다. 이를 해결하기 위해 JWT와 OAuth 2.0에서는 <code>+</code>를 <code>-</code>로, <code>/</code>를 <code>_</code>로 대체하고 패딩을 생략한 <strong>Base64URL</strong>을 사용합니다. 또한 Base64는 비밀키가 없는 가역적 인코딩이므로 보안이 필요한 데이터는 반드시 AES-GCM 등 암호화 후에 인코딩해야 합니다.
      </p>
    </div>
  ),
  'webassembly-and-local-processing': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        과거 웹 브라우저는 원격 서버가 렌더링한 문서를 보여주는 얇은 클라이언트에 불과했습니다. 그러나 WebAssembly(Wasm)와 고도로 최적화된 JavaScript JIT 엔진, Web Worker 및 Web Crypto API가 보편화되면서 무거운 연산과 파일 변환을 서버 전송 없이 사용자 기기에서 직접 수행할 수 있게 되었습니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">클라이언트 로컬 처리의 3가지 핵심 가치</h2>
      <ul className="list-disc pl-6 space-y-2 text-slate-700 dark:text-slate-300 mb-4">
        <li><strong>원천적인 데이터 프라이버시:</strong> 사내 API 응답 JSON, JWT 인증 토큰, 미공개 디자인 이미지가 네트워크를 통해 외부 서버로 전송되거나 서버 로그에 남지 않습니다.</li>
        <li><strong>네트워크 지연 없는 즉각 응답:</strong> 파일 업로드·대기 시간 없이 로컬 메모리와 CPU에서 바로 연산이 끝나므로 작업 전환 속도가 압도적으로 빠릅니다.</li>
        <li><strong>인프라 확장 비용 절감:</strong> 연산 부하가 각 사용자의 브라우저로 분산되므로 동시 접속자가 늘어나도 백엔드 컴퓨팅 비용이 선형적으로 증가하지 않습니다.</li>
      </ul>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">브라우저 표준 API로 구현하는 실무 아키텍처</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        대용량 텍스트 파싱이나 비교 작업은 Web Worker로 분리해 UI 스레드 멈춤(Freeze)을 방지하고, 이미지 리사이징·포맷 변환은 브라우저 내장 HTML5 Canvas API로 처리합니다. 암호학적 해시 및 난수는 <code>window.crypto.subtle</code>과 <code>getRandomValues</code>를 사용해 네이티브 수준의 정확도와 안전성을 동시에 확보할 수 있습니다.
      </p>
    </div>
  ),
  'json-parsing-strategies': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        JSON은 웹 API와 설정 파일의 핵심 데이터 포맷이지만, 수 MB 이상의 대규모 페이로드나 LLM이 출력한 불완전한 JSON 문자열을 다룰 때는 단순한 <code>JSON.parse()</code>만으로는 성능 저하와 파싱 오류를 피하기 어렵습니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">비표준·손상된 JSON 복구와 검증</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        로그 복사나 AI 응답에서 자주 발견되는 후행 쉼표(Trailing Comma), 작은따옴표, 닫히지 않은 괄호는 RFC 8259 표준 파서에서 즉시 예외를 발생시킵니다. 실무 디버깅 단계에서는 손상된 구문을 자동 보정(Repair)해 구조를 먼저 복원한 뒤, JSON Schema 검증기로 필수 필드(<code>required</code>)와 데이터 타입을 엄격히 대조하는 전략이 효과적입니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">Web Worker를 통한 메인 스레드 보호</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        수만 줄에 달하는 JSON 트리를 메인 UI 스레드에서 동기적으로 파싱하고 포맷팅하면 스크롤과 입력이 수 초간 멈출 수 있습니다. 무거운 파싱·트리 변환 작업을 백그라운드 Web Worker로 오프로딩하고, 큰 노드는 접기/펼치기(Tree View) 가상화로 렌더링하면 쾌적한 사용자 경험을 유지할 수 있습니다.
      </p>
    </div>
  ),
  'prompt-engineering-best-practices': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        프로덕션 환경에 LLM(대규모 언어 모델)을 통합할 때는 단발성 대화형 질문이 아니라, 일관된 JSON 스키마를 반환하고 프롬프트 인젝션을 방어하는 결정론적 파이프라인 설계가 필요합니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">XML 구분자와 역할 분리</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        시스템 지침과 사용자 입력이 한 문단에 섞이면 모델이 사용자 텍스트를 명령으로 오인하는 프롬프트 인젝션이 발생할 수 있습니다. <code>&lt;instructions&gt;</code>, <code>&lt;context&gt;</code>, <code>&lt;user_input&gt;</code>처럼 XML 태그로 영역을 명확히 경계 지어 주면 지시 준수율과 안정성이 크게 향상됩니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">Few-Shot 예시와 Structured Outputs</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        복잡한 도메인 분류나 추출 작업에서는 긴 문장 설명보다 2~3개의 정제된 입출력 예시(Few-Shot)를 제시하는 편이 토큰 효율과 정확도 모두에서 유리합니다. 또한 OpenAI와 Gemini의 Structured Output 스펙에 맞춰 <code>additionalProperties: false</code>와 <code>required</code> 필드를 명시한 JSON Schema를 함께 전달하면 파싱 실패를 원천 차단할 수 있습니다.
      </p>
    </div>
  ),
  'uuid-version-differences': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        분산 시스템에서 중앙 시퀀스 서버 없이 고유 기본키(Primary Key)를 생성할 때 가장 널리 쓰이는 표준이 UUID(Universally Unique Identifier)입니다. 그러나 v1, v4, v7 중 어떤 버전을 선택하느냐에 따라 개인정보 보호와 데이터베이스 인덱스 성능이 크게 달라집니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">UUID v1 · v4 · v7 비교</h2>
      <ul className="list-disc pl-6 space-y-2 text-slate-700 dark:text-slate-300 mb-4">
        <li><strong>UUID v1:</strong> 생성 시각과 네트워크 카드 MAC 주소를 조합합니다. 생성 기기를 역추적할 수 있는 프라이버시 위험 때문에 현대 웹 서비스에서는 거의 사용하지 않습니다.</li>
        <li><strong>UUID v4:</strong> 122비트의 순수 암호학적 난수로 생성되어 예측 불가능성이 뛰어나며 보안 토큰이나 외부 노출용 ID에 적합합니다.</li>
        <li><strong>UUID v7 (RFC 9562):</strong> 앞부분 48비트에 유닉스 밀리초 타임스탬프를 배치하고 나머지를 난수로 채워, 시간순 정렬(Sortable)과 고유성을 동시에 만족합니다.</li>
      </ul>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">B-Tree 인덱스와 페이지 분할 문제</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        PostgreSQL이나 MySQL(InnoDB)의 기본 B-Tree 인덱스에 완전 무작위 값인 UUID v4를 대량 삽입하면, 새 레코드가 인덱스 페이지 중간중간에 끼어들면서 페이지 분할(Page Split)과 디스크 I/O 증가가 발생합니다. 반면 UUID v7을 기본키로 사용하면 항상 트리의 끝에 순차 삽입되므로 삽입 성능과 캐시 적중률을 크게 개선할 수 있습니다.
      </p>
    </div>
  ),
  'diff-algorithms-explained': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        Git 커밋 내역을 확인하거나 설정 파일의 변경 전후를 비교할 때 사용하는 Diff 도구는 두 텍스트 사이의 최단 편집 경로를 수학적으로 계산해 추가·삭제·유지 영역을 시각적으로 분리해 줍니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">Myers Diff 알고리즘과 최단 편집 스크립트(SES)</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        1986년 Eugene Myers가 제안한 알고리즘은 두 문자열 A(길이 N)와 B(길이 M)의 차이를 구하는 문제를 2차원 격자 그래프의 최단 경로 탐색(Shortest Edit Script)으로 치환합니다. 이는 최장 공통 부분 수열(LCS)을 구하는 것과 쌍대(Dual) 관계에 있으며, 실제 코드처럼 변경 구간이 일부분에 집중된 데이터에서 매우 빠르게 동작합니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">줄 단위 비교 vs 단어·문자 단위 비교</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        소스 코드나 JSON 설정 파일은 줄(Line) 단위로 비교해야 구조 변경을 한눈에 파악하기 쉽고, 긴 산문이나 URL·정규표현식처럼 한 줄 내부의 미세한 오타를 찾을 때는 단어(Word) 또는 문자(Character) 단위 Diff 모드가 훨씬 효과적입니다.
      </p>
    </div>
  ),
  'optimizing-web-apps': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        현대 웹 애플리케이션의 사용자 이탈률과 검색 순위는 Core Web Vitals(LCP, INP, CLS) 지표와 직결됩니다. 반응성 높은 인터페이스를 유지하려면 초기 번들 크기를 줄이고, 렌더링 비용이 큰 연산과 이미지를 체계적으로 최적화해야 합니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">라우트 기반 코드 스플리팅과 렌더링 최적화</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        모든 도구 페이지와 무거운 서드파티 라이브러리를 초기 진입 번들에 포함하면 다운로드 및 파싱 시간이 급증합니다. <code>React.lazy</code>와 동적 <code>import()</code>로 페이지별 청크를 분리하고, 대용량 JSON 뷰어나 문법 하이라이터처럼 비용이 높은 계산은 메모이제이션과 조건부 렌더링으로 INP(Interaction to Next Paint) 지연을 막아야 합니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">이미지 압축과 레이아웃 안정성(CLS)</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        웹 페이지 용량의 상당 부분을 차지하는 이미지는 WebP/JPEG 압축 품질을 75~85% 수준으로 조절해 용량을 절반 이하로 낮추고, 컨테이너에 명시적 크기 또는 최소 높이를 지정해 지연 로딩 중 화면이 출렁이는 레이아웃 이동(CLS)을 방지해야 합니다.
      </p>
    </div>
  ),
  'regex-performance-backtracking': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        정규표현식 서비스 거부(ReDoS) 취약점은 단 몇십 바이트의 악의적인 입력 문자열만으로 Node.js 이벤트 루프나 브라우저 메인 스레드를 수 분 이상 마비시킬 수 있는 대표적인 보안·성능 이슈입니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">NFA 엔진에서 백트래킹이 폭발하는 구조</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        JavaScript와 Python 등 대부분의 범용 정규식 엔진은 NFA(비결정적 유한 오토마타) 방식을 사용합니다. <code>^([a-zA-Z0-9]+)+$</code>처럼 반복 수량자 안에 또 다른 반복 수량자가 있거나, 선택지(<code>(a|ab)*</code>)가 서로 겹칠 때 매칭에 실패하면 엔진은 길이가 늘어날 때마다 <code>2^n</code>에 비례하는 조합을 모두 시도합니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">안전한 정규표현식 리팩토링 원칙</h2>
      <ul className="list-disc pl-6 space-y-2 text-slate-700 dark:text-slate-300 mb-4">
        <li><strong>중첩 수량자 제거:</strong> <code>([a-z]+)+</code> 대신 단일 수량자 <code>[a-z]+</code>로 단순화합니다.</li>
        <li><strong>상호 배타적 경계 사용:</strong> <code>.*</code> 대신 구분자를 제외한 부정 문자 클래스(예: <code>[^,]*</code>)를 사용해 모호성을 없앱니다.</li>
        <li><strong>입력 길이 사전 제한:</strong> 사용자 입력을 정규식에 전달하기 전에 최대 문자열 길이를 먼저 검증합니다.</li>
      </ul>
    </div>
  ),
  'understanding-unix-epoch': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        Unix 타임스탬프(Epoch Time)는 1970년 1월 1일 00:00:00 UTC 이후 경과한 시간을 단일 정수로 표현하는 방식입니다. 시간대(Timezone)와 서머타임의 복잡성 없이 전 세계 분산 서버 간 시각을 일관되게 동기화할 수 있어 DB, 로그, JWT 클레임 등에 널리 쓰입니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">초(10자리)와 밀리초(13자리) 혼동 주의</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        POSIX 표준 및 JWT <code>exp</code>·<code>iat</code> 클레임은 <strong>초(Seconds, 10자리)</strong> 단위를 사용하는 반면, JavaScript의 <code>Date.now()</code>나 Java의 <code>System.currentTimeMillis()</code>는 <strong>밀리초(Milliseconds, 13자리)</strong>를 반환합니다. 단위를 잘못 변환하면 1970년 1월 날짜나 서기 5만 년대 미래 날짜가 출력되는 버그로 이어지므로 자릿수 확인이 필수입니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2038년 문제(Year 2038 Problem)와 64비트 전환</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        부호 있는 32비트 정수(<code>int32</code>)가 표현할 수 있는 최댓값 <code>2,147,483,647</code>은 UTC 기준 <strong>2038년 1월 19일 03:14:07</strong>에 도달합니다. 이후 1초가 지나면 정수 오버플로우로 음수(-1901년)로 돌아가므로, 장기 만료일이나 금융·의료 데이터를 다루는 시스템은 반드시 64비트 정수(<code>BIGINT</code>) 및 64비트 <code>time_t</code> 환경으로 전환해야 합니다.
      </p>
    </div>
  ),
  'the-math-behind-qr-codes': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        QR 코드(Quick Response Code)는 일부분이 찢어지거나 로고 이미지로 가려져도 스마트폰 카메라가 순식간에 원문 데이터를 복원해 냅니다. 이 강력한 내구성의 비결은 기하학적 정렬 패턴과 리드-솔로몬(Reed-Solomon) 오류 정정 부호에 있습니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">파인더 패턴과 4단계 오류 정정 등급</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        QR 코드 세 모서리의 큰 정사각형(파인더 패턴)은 스캐너가 어느 각도에서 촬영하더라도 방향과 비율을 즉시 판별하도록 돕습니다. 데이터 영역에는 손상 허용 수준에 따라 <strong>L(7%), M(15%), Q(25%), H(30%)</strong> 네 가지 오류 정정 등급이 적용됩니다. 중앙에 브랜드 로고를 삽입할 때는 최대 30% 손실까지 복구 가능한 H 등급을 선택하는 것이 안전합니다.
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">갈루아 필드와 리드-솔로몬 부호의 역할</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        QR 코드 인코더는 원본 데이터 비트열 뒤에 갈루아 유한체 <code>GF(2^8)</code> 다항식 나눗셈으로 계산한 오류 정정 코드워드(ECC)를 덧붙입니다. 일부 모듈이 오염되어 인식되지 않더라도 스캐너는 남은 데이터와 ECC 다항식의 연립 방정식을 풀어 손실된 바이트를 수학적으로 정확하게 복원합니다.
      </p>
    </div>
  ),
};
