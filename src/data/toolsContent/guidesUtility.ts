import { SupportedLang, ToolTechnicalGuide } from './types';

export const utilityToolGuides: Record<string, Record<SupportedLang, ToolTechnicalGuide>> = {
  'diff-checker': {
    en: {
      principles: {
        title: 'Shortest Edit Script (Myers Diff) & Granularity Modes',
        body: 'The checker computes the minimal insertion and deletion sequence between Original and Modified inputs using react-diff-viewer-continued across Line, Word, and Character granularities in Split or Unified layouts.',
        points: [
          'Line mode isolates structural file edits cleanly across multi-hundred-line configs.',
          'Word and Character modes pinpoint single-character typos, changed numbers, or punctuation tweaks.'
        ]
      },
      errorAnalysis: {
        title: 'Noisy Diffs from Unformatted JSON, Key Order & Line Endings',
        body: 'When every line marks red/green despite tiny edits, hidden formatting noise—CRLF vs LF line endings, 2-space vs 4-space indentation, or shuffled JSON keys—is masking the real semantic diff.',
        points: [
          'Format and key-sort JSON payloads first before pasting into Diff Checker.',
          'Check trailing spaces or tab-to-space conversions when whole YAML/Python blocks highlight.'
        ]
      },
      productionCases: {
        title: 'Comparing .env Staging vs Prod, API Regression & Policy Audits',
        body: 'DevOps engineers verify Kubernetes YAML and .env drifts before deploys, QA engineers contrast pre/post-release API responses, and writers compare Markdown documentation revisions.',
        points: [
          'Use Swap Left/Right when you pasted baseline and updated files backwards.',
          'Switch from Split to Unified inline view on narrow laptop viewports for focused scanning.'
        ]
      },
      comparison: {
        title: 'Noisy Unnormalized Payload Diff vs. Pre-Sorted Semantic Diff',
        invalidLabel: 'Noisy (different indentation & key ordering creates false diffs)',
        invalidCode: `Left:  {"id":1,"role":"admin","name":"Kim"}
Right: {
    "name": "Kim",
    "id": 1,
    "role": "owner"
}`,
        validLabel: 'Clean Diff (normalize indentation & sort keys first)',
        validCode: `  {
    "id": 1,
    "name": "Kim",
-   "role": "admin"
+   "role": "owner"
  }`,
        explanation: 'Normalizing formatting and sorting keys eliminates spurious whole-block highlights so the single genuine change ("admin" -> "owner") stands out immediately.'
      },
      performance: {
        title: 'Browser Diff Computation & Large Text Rendering',
        body: 'Diff tokens render interactively inside browser memory. Word and Char diffs allocate more DOM spans per line than Line mode—switch to Line mode when comparing logs exceeding a few thousand lines.',
        points: [
          'Split view doubles DOM nodes compared to Unified view on massive text blocks.',
          'Zero network latency: megabyte configs compare cleanly without upload delays.'
        ]
      },
      security: {
        title: 'Comparing Private .env Secrets & Proprietary Code Locally',
        body: 'Production .env files, TLS configs, and proprietary patches never leave your browser tab during comparison. No diff snapshot is logged or stored remotely.',
        points: [
          'Close or clear the editor after comparing live database connection strings or API secrets.',
          'Verify git patches locally before committing to shared repositories.'
        ]
      },
      devEnvironment: {
        title: 'Pairing with Git diff, jq -S & JSON Formatter',
        body: 'For API payload audits, run JSON Formatter (Format + Sort Keys) on both responses, or jq -S . in shell, then paste into Diff Checker with Word granularity enabled.',
        points: [
          'CLI equivalent for semantic JSON diff: diff -u <(jq -S . a.json) <(jq -S . b.json)',
          'Use Unified mode to copy clean line-by-line review context for pull requests.'
        ]
      },
      limitations: {
        title: 'AST-Unaware Text Comparison & Binary Files',
        body: 'Text diffing compares raw strings rather than parsed AST nodes—reordered JSON keys or moved code blocks appear as delete+insert pairs rather than semantic moves, and binary files cannot be diffed.',
        points: [
          'Always normalize code formatting (Prettier/JSON Formatter) before running strict text diffs.',
          'Extremely large single-line minified bundles (>100 KB on one line) wrap poorly in Split view; format them first.'
        ]
      }
    },
    ko: {
      principles: {
        title: '최단 편집 스크립트(Diff)와 줄·단어·글자 비교 모드',
        body: '원본과 수정본 사이의 최소 삽입·삭제 경로를 계산해 분할(Split) 또는 통합(Unified) 뷰로 시각화합니다. 줄 단위, 단어 단위, 글자 단위 비교 메서드를 상황에 맞게 전환할 수 있습니다.',
        points: [
          '줄 단위 비교는 수백 줄 설정 파일의 구조적 변경을 깔끔하게 요약합니다.',
          '단어·글자 단위 비교는 숫자 한 자리, 따옴표, 변수명 오타까지 정밀하게 짚어냅니다.'
        ]
      },
      errorAnalysis: {
        title: '전체 줄이 빨갛고 초록색으로 물드는 가짜 차이(Noise) 원인',
        body: '실제 값은 한 곳만 바뀌었는데 전체가 달라 보인다면 JSON 키 순서 뒤섞임, 들여쓰기(2칸 vs 4칸), 혹은 Windows(CRLF)와 Unix(LF) 줄바꿈 문자 차이 때문입니다.',
        points: [
          'API JSON 비교 전 JSON 포매터에서 들여쓰기와 키 정렬(Sort Keys)을 먼저 맞추세요.',
          'YAML이나 Python 파일은 탭(Tab)과 스페이스 혼용 여부를 우선 점검해야 합니다.'
        ]
      },
      productionCases: {
        title: '.env 환경변수 점검, API 회귀 테스트, 약관 개정 대조',
        body: '배포 전 스테이징·운영 .env 누락 키 검출, 신규 배포 전후 API 응답 JSON 대조, 마크다운 문서 및 이용약관 개정 내역 검수에 폭넓게 활용됩니다.',
        points: [
          '원본과 수정본을 반대로 붙여넣었다면 "좌우 반전(Swap)" 버튼으로 즉시 교정할 수 있습니다.',
          '화면 폭이 좁은 환경에서는 Split 대신 Unified 통합 뷰가 가독성이 좋습니다.'
        ]
      },
      comparison: {
        title: '정렬되지 않은 노이즈 Diff와 정규화된 의미 Diff 비교',
        invalidLabel: '노이즈 발생 (들여쓰기 및 키 순서 불일치)',
        invalidCode: `Left:  {"id":1,"role":"admin","name":"Kim"}
Right: {
    "name": "Kim",
    "id": 1,
    "role": "owner"
}`,
        validLabel: '정규화 후 깔끔한 의미적 Diff',
        validCode: `  {
    "id": 1,
    "name": "Kim",
-   "role": "admin"
+   "role": "owner"
  }`,
        explanation: '포맷팅과 키 순서를 먼저 맞추면 불필요한 줄바꿈 노이즈가 사라지고 실제 바뀐 "admin" -> "owner" 한 줄만 선명하게 부각됩니다.'
      },
      performance: {
        title: '대용량 비교 시 비교 모드별 DOM 부하 관리',
        body: '수천 줄 이상을 비교할 때 글자/단어 단위는 하이라이트 스팬을 많이 생성하므로, 대용량 로그는 줄(Line) 단위 + 통합(Unified) 뷰로 전환하면 훨씬 쾌적합니다.',
        points: [
          'Split 뷰는 좌우 양측 라인을 동시에 그리므로 Unified 뷰 대비 DOM 노드가 2배입니다.',
          '모든 연산이 브라우저 로컬 메모리에서 실행되어 업로드 대기 시간이 없습니다.'
        ]
      },
      security: {
        title: '사내 .env 비밀키 및 비공개 소스코드 로컬 비교',
        body: '운영 DB 접속 정보, API 시크릿이 담긴 .env 파일이나 비공개 사내 코드를 비교해도 외부 서버로 일체 전송되거나 저장되지 않습니다.',
        points: [
          '민감한 .env 대조 작업을 마친 뒤에는 Clear 버튼으로 입력 내용을 비우세요.',
          '커밋 전 Git 패치 검토나 보안 설정 변경 검증에 안심하고 사용할 수 있습니다.'
        ]
      },
      devEnvironment: {
        title: 'Git diff, jq -S, JSON 포매터 연계 팁',
        body: 'API 응답 회귀 검증 시 두 JSON을 JSON 포매터(정렬 + 키 정렬)로 먼저 정돈하거나 셸에서 jq -S로 정규화한 뒤 Diff 체커에 붙여넣으면 완벽합니다.',
        points: [
          '터미널 JSON 비교 팁: diff -u <(jq -S . a.json) <(jq -S . b.json)',
          '단어 단위 비교 결과를 캡처해 PR 리뷰나 장애 보고서에 첨부하면 설득력이 높아집니다.'
        ]
      },
      limitations: {
        title: '문자열 기반 비교의 한계 및 한 줄 압축 파일 주의',
        body: '구문 트리(AST) 기반 비교가 아니므로 블록 위치 이동이나 JSON 키 순서 변경은 삭제+추가가 짝으로 표시됩니다. 바이너리 파일 비교도 지원하지 않습니다.',
        points: [
          '100KB가 넘는 한 줄 압축(Minified) JS/JSON은 비교 전에 반드시 줄바꿈 포맷팅을 먼저 수행하세요.',
          '다크/라이트 테마 전환에 맞춰 Diff 뷰어 색상이 자동 연동됩니다.'
        ]
      }
    },
    ja: {
      principles: {
        title: '最短編集スクリプト（Diff）と比較粒度の使い分け',
        body: '元テキストと変更後テキストの最小の追加・削除手順を算出し、左右分割（Split）または統合（Unified）形式で描画します。行・単語・文字単位の比較方法を切り替えられます。',
        points: [
          '行単位は数百行の設定ファイルやソースコードの構造把握に適しています。',
          '単語・文字単位は数値1桁の違いやスペルミスをピンポイントで検出します。'
        ]
      },
      errorAnalysis: {
        title: '全体が差分扱いになるノイズ原因と対策',
        body: '実態は1箇所の変更なのに全行が赤緑で染まる場合、JSONのキー順違い、インデント幅（2 vs 4空白）、改行コード（CRLF vs LF）の不統一が原因です。',
        points: [
          'JSON比較の前にJSONフォーマッターで整形とキー順ソート（Sort Keys）を揃えてください。',
          'YAMLやPythonではタブとスペースの混在がないか事前確認が有効です。'
        ]
      },
      productionCases: {
        title: '.env環境差異・API互換性検証・ドキュメント改訂確認',
        body: 'デプロイ前の.envキー漏れ検出、リリース前後のAPIレスポンス比較、利用規約やREADME改訂箇所のレビューに活用できます。',
        points: [
          '左右を逆に貼ってしまった場合は「入替（Swap）」ボタンで瞬時に修正できます。',
          '画面幅が狭い環境ではSplitよりUnified表示が読みやすくなります。'
        ]
      },
      comparison: {
        title: '整形前ノイズ差分とキー統一後の純粋な差分の比較',
        invalidLabel: 'ノイズ多い比較（インデント・キー順が不一致）',
        invalidCode: `Left:  {"id":1,"role":"admin","name":"Kim"}
Right: {
    "name": "Kim",
    "id": 1,
    "role": "owner"
}`,
        validLabel: '正規化後のクリーンな差分',
        validCode: `  {
    "id": 1,
    "name": "Kim",
-   "role": "admin"
+   "role": "owner"
  }`,
        explanation: 'インデントとキー順を統一することで無関係な行のハイライトが消え、本質的な変更点（"admin" -> "owner"）だけが明確になります。'
      },
      performance: {
        title: '大容量テキスト比較時の表示負荷対策',
        body: '数千行を超える比較で文字・単語単位を使うとスパン要素が膨大になります。長大なログでは「行単位＋統合（Unified）ビュー」へ切り替えると軽快に動作します。',
        points: [
          'Split表示はUnified表示の約2倍のDOM要素を描画します。',
          'すべてローカルメモリ内で比較するためサーバー送信待ちがありません。'
        ]
      },
      security: {
        title: '機密.envや社内コードの安全なローカル比較',
        body: '本番の環境変数ファイルやプロプライエタリなソースコードを入力しても、外部サーバーへの送信・保存は一切行われません。',
        points: [
          'DBパスワード等の機密比較を終えた後は「Clear」で入力欄をクリアしてください。',
          'PR提出前の設定レビューやセキュリティパッチ確認に安全に使えます。'
        ]
      },
      devEnvironment: {
        title: 'Git diff・jq -S・JSONフォーマッター連携',
        body: 'APIペイロード比較では事前に両方のJSONをフォーマッター（整形＋キーソート）またはjq -S .で正規化してから比較すると精度が上がります。',
        points: [
          'CLI例: diff -u <(jq -S . a.json) <(jq -S . b.json)',
          '単語単位の強調結果を参考にコードレビューの指摘箇所を素早く共有できます。'
        ]
      },
      limitations: {
        title: 'テキストベース比較の制約と1行圧縮ファイルの扱い',
        body: 'AST（構文木）比較ではないため、関数やJSONキーの位置移動は「削除＋追加」として表示されます。またバイナリファイルの比較には非対応です。',
        points: [
          '100KB超の1行Minifyファイルは比較前に必ず整形（改行付与）を行ってください。',
          'ライト／ダークテーマ設定に連動してビューア配色が自動調整されます。'
        ]
      }
    }
  },
  'regex-tester': {
    en: {
      principles: {
        title: 'JavaScript RegExp Engine (ECMAScript NFA) & Flags',
        body: 'Patterns execute directly via the browser ECMAScript RegExp engine with configurable flags (g global, i case-insensitive, m multiline ^/$, s dotAll). Capturing groups (abc) extract indexed submatches alongside full match offsets.',
        points: [
          'Non-capturing (?:abc) groups group expressions without allocating capture slots.',
          'Built-in presets (Email, URL, IPv4, Strong Password, HTML Tag) and cheatsheet accelerate drafting.'
        ]
      },
      errorAnalysis: {
        title: 'SyntaxError, Greedy Over-Matching & Sticky g-Flag Pitfalls',
        body: 'Unescaped metacharacters (., +, ?, /, [), greedy .* spanning across multiple tags, and stateful lastIndex bugs when reusing /g regexes in JS code cause the vast majority of production regex defects.',
        points: [
          'Use lazy quantifiers (.*? or [^"]+?) instead of greedy .* when matching delimited strings.',
          'In JavaScript, calling .test() twice on a /g RegExp advances lastIndex and unpredictably skips matches.'
        ]
      },
      productionCases: {
        title: 'Log Extraction, Input Validation & Lookaround Parsing',
        body: 'Test structured log extractors, capture query tokens from Nginx access logs, validate password rules with positive lookaheads (?=...), and verify match indices before pasting patterns into source code.',
        points: [
          'Verify both positive matches AND non-matching negative edge cases in the test string box.',
          'Inspect indexed capture groups ($1, $2) separately from the highlighted full match.'
        ]
      },
      comparison: {
        title: 'ReDoS / Greedy Over-Match vs. Anchored Linear-Time Pattern',
        invalidLabel: 'Dangerous (nested quantifier ReDoS + greedy .* tag match)',
        invalidCode: `// Nested quantifier freezes NFA engine on non-matching input:
const badEmail = /^([a-zA-Z0-9]+)+@example\\.com$/;
// Greedy match swallows from first " to last " on the line:
const badQuote = /".*"/g;`,
        validLabel: 'Safe Bounded & Lazy Pattern',
        validCode: `// Linear character class without nested quantifier:
const safeEmail = /^[a-zA-Z0-9._%+-]+@example\\.com$/;
// Negated class matches each quoted token cleanly:
const safeQuote = /"[^"]*"/g;`,
        explanation: 'Replacing nested quantifiers (a+)+ prevents exponential backtracking (ReDoS), while negated classes [^"]* prevent greedy delimiters from spanning multiple tokens.'
      },
      performance: {
        title: 'Avoiding Catastrophic Backtracking (ReDoS)',
        body: 'Backtracking NFA engines evaluate exponential paths when nested quantifiers like (a+)+ fail to match at the end of a long string. Keeping patterns unambiguous and using negated classes [^...] keeps browser UI instant.',
        points: [
          'Prefer explicit character exclusions ([^,]+) over wildcards (.*?) wherever delimiters exist.',
          'Compile fixed regex constants outside tight loops in Node.js and browser renderers.'
        ]
      },
      security: {
        title: 'Preventing ReDoS DoS Vectors in Server Validation',
        body: 'Running unvetted user-facing regexes on Node.js event loops can freeze single-threaded servers for seconds on crafted payloads. Test suspicious edge inputs locally here before deploying.',
        points: [
          'Test long non-matching strings (e.g. aaaaaaaaaaaaaaaaaaaa!) to spot exponential slowdown immediately.',
          'Never parse nested HTML or recursive JSON with regular expressions—use proper DOM/JSON parsers.'
        ]
      },
      devEnvironment: {
        title: 'JS/TS Literal vs. new RegExp() Escaping Rules',
        body: 'When porting a pattern from Regex Tester into new RegExp("...") strings, remember to double-escape backslashes (\\\\d, \\\\b), whereas literal /\\d+/g syntax uses single backslashes.',
        points: [
          'Prefer String.prototype.matchAll() with /g flag in modern JS to cleanly read all capture groups.',
          'Named capture groups (?<year>\\d{4}) improve maintainability across large validation modules.'
        ]
      },
      limitations: {
        title: 'PCRE vs. ECMAScript Dialect Differences',
        body: 'Patterns run inside browser JavaScript (ECMAScript RegExp). PCRE/Python-only constructs such as possessive quantifiers (*+), atomic groups ((?>...)), or inline (?i) modifiers are invalid in JS RegExp.',
        points: [
          'PCRE subroutines/recursion (?R) are unsupported by JavaScript RegExp.',
          'Unicode property escapes (\\p{Script=Hangul}) require enabling the u flag in JS code.'
        ]
      }
    },
    ko: {
      principles: {
        title: 'ECMAScript NFA 정규식 엔진과 플래그(g, i, m, s)',
        body: '브라우저 내장 JavaScript RegExp 엔진으로 패턴을 실시간 평가합니다. g(전체 탐색), i(대소문자 무시), m(다중 행 ^/$), s(dotAll) 플래그와 캡처 그룹 추출, 이메일·URL·IPv4 프리셋을 지원합니다.',
        points: [
          '비캡처 그룹 (?:abc)를 쓰면 그룹 묶음만 수행하고 캡처 인덱스를 낭비하지 않습니다.',
          '하단 치트시트로 문자 클래스, 앵커, 전후방 탐색(Lookahead/Lookbehind) 문법을 바로 참조할 수 있습니다.'
        ]
      },
      errorAnalysis: {
        title: '이스케이프 누락, 탐욕적 매칭, g 플래그 lastIndex 버그',
        body: '마침표(.)나 괄호를 이스케이프하지 않아 의도치 않은 문자가 잡히거나, 탐욕적 .*가 줄 전체를 삼켜버리는 오류가 잦습니다. JS에서 /g 정규식에 .test()를 반복 호출하면 lastIndex 상태가 남아 교대로 실패하는 함정도 있습니다.',
        points: [
          '구분자 사이의 값을 뽑을 때는 .* 대신 게으른 수량자 .*? 또는 부정 문자 클래스 [^"]+ 를 쓰세요.',
          '실무 JS 검증 함수에서 단순히 true/false만 확인할 때는 g 플래그를 빼야 안전합니다.'
        ]
      },
      productionCases: {
        title: '서버 로그 파싱, 입력값 검증, 전방 탐색(Lookahead)',
        body: 'Nginx·애플리케이션 로그에서 IP·상태코드를 추출하거나, 비밀번호 복잡도 규칙((?=.*[A-Z])(?=.*\\d)...)을 점검하고, 실제 배포 전 정상/비정상 케이스를 한 번에 대조합니다.',
        points: [
          '정상 통과 케이스뿐 아니라 실패해야 하는 경계 문자열도 테스트 본문에 함께 넣어 검증하세요.',
          '매칭된 전체 문자열 아래에서 개별 캡처 그룹($1, $2...) 결과를 분리해 확인할 수 있습니다.'
        ]
      },
      comparison: {
        title: 'ReDoS 유발 중첩 수량자 vs 선형 시간 안전 패턴 비교',
        invalidLabel: '위험 패턴 (중첩 수량자 ReDoS + 탐욕적 .* 과매칭)',
        invalidCode: `// 실패 입력 시 백트래킹 폭증으로 CPU 멈춤:
const badEmail = /^([a-zA-Z0-9]+)+@example\\.com$/;
// 첫 따옴표부터 마지막 따옴표까지 통째로 삼킴:
const badQuote = /".*"/g;`,
        validLabel: '안전한 선형 경계 패턴',
        validCode: `// 중첩 수량자를 제거한 단일 문자 클래스:
const safeEmail = /^[a-zA-Z0-9._%+-]+@example\\.com$/;
// 구분자 제외 클래스로 토큰별 정확 매칭:
const safeQuote = /"[^"]*"/g;`,
        explanation: '(a+)+ 같은 중첩 수량자를 제거하면 ReDoS 무한 지연이 사라지고, [^"]* 패턴은 각 따옴표 쌍을 독립적으로 정확히 분리합니다.'
      },
      performance: {
        title: '파국적 백트래킹(Catastrophic Backtracking) 예방',
        body: 'NFA 엔진은 중첩된 반복 수량자가 매칭 끝에 실패할 때 가능한 모든 경로를 지수적으로 재시도합니다. 모호한 와일드카드 대신 배타적 문자 집합을 사용하면 O(n)에 가깝게 동작합니다.',
        points: [
          '경계가 명확한 데이터에서는 .*?보다 [^구분자]+ 형태가 훨씬 빠르고 예측 가능합니다.',
          '반복문 안에서 new RegExp()를 매번 컴파일하지 말고 모듈 상단에 상수로 캐시하세요.'
        ]
      },
      security: {
        title: 'Node.js 서버 ReDoS(정규식 서비스 거부) 방어',
        body: '단일 스레드 Node.js 백엔드에 취약한 정규식을 배포하면 악의적인 긴 실패 문자열 하나로 이벤트 루프가 마비될 수 있습니다. 배포 전 로컬에서 긴 비매칭 입력을 테스트해 보세요.',
        points: [
          '끝부분만 일부러 틀리게 만든 긴 문자열(예: aaaaaaaaaaaaa!)로 지연 여부를 사전 점검하세요.',
          '중첩 HTML 태그나 JSON 파싱을 정규식으로 처리하지 말고 전용 파서를 사용하세요.'
        ]
      },
      devEnvironment: {
        title: '리터럴(/.../) vs new RegExp("...") 이스케이프 차이',
        body: '테스트한 패턴을 JS 문자열 기반 new RegExp("...")로 옮길 때는 역슬래시를 한 번 더 써야(\\\\d, \\\\s) 유효하며, 슬래시 리터럴(/\\d+/)은 그대로 복사하면 됩니다.',
        points: [
          '여러 매칭과 캡처 그룹을 순회할 때는 while(exec) 대신 matchAll()을 쓰는 것이 깔끔합니다.',
          '이름 있는 캡처 그룹(?<year>\\d{4})을 쓰면 유지보수성이 크게 높아집니다.'
        ]
      },
      limitations: {
        title: 'PCRE/Python 방언과 ECMAScript 정규식 차이',
        body: '본 도구는 브라우저 JavaScript(ECMAScript) 규격을 따릅니다. 따라서 PCRE·Java 전용인 소유 수량자(*+), 원자적 그룹((?>...)), 인라인 플래그((?i)) 문법은 지원되지 않습니다.',
        points: [
          '재귀 패턴(?R) 등 PCRE 확장 문법은 JS 환경에서 SyntaxError를 일으킵니다.',
          '유니코드 속성(\\p{Script=Hangul})을 코드에서 쓰려면 u 플래그를 함께 선언해야 합니다.'
        ]
      }
    },
    ja: {
      principles: {
        title: 'ECMAScript NFA正規表現エンジンとフラグ挙動',
        body: 'ブラウザ内蔵のJavaScript RegExpエンジンで即座に評価します。g（全体）・i（大小無視）・m（複数行^/$）・s（dotAll）フラグ切替、キャプチャグループ展開、よく使うプリセットを備えています。',
        points: [
          '非キャプチャグループ (?:abc) を使うと余分なメモリやグループ番号消費を避けられます。',
          'チートシートで文字クラス・アンカー・先読み/後読み構文をすぐ確認できます。'
        ]
      },
      errorAnalysis: {
        title: 'SyntaxError・貪欲マッチ・gフラグlastIndexの罠',
        body: 'メタ文字のエスケープ漏れ、境界を跨いでマッチする貪欲な.*、そしてJSで/g付きRegExpに.test()を連続呼び出しした際のlastIndex状態ズレが多発するバグです。',
        points: [
          '区切り文字間を抽出する際は.*ではなく最短一致.*?や否定文字クラス[^"]+を使ってください。',
          'JSの真偽チェック関数ではgフラグを外さないと2回目以降で誤判定が起きます。'
        ]
      },
      productionCases: {
        title: 'ログ抽出・入力バリデーション・先読み検証',
        body: 'アクセスログからのIP/ステータス切り出し、(?=.*[A-Z])等のパスワード複雑度検証、正常・異常テストケースの一括検証に役立ちます。',
        points: [
          'マッチすべき文字列だけでなく、弾くべき不正入力もテスト欄へ混ぜて確認してください。',
          '全体一致とは別にキャプチャグループ（$1, $2...）を一覧で確認できます。'
        ]
      },
      comparison: {
        title: 'ReDoSを招く入れ子量指定子と安全な線形パターン',
        invalidLabel: '危険（入れ子量指定子ReDoS ＋ 貪欲な.*）',
        invalidCode: `// 不一致入力でバックトラック爆発しCPUが停止する恐れ:
const badEmail = /^([a-zA-Z0-9]+)+@example\\.com$/;
// 最初の"から最後の"まで一括で呑み込む:
const badQuote = /".*"/g;`,
        validLabel: '安全な境界付き線形パターン',
        validCode: `// 入れ子を排除した単一文字クラス:
const safeEmail = /^[a-zA-Z0-9._%+-]+@example\\.com$/;
// 否定文字クラスで各引用符トークンを正確に分離:
const safeQuote = /"[^"]*"/g;`,
        explanation: '(a+)+のような入れ子量指定子を排除することで破滅的バックトラッキングを防ぎ、[^"]*により各引用トークンを正確に切り出せます。'
      },
      performance: {
        title: '破滅的バックトラッキング（ReDoS）の回避',
        body: 'NFAエンジンは重複可能な量指定子が末尾で失敗すると指数関数的に経路を探索します。明示的な否定文字クラス[^...]を活用することで線形時間に近い性能を維持できます。',
        points: [
          '境界が明確な場合は.*?よりも[^区切り]+の方が高速で安全です。',
          'ループ内でnew RegExp()を毎回生成せず、外側に定数として保持してください。'
        ]
      },
      security: {
        title: 'シングルスレッドサーバーのReDoS対策',
        body: 'Node.jsなどのAPIに脆弱な正規表現を組み込むと、意図的な長い不一致入力1つでイベントループ全体が停止します。本番投入前に長文の不一致テストをローカルで行ってください。',
        points: [
          '末尾だけ条件を満たさない長いテスト文（例: aaaaaaaaaaaaa!）で遅延有無を検証しましょう。',
          'ネストしたHTMLやJSONの解析に正規表現を使わず専用パーサーを使ってください。'
        ]
      },
      devEnvironment: {
        title: 'リテラル（/.../）とnew RegExp("...")のエスケープ差',
        body: '検証済みパターンをnew RegExp("...")の文字列引数へ移す場合はバックスラッシュを二重（\\\\d）にする必要があります。スラッシュリテラルならそのまま記述できます。',
        points: [
          '全マッチとグループを走査する際はmatchAll()とgフラグの組み合わせが簡潔です。',
          '名前付きキャプチャ (?<year>\\d{4}) を使うとコードの可読性が向上します。'
        ]
      },
      limitations: {
        title: 'PCRE/Python方言とECMAScript仕様の違い',
        body: 'ブラウザ上のJavaScript（ECMAScript）正規表現で動作します。PCRE独自の所有量指定子（*+）、アトミックグループ（(?>...)）、インラインフラグ（(?i)）は非対応です。',
        points: [
          '再帰パターン（?R）などの拡張構文はJS RegExpではSyntaxErrorになります。',
          'Unicodeプロパティ（\\p{Script=Hiragana}等）を使うコードではuフラグが必要です。'
        ]
      }
    }
  },
  'unix-timestamp': {
    en: {
      principles: {
        title: 'POSIX Epoch Time: Seconds vs. Milliseconds & UTC Basis',
        body: 'Unix time counts elapsed seconds since 1970-01-01T00:00:00Z (excluding leap seconds). Modern APIs mix 10-digit seconds (Unix/JWT) and 13-digit milliseconds (JavaScript Date.now()/JVM), plus batch conversion across lists.',
        points: [
          'Supports live epoch ticker, single bidirectional conversion, and multi-line Batch conversion.',
          'Always represents a timezone-independent UTC instant formatted into local or UTC ISO-8601 strings.'
        ]
      },
      errorAnalysis: {
        title: '10-Digit vs. 13-Digit Unit Bugs & Local Timezone Confusion',
        body: 'Passing a 10-digit second timestamp straight into new Date(ts) yields January 1970 because JS expects milliseconds. Conversely, storing Date.now() in an integer seconds column triggers overflow or year +58000 dates.',
        points: [
          '10 digits (~1.7e9) = seconds (2020s–2030s); 13 digits (~1.7e12) = milliseconds; 16/19 digits = µs/ns.',
          'Parsing local date strings lacking Z or +09:00 shifts times unpredictably across server timezones.'
        ]
      },
      productionCases: {
        title: 'JWT Claims, Database Logs & Batch Migration Audits',
        body: 'Verify JWT exp/iat claims in seconds, convert dozens of CloudWatch/database integer timestamps in one paste using Batch mode, and inspect ISO-8601 UTC formatting before writing SQL migrations.',
        points: [
          'Paste multiple raw epoch lines from CSV or DB queries into Batch Mode for instant multi-row decoding.',
          'Check exact UTC vs local browser timezone side-by-side when debugging cron schedule offsets.'
        ]
      },
      comparison: {
        title: 'Misinterpreted Second/Millisecond JS Date vs. Explicit Unit Normalization',
        invalidLabel: 'Buggy (passing 10-digit JWT exp directly to JS Date)',
        invalidCode: `const jwtExp = 1767225600;
new Date(jwtExp).toISOString();
// "1970-01-21T10:53:45.600Z" (Wrong by 56 years!)`,
        validLabel: 'Correct Second-to-Millisecond Multiplication',
        validCode: `const jwtExp = 1767225600;
new Date(jwtExp * 1000).toISOString();
// "2026-01-01T00:00:00.000Z"`,
        explanation: 'JavaScript Date takes milliseconds. Always multiply 10-digit Unix second fields (like JWT exp/iat or PostgreSQL extract(epoch)) by 1000 before constructing Date.'
      },
      performance: {
        title: 'Integer Epoch Indexing & Instant Batch Conversion',
        body: '64-bit integer timestamps sort and compare in databases with zero string parsing overhead. DevToolz converts single and multi-line timestamp lists locally in microseconds.',
        points: [
          'Store event timestamps as UTC integer epochs or TIMESTAMPTZ in databases; format to user timezones only in UI.',
          'Microseconds (16 digits) and nanoseconds (19 digits, e.g. Go/Prometheus) require dividing by 1e3 or 1e6 for JS Date.'
        ]
      },
      security: {
        title: 'Timing Drift & Token Replay Implications',
        body: 'Server clock drift of even a few minutes breaks TOTP 2FA codes, AWS SigV4 signatures, and JWT exp checks. Use NTP synchronization everywhere in production.',
        points: [
          'Never compare client-supplied timestamps for trial expiry or rate limits without server-clock checks.',
          'All timestamp inputs stay locally inside your browser session.'
        ]
      },
      devEnvironment: {
        title: 'CLI date, PostgreSQL to_timestamp & JavaScript Date',
        body: 'Run date +%s in Linux/macOS to grab current epoch seconds, to_timestamp(col) in PostgreSQL, or Math.floor(Date.now() / 1000) in Node.js.',
        points: [
          'ISO-8601 UTC output (YYYY-MM-DDTHH:mm:ss.sssZ) guarantees unambiguous logs across distributed teams.',
          'Pair directly with JWT Decoder when auditing expired OAuth sessions.'
        ]
      },
      limitations: {
        title: 'Year 2038 32-Bit Overflow & Leap Seconds',
        body: 'Legacy systems storing Unix time in signed 32-bit integers overflow on 2038-01-19T03:14:07Z (2,147,483,647). POSIX time also ignores leap seconds by treating every day as strictly 86,400 seconds.',
        points: [
          'Migrate MySQL INT timestamp columns or 32-bit C time_t codebases to 64-bit BIGINT well ahead of 2038.',
          'Sub-millisecond precision (microseconds/nanoseconds) truncates beyond 3 decimal fractional seconds in standard JS Date.'
        ]
      }
    },
    ko: {
      principles: {
        title: 'POSIX 에포크 시간 체계: 초(10자리) vs 밀리초(13자리)',
        body: '유닉스 타임스탬프는 1970-01-01T00:00:00Z(UTC) 이후 경과한 시간을 정수 숫자로 나타냅니다. 서버·JWT는 10자리 초 단위, JavaScript Date.now()와 JVM은 13자리 밀리초 단위를 사용하며 단일 및 다중 일괄 변환을 지원합니다.',
        points: [
          '타임존과 무관한 절대 시점(UTC)을 저장하고 출력 시에만 현지 시간이나 ISO-8601로 변환합니다.',
          'Batch 모드로 로그 속 수십 개 타임스탬프를 한 번에 붙여넣어 일괄 변환할 수 있습니다.'
        ]
      },
      errorAnalysis: {
        title: '초/밀리초 단위 혼동(1970년 버그) 및 타임존 누락 오류',
        body: '10자리 초 단위 타임스탬프를 그대로 JavaScript new Date(ts)에 넣으면 밀리초로 해석되어 1970년 1월로 표기됩니다. 반대로 13자리 ms 값을 32비트 INT 초 컬럼에 넣으면 오버플로우가 발생합니다.',
        points: [
          '10자리(~17억)는 초(Seconds), 13자리(~1.7조)는 밀리초(ms), 16·19자리는 마이크로/나노초입니다.',
          'ISO 날짜 문자열 끝에 Z나 +09:00 오프셋이 빠지면 서버·브라우저 타임존에 따라 9시간씩 어긋납니다.'
        ]
      },
      productionCases: {
        title: 'JWT 만료 검증, DB 로그 일괄 해석, Cron 스케줄 점검',
        body: 'JWT의 exp/iat 값을 검증하거나, DB 덤프·CSV의 수많은 유닉스 타임스탬프 컬럼을 Batch 모드로 한 번에 읽고, UTC 기준과 KST(+09:00) 시각 차이를 대조합니다.',
        points: [
          'Batch 탭에 줄바꿈으로 구분된 타임스탬프 목록을 붙여넣으면 각 줄의 변환 결과를 즉시 보여줍니다.',
          '백엔드 Cron 배치 작업이 서버 UTC 기준인지 로컬 기준인지 시각 대조 시 매우 유용합니다.'
        ]
      },
      comparison: {
        title: '1970년으로 계산되는 단위 오류와 올바른 * 1000 변환 비교',
        invalidLabel: '오류 (10자리 초 값을 JS Date에 그대로 전달)',
        invalidCode: `const jwtExp = 1767225600;
new Date(jwtExp).toISOString();
// "1970-01-21T10:53:45.600Z" (56년 오차 발생!)`,
        validLabel: '올바른 초->밀리초 환산 적용',
        validCode: `const jwtExp = 1767225600;
new Date(jwtExp * 1000).toISOString();
// "2026-01-01T00:00:00.000Z"`,
        explanation: 'JavaScript Date 생성자는 항상 밀리초를 기대합니다. JWT exp/iat나 PostgreSQL epoch 같은 10자리 초 단위는 반드시 1000을 곱해 전달해야 합니다.'
      },
      performance: {
        title: '정수 타임스탬프 인덱싱과 즉시 로컬 변환',
        body: 'DB에 문자열 대신 정수(또는 TIMESTAMPTZ)로 저장하면 범위 검색과 정렬이 매우 빠릅니다. UI 표현 단계에서만 사용자의 로컬 시간대로 포맷팅하는 것이 표준 아키텍처입니다.',
        points: [
          'Go·Prometheus 등의 19자리 나노초 값은 1,000,000으로 나누어 밀리초로 맞춰야 합니다.',
          '다량의 배치 입력도 브라우저 메모리에서 즉시 환산됩니다.'
        ]
      },
      security: {
        title: '서버 시간 오차(Clock Skew)와 인증 오류',
        body: '서버 간 시계가 몇 분만 어긋나도 TOTP 2차 인증, AWS SigV4 서명, JWT exp/nbf 검증이 실패합니다. 운영 서버는 항상 NTP 동기화를 유지해야 합니다.',
        points: [
          '결제·무료 체험 만료 검증 시 클라이언트가 보낸 타임스탬프를 신뢰하지 말고 서버 시각을 기준으로 삼으세요.',
          '입력한 모든 타임스탬프 로그는 브라우저 내부에서만 처리됩니다.'
        ]
      },
      devEnvironment: {
        title: 'date +%s, PostgreSQL to_timestamp, Node.js 연동',
        body: '셸에서 date +%s로 현재 초 단위를 확인하거나, PostgreSQL에서는 to_timestamp(col), Node.js에서는 Math.floor(Date.now() / 1000)로 표준 초를 구합니다.',
        points: [
          '로그 교환 시에는 항상 Z가 붙은 ISO-8601 UTC 문자열(예: ...Z)을 사용하세요.',
          'JWT 디코더와 함께 쓰면 토큰 만료 시점 디버깅 속도가 배가됩니다.'
        ]
      },
      limitations: {
        title: '2038년 32비트 정수 오버플로우와 윤초(Leap Second)',
        body: '부호 있는 32비트 정수(INT)는 2038년 1월 19일 03:14:07 UTC(2,147,483,647)에서 오버플로우됩니다. 또한 POSIX 시간은 하루를 항상 86,400초로 취급하며 윤초를 별도 표현하지 않습니다.',
        points: [
          '레거시 DB의 32비트 INT 타임스탬프 컬럼은 반드시 64비트 BIGINT로 마이그레이션해야 합니다.',
          'JS Date 객체는 밀리초 이하(마이크로/나노초 정밀도) 소수 자리를 절삭합니다.'
        ]
      }
    },
    ja: {
      principles: {
        title: 'POSIXエポック時刻：秒（10桁）とミリ秒（13桁）',
        body: 'Unix時間は1970-01-01T00:00:00Z（UTC）からの経過秒数を表します。API/JWTは10桁秒、JavaScript Date.now()は13桁ミリ秒を採用しており、単一変換と複数行Batch一括変換に対応します。',
        points: [
          'タイムゾーン非依存のUTC絶対時刻として扱い、表示時にローカル日時やISO-8601へ整形します。',
          'BatchモードによりCSVやログ内の複数タイムスタンプを一挙に読み解けます。'
        ]
      },
      errorAnalysis: {
        title: '1970年ズレバグ（秒/ミリ秒混同）とオフセット漏れ',
        body: '10桁の秒タイムスタンプをそのままJSのnew Date(ts)へ渡すとミリ秒と解釈され1970年になります。逆に13桁ミリ秒を32bit秒カラムへ保存するとオーバーフローします。',
        points: [
          '10桁は約17億（秒）、13桁は約1.7兆（ミリ秒）、16/19桁はマイクロ/ナノ秒の目安です。',
          '末尾にZや+09:00がない日時文字列は実行環境のタイムゾーンで解釈が変わります。'
        ]
      },
      productionCases: {
        title: 'JWT有効期限確認・DBログ一括復号・Cron検証',
        body: 'JWTのexp/iat確認、監視ログやDBダンプに含まれる多数のUnix時間カラムの一括変換、UTCとJST（+09:00）の時差チェックに活用できます。',
        points: [
          'Batchモードへ改行区切りで数値を貼れば一覧表のように時刻を確認可能です。',
          'バッチ処理のスケジュール時刻がUTC基準かJST基準かの確認に便利です。'
        ]
      },
      comparison: {
        title: '1970年になる秒単位バグと正しい * 1000 変換の比較',
        invalidLabel: '誤り（10桁秒をそのままJS Dateへ渡す）',
        invalidCode: `const jwtExp = 1767225600;
new Date(jwtExp).toISOString();
// "1970-01-21T10:53:45.600Z"（56年のズレ！）`,
        validLabel: '正しいミリ秒換算',
        validCode: `const jwtExp = 1767225600;
new Date(jwtExp * 1000).toISOString();
// "2026-01-01T00:00:00.000Z"`,
        explanation: 'JavaScriptのDateはミリ秒を期待します。JWTのexp/iatやPostgreSQLのepoch値（10桁秒）は必ず1000倍してからDateへ渡してください。'
      },
      performance: {
        title: '整数インデックス効率と高速バッチ変換',
        body: 'DBでは文字列ではなく整数エポックまたはTIMESTAMPTZで保存するとソートや範囲検索が高速です。画面表示直前のみユーザー地域時刻へ変換するのが定石です。',
        points: [
          'GoやPrometheusの19桁ナノ秒は1,000,000で割ってミリ秒へ揃える必要があります。',
          '複数行の一括変換もブラウザメモリ上で瞬時に完了します。'
        ]
      },
      security: {
        title: 'サーバー時刻ズレとリプレイ対策',
        body: 'サーバー時計が数分ずれるだけでTOTP二要素認証、AWS署名、JWTのexp/nbf検証が誤動作します。本番環境は常時NTP同期を維持してください。',
        points: [
          '有効期限やレート制限の判定にクライアント送信の時刻値を信頼しないでください。',
          '入力したタイムスタンプ履歴が外部サーバーへ送信されることはありません。'
        ]
      },
      devEnvironment: {
        title: 'CLI date +%s・PostgreSQL・Node.js連携',
        body: 'シェルではdate +%sで現在Unix秒を取得でき、PostgreSQLではto_timestamp(col)、Node.jsではMath.floor(Date.now() / 1000)を用います。',
        points: [
          '分散システム間のログ比較は末尾ZのISO-8601 UTC形式（...Z）で統一すると安全です。',
          'JWTデコーダーと併用すると認証セッション調査がスムーズになります。'
        ]
      },
      limitations: {
        title: '2038年32ビット問題と閏秒（Leap Second）',
        body: '符号付き32ビット整数（INT）は2038年1月19日03:14:07Z（2,147,483,647）で桁溢れします。またPOSIX時刻は閏秒を考慮せず1日を常に86,400秒として計算します。',
        points: [
          'レガシーシステムの32bitタイムスタンプ列は早めに64bit BIGINTへ移行してください。',
          'JSのDateはミリ秒未満（マイクロ・ナノ秒精度）の端数を切り捨てます。'
        ]
      }
    }
  },
  'text-analyzer': {
    en: {
      principles: {
        title: 'Unicode Counting, Normalization & Regex String Transforms',
        body: 'Inspects character counts (with/without spaces), UTF-8 byte lengths, word/sentence/line totals, and reading time while offering instant transforms: Find/Replace, Case conversion, Duplicate/Empty line removal, URL/Email extraction, and Sort lines.',
        points: [
          'UTF-8 byte measurement accounts for multi-byte CJK (3 bytes) and emoji (4 bytes) accurately.',
          'Undo history lets you chain transformations (e.g., trim lines -> remove duplicates -> sort A-Z) safely.'
        ]
      },
      errorAnalysis: {
        title: 'SQL VARCHAR Truncation, CRLF Counts & Split String Bugs',
        body: 'Database errors occur when storing 100 Korean/Japanese characters (300 UTF-8 bytes) into byte-counted legacy VARCHAR(255) columns, or counting JavaScript .length on surrogate-pair emojis (which count as 2 UTF-16 code units).',
        points: [
          'Check UTF-8 Bytes—not just character count—before writing fixed-size network packets or DB columns.',
          'Whitespace trimming and duplicate removal resolve noisy CSV/log imports before database seeding.'
        ]
      },
      productionCases: {
        title: 'Log Scraping, CSV Cleanup, SEO Meta Length & Email Harvesting',
        body: 'Clean scraped data by stripping blank lines and sorting unique entries, extract all URLs or email addresses from raw log dumps in one click, and verify SEO meta title/description lengths.',
        points: [
          'Extract Links/Emails isolates valid URLs and addresses out of messy HTML or raw terminal logs.',
          'Check byte vs character metrics alongside SMS (70-char UCS-2 vs 160-char GSM) or SQL limits.'
        ]
      },
      comparison: {
        title: 'JS String .length Surrogate Inflation vs. UTF-8 Byte/Text Metrics',
        invalidLabel: 'Misleading UTF-16 .length on emojis & byte-limited APIs',
        invalidCode: `"🚀개발".length; // Returns 4 (🚀 uses 2 UTF-16 code units)
// Fails a 6-byte buffer limit: actual UTF-8 payload is 10 bytes!`,
        validLabel: 'Accurate UTF-8 Byte & Grapheme Verification',
        validCode: `new TextEncoder().encode("🚀개발").length; // 10 UTF-8 bytes (4 + 3 + 3)
// Verify both character count and exact byte footprint before storage`,
        explanation: 'JavaScript string.length counts 16-bit UTF-16 units rather than visual characters or network UTF-8 bytes. Measuring UTF-8 bytes prevents silent buffer/DB truncation.'
      },
      performance: {
        title: 'Linear String Scans & Undo Stack Memory',
        body: 'All metrics compute via useMemo over in-browser text, keeping typing fluid for multi-thousand-line notes, logs, and localization files.',
        points: [
          'Avoid storing multi-step Undo snapshots on 20 MB+ raw files—process huge log files via sort -u / awk.',
          'Find & Replace escapes regex metacharacters cleanly so literal dots/brackets match safely.'
        ]
      },
      security: {
        title: 'Local Extraction of PII, Logs & Client Lists',
        body: 'Logs analyzed for URL/email extraction frequently contain customer emails and internal staging links. Everything stays inside browser RAM—nothing is transmitted or logged.',
        points: [
          'Scrub extracted email lists before sharing telemetry samples in public bug trackers.',
          'Remember Find & Replace operates strictly literally here unless full regex testing is desired in Regex Tester.'
        ]
      },
      devEnvironment: {
        title: 'Matching wc -c, sort -u & SEO Length Budgets',
        body: 'Byte size matches wc -c (without trailing shell newline) on UTF-8 files, and Remove Duplicates + Sort mimics POSIX sort -u cleanly inside your browser.',
        points: [
          'SEO meta description sweet spot: ~120–155 characters (approx. 55–60 for page titles).',
          'Chain Remove Empty Lines -> Remove Duplicates -> Sort Lines to turn dirty log lists into clean allowlists.'
        ]
      },
      limitations: {
        title: 'Exact-Match Replace & Grapheme Cluster Boundaries',
        body: 'Built-in Find & Replace performs escaped literal matching rather than arbitrary regex patterns (use Regex Tester for capture-group regexes). Complex combined emojis (ZWJ sequences) may report multiple code points.',
        points: [
          'Reading time estimates assume average prose cadence; technical code dumps vary depending on density.',
          'Duplicate line removal compares exact trimmed or raw strings depending on line whitespace.'
        ]
      }
    },
    ko: {
      principles: {
        title: '유니코드 글자 수, UTF-8 바이트 계산 및 일괄 텍스트 정제',
        body: '공백 포함/제외 글자 수, UTF-8 바이트, 단어·문장·줄 수, 읽기 시간을 실시간 분석하며 찾기/바꾸기, 대소문자 변환, 중복 줄·빈 줄 제거, URL/이메일 추출, 줄 정렬과 실행 취소(Undo)를 제공합니다.',
        points: [
          '한글(3바이트)·이모지(4바이트) 등 멀티바이트 UTF-8 실제 전송 크기를 정확히 산출합니다.',
          '히스토리 Undo 기능으로 빈 줄 제거 → 중복 제거 → 정렬을 안심하고 연쇄 적용할 수 있습니다.'
        ]
      },
      errorAnalysis: {
        title: 'DB 바이트 절삭 오류 및 JS .length 이모지 오차 원인',
        body: '한글 100글자(300바이트)를 구형 바이트 기준 VARCHAR(255) 컬럼에 넣다 잘리거나, 서로게이트 페어 이모지를 JS .length로 세어 2글자로 잘못 계산하는 문제가 흔합니다.',
        points: [
          '고정 길이 DB 컬럼이나 네트워크 패킷 설계 시 글자 수뿐 아니라 UTF-8 Bytes 수치를 반드시 확인하세요.',
          'CSV·로그 복사 시 섞인 빈 줄과 중복 행은 Remove Empty/Duplicates 기능으로 사전 정리하세요.'
        ]
      },
      productionCases: {
        title: '로그 URL/이메일 일괄 추출, SEO 메타 길이 검수, 목록 정제',
        body: '지저분한 서버 로그나 HTML 텍스트에서 이메일·URL만 원클릭으로 뽑아내거나, 중복 제거·정렬로 화이트리스트를 만들고, 블로그 제목/메타 설명 글자 수를 검수합니다.',
        points: [
          'URL/이메일 추출 버튼으로 텍스트 속 링크와 연락처만 순식간에 목록화합니다.',
          'SMS 장문/단문 바이트 기준이나 SEO 메타 설명 권장 길이(120~155자) 점검에도 유용합니다.'
        ]
      },
      comparison: {
        title: 'JS .length의 UTF-16 오차와 UTF-8 실제 바이트 검증 비교',
        invalidLabel: '오해하기 쉬운 코드 (UTF-16 코드 유닛 길이 기준)',
        invalidCode: `"🚀개발".length; // 결과: 4 (이모지가 UTF-16 2단위를 차지)
// 6바이트 버퍼 제한 API에 보내면 실제 UTF-8은 10바이트라 실패!`,
        validLabel: '정확한 UTF-8 바이트 크기 측정',
        validCode: `new TextEncoder().encode("🚀개발").length; // 10 UTF-8 바이트 (4 + 3 + 3)
// 글자 수와 네트워크 바이트 수를 분리 검증`,
        explanation: 'JavaScript의 .length는 화면에 보이는 글자 수나 실제 UTF-8 바이트와 다릅니다. 저장소/API 한계를 다룰 때는 UTF-8 바이트 지표를 함께 확인해야 합니다.'
      },
      performance: {
        title: '메모이제이션 분석과 대용량 Undo 메모리 주의',
        body: 'React useMemo로 실시간 통계를 계산하여 수천 줄의 원고·로그·번역 파일도 타이핑 지연 없이 매끄럽게 분석합니다.',
        points: [
          '20MB 이상의 초대용량 원시 로그는 브라우저 편집 대신 셸 sort -u / awk를 사용하는 편이 가볍습니다.',
          '내장 찾기/바꾸기는 특수문자를 자동 이스케이프하므로 점(.)이나 대괄호 치환 시 안전합니다.'
        ]
      },
      security: {
        title: '고객 이메일·내부 로그 로컬 추출 보안',
        body: '이메일이나 URL 추출을 위해 붙여넣는 서버 로그·고객 명단은 모두 브라우저 RAM 내부에서만 분석되며 외부 전송이나 서버 로깅이 전혀 없습니다.',
        points: [
          '추출한 고객 이메일 목록을 외부 버그 리포트에 첨부하기 전 마스킹 처리를 잊지 마세요.',
          '복잡한 정규표현식 패턴 추출이 필요할 때는 Regex Tester를 활용하세요.'
        ]
      },
      devEnvironment: {
        title: '리눅스 wc -c, sort -u 및 SEO 글자 수 기준 대응',
        body: 'UTF-8 바이트 수치는 POSIX wc -c와 일치하며, 중복 제거 + 오름차순 정렬 조합은 터미널 sort -u 명령의 브라우저 버전처럼 동작합니다.',
        points: [
          'SEO 권장 범위: title 약 50~60자, meta description 약 120~155자 내외.',
          '빈 줄 제거 → 공백 정리 → 중복 제거 → 정렬 순으로 실행하면 덤프 데이터가 깔끔한 리스트가 됩니다.'
        ]
      },
      limitations: {
        title: '리터럴 치환 제한 및 결합 이모지 글자 수 특성',
        body: '내장 찾기/바꾸기는 정규식 메타문자 오류를 막기 위해 리터럴 정확 일치를 수행합니다(정규식 치환은 Regex Tester 권장). 또한 ZWJ 결합 이모지는 내부 코드 포인트가 여러 개로 잡힐 수 있습니다.',
        points: [
          '읽기 시간(Reading Time)은 일반 산문 평균 속도 기준이므로 코드 밀도에 따라 체감이 다를 수 있습니다.',
          '줄 끝 공백 유무에 따라 중복 줄 판별 결과가 달라질 수 있으므로 먼저 공백 정리를 권장합니다.'
        ]
      }
    },
    ja: {
      principles: {
        title: 'Unicode文字数・UTF-8バイト計測・一括テキスト整形',
        body: '空白あり/なし文字数、UTF-8バイト長、単語・文・行数の統計に加え、検索置換・大文字小文字変換・重複行/空行削除・URL/メール抽出・行ソート（Undo対応）を一体化しています。',
        points: [
          '日本語（3バイト）や絵文字（4バイト）を含むUTF-8の正確なバイト数を算出します。',
          'Undo履歴により空行削除→重複削除→ソートといった連続整形を安心して試行できます。'
        ]
      },
      errorAnalysis: {
        title: 'DB桁溢れバグとJavaScript .lengthの絵文字誤差',
        body: '日本語100文字（300バイト）をバイト基準のVARCHAR(255)へ格納して切り捨てられる障害や、サロゲートペア絵文字をJS .lengthで2文字と誤認する不具合が頻発します。',
        points: [
          '固定長カラムや通信上限を設計する際は文字数だけでなくUTF-8 Bytesを必ず確認してください。',
          'CSVやログ貼り付け時の不要な空行・重複は整形ボタンで事前除去するとミスを防げます。'
        ]
      },
      productionCases: {
        title: 'ログからのURL/メール抽出・SEO文字数調整・リスト整形',
        body: '雑多なHTMLやターミナルログからメールアドレス・URLだけをワンクリックで抽出し、重複排除とソートでホワイトリスト化し、記事タイトルやmeta description長を検査します。',
        points: [
          'URL/メール抽出機能で生ログ内の連絡先やエンドポイント一覧を即座にリスト化できます。',
          'SEOのmeta description推奨長（120〜155文字目安）の調整にも便利です。'
        ]
      },
      comparison: {
        title: '誤解しやすいJS .lengthと正確なUTF-8バイト計測の比較',
        invalidLabel: '誤認しやすいコード（UTF-16コード単位数）',
        invalidCode: `"🚀開発".length; // 4を返す（絵文字がUTF-16で2単位のため）
// 6バイト制限APIへ送ると実UTF-8は10バイトとなり失敗！`,
        validLabel: '正確なUTF-8バイト数検証',
        validCode: `new TextEncoder().encode("🚀開発").length; // 10 UTF-8バイト (4 + 3 + 3)
// 文字数と実ネットワークバイト数を切り分けて確認`,
        explanation: 'JSの.lengthは見た目の文字数ともUTF-8バイト数とも一致しません。APIやDBの制限確認では必ずUTF-8バイト数を基準にしてください。'
      },
      performance: {
        title: 'リアルタイム統計計算とUndoメモリの扱い',
        body: 'useMemoを用いた線形スキャンにより数千行の原稿や翻訳テキストも遅延なく集計・整形できます。',
        points: [
          '20MBを超える超巨大ログはブラウザではなくシェルのsort -uやawkでの処理を推奨します。',
          '内蔵の検索置換は記号を自動エスケープするためドットや括弧もそのまま置換可能です。'
        ]
      },
      security: {
        title: 'ログ内メールアドレス・顧客データのローカル処理',
        body: 'URL・メール抽出にかける生ログや顧客リストはブラウザのメモリ内だけで処理され、外部サーバーへの送信・記録は一切ありません。',
        points: [
          '抽出した顧客メール一覧を外部バグ報告へ貼る前に必ずマスク処理をしてください。',
          '複雑な正規表現での抽出が必要な場合は正規表現テスターを併用してください。'
        ]
      },
      devEnvironment: {
        title: 'wc -c・sort -uとの対応とSEOチェック',
        body: 'UTF-8バイト長はPOSIXのwc -cと一致し、重複削除＋ソート機能はLinuxのsort -u相当の処理をブラウザ上で完結させます。',
        points: [
          'SEO目安：タイトル50〜60文字前後、メタディスクリプション120〜155文字前後。',
          '空行削除→空白整理→重複削除→行ソートの順で実行すると綺麗なマスターリストになります。'
        ]
      },
      limitations: {
        title: 'リテラル置換仕様と結合絵文字のコードポイント',
        body: '検索置換機能は安全なリテラル一致を採用しています（正規表現置換はRegex Testerをご利用ください）。ZWJ結合絵文字は複数コードポイントとしてカウントされる場合があります。',
        points: [
          '読了時間の目安は標準的な文章速度に基づくため、コードや箇条書きでは前後します。',
          '行末空白の違いで重複判定が変わるため、事前に空白トリミングを行うと確実です。'
        ]
      }
    }
  },
  'markdown-editor': {
    en: {
      principles: {
        title: 'CommonMark + GitHub Flavored Markdown (GFM) & Syntax Highlighting',
        body: 'Uses react-markdown with remark-gfm and Prism (vscDarkPlus) to render headings, GFM tables, task lists (- [x]), strikethroughs, and language-aware fenced code blocks across Split, Edit, and Preview layouts.',
        points: [
          'Includes Copy Markdown, Copy Rendered HTML, and direct .md file download.',
          'Built-in syntax reference accordion accelerates writing tables and fenced blocks.'
        ]
      },
      errorAnalysis: {
        title: 'Broken Tables, Missing Fence Languages & Unescaped Angle Brackets',
        body: 'Most Markdown rendering glitches occur when GFM tables lack a separator row (|---|---|), code blocks omit blank lines before/after fences, or raw <Tag> text triggers unintended HTML parsing.',
        points: [
          'Always place a blank line before headings (#), lists (-), and pipe tables.',
          'Wrap generic TypeScript brackets like Array<string> inside backticks (`Array<string>`) in prose.'
        ]
      },
      productionCases: {
        title: 'GitHub READMEs, Release Changelogs & Technical Specs',
        body: 'Draft repository README.md files, Changelogs, Architecture Decision Records (ADRs), and AI system prompts in Split view, then export clean .md or compiled HTML for CMS pasting.',
        points: [
          'Verify GFM tables and Prism-highlighted TypeScript/Python snippets match GitHub appearance.',
          'Copy Rendered HTML directly into rich-text email clients or CMS editors without markdown support.'
        ]
      },
      comparison: {
        title: 'Broken Pipe Table & Unescaped Generics vs. Clean GFM Markdown',
        invalidLabel: 'Broken Rendering (missing table delimiter & unescaped generics)',
        invalidCode: `### API Params
| Name | Type |
| userId | Promise<User> |`,
        validLabel: 'Valid GFM Table with Inline Code Escaping',
        validCode: `### API Params

| Name | Type |
| :--- | :--- |
| \`userId\` | \`Promise<User>\` |`,
        explanation: 'GFM tables require both a blank line above them and a separator row (| :--- | :--- |), while backticks preserve <User> angle brackets literally.'
      },
      performance: {
        title: 'Split-Pane Virtual AST Rendering & Prism Cost',
        body: 'AST parsing stays fast on typical README and documentation lengths. Huge documents (>2,000 lines) with dozens of multi-hundred-line Prism syntax blocks render noticeably faster in Edit-only mode until ready to preview.',
        points: [
          'Switch between Edit, Split, and Preview views via the top toolbar depending on screen width.',
          'Use concise language identifiers (ts, bash, json, py) on fenced code blocks for accurate highlighting.'
        ]
      },
      security: {
        title: 'Safe React Markdown Rendering Without Raw XSS Execution',
        body: 'react-markdown compiles AST directly into React Virtual DOM elements instead of raw innerHTML injection, protecting against embedded <script> XSS payloads while editing untrusted docs locally.',
        points: [
          'All markdown drafts remain strictly in local browser memory with zero cloud drafts.',
          'When exporting Copy HTML into a CMS or blog, still run server/CMS HTML sanitization (DOMPurify) on user-submitted content.'
        ]
      },
      devEnvironment: {
        title: 'GitHub Docs, Prettier Markdown Formatting & Static Blogs',
        body: 'Download finished drafts as README.md, run Prettier in VS Code to wrap prose consistently, or pair Markdown documents with LLM Context Optimizer when sharing specs with coding agents.',
        points: [
          'GFM task lists (- [ ] / - [x]) translate natively into interactive checkboxes in GitHub Issues and PRs.',
          'Keep code fence languages lowercase (typescript, bash, sql) for consistent CI linter compliance.'
        ]
      },
      limitations: {
        title: 'Math/Mermaid Extensions & Frontmatter Support',
        body: 'Rendering targets standard CommonMark and GitHub Flavored Markdown (remark-gfm). LaTeX math ($$...$$), Mermaid diagram blocks, and YAML frontmatter blocks render as plain text or code unless rendered by a specialized platform.',
        points: [
          'Raw HTML tags disabled by default for XSS safety render literally rather than executing.',
          'Very long unwrapped URLs inside narrow GFM table cells should use short [link text](url) labels.'
        ]
      }
    },
    ko: {
      principles: {
        title: 'CommonMark + GFM(GitHub Flavored Markdown) 및 구문 강조',
        body: 'react-markdown과 remark-gfm, Prism(vscDarkPlus) 엔진을 결합해 표, 체크박스(- [x]), 취소선, 언어별 코드 블록 하이라이팅을 분할(Split)·편집·미리보기 모드로 실시간 렌더링합니다.',
        points: [
          '원본 Markdown 복사, 컴파일된 HTML 복사, .md 파일 다운로드를 모두 지원합니다.',
          '접이식 마크다운 문법 가이드가 내장되어 표나 코드 블록 문법을 바로 참고할 수 있습니다.'
        ]
      },
      errorAnalysis: {
        title: '표 깨짐, 제네릭 꺾쇠 소실, 코드 블록 누락 원인',
        body: 'GFM 표에서 헤더 아래 구분선(|---|---|)을 빼먹거나, 문단과 표/제목 사이에 빈 줄이 없거나, 본문 속 TypeScript 제네릭(<User>)을 백틱(`)으로 감싸지 않아 글자가 사라지는 실수가 빈번합니다.',
        points: [
          '제목(#), 목록(-), 표(|) 위아래에는 항상 한 줄 이상 빈 줄을 두는 것이 안전합니다.',
          'Promise<User> 같은 꺾쇠 기호는 백틱(`Promise<User>`)으로 감싸야 HTML 태그로 오인되지 않습니다.'
        ]
      },
      productionCases: {
        title: 'GitHub README, 릴리스 노트, 사내 기술 명세서 작성',
        body: '오픈소스 README.md, ADR 아키텍처 문서, API 변경 릴리스 노트를 분할 뷰로 작성하고, 마크다운을 지원하지 않는 사내 CMS나 이메일에는 Copy HTML 결과물을 바로 붙여넣습니다.',
        points: [
          'TypeScript·Python·Bash 코드 블록 하이라이팅 결과를 배포 전 미리 확인할 수 있습니다.',
          '작성 완료 후 Download 버튼으로 즉시 .md 파일을 로컬에 저장합니다.'
        ]
      },
      comparison: {
        title: '깨지는 표/꺾쇠 문법과 올바른 GFM 마크다운 비교',
        invalidLabel: '오류 문법 (구분선 누락 및 제네릭 미이스케이프)',
        invalidCode: `### API Params
| Name | Type |
| userId | Promise<User> |`,
        validLabel: '올바른 GFM 표와 백틱 보호',
        validCode: `### API Params

| Name | Type |
| :--- | :--- |
| \`userId\` | \`Promise<User>\` |`,
        explanation: '표 상단에 빈 줄을 두고 | :--- | 구분 행을 넣어야 표로 렌더링되며, 제네릭 <User>는 백틱으로 감싸야 원문 그대로 출력됩니다.'
      },
      performance: {
        title: 'AST 기반 실시간 프리뷰와 대용량 Prism 하이라이팅',
        body: '일반 README와 기술 스펙 문서는 타이핑 즉시 미리보기가 갱신됩니다. 코드 블록이 수십 개 이상 들어간 2,000줄 이상의 초대형 문서는 Edit 모드로 작성 후 Preview로 확인하면 더 쾌적합니다.',
        points: [
          '상단 뷰 전환 버튼으로 모바일/좁은 화면에서도 편집·미리보기를 손쉽게 오갈 수 있습니다.',
          '코드 펜스 언어명(ts, bash, json 등)을 정확히 기입하면 가독성이 크게 향상됩니다.'
        ]
      },
      security: {
        title: '안전한 React AST 렌더링과 XSS 방어',
        body: 'raw HTML 문자열을 innerHTML로 직접 꽂지 않고 react-markdown이 AST를 React 엘리먼트로 변환하므로 <script> 태그가 실행되지 않으며, 모든 초안은 브라우저 로컬 메모리에만 머뭅니다.',
        points: [
          'Copy HTML 결과를 외부 블로그나 게시판에 붙여넣을 때도 플랫폼 측 XSS 새니타이징(DOMPurify 등)을 유지하세요.',
          '사내 비공개 API 스펙을 작성해도 외부 서버에 저장되지 않습니다.'
        ]
      },
      devEnvironment: {
        title: 'GitHub Docs, Prettier 및 AI 프롬프트 워크플로우',
        body: '다운로드한 .md 파일을 VS Code에서 Prettier로 마무리하거나, 완성된 마크다운 문서를 LLM 컨텍스트 최적화기에 넣어 AI 리뷰를 요청할 수 있습니다.',
        points: [
          '- [ ] 체크박스는 GitHub 이슈·PR에서 클릭 가능한 진행 목록으로 자동 변환됩니다.',
          '코드 블록 언어 태그는 소문자(typescript, sql, yaml)로 통일하면 린터 호환성이 좋습니다.'
        ]
      },
      limitations: {
        title: 'LaTeX 수식·Mermaid·YAML Frontmatter 지원 범위',
        body: '표준 CommonMark와 GitHub Flavored Markdown(remark-gfm) 규격을 지원합니다. LaTeX 수식($$), Mermaid 다이어그램, YAML Frontmatter 메타 블록은 특수 플랫폼 전용 확장으로 일반 텍스트/코드로 표시됩니다.',
        points: [
          '보안상 임의의 원시 HTML(<script>, <iframe>) 실행은 비활성화되어 있습니다.',
          '좁은 표 셀에 아주 긴 URL을 넣을 때는 [링크 제목](URL) 형태로 줄여야 레이아웃이 깨지지 않습니다.'
        ]
      }
    },
    ja: {
      principles: {
        title: 'CommonMark + GFM（GitHub Flavored Markdown）と構文強調',
        body: 'react-markdown・remark-gfm・Prism（vscDarkPlus）により、表、タスクリスト（- [x]）、打ち消し線、言語別コードハイライトを分割・編集・プレビューの3モードでリアルタイム描画します。',
        points: [
          'Markdownコピー、レンダリング済みHTMLコピー、.mdファイルダウンロードに対応しています。',
          '内蔵の構文リファレンスでテーブルやコードブロック記法をすぐ確認できます。'
        ]
      },
      errorAnalysis: {
        title: '表崩れ・ジェネリクス消失・空行不足の典型ミス',
        body: 'GFMテーブルで区切り行（|---|---|）を書き忘れたり、見出しや表の前に空行がなかったり、本文中の<User>のような型記号をバッククォートで囲まないためHTML扱いされる失敗がよく起きます。',
        points: [
          '見出し（#）、リスト（-）、テーブル（|）の前後には必ず空行を1行入れてください。',
          'Promise<User>等の山括弧を含む型名はバッククォート（`Promise<User>`）で囲みます。'
        ]
      },
      productionCases: {
        title: 'GitHub README・変更履歴・技術仕様書の執筆',
        body: 'README.mdや設計ドキュメント（ADR）、リリースノートを分割プレビューで確認しながら執筆し、Markdown非対応のCMSやメール向けにはCopy HTML出力をそのまま流用できます。',
        points: [
          'TypeScript・Python・Bashコードブロックの視認性をコミット前にチェック可能です。',
          '編集完了後はワンクリックで.mdファイルとしてローカル保存できます。'
        ]
      },
      comparison: {
        title: '崩れるテーブル記法と正しいGFM・バッククォート保護の比較',
        invalidLabel: '誤った記法（区切り行なし・山括弧の未保護）',
        invalidCode: `### API Params
| Name | Type |
| userId | Promise<User> |`,
        validLabel: '正しいGFMテーブルとコード保護',
        validCode: `### API Params

| Name | Type |
| :--- | :--- |
| \`userId\` | \`Promise<User>\` |`,
        explanation: 'テーブル前の空行と| :--- |区切り行を追加することで表として認識され、<User>をバッククォートで囲むことで文字消失を防げます。'
      },
      performance: {
        title: 'AST仮想DOM描画と大量コードブロック時の運用',
        body: '通常のREADMEや仕様書は入力と同時に高速プレビューされます。2,000行超かつコードハイライトが大量にある長文ではEditモードで執筆し最後にPreview確認すると軽快です。',
        points: [
          '上部ツールバーから画面幅に応じてEdit / Split / Previewを自由に切り替えられます。',
          'コードフェンスに正確な言語名（ts, bash, json等）を指定すると可読性が高まります。'
        ]
      },
      security: {
        title: '安全なReact AST変換によるXSS防止',
        body: 'raw HTMLをinnerHTMLへ直接流さずreact-markdownがASTを安全なReact要素へ変換するため、<script>等のXSSペイロードが実行されません。入力内容はローカルメモリ完結です。',
        points: [
          'Copy HTML出力を外部CMS等へ貼る場合も受け手側のサニタイズ設計（DOMPurify等）を維持してください。',
          '社内仕様書を執筆してもサーバーに下書きデータが送信・保存されることはありません。'
        ]
      },
      devEnvironment: {
        title: 'GitHub Docs・Prettier・LLMプロンプト連携',
        body: '保存した.mdファイルをVS CodeのPrettierで整形したり、完成したドキュメントをLLMコンテキスト最適化ツールへ取り込んでAIレビューへ回したりできます。',
        points: [
          '- [ ] チェックボックスはGitHubのIssueやPR上で対話的なチェックリストになります。',
          'コードブロックの言語指定は小文字（typescript, sql, yaml）で統一するとリンターと相性が良いです。'
        ]
      },
      limitations: {
        title: 'LaTeX数式・Mermaid・YAML Frontmatterの対応範囲',
        body: '標準CommonMarkとremark-gfm（GFM）に準拠しています。LaTeX数式（$$...$$）、Mermaid図、YAML Frontmatterはプラットフォーム固有拡張のため通常テキストまたはコードとして扱われます。',
        points: [
          'セキュリティ保護のため生HTMLタグ（<script>等）の実行は無効化されています。',
          '狭いテーブル列に長大なURLを貼る場合は[表示テキスト](URL)形式に短縮してください。'
        ]
      }
    }
  },
  'color-converter': {
    en: {
      principles: {
        title: 'HEX, RGB(A), HSL(A), CMYK Spaces & WCAG 2.1 Contrast',
        body: 'Powered by colord with a11y, cmyk, harmonies, and CSS named-color plugins, converting colors across HEX, RGB, HSL, and print CMYK while computing exact WCAG relative luminance ratios against white and black text.',
        points: [
          'Generates Complementary, Analogous, Triadic, and Tetradic harmonies with an alpha opacity slider.',
          'Integrates browser EyeDropper screen sampling and HTML5 Canvas image palette extraction.'
        ]
      },
      errorAnalysis: {
        title: 'CSS Opacity Parsing Errors, Gamut Shifts & Contrast Failures',
        body: 'Copy-pasting light-blue buttons with white text frequently fails WCAG AA (4.5:1 normal text, 3.0:1 large text). Printing digital #00FF88 neon greens in CMYK dulls visibly because sRGB exceeds CMYK print gamut.',
        points: [
          'Avoid raw 8-digit #RRGGBBAA hex in legacy email clients—prefer rgba() or solid hex overlays.',
          'Always verify dark-mode and light-mode contrast separately when designing tokens.'
        ]
      },
      productionCases: {
        title: 'Design System Tokens, Tailwind Palettes & Brand Image Extraction',
        body: 'Sample live screen pixels with EyeDropper, upload brand logos to extract dominant palette swatches via Canvas pixel quantization, and audit WCAG AA/AAA accessibility before locking Tailwind CSS tokens.',
        points: [
          'Drop a screenshot or logo directly onto the extractor to derive clean brand hex variables.',
          'Copy HSL values cleanly for modern CSS custom properties and Tailwind v4 theme variables.'
        ]
      },
      comparison: {
        title: 'Failing Low-Contrast Button vs. WCAG AA Compliant Color Token',
        invalidLabel: 'Inaccessible (white text on bright sky blue = ~2.1:1)',
        invalidCode: `background: #38bdf8;
color: #ffffff; /* Fails WCAG AA (4.5:1 required for body/button text) */`,
        validLabel: 'WCAG AA Accessible Contrast Ratio (5.1:1+)',
        validCode: `background: #0284c7;
color: #ffffff; /* Passes WCAG AA for normal and large UI text */`,
        explanation: 'Shifting lightness downward in HSL (#38bdf8 -> #0284c7) keeps brand hue consistent while pushing contrast above the 4.5:1 WCAG AA readability threshold.'
      },
      performance: {
        title: 'Instant colord Math & Canvas Palette Sampling',
        body: 'Color space math runs in microseconds with colord, and uploaded image palette extraction processes pixel data locally inside an offscreen Canvas element.',
        points: [
          'Recent color history stays accessible during the session so you can compare candidate shades quickly.',
          'Resize massive 4K raw photos before palette extraction only if fast low-RAM mobile previews are needed.'
        ]
      },
      security: {
        title: 'Local Image Palette Extraction & EyeDropper Permissions',
        body: 'Brand mockups and unreleased product screenshots uploaded for palette extraction never leave your browser sandbox. EyeDropper uses the explicit browser user-gesture picker.',
        points: [
          'Unreleased UI screenshots remain strictly offline during color sampling.',
          'EyeDropper permission reads only the single pixel you intentionally click.'
        ]
      },
      devEnvironment: {
        title: 'CSS Custom Properties, Tailwind & Figma Token Sync',
        body: 'Use HSL values when generating tonal scales cleanly in CSS (adjusting only Lightness L% while holding Hue/Saturation steady), and paste WCAG-verified hex codes back into Figma or Tailwind config.',
        points: [
          'Modern CSS supports space-separated rgb(59 130 246 / 0.8) alongside legacy rgba().',
          'Check CMYK approximations here as a starting point, then soft-proof with an ICC print profile before commercial printing.'
        ]
      },
      limitations: {
        title: 'Browser EyeDropper Support & Device-Dependent CMYK',
        body: 'The native EyeDropper API works primarily in Chromium desktop browsers (Chrome/Edge) and is unavailable in Safari/Firefox or most mobile browsers. CMYK values use mathematical conversion rather than an ICC press profile.',
        points: [
          'For Safari/Firefox, upload a screenshot to the built-in Image Palette Extractor instead of EyeDropper.',
          'Print vendors require SWOP/FOGRA ICC profiles rather than uncalibrated sRGB-to-CMYK formulas.'
        ]
      }
    },
    ko: {
      principles: {
        title: 'HEX·RGB·HSL·CMYK 변환 및 WCAG 2.1 명도 대비 원리',
        body: 'colord와 a11y·cmyk·harmonies·names 플러그인을 바탕으로 HEX·RGB·HSL·CMYK 색 공간을 즉시 상호 변환하고, 흰색/검정색 텍스트 대비 WCAG AA/AAA 접근성 기준(4.5:1 / 3.0:1)을 정밀 측정합니다.',
        points: [
          '보색(Complementary), 유사색, 삼각 배색, 사각 배색 조화와 투명도(Alpha) 슬라이더를 제공합니다.',
          '브라우저 EyeDropper 스포이드와 HTML5 Canvas 이미지 색상 추출기를 내장했습니다.'
        ]
      },
      errorAnalysis: {
        title: '접근성 명암비 미달과 모니터-인쇄(CMYK) 색역 차이',
        body: '밝은 하늘색(#38bdf8) 버튼 위에 흰색 글씨를 쓰면 시각적으로 예뻐 보여도 WCAG 명암비가 2.1:1 수준에 그쳐 가독성 심사에 탈락합니다. 또한 네온 RGB 색상은 CMYK 인쇄 시 탁해지는 색역(Gamut) 한계가 있습니다.',
        points: [
          '이메일 HTML 템플릿 등 구형 환경에서는 8자리 #RRGGBBAA 대신 rgba()를 쓰는 편이 안전합니다.',
          '라이트·다크 모드 양쪽 배경에서 텍스트 명암비를 각각 검증해야 합니다.'
        ]
      },
      productionCases: {
        title: '디자인 시스템 토큰 구축, 로고 팔레트 추출, 접근성 검수',
        body: '화면 픽셀 스포이드로 레퍼런스 색상을 찍거나 브랜드 로고 이미지를 드롭해 대표 색상 팔레트를 자동 추출하고, Tailwind/Figma 적용 전 WCAG AA 통과 여부를 확인합니다.',
        points: [
          '미공개 서비스 스크린샷을 올려 주요 포인트 컬러 HEX 코드를 수초 만에 도출할 수 있습니다.',
          'HSL 모델에서 명도(L%)만 5~10% 단위로 조정해 일관된 호버(hover)·비활성 색상을 만드세요.'
        ]
      },
      comparison: {
        title: '가독성 미달 버튼과 WCAG AA 충족 컬러 토큰 비교',
        invalidLabel: '접근성 실패 (밝은 배경 + 흰 글씨 = 약 2.1:1)',
        invalidCode: `background: #38bdf8;
color: #ffffff; /* WCAG AA 4.5:1 기준 미달 */`,
        validLabel: 'WCAG AA 통과 대비 토큰 (5.1:1 이상)',
        validCode: `background: #0284c7;
color: #ffffff; /* 일반 텍스트 및 버튼 WCAG AA 통과 */`,
        explanation: 'HSL 색상(H)은 유지한 채 명도만 낮추면(#38bdf8 -> #0284c7) 브랜드 통일성을 지키면서도 WCAG AA 4.5:1 가독성 기준을 안정적으로 충족합니다.'
      },
      performance: {
        title: 'colord 경량 연산과 오프스크린 Canvas 팔레트 분석',
        body: '색상 변환과 배색 계산은 마이크로초 단위로 처리되며, 업로드 이미지의 팔레트 추출 역시 서버 업로드 없이 브라우저 Canvas 픽셀 스캔으로 로컬 수행됩니다.',
        points: [
          '최근 선택한 색상 히스토리를 보며 후보 컬러를 빠르게 오가며 비교할 수 있습니다.',
          '초고화질 RAW 이미지 대신 스크린샷/로고 파일을 넣으면 모바일에서도 즉시 추출됩니다.'
        ]
      },
      security: {
        title: '미공개 디자인 시안 및 스포이드 권한 보호',
        body: '팔레트 추출을 위해 올린 브랜드 로고나 미공개 앱 UI 시안은 외부 서버로 전송되지 않고 기기 내부 Canvas에서만 분석됩니다. EyeDropper 역시 사용자가 클릭한 단일 픽셀만 읽습니다.',
        points: [
          '대외비 프로젝트 목업 이미지의 색상 코드를 안전하게 추출할 수 있습니다.',
          '브라우저 EyeDropper API는 사용자의 명시적 클릭 액션 없이는 화면을 읽을 수 없습니다.'
        ]
      },
      devEnvironment: {
        title: 'CSS 커스텀 프로퍼티, Tailwind v4 및 Figma 연동',
        body: 'HSL 표기법으로 CSS 변수를 설계하면 색상 일관성을 유지한 채 다크 모드 변형을 만들기 쉬우며, 확인한 HEX·RGB 코드는 Tailwind 테마나 Figma 스타일에 즉시 반영할 수 있습니다.',
        points: [
          '최신 CSS는 공백 구분 rgb(59 130 246 / 0.8) 문법을 기본 지원합니다.',
          '인쇄물 발주 시에는 본 도구의 수학적 CMYK 참고치 외에 인쇄소 ICC 프로파일(FOGRA/SWOP) 검수가 필요합니다.'
        ]
      },
      limitations: {
        title: 'EyeDropper 브라우저 호환성과 비ICC CMYK 변환 한계',
        body: '웹 표준 EyeDropper API는 데스크톱 Chrome·Edge 등 Chromium 기반 브라우저에서만 동작하며 Safari·Firefox·대부분의 모바일 브라우저에서는 숨겨집니다. CMYK는 ICC 프로파일 없는 수식 근사치입니다.',
        points: [
          'Safari나 모바일 환경에서는 이미지 업로드 팔레트 추출 기능을 대신 활용하세요.',
          '상업 인쇄 정밀 색상은 반드시 Photoshop/Illustrator의 ICC 색 관리 프로파일로 최종 교정해야 합니다.'
        ]
      }
    },
    ja: {
      principles: {
        title: 'HEX・RGB・HSL・CMYK変換とWCAG 2.1コントラスト判定',
        body: 'colord（a11y・cmyk・harmonies・namesプラグイン）を用いて各色空間を相互変換し、白/黒テキストに対するWCAG相対輝度コントラスト比（AA 4.5:1 / AAA 7.0:1）を算出します。',
        points: [
          '補色・類似色・トライアド・テトラード配色生成と透明度（Alpha）調整に対応しています。',
          '画面スポイト（EyeDropper）およびCanvasによる画像パレット抽出機能を搭載しています。'
        ]
      },
      errorAnalysis: {
        title: 'コントラスト不足とRGB/CMYK色域ギャップの原因',
        body: '明るい水色（#38bdf8）に白文字を置くと見た目が綺麗でもコントラスト比は2.1:1に留まりアクセシビリティ基準を満たせません。また鮮やかなsRGB蛍光色はCMYK印刷時にくすみます。',
        points: [
          'HTMLメールなど古いクライアント向けには8桁HEX（#RRGGBBAA）よりrgba()が無難です。',
          'ライト・ダーク両テーマの背景に対して別々にコントラスト比を検証してください。'
        ]
      },
      productionCases: {
        title: 'デザインシステム策定・ロゴ抽出・UIアクセシビリティ監査',
        body: '画面上の参考カラーをスポイト取得したり、ロゴ画像をドロップして主要カラーパレットを自動抽出したりしながら、TailwindやFigma投入前にWCAG適合を確認できます。',
        points: [
          '未公開プロダクトのスクリーンショットから主要HEXコードを数秒で抽出可能です。',
          'HSLの明度（L%）だけを調整すると統一感のあるhover・active色を作れます。'
        ]
      },
      comparison: {
        title: 'コントラスト不足ボタンとWCAG AA適合トークンの比較',
        invalidLabel: '不適合（明るい背景＋白文字＝約2.1:1）',
        invalidCode: `background: #38bdf8;
color: #ffffff; /* WCAG AA（4.5:1以上）を満たさない */`,
        validLabel: 'WCAG AA適合トークン（5.1:1以上）',
        validCode: `background: #0284c7;
color: #ffffff; /* 通常テキストおよびボタンでAA基準合格 */`,
        explanation: 'HSLの色相を保ったまま明度を落とす（#38bdf8 -> #0284c7）ことで、ブランドカラーの一貫性を保ちつつWCAG AA 4.5:1基準を達成できます。'
      },
      performance: {
        title: 'colordの軽量計算とローカルCanvas抽出',
        body: '色空間計算はマイクロ秒単位で動作し、画像のカラー抽出もサーバー送信なしのオフスクリーンCanvas走査で完結します。',
        points: [
          '履歴機能を使って候補色を切り替えながらバランスを比較できます。',
          '超高解像度写真よりスクリーンショットやロゴの方がモバイルでも高速に抽出されます。'
        ]
      },
      security: {
        title: '未公開UIデザインのローカルパレット抽出',
        body: 'カラー抽出にアップロードした画像が外部サーバーへ送られることはありません。またEyeDropperはユーザーが明示した1ピクセルのみを読み取ります。',
        points: [
          '社外秘モックアップ画像の配色分析も安全にブラウザ内で完結します。',
          'EyeDropperはユーザーの操作なしに画面をキャプチャすることはありません。'
        ]
      },
      devEnvironment: {
        title: 'CSS変数・Tailwind CSS・Figma連携',
        body: 'HSL値でCSSカスタムプロパティを組むとダークモード用の階調展開が容易になり、WCAG検証済みのHEX値はそのままTailwind設定やFigmaへ反映できます。',
        points: [
          'モダンCSSではスペース区切りのrgb(59 130 246 / 0.8)記法が標準サポートされています。',
          '印刷入稿時は本ツールの数学的CMYK変換値を目安とし、ICCプロファイルで最終校正してください。'
        ]
      },
      limitations: {
        title: 'EyeDropper対応ブラウザと非ICC CMYKの制約',
        body: 'EyeDropper APIは主にデスクトップ版Chromium系ブラウザ（Chrome/Edge）限定で、Safari・Firefox・大半のモバイル端末では利用できません。CMYK値も簡易換算値となります。',
        points: [
          'Safariやスマホでは代わりに「画像からパレット抽出」機能をご利用ください。',
          '商業印刷の色合わせにはJapan ColorやSWOPなどのICCプロファイル変換が必要です。'
        ]
      }
    }
  },
  'qr-code': {
    en: {
      principles: {
        title: 'Reed-Solomon Error Correction (L/M/Q/H) & Quiet Zone',
        body: 'Generates ISO/IEC 18004 QR matrices via qrcode.react supporting Text/URL, Wi-Fi (WIFI:T:WPA;S:...;;), vCard Contacts, Mailto, and SMS payloads, with customizable L (7%), M (15%), Q (25%), and H (30%) Reed-Solomon recovery, colors, margins, and center logo overlays.',
        points: [
          'Exports both crisp vector SVG (infinite print DPI scaling) and raster PNG via Canvas.',
          'Margin (Quiet Zone) surrounds the matrix with white padding so camera scanners locate finder squares reliably.'
        ]
      },
      errorAnalysis: {
        title: 'Unscannable QR Codes: Low Contrast, Missing Quiet Zone & Oversized Logos',
        body: 'Print failures rarely mean broken encoders—they happen when dark foregrounds are inverted on dark backgrounds without flipping colors, margin is trimmed to 0, or a giant center logo exceeds the chosen ECC level.',
        points: [
          'Always keep foreground significantly darker than background; inverted light-on-dark fails older scanners.',
          'Never set Error Correction to L (7%) when embedding a center logo—use H (30%) or Q (25%).'
        ]
      },
      productionCases: {
        title: 'Office Wi-Fi Cards, Print Posters (SVG) & Mobile Auth Links',
        body: 'Generate guest Wi-Fi QR cards so visitors connect without typing keys, download vector SVGs for high-resolution posters/packaging, and distribute vCard contact cards on conference badges.',
        points: [
          'Use SVG export for Adobe Illustrator, Figma, or physical print signage so edges stay razor sharp.',
          'Switch dense long URLs to short slugs before printing small physical stickers (<2 cm wide).'
        ]
      },
      comparison: {
        title: 'Dense Low-ECC Inverted QR vs. High-Contrast Scannable QR',
        invalidLabel: 'Failure-prone (L 7% ECC with logo + 0 margin + low contrast)',
        invalidCode: `ECC: "L" (7%)
Margin: 0 modules
Foreground: #60a5fa on Background: #f1f5f9
Center Logo: Yes (obscures >10% of matrix!)`,
        validLabel: 'Reliably Scannable Configuration',
        validCode: `ECC: "H" (30%)
Margin: 4 modules (Quiet Zone preserved)
Foreground: #0f172a on Background: #ffffff
Center Logo: Optional small emblem (<18% area)`,
        explanation: 'High contrast (#0f172a on #ffffff), a 4-module Quiet Zone, and H-level (30%) Reed-Solomon redundancy allow scanners to recover symbols even with center logos or minor print scuffs.'
      },
      performance: {
        title: 'Client-Side Canvas & SVG Vector Export',
        body: 'QR modules compute instantaneously inside React without calling external image APIs (unlike deprecated third-party QR URL services that break or track scans).',
        points: [
          'Test your printed size physically with two different phone cameras before mass printing.',
          'SVG files are tiny (<5 KB) and scale from business cards up to exhibition banners.'
        ]
      },
      security: {
        title: 'Zero Tracking Redirects & Private Wi-Fi Credentials',
        body: 'Many "free" online QR sites secretly wrap your link through their own tracking shortener or log Wi-Fi WPA passwords. DevToolz encodes the exact raw string purely inside your browser with zero tracking.',
        points: [
          'Wi-Fi SSIDs/passwords and private vCards never touch any remote server.',
          'Generated QR codes never expire because they contain direct data rather than third-party redirect links.'
        ]
      },
      devEnvironment: {
        title: 'Payload Formatting Standards (WIFI / BEGIN:VCARD / mailto)',
        body: 'Built-in forms automatically escape Wi-Fi semicolons/colons and format standard vCard 3.0 N/FN/TEL/EMAIL/ORG blocks so iOS and Android native cameras recognize actions natively.',
        points: [
          'Short URLs keep QR version (grid density) small, allowing fast focus even in dim lighting.',
          'Always reserve PNG exports for web/slides and SVG exports for vector print layout tools.'
        ]
      },
      limitations: {
        title: 'Logo CORS Export Constraints & Physical Capacity Caps',
        body: 'If you pass an external Center Logo image URL whose server lacks CORS headers, browser Canvas security blocks PNG export (though SVG display works). Also, storing >1 KB of plain text creates ultra-dense grids unreadable by phone cameras.',
        points: [
          'Keep external logo images CORS-enabled or omit logos when downloading strict raster PNGs.',
          'Limit QR payloads to concise URLs (<200 chars) or structured Wi-Fi/vCard snippets for effortless scanning.'
        ]
      }
    },
    ko: {
      principles: {
        title: '리드-솔로몬 오류 정정(L/M/Q/H)과 여백(Quiet Zone)',
        body: 'qrcode.react를 기반으로 텍스트/URL, Wi-Fi 접속, vCard 연락처, 이메일, SMS 규격을 ISO/IEC 18004 QR 매트릭스로 생성합니다. L(7%)~H(30%) 오류 복원율, 색상, 여백(Margin), 중앙 로고 삽입과 PNG·SVG 다운로드를 지원합니다.',
        points: [
          'SVG 다운로드는 확대해도 깨지지 않는 벡터 포맷으로 인쇄물·포스터 제작에 이상적입니다.',
          'Quiet Zone(외부 흰 여백)이 확보되어야 카메라 스캐너가 코너 탐지 패턴을 정확히 인식합니다.'
        ]
      },
      errorAnalysis: {
        title: '인식 불량 QR 원인: 저대비·여백 제로·과도한 중앙 로고',
        body: '인쇄 후 스마트폰이 인식을 못 하는 이유는 전경/배경 명암비 부족, Margin 0 설정으로 배경과 겹침, 또는 오류 복원율을 L(7%)로 둔 채 중앙에 큰 로고를 넣어 데이터를 가렸기 때문입니다.',
        points: [
          '전경색은 어둡게, 배경색은 밝게 유지하세요(배경이 어두운 반전 색상은 구형 스캐너가 못 읽습니다).',
          '로고를 넣을 때는 반드시 오류 정정 등급을 H(30%) 또는 Q(25%)로 높여야 합니다.'
        ]
      },
      productionCases: {
        title: '사내 게스트 Wi-Fi 카드, 인쇄용 SVG, 명함 vCard',
        body: '방문객이 비밀번호를 칠 필요 없는 Wi-Fi QR 카드 제작, 포스터·배너용 고해상도 SVG 추출, 컨퍼런스 명찰용 vCard 연락처 QR 생성에 즉시 활용됩니다.',
        points: [
          'Figma나 Illustrator 편집, 대형 인쇄물에는 반드시 PNG 대신 SVG 다운로드를 사용하세요.',
          '긴 추적 파라미터가 붙은 URL은 단축 링크로 줄여 QR 격자 밀도를 낮추면 작은 스티커에서도 잘 찍힙니다.'
        ]
      },
      comparison: {
        title: '인식 실패 QR 설정과 안정적 스캔 가능 설정 비교',
        invalidLabel: '인식 실패 위험 설정 (L 7% 로고 삽입 + 여백 0 + 저대비)',
        invalidCode: `ECC: "L" (7%)
Margin: 0 모듈
전경색: #60a5fa / 배경색: #f1f5f9
중앙 로고: 있음 (코드 면적 10% 이상 손실)`,
        validLabel: '안정적인 스캔 보장 설정',
        validCode: `ECC: "H" (30%)
Margin: 4 모듈 (Quiet Zone 확보)
전경색: #0f172a / 배경색: #ffffff
중앙 로고: 소형 엠블럼 (18% 이하 유지)`,
        explanation: '뚜렷한 명암비, 4모듈 여백(Margin), H(30%) 오류 정정 등급을 맞추면 중앙 로고가 있거나 인쇄가 살짝 오염되어도 1초 내에 안정적으로 인식됩니다.'
      },
      performance: {
        title: '클라이언트 즉시 생성과 영구적 직접 인코딩',
        body: '외부 QR API 서버를 거치지 않고 브라우저 Canvas·SVG로 즉시 생성되므로 네트워크 지연이 없으며, 서비스 종료로 링크가 깨질 염려가 없는 순수 정적 QR을 얻습니다.',
        points: [
          '대량 인쇄 발주 전 실물 크기로 1장 출력해 iOS/Android 카메라로 각각 테스트하세요.',
          'SVG 파일은 수 KB 수준으로 가볍고 어떤 해상도에서도 경계선이 선명합니다.'
        ]
      },
      security: {
        title: '추적 리다이렉트 없음 및 Wi-Fi 암호 로컬 보호',
        body: '일부 무료 QR 사이트는 URL을 자사 추적 단축 링크로 몰래 감싸거나 만료를 걸어 유료 결제를 유도합니다. DevToolz는 입력 원문을 그대로 로컬 인코딩하며 Wi-Fi 비밀번호도 서버로 보내지 않습니다.',
        points: [
          '생성한 QR 코드는 중간 서버를 경유하지 않으므로 평생 만료되지 않습니다.',
          '사내 와이파이 비밀번호나 개인 연락처 vCard도 브라우저 내부에서만 처리됩니다.'
        ]
      },
      devEnvironment: {
        title: '표준 페이로드 포맷(WIFI / vCard 3.0 / mailto)',
        body: 'Wi-Fi SSID 특수문자 이스케이프와 vCard 3.0(N, FN, TEL, EMAIL, ORG) 명세를 자동 조립하므로 별도 문법 암기 없이 iOS/Android 기본 카메라 연동을 구현할 수 있습니다.',
        points: [
          '문자 길이가 짧을수록 QR 버전(격자 수)이 단순해져 어두운 실내에서도 빠르게 초점이 맞습니다.',
          '웹/PPT 삽입에는 PNG를, 인쇄 디자인 툴에는 SVG 포맷을 선택하세요.'
        ]
      },
      limitations: {
        title: '외부 로고 이미지 CORS 제한과 최대 용량 한계',
        body: '외부 URL 로고를 넣을 때 해당 이미지 서버가 CORS를 허용하지 않으면 브라우저 보안 정책상 PNG Canvas 다운로드가 차단될 수 있습니다. 또한 1KB가 넘는 긴 텍스트는 격자가 너무 촘촘해져 스캔이 어렵습니다.',
        points: [
          'PNG 저장이 막힐 경우 CORS가 허용된 로고 URL을 쓰거나 로고를 비우고 SVG로 받으세요.',
          '원활한 스캔을 위해 URL·텍스트 길이는 200자 이내로 간결하게 유지하는 것이 좋습니다.'
        ]
      }
    },
    ja: {
      principles: {
        title: 'リード・ソロモン誤り訂正（L/M/Q/H）とクワイエットゾーン',
        body: 'qrcode.reactによりテキスト/URL、Wi-Fi接続、vCard連絡先、メール、SMS形式のQRコードをISO/IEC 18004準拠で生成します。L(7%)〜H(30%)誤り訂正、配色、余白、中央ロゴ設定、PNG/SVG出力に対応します。',
        points: [
          'SVG出力は拡大縮小で劣化しないベクター形式のためポスターや印刷入稿に最適です。',
          '周囲の余白（Margin / クワイエットゾーン）がないとカメラが切り出し位置を認識できません。'
        ]
      },
      errorAnalysis: {
        title: '読み取れないQRの典型原因：低コントラスト・余白ゼロ・巨大ロゴ',
        body: '読み取り失敗の多くは、濃淡コントラスト不足、背景と同化するMargin 0設定、または誤り訂正レベルL(7%)のまま中央に大きなロゴを置いて復元限界を超えてしまうことが原因です。',
        points: [
          '前景を暗く・背景を明るく保つのが鉄則です（白黒反転は古いリーダーで失敗しやすい）。',
          'ロゴを載せる場合は誤り訂正レベルを必ずH（30%）またはQ（25%）に設定してください。'
        ]
      },
      productionCases: {
        title: 'オフィスWi-Fiカード・印刷用SVG・名刺vCard',
        body: '来客向けWi-Fi自動接続カード、高精細ポスター用のSVGベクター出力、展示会バッジ用のvCard連絡先QRなどを広告トラッキングなしで作成できます。',
        points: [
          'IllustratorやFigma、紙媒体の印刷にはPNGではなくSVGダウンロードを選んでください。',
          '長い計測パラメータ付きURLは短縮してからQR化するとセルが粗くなり読み取りやすくなります。'
        ]
      },
      comparison: {
        title: '読み取り不安定な設定と確実にスキャンできるQR設定',
        invalidLabel: '失敗しやすい設定（L 7% ＋ 余白0 ＋ 低コントラスト）',
        invalidCode: `ECC: "L" (7%)
Margin: 0 モジュール
前景色: #60a5fa / 背景色: #f1f5f9
中央ロゴ: あり（データ領域を10%超欠損）`,
        validLabel: '高信頼スキャン設定',
        validCode: `ECC: "H" (30%)
Margin: 4 モジュール（クワイエットゾーン確保）
前景色: #0f172a / 背景色: #ffffff
中央ロゴ: 小型アイコン（面積18%以下）`,
        explanation: '高いコントラスト、4モジュール余白、H(30%)誤り訂正を確保することで、中央ロゴや多少の小傷があってもカメラが瞬時に復元・認識します。'
      },
      performance: {
        title: 'ローカル即時生成とリンク切れのない永久QR',
        body: '外部のQR生成APIに依存せずブラウザ内のCanvas/SVGで直接描画するため、外部サービス終了によるリンク切れや通信遅延が起きません。',
        points: [
          '大量印刷の前には実寸で1枚プリントし、iOSとAndroid両方の標準カメラでテストしてください。',
          'SVGファイルは数KBと軽量で、名刺から大型看板までシャープに出力できます。'
        ]
      },
      security: {
        title: 'トラッキングリダイレクト排除とWi-Fiパスワード保護',
        body: '無料QRサイトの一部はURLを自社の計測リダイレクトへ勝手に変換したり有効期限を設けたりします。本ツールは入力内容をそのままブラウザ内で直接エンコードし、Wi-Fiパスワードも送信しません。',
        points: [
          '仲介サーバーを経由しないためQRコードに有効期限がありません。',
          '社内Wi-Fi情報や個人のvCard連絡先もブラウザ外へ送信されません。'
        ]
      },
      devEnvironment: {
        title: '標準ペイロード形式（WIFI / vCard 3.0 / mailto）',
        body: 'Wi-Fi形式のエスケープやvCard 3.0（N・FN・TEL・EMAIL・ORG）書式を自動生成するため、iOS/Androidの標準カメラアプリでそのままアクション連携が動きます。',
        points: [
          '文字数が少ないほどQRコードのバージョン（セル密度）が下がり、暗所でもピントが合いやすくなります。',
          'Web・資料スライドにはPNG、印刷レイアウトにはSVGを使い分けてください。'
        ]
      },
      limitations: {
        title: '外部ロゴURLのCORS制約とデータ容量上限',
        body: '外部URLの中央ロゴ画像サーバーがCORSを許可していない場合、ブラウザのCanvas保護によりPNGダウンロードがブロックされることがあります。また1KB超の長文はセルが細かすぎて読めなくなります。',
        points: [
          'PNG保存できない場合はCORS対応画像を使うか、ロゴを外す・SVGで保存してください。',
          '確実な読み取りのため、URLやテキストは200文字以内に収めることを推奨します。'
        ]
      }
    }
  },
  'image-compressor': {
    en: {
      principles: {
        title: 'HTML5 Canvas Re-Encoding & Lossy WebP/JPEG Compression',
        body: 'Renders images onto an in-browser HTML5 <canvas> at original pixel dimensions using high-quality image smoothing and exports via canvas.toDataURL() as WebP (or preserves transparent PNG at quality 100), stripping bloat metadata.',
        points: [
          'Adjusts lossy compression quality interactively while comparing original vs compressed file byte size.',
          'Canvas re-encoding automatically strips hidden EXIF GPS coordinates and camera metadata.'
        ]
      },
      errorAnalysis: {
        title: 'Quality-vs-Size Misconceptions & PNG-to-JPEG Black/White Fill',
        body: 'Exporting a small 8-bit indexed PNG or already optimized WebP at quality 100 via Canvas can occasionally emit a slightly larger uncompressed RGBA stream, and stripping alpha without white matte turns shadows solid.',
        points: [
          'When compressing non-transparent JPEG assets, DevToolz fills a clean white backdrop before Canvas drawing.',
          'Check the compressed byte badge—if WebP at 95% exceeds an already optimized original, lower quality to 75–85%.'
        ]
      },
      productionCases: {
        title: 'Core Web Vitals (LCP), Privacy EXIF Scrubbing & Blog Assets',
        body: 'Shrink multi-megabyte smartphone/Figma PNG captures into compact WebP assets before publishing blog posts, e-commerce listings, or SaaS landing heroes to slash LCP load times.',
        points: [
          'Quality 75–85% WebP typically reduces raw PNG/JPEG weight by 60–85% with imperceptible visual loss.',
          'Automatically purges GPS location and device serial tags from photos before public upload.'
        ]
      },
      comparison: {
        title: 'Bloated Uncompressed Camera Asset vs. Web-Ready 80% WebP',
        invalidLabel: 'Unoptimized Hero Asset (hurts LCP & mobile data)',
        invalidCode: `hero-banner.png (3.8 MB, 2400x1600)
Contains embedded ICC/EXIF chunks + full lossless RGBA inflation`,
        validLabel: 'Web-Optimized 80% WebP Output',
        validCode: `hero-banner.webp (~290 KB, 2400x1600, quality: 80)
>90% smaller payload, EXIF stripped, crisp Core Web Vitals LCP`,
        explanation: 'Switching bloated PNG screenshots or raw photos to 80% quality WebP preserves visual sharpness while reducing transfer bytes by up to 10x.'
      },
      performance: {
        title: 'Client-Side Canvas Encoding & Mobile Battery/RAM Bounds',
        body: 'Zero upload latency means megabyte photos compress inside your browser tab immediately. Extremely large 50 MP+ camera RAW/TIFF files consume high Canvas bitmap RAM (width × height × 4 bytes).',
        points: [
          'A 6000×4000 image requires ~96 MB uncompressed RGBA Canvas memory while encoding.',
          'Revoke object URLs and download optimized outputs cleanly in single sessions.'
        ]
      },
      security: {
        title: 'Zero Server Photo Uploads & EXIF GPS Stripping',
        body: 'Unlike cloud image compressors that receive private family photos, ID scans, or confidential UI mocks, HTML5 Canvas processes pixels locally and never transmits your image file.',
        points: [
          'Re-drawing onto Canvas inherently drops camera GPS coordinates, timestamps, and serial numbers.',
          'Safe for compressing confidential product roadmaps, receipts, and internal slide graphics.'
        ]
      },
      devEnvironment: {
        title: 'Modern <picture> Fallbacks, Sharp CLI & Next/Vite Assets',
        body: 'Drop exported .webp files into public/assets/, pair width/height attributes to prevent CLS layout shifts, and batch large static folders with sharp-cli or cwebp during CI builds.',
        points: [
          'Set loading="lazy" on below-the-fold images and fetchpriority="high" only on hero LCP images.',
          'Always verify compressed PNG transparency at 80% WebP vs 100% PNG depending on your target browsers.'
        ]
      },
      limitations: {
        title: 'Pixel Dimension Retention, Animation & Transparency Tradeoffs',
        body: 'Image Compressor keeps original pixel width and height rather than resizing pixels, and static Canvas draws only frame 1 of animated GIFs/WebPs.',
        points: [
          'Selecting Quality 100 on PNG retains lossless PNG format; lower quality converts to lossy WebP.',
          'Animated GIF/APNG/WebP animations flatten into a single still frame when processed via Canvas.'
        ]
      }
    },
    ko: {
      principles: {
        title: 'HTML5 Canvas 재인코딩과 WebP/PNG 손실·무손실 압축 원리',
        body: '원본 해상도를 유지한 채 고품질 보간 설정으로 HTML5 <canvas>에 다시 그리고 canvas.toDataURL()을 통해 고효율 WebP(품질 100의 PNG는 투명도 보존 PNG)로 변환·압축합니다.',
        points: [
          '품질 슬라이더(Quality)를 조절하며 원본 대비 압축 후 바이트 용량 감소율을 즉시 비교할 수 있습니다.',
          'Canvas 재드로잉 과정에서 숨겨진 EXIF GPS 위치·기기 메타데이터가 자연스럽게 제거됩니다.'
        ]
      },
      errorAnalysis: {
        title: '품질 100% 시 용량 역전 현상과 알파 채널 처리 주의점',
        body: '이미 최적화된 8비트 인덱스 PNG를 품질 100으로 재저장하면 Canvas RGBA 비트맵이 오히려 커질 수 있습니다. 반대로 투명도가 필요한 이미지는 JPEG 대신 WebP로 저장해야 투명 배경이 유지됩니다.',
        points: [
          '비투명 이미지 변환 시 Canvas 배경을 깨끗한 흰색(#FFFFFF)으로 먼저 채워 검은 아티팩트를 막습니다.',
          '결과 용량이 예상보다 크면 품질을 75~85% 수준으로 낮춰 WebP 손실 압축 이점을 얻으세요.'
        ]
      },
      productionCases: {
        title: 'Core Web Vitals(LCP) 개선, EXIF 위치 제거, 블로그 최적화',
        body: '수 MB짜리 스마트폰 사진이나 Figma 캡처 PNG를 80% WebP로 줄여 웹사이트 초기 로딩(LCP) 속도를 높이고, 블로그·커머스 상세 페이지 이미지 트래픽을 대폭 절감합니다.',
        points: [
          '품질 75~85% WebP 설정만으로도 육안 차이 없이 용량을 60~85%까지 줄이는 경우가 많습니다.',
          '커뮤니티나 포트폴리오 업로드 전 카메라 GPS 위치 정보(EXIF)를 로컬에서 안전하게 지울 수 있습니다.'
        ]
      },
      comparison: {
        title: '비대한 무압축 PNG 배너와 80% WebP 웹 최적화 비교',
        invalidLabel: '비최적화 원본 배너 (LCP 지연 및 데이터 과소비)',
        invalidCode: `hero-banner.png (3.8 MB, 2400x1600)
내장 ICC/EXIF 메타데이터 + 무압축 RGBA 비트맵 부피`,
        validLabel: '80% 품질 WebP 웹 최적화 결과',
        validCode: `hero-banner.webp (~290 KB, 2400x1600, quality: 80)
90% 이상 용량 절감, EXIF 자동 제거, LCP 속도 대폭 개선`,
        explanation: '고해상도 PNG 캡처나 원본 사진을 80% 품질 WebP로 변환하면 선명도를 유지하면서도 네트워크 전송량을 최대 1/10 수준으로 줄일 수 있습니다.'
      },
      performance: {
        title: '서버 업로드 없는 즉시 압축과 고화소 비트맵 RAM 주의',
        body: '원격 압축 서버로 업로드·대기하는 과정 없이 브라우저에서 즉시 압축됩니다. 다만 5,000만 화소 이상 초대형 사진은 디코딩 시 Canvas RAM(가로×세로×4바이트)을 많이 사용합니다.',
        points: [
          '예: 6000×4000 픽셀 이미지는 처리 순간 브라우저 메모리 약 96MB를 점유합니다.',
          '웹 게시용이라면 사전에 디스플레이 필요 해상도(예: 1600px)에 맞춰 둔 이미지를 압축하면 효과가 극대화됩니다.'
        ]
      },
      security: {
        title: '민감 사진 서버 미전송 및 EXIF 프라이버시 세척',
        body: '신분증, 영수증, 미공개 사내 UI 캡처 등을 클라우드 압축 사이트에 올릴 필요가 없습니다. 모든 픽셀 처리는 기기 내부 HTML5 Canvas에서만 실행됩니다.',
        points: [
          'Canvas 재인코딩 특성상 원본 사진의 촬영 위치(GPS), 기기 모델명 등 민감한 EXIF 태그가 파기됩니다.',
          '로컬 메모리 객체 URL로만 처리되어 외부 서버에 사본이 남지 않습니다.'
        ]
      },
      devEnvironment: {
        title: '<img> width/height 속성, Sharp CLI 및 빌드 최적화',
        body: '압축한 .webp 파일을 프로젝트 assets에 넣고 HTML <img width height>를 명시해 레이아웃 밀림(CLS)을 막으세요. 수백 장 일괄 처리는 CI에서 sharp-cli 또는 cwebp를 병행합니다.',
        points: [
          '첫 화면(Hero) 이미지에는 fetchpriority="high", 하단 이미지에는 loading="lazy"를 적용하세요.',
          '투명 로고는 WebP(품질 80~90%) 또는 무손실 PNG(품질 100%) 결과를 육안 비교해 선택하세요.'
        ]
      },
      limitations: {
        title: '원본 해상도 유지, 애니메이션 정지 및 포맷 제약',
        body: '본 압축기는 가로×세로 픽셀 리사이징 없이 화질/포맷 압축에 집중하며, 움직이는 GIF·애니메이션 WebP를 넣으면 Canvas 특성상 첫 번째 프레임 정지 이미지로 변환됩니다.',
        points: [
          'PNG 입력에서 품질 100%를 선택하면 PNG 포맷을 유지하고, 그 외 품질은 고압축 WebP로 출력됩니다.',
          '고정밀 의료·인쇄 원본 보관에는 무손실 원본 파일을 별도로 백업해 두세요.'
        ]
      }
    },
    ja: {
      principles: {
        title: 'HTML5 Canvas再エンコードとWebP/PNG圧縮機構',
        body: '元のピクセル解像度を保ったまま高品質補間でHTML5 <canvas>へ描画し、canvas.toDataURL()によって高効率WebP（PNGかつ品質100時は透過PNG維持）へ変換・圧縮します。',
        points: [
          '品質スライダーを調整しながら元ファイルサイズと圧縮後バイト数を即座に比較できます。',
          'Canvas再描画により画像に埋め込まれたEXIF位置情報やカメラ属性も自動的に除去されます。'
        ]
      },
      errorAnalysis: {
        title: '品質100でのサイズ増加現象とアルファ透過の扱い',
        body: 'すでに最適化済みの8bit PNGを品質100で再エンコードするとRGBA展開によりサイズが増えることがあります。また透過を保ちたい場合はJPEGではなくWebP変換が有効です。',
        points: [
          '非透過画像の描画前には白背景（#FFFFFF）を敷いて不要な透過黒ずみを防ぎます。',
          'サイズ削減効果が薄い場合は品質スライダーを75〜85%へ下げてWebP圧縮を効かせてください。'
        ]
      },
      productionCases: {
        title: 'Core Web Vitals（LCP）改善・EXIF削除・ブログ資産軽量化',
        body: '数MBのスマホ写真やFigmaスクリーンショットを80% WebPへ軽量化し、LPや記事ページのLCP表示速度改善と帯域コスト削減を実現します。',
        points: [
          '品質75〜85%のWebPなら見た目の劣化をほぼ感じずにファイル容量を60〜85%削減できます。',
          'SNSや外部サービスへ公開する前に写真のGPS位置メタデータをローカルで安全に消去できます。'
        ]
      },
      comparison: {
        title: '肥大化した無圧縮PNGとWeb最適化80% WebPの比較',
        invalidLabel: '未最適化アセット（LCP悪化・通信量過多）',
        invalidCode: `hero-banner.png (3.8 MB, 2400x1600)
埋め込みICC/EXIFチャンク＋巨大な可逆RGBAデータ`,
        validLabel: 'Web最適化済み 80% WebP',
        validCode: `hero-banner.webp (~290 KB, 2400x1600, quality: 80)
90%以上の容量削減、EXIF除去済み、LCP高速化`,
        explanation: '高解像度PNGキャプチャを品質80%のWebPへ変換するだけで、鮮明さを維持したままデータ転送量を約1/10まで圧縮できます。'
      },
      performance: {
        title: 'サーバー送信不要の即時処理と超高画素RAM消費',
        body: 'アップロード待ちゼロでブラウザ内完結で圧縮されます。ただし5,000万画素超の巨大な生写真ではCanvas展開時にwidth×height×4バイトのメモリを消費します。',
        points: [
          '例：6000×4000px画像は展開時に約96MBのRGBAメモリを使用します。',
          '大量に圧縮する場合はブラウザから生成したObject URLを順に保存して整理してください。'
        ]
      },
      security: {
        title: '機密画像非送信とEXIFプライバシー保護',
        body: '本人確認書類や領収書、社外秘UIモックアップを外部サーバーにアップロードする必要はありません。ピクセル処理は端末内のHTML5 Canvasだけで完結します。',
        points: [
          'Canvasへの再描画によって撮影日時・端末型番・GPS座標といったEXIF情報が消去されます。',
          '外部サーバーに履歴やキャッシュが一切残りません。'
        ]
      },
      devEnvironment: {
        title: '<img>サイズ指定・Sharp CLI・ビルドパイプライン併用',
        body: '生成した.webp画像をプロジェクトへ配置し<img width height>でCLS（レイアウトずれ）を防ぎましょう。数百枚の自動一括処理にはCIでsharp-cliやcwebpを併用できます。',
        points: [
          'ファーストビュー画像にはfetchpriority="high"、画面外にはloading="lazy"を指定します。',
          '透過ロゴ等は品質80〜90%のWebPと品質100%のPNGを見比べて採用してください。'
        ]
      },
      limitations: {
        title: 'ピクセル寸法維持とアニメーション画像の仕様',
        body: '解像度（幅・高さ）のリサイズは行わず画質・フォーマット圧縮に特化しています。またアニメーションGIFやアニメーションWebPを入力した場合、Canvas仕様上1フレーム目の静止画になります。',
        points: [
          '元がPNGで品質100を指定した場合はPNG形式を維持し、それ以外はWebPとして出力します。',
          '印刷入稿用のマスターデータは劣化のない元ファイルも別途保管してください。'
        ]
      }
    }
  }
};
