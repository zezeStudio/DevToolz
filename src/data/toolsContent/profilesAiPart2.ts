import { ToolProfile } from './types';

export const aiToolProfilesPart2: ToolProfile[] = [
  {
    id: 'system-prompt',
    relatedArticleIds: ['prompt-engineering-best-practices', 'json-parsing-strategies'],
    locale: {
      en: {
        engineBadge: 'JSON-Only System Contract · Typed Field Builder · Markdown Fence Strip Rule',
        capabilities: [
          {
            title: 'Visual Role + Typed Field Schema Compiler',
            desc: 'Pairs custom assistant persona instructions with typed extraction fields (string, number, boolean, array) and field-level semantic hints.'
          },
          {
            title: 'Strict JSON.parse()-Safe System Directive',
            desc: 'Emits explicit non-markdown, zero-prose output rules engineered for legacy or local models lacking native response_format flags.'
          },
          {
            title: 'Product Extraction Sample & One-Click Copy',
            desc: 'Loads a four-field e-commerce extractor preset and compiles clean copy-ready system instructions in browser memory.'
          }
        ],
        headings: {
          capabilitiesTitle: 'JSON System Prompt Builder & Field Contract Controls',
          capabilitiesSub: 'Builds deterministic extraction instructions enforcing JSON.parse()-compatible outputs across Claude, GPT, and Gemini.',
          howToUseTitle: 'How to Define Persona Rules & Target JSON Output Fields',
          exampleTitle: 'Extraction Persona & Fields to Strict JSON System Prompt',
          inputLabel: 'System Role & Target Output Fields',
          outputLabel: 'Compiled JSON-Enforcing System Prompt',
          troubleshootingTitle: 'Eliminating Markdown Code Fences & Conversational Preamble',
          troubleshootingSub: 'Fix ```json fence wrapping, trailing notes, and invalid numeric string formatting from models.',
          principlesTitle: 'In-Context JSON Templates vs Native Structured Outputs',
          principlesSub: 'When prompt-level JSON contracts suffice and when to combine them with response_format schemas.',
          securityTitle: 'System Prompt Privacy & Mandatory Server JSON.parse() Guards',
          securitySub: 'Prompt instructions reduce formatting errors but never replace schema validation on parsed LLM responses.',
          faqTitle: 'JSON System Prompt Generator Frequently Asked Questions',
          resourcesTitle: 'System Prompt Guides, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: 'JSON.parse() 무결성 지시문 · 타입별 필드 빌더 · 코드펜스 억제 규칙',
        capabilities: [
          {
            title: '역할(Role) + 추출 필드 타입·설명 통합 빌더',
            desc: '시스템 페르소나와 원하는 출력 키의 타입(string/number/boolean/array) 및 필드 설명을 추가해 구조화된 템플릿을 자동 조합합니다.'
          },
          {
            title: '마크다운·군더더기 배제 JSON-Only 시스템 프롬프트 생성',
            desc: '모델이 JSON 앞뒤에 불필요한 인사말이나 ```json 코드 블록을 붙이지 않도록 명시적 제약 문구를 자동 삽입합니다.'
          },
          {
            title: '상품 정보 추출 샘플 및 원클릭 복사',
            desc: 'productName·price·inStock·tags 4개 필드 추출 예제를 바로 불러와 Claude/GPT/Gemini 시스템 프롬프트에 적용할 수 있습니다.'
          }
        ],
        headings: {
          capabilitiesTitle: 'JSON 시스템 프롬프트 빌더 및 출력 스키마 계약 기능',
          capabilitiesSub: '별도 API 스키마 옵션이 없거나 경량 모델에서도 파싱 가능한 JSON 응답을 유도하는 시스템 지시문을 만듭니다.',
          howToUseTitle: 'AI 역할과 출력 JSON 필드를 정의해 시스템 프롬프트 생성하기',
          exampleTitle: '실전 예제: 상품 데이터 추출 역할·필드 입력과 시스템 프롬프트 결과',
          inputLabel: '시스템 역할 설명 및 추출 필드 목록',
          outputLabel: '생성된 JSON 강제 시스템 프롬프트',
          troubleshootingTitle: '모델이 마크다운 백틱(```json)이나 부연 설명을 섞어 줄 때',
          troubleshootingSub: '코드 블록 출력, 문자열 숫자 혼용, 누락된 필드 기본값 처리 등 실전 파싱 오류를 해결합니다.',
          principlesTitle: '프롬프트 예시 템플릿 vs 네이티브 Structured Outputs 비교',
          principlesSub: '인컨텍스트 JSON 스키마 예시가 모델 어텐션에 미치는 영향과 프리필/API 스키마 병행 전략을 다룹니다.',
          securityTitle: '시스템 프롬프트 기밀 보호 및 백엔드 파싱 방어 원칙',
          securitySub: '프롬프트 규칙은 100% 강제가 아니므로 서버에서 JSON.parse() 예외 처리 및 타입 검증을 반드시 구현하세요.',
          faqTitle: 'JSON 시스템 프롬프트 생성기 자주 묻는 질문',
          resourcesTitle: '시스템 프롬프트 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: 'JSON.parse()準拠指示 · 型付きフィールド定義 · 余計な装飾抑止',
        capabilities: [
          {
            title: 'システム役割＋型付き出力フィールド視覚ビルダー',
            desc: 'ペルソナ指示に加えてstring/number/boolean/array型フィールドと詳細説明をGUIで定義し、JSONテンプレートを生成します。'
          },
          {
            title: 'Markdown装飾・前置き禁止のJSON-Only指示文合成',
            desc: 'JSON.parse()が失敗する余分な解説文やバッククォート装飾を抑制する制約指示を自動で組み立てます。'
          },
          {
            title: '商品情報抽出サンプル＆ワンクリックコピー',
            desc: '4項目抽出テンプレートをすぐ呼び出し、ローカルモデルや各LLM APIへそのまま投入できます。'
          }
        ],
        headings: {
          capabilitiesTitle: 'JSONシステムプロンプト生成機能と出力契約設計',
          capabilitiesSub: '多様なLLMから安定したJSON文字列を引き出すための役割指示・出力スキーマを一体化します。',
          howToUseTitle: '役割とJSONフィールドを設定して指示文を作成する手順',
          exampleTitle: '実践例：商品抽出仕様からJSON強制システムプロンプト生成',
          inputLabel: 'システム役割とターゲットJSONフィールド',
          outputLabel: '生成されたJSON強制システムプロンプト',
          troubleshootingTitle: '```jsonコードブロック混入や型ズレ出力の防止策',
          troubleshootingSub: '前置きテキスト付加、数値の文字列化、欠損キーによるパース例外への対処方法を解説します。',
          principlesTitle: 'インコンテキストJSON例示とStructured Outputsの使い分け',
          principlesSub: 'プロンプト制約がトークン生成分布に与える効果とネイティブJSONモード併用設計を紹介します。',
          securityTitle: '指示文の秘匿化とサーバー側パース・型検証の必須化',
          securitySub: 'プロンプト指示は確率的制御であるため、アプリ側で必ずJSON.parse()とスキーマ検証を行ってください。',
          faqTitle: 'JSONシステムプロンプト生成 よくある質問',
          resourcesTitle: 'システム設計ガイド・関連ツール・検証履歴'
        }
      }
    }
  },
  {
    id: 'prompt-variable-injector',
    relatedArticleIds: ['prompt-engineering-best-practices', 'regex-mastery-for-developers'],
    locale: {
      en: {
        engineBadge: '{{mustache}} Auto-Extractor · Live Slot Interpolation · Zero-Leak RAM',
        capabilities: [
          {
            title: 'Automatic {{variable}} Placeholder Detection',
            desc: 'Scans prompt templates via RegExp matchAll(/\\{\\{([^}]+)\\}\\}/g) and dynamically renders dedicated input fields for every unique variable.'
          },
          {
            title: 'Regex-Escaped Live Template Interpolation',
            desc: 'Escapes special characters in variable names cleanly and previews the compiled multi-variable prompt in real time.'
          },
          {
            title: 'Localized Marketing Sample & Instant Reset',
            desc: 'Bootstraps a product-copy multi-variable template to test persona, tone, and audience substitutions immediately.'
          }
        ],
        headings: {
          capabilitiesTitle: 'Dynamic {{variable}} Extraction & Live Prompt Rendering',
          capabilitiesSub: 'Detects template slots on the fly so teams can test reusable prompt templates with different inputs without manual search-and-replace.',
          howToUseTitle: 'How to Author Templates & Inject Dynamic Variables',
          exampleTitle: 'Mustache Template & Variable Values to Rendered Prompt',
          inputLabel: 'Prompt Template ({{var}}) & Injected Values',
          outputLabel: 'Compiled Variable-Substituted Prompt',
          troubleshootingTitle: 'Fixing Unreplaced {{var}} Placeholders & Nested Brace Clashes',
          troubleshootingSub: 'Handle whitespace inside braces, empty slots, and literal JSON double-braces inside prompt templates.',
          principlesTitle: 'Mustache Slot Parsing, Regex Escaping & Prompt Versioning',
          principlesSub: 'How deterministic template rendering separates prompt logic from runtime datasets.',
          securityTitle: 'Template Injection Boundaries & Unsent Variable Privacy',
          securitySub: 'Customer fields stay in local browser memory—guard untrusted variables with XML boundaries when passing to production LLMs.',
          faqTitle: 'Prompt Variable Injector Frequently Asked Questions',
          resourcesTitle: 'Prompt Template Guides, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: '{{변수}} 자동 스캔 추출 · 실시간 치환 프리뷰 · 정규식 안전 이스케이프',
        capabilities: [
          {
            title: '템플릿 내 {{variable}} 플레이스홀더 자동 인식',
            desc: '프롬프트 본문에서 {{변수명}} 패턴을 실시간 추출해 별도 설정 없이도 입력 폼 필드를 자동으로 생성합니다.'
          },
          {
            title: '특수문자 이스케이프 적용 실시간 문자열 치환',
            desc: '변수 이름의 정규식 메타문자를 안전하게 이스케이프 처리하고 모든 일치 구간을 동시에 반영해 미리보기를 갱신합니다.'
          },
          {
            title: '실무 마케팅 카피 샘플 내장 및 원클릭 복사',
            desc: '제품명·핵심 기능·톤앤매너·타깃 오디언스 예제를 즉시 테스트하고 완성된 프롬프트를 복사할 수 있습니다.'
          }
        ],
        headings: {
          capabilitiesTitle: '동적 {{변수}} 자동 감지 및 프롬프트 치환 기능',
          capabilitiesSub: '반복 사용하는 프롬프트 골격과 매번 바뀌는 입력 변수를 분리해 실수 없는 테스트 환경을 제공합니다.',
          howToUseTitle: '프롬프트 템플릿 작성 및 변수 값 주입 방법',
          exampleTitle: '실전 예제: {{변수}} 템플릿과 주입 값으로 완성된 프롬프트',
          inputLabel: '{{변수}} 포함 템플릿 및 입력 값',
          outputLabel: '변수가 모두 치환된 최종 프롬프트',
          troubleshootingTitle: '치환되지 않은 {{var}} 잔존 및 JSON 중괄호 충돌 해결',
          troubleshootingSub: '빈 값 입력 시 원본 플레이스홀더 유지 동작과 템플릿 내 리터럴 JSON 구분 방법을 설명합니다.',
          principlesTitle: '템플릿 파싱 정규식, 이스케이프 처리 및 프롬프트 재사용 설계',
          principlesSub: '코드와 프롬프트를 분리해 LangSmith/Git 환경에서 버전을 관리하는 실무 패턴을 정리했습니다.',
          securityTitle: '고객 데이터 로컬 처리 및 간접 프롬프트 인젝션 주의',
          securitySub: '외부 사용자 입력을 변수로 주입할 때는 Prompt Wrapper의 XML 태그 경계와 함께 사용하는 것이 안전합니다.',
          faqTitle: '프롬프트 변수 주입기 자주 묻는 질문',
          resourcesTitle: '프롬프트 엔지니어링 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: '{{変数}}自動スキャン抽出 · リアルタイム置換 · 安全エスケープ',
        capabilities: [
          {
            title: 'テンプレート内{{variable}}の自動検出と入力欄生成',
            desc: 'プロンプト本文から{{変数名}}をリアルタイム抽出し、重複を除いた専用入力フォームを即座に生成します。'
          },
          {
            title: '正規表現エスケープ対応の即時プレビュー置換',
            desc: '変数名に含まれる記号を安全にエスケープし、全箇所を一括置換した完成文をリアルタイム表示します。'
          },
          {
            title: '実務コピー作成サンプル＆ワンクリックコピー',
            desc: '商品名・特徴・トーン・ターゲット設定例を使って即座にバリエーション検証が可能です。'
          }
        ],
        headings: {
          capabilitiesTitle: '動的{{変数}}抽出とテンプレート合成機能',
          capabilitiesSub: '汎用プロンプトの骨格とテスト入力値を分離し、手作業の置換ミスや消し忘れを防ぎます。',
          howToUseTitle: 'テンプレート記法と変数注入のステップ別ガイド',
          exampleTitle: '実践例：{{変数}}テンプレートと設定値から完成プロンプト生成',
          inputLabel: '{{変数}}テンプレートおよびパラメータ値',
          outputLabel: '置換完了後のプロンプト出力',
          troubleshootingTitle: '未置換{{var}}残りやJSON波括弧の衝突トラブル解消',
          troubleshootingSub: '空欄時のフォールバック仕様やテンプレート内にJSON例を含める際の注意点を解説します。',
          principlesTitle: 'Mustache変数解析とテンプレートバージョン管理設計',
          principlesSub: '再利用可能なプロンプト資産化とコード分離運用のベストプラクティスを紹介します。',
          securityTitle: '変数のローカル保護と間接プロンプトインジェクション対策',
          securitySub: '外部入力を変数へ埋め込む際はXML境界タグ等で指示領域から隔離して運用してください。',
          faqTitle: 'プロンプト変数インジェクター よくある質問',
          resourcesTitle: 'プロンプト技術ガイド・関連ツール・検証履歴'
        }
      }
    }
  },
  {
    id: 'prompt-token-splitter',
    relatedArticleIds: ['llm-tokenization-and-context-budgets', 'rag-chunking-strategies-and-overlap'],
    locale: {
      en: {
        engineBadge: 'BPE Exact Slice (gpt-tokenizer) · Paragraph-Aware · Part N/M Wrappers',
        capabilities: [
          {
            title: 'Paragraph-Boundary BPE Token Partitioning',
            desc: 'Keeps double-newline paragraphs intact whenever possible and falls back to exact gpt-tokenizer decode() token slicing on oversized blocks.'
          },
          {
            title: 'Automatic Continuation Part [N/M] Context Headers',
            desc: 'Optionally injects [Part 1/M] Wait-for-More and [Final Part] synchronization prompts between split messages.'
          },
          {
            title: 'Live Total Token Badge & Per-Part Copy Tracking',
            desc: 'Shows live BPE token length while typing, warns when text already fits inside the limit, and tracks copied part numbers visually.'
          }
        ],
        headings: {
          capabilitiesTitle: 'BPE Token-Safe Document Splitting & Part Framing',
          capabilitiesSub: 'Splits giant logs, transcripts, or codebases by real token limits rather than crude character counts.',
          howToUseTitle: 'How to Split Long Prompts & Paste Multi-Part Contexts Safely',
          exampleTitle: 'Long Document Text to Token-Bounded [Part 1/M] Slices',
          inputLabel: 'Long Source Text & Max Tokens per Part',
          outputLabel: 'Token-Verified Multi-Part Slices',
          troubleshootingTitle: 'Handling Giant No-Break Logs & Multi-Byte UTF-8 Token Splits',
          troubleshootingSub: 'Understand how single giant paragraphs slice by raw token arrays and why UTF-8 characters stay intact.',
          principlesTitle: 'Paragraph Packing Greedy Algorithm vs Exact Token Array Slicing',
          principlesSub: 'Why greedy paragraph grouping preserves semantic readability and prevents runaway model replies mid-paste.',
          securityTitle: 'Client-Only Slicing & Multi-Turn Context Drift Boundaries',
          securitySub: 'Entirely client-side via gpt-tokenizer; note that chat web UIs still sum cumulative session history across parts.',
          faqTitle: 'Prompt Token Splitter Frequently Asked Questions',
          resourcesTitle: 'Context Window Guides, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: 'gpt-tokenizer BPE 정밀 분할 · 문단 보존 패킹 · Part [N/M] 지시문 삽입',
        capabilities: [
          {
            title: '문단(Paragraph) 경계 우선 BPE 토큰 분할',
            desc: '가능한 한 \\n\\n 문단 단위를 유지해 묶고, 단일 문단이 토큰 한도를 넘을 때만 gpt-tokenizer decode()로 정확히 자릅니다.'
          },
          {
            title: '연속 입력용 [Part N/M] 응답 대기 지시문 자동 첨부',
            desc: '여러 번 나눠 붙여넣을 때 LLM이 중간에 답변을 시작하지 않도록 Part 번호와 완료 전 대기 지시문을 자동 삽입할 수 있습니다.'
          },
          {
            title: '실시간 총 토큰 표기 및 파트별 복사 상태 추적',
            desc: '입력과 동시에 전체 BPE 토큰을 계산하며, 제한 이하일 때는 단일 파트 안내를 띄우고 복사한 파트 번호를 표시합니다.'
          }
        ],
        headings: {
          capabilitiesTitle: '정밀 토큰 분할 엔진 및 다중 파트 제어 기능',
          capabilitiesSub: '대용량 로그·회의록·코드베이스가 AI 입력 창 제한에 걸려 잘리지 않도록 BPE 토큰 기준으로 나눕니다.',
          howToUseTitle: '장문 프롬프트를 토큰 상한에 맞춰 안전하게 분할·전송하는 방법',
          exampleTitle: '실전 예제: 장문 원문과 4,000토큰 제한 기반 Part [1/N] 분할 결과',
          inputLabel: '긴 원본 문서 및 파트당 최대 토큰 설정',
          outputLabel: '대기 지시문이 포함된 Part별 분할 블록',
          troubleshootingTitle: '줄바꿈 없는 거대 로그 분할 및 누적 컨텍스트 초과 해결',
          troubleshootingSub: '한 문단이 상한보다 클 때의 강제 토큰 절단 규칙과 대화 세션 누적 토큰 계산 오해를 짚어줍니다.',
          principlesTitle: '문단 탐욕 패킹(Greedy Packing) 알고리즘과 BPE 디코딩 원리',
          principlesSub: '단어 중간 절단을 피하면서 모델 컨텍스트를 균등 분할하는 내부 동작 방식을 설명합니다.',
          securityTitle: '로컬 토큰 연산 및 다중 턴 컨텍스트 주의사항',
          securitySub: '원본 텍스트는 외부로 전송되지 않으며, 분할 입력 시 전체 세션 총 컨텍스트 한도를 넘지 않도록 여유분을 두세요.',
          faqTitle: '프롬프트 토큰 분할기 자주 묻는 질문',
          resourcesTitle: '컨텍스트 최적화 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: 'gpt-tokenizer BPE精密分割 · 段落保持パッキング · Part [N/M]指示挿入',
        capabilities: [
          {
            title: '段落境界優先のBPE実トークン分割',
            desc: '段落(\\n\\n)を極力崩さずパッキングし、単一段落が上限を超える場合のみgpt-tokenizerのdecode()で厳密分割します。'
          },
          {
            title: '分割入力用 [Part N/M] 待機プロンプト自動付加',
            desc: '分割投稿の途中でAIが回答を始めないよう、続編待機指示と最終パート通知ヘッダを自動付与できます。'
          },
          {
            title: 'リアルタイム総トークン表示＆パート別コピー管理',
            desc: '現在のBPEトークン数を即座に算出し、上限以内なら1パート案内を出してコピー済みパートをハイライトします。'
          }
        ],
        headings: {
          capabilitiesTitle: 'BPEトークン基準ドキュメント分割と連携機能',
          capabilitiesSub: '長大な議事録やログが文字数制限で欠落しないよう、BPEトークン数ベースで安全に分割します。',
          howToUseTitle: '長文テキストをトークン上限ごとに分割して順番投入する手順',
          exampleTitle: '実践例：長文原稿とトークン上限指定によるPart [1/N]出力',
          inputLabel: '分割対象テキストとパート上限トークン',
          outputLabel: '待機指示付き分割ブロック一覧',
          troubleshootingTitle: '改行なし巨大ログの強制分割と累計コンテキスト上限の罠',
          troubleshootingSub: '1段落超過時のトークン単位スライス挙動とチャット履歴累計計算の注意点を説明します。',
          principlesTitle: '段落パッキングとBPEトークン列デコードの仕組み',
          principlesSub: '文脈の可読性を保ちつつ文字化けなしでトークン上限に収める設計手法を解説します。',
          securityTitle: '完全ローカル計測と複数ターン送信時の留意点',
          securitySub: '入力はブラウザメモリのみで処理されます。チャットUI側の合計ウィンドウ上限を意識して余白を持たせてください。',
          faqTitle: 'プロンプトトークン分割ツール よくある質問',
          resourcesTitle: 'コンテキスト管理ガイド・関連ツール・検証履歴'
        }
      }
    }
  },
  {
    id: 'llm-parameter-playground',
    relatedArticleIds: ['prompt-engineering-best-practices', 'json-parsing-strategies'],
    locale: {
      en: {
        engineBadge: 'Interactive Decoding Simulator · Temp / Top-P / Freq & Pres Penalties',
        capabilities: [
          {
            title: 'Real-Time 4-Parameter Decoding Simulator',
            desc: 'Adjusts Temperature (0–2.0), Top-P (0–1.0), Frequency Penalty, and Presence Penalty sliders across Concrete, Fiction, and TypeScript Code scenarios.'
          },
          {
            title: 'Dynamic Causal Parameter Diagnostics Panel',
            desc: 'Explains in plain language how your exact active slider combination shifts deterministic greedy selection vs tail-vocabulary drift.'
          },
          {
            title: 'Instant Regime Presets & Hallucination Boundary Alerts',
            desc: 'Highlights when high Temperature (>1.0) combined with low Top-P or extreme penalties triggers incoherent output artifacts.'
          }
        ],
        headings: {
          capabilitiesTitle: 'Interactive Decoding Sliders & Real-Time Behavior Explanations',
          capabilitiesSub: 'Built as an interactive sandbox so developers build intuition before tuning live production LLM hyperparameters.',
          howToUseTitle: 'How to Experiment with Temperature, Top-P & Penalties',
          exampleTitle: 'Decoding Preset Comparison: Code Generation vs Creative Writing',
          inputLabel: 'Selected Scenario & Decoding Slider Preset',
          outputLabel: 'Simulated Output Style & Logit Effect',
          troubleshootingTitle: 'Why Randomness Crashes JSON Outputs or Loops Tokens',
          troubleshootingSub: 'Diagnose Temp=1.4+ syntax corruption, repeating boilerplate loops, and conflicting Temp+Top-P settings.',
          principlesTitle: 'Softmax Temperature Scaling, Nucleus (Top-P) & Penalty Math',
          principlesSub: 'Inside log-probability reweighting before next-token sampling in Transformer inference engines.',
          securityTitle: 'Deterministic Sandbox Scope & Model Provider Variance',
          securitySub: 'Zero network API calls—outputs illustrate mathematical tendencies across models whose exact ranges may vary slightly.',
          faqTitle: 'LLM Parameter Playground Frequently Asked Questions',
          resourcesTitle: 'LLM Sampling Guides, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: '인터랙티브 샘플링 샌드박스 · Temp / Top-P / 반복·화제 페널티',
        capabilities: [
          {
            title: 'Temperature · Top-P · Frequency · Presence 4축 실시간 시뮬레이션',
            desc: '단순 문장·소설·TypeScript 코드 시나리오를 선택하고 4가지 샘플링 슬라이더를 움직이며 출력 문체 변화를 즉시 체험합니다.'
          },
          {
            title: '현재 슬라이더 조합에 맞춘 실시간 인과 해설 패널',
            desc: '설정한 수치 구간별로 모델이 결정론적 출력, 보수적 어휘 선택, 환각·비문 위험 중 어디에 놓였는지 한국어로 바로 진단합니다.'
          },
          {
            title: '고온(>1.0) 붕괴 및 페널티 부작용 사전 학습',
            desc: '실제 API 토큰 비용을 쓰지 않고도 코드 생성용(저온)과 브레인스토밍용(중·고온) 최적 범위를 직관적으로 파악할 수 있습니다.'
          }
        ],
        headings: {
          capabilitiesTitle: 'LLM 디코딩 하이퍼파라미터 시뮬레이터 및 진단 기능',
          capabilitiesSub: '문서 파싱 도구가 아니라 확률 분포 조절 원리를 체득하는 인터랙티브 학습 샌드박스입니다.',
          howToUseTitle: '시나리오 선택 및 4가지 샘플링 파라미터 실험 방법',
          exampleTitle: '실전 예제: 코드 추출(저온) vs 창작 글쓰기(고온) 설정 비교',
          inputLabel: '테스트 주제 및 파라미터 프리셋 조합',
          outputLabel: '샘플링 성향 시뮬레이션 및 확률 분포 해석',
          troubleshootingTitle: 'JSON 파싱 실패 · 문장 무한 반복 · 횡설수설 원인 진단',
          troubleshootingSub: '높은 Temperature로 인한 문법 깨짐과 페널티 과다 설정 시 동의어 강제 치환 부작용을 해결합니다.',
          principlesTitle: 'Softmax 온도 스케일링 · Nucleus(Top-P) · 로짓 페널티 수식 원리',
          principlesSub: '트랜스포머 모델이 다음 토큰 확률 로짓(logit)을 변형해 단어를 고르는 수학적 메커니즘을 설명합니다.',
          securityTitle: '시뮬레이션 동작 범위 및 API 제공사별 범위 주의사항',
          securitySub: '본 화면은 API 과금 없는 로컬 시뮬레이션이며, Anthropic/Gemini/OpenAI마다 허용 최대 Temperature(1.0 vs 2.0)가 다릅니다.',
          faqTitle: 'LLM 파라미터 플레이그라운드 자주 묻는 질문',
          resourcesTitle: 'AI 샘플링 설계 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: '対話型デコードサンドボックス · Temp / Top-P / ペナルティ解析',
        capabilities: [
          {
            title: '4軸サンプリングスライダーのリアルタイム挙動可視化',
            desc: '短文・小説・TypeScriptコードの3題材を切り替えてTemperature・Top-P・Frequency・Presence Penaltyの変化を体感できます。'
          },
          {
            title: '現在値に応じた動的パラメータ診断解説パネル',
            desc: 'スライダーの組み合わせが語彙多様性・決定論性・ハルシネーション危険度のどこに位置するかを日本語で即解説します。'
          },
          {
            title: 'API課金ゼロで学べる高Temperature崩壊・反復挙動',
            desc: 'Temperature 1.0超の構文破綻やペナルティ過多による不自然表現を実費なしでテストできます。'
          }
        ],
        headings: {
          capabilitiesTitle: 'LLMサンプリングパラメータ体験・診断機能',
          capabilitiesSub: '変換ツールではなく、生成確率分布のチューニング感覚を養うインタラクティブ・プレイグラウンドです。',
          howToUseTitle: '題材切替と4パラメータの組み合わせ実験手順',
          exampleTitle: '実践例：コード生成(低温) vs 創作生成(中〜高温)の比較',
          inputLabel: '選択シチュエーションと各スライダー設定値',
          outputLabel: 'シミュレーション生成傾向とロジット解釈',
          troubleshootingTitle: 'JSON崩れ・同一フレーズ反復・意味崩壊の原因診断',
          troubleshootingSub: '高Temperatureによる括弧欠落やペナルティ過多時の文法破綻を防ぐ調整指針を解説します。',
          principlesTitle: 'Softmax温度スケーリングとNucleus(Top-P)サンプリング数理',
          principlesSub: 'Transformerの次トークン確率ロジットが各設定値でどう再重み付けされるかを説明します。',
          securityTitle: 'シミュレーション環境の範囲とAPI上限の違い',
          securitySub: '外部API通信なしのローカル学習環境です。実装時はOpenAI(0–2)とAnthropic/Gemini(上限差異)の仕様差にご注意ください。',
          faqTitle: 'LLMパラメータプレイグラウンド よくある質問',
          resourcesTitle: 'LLMチューニングガイド・関連ツール・検証履歴'
        }
      }
    }
  },
  {
    id: 'xml-guardrail-generator',
    relatedArticleIds: ['prompt-engineering-best-practices', 'regex-mastery-for-developers'],
    locale: {
      en: {
        engineBadge: 'XML Policy Guardrails · <![CDATA[]]> Isolation · Multi-Rule Compiler',
        capabilities: [
          {
            title: 'Structured <system_prompt> Hierarchy Compiler',
            desc: 'Organizes task persona, line-split numbered <rule> blocks, output templates, and input/output demonstrations into clean XML.'
          },
          {
            title: 'CDATA-Wrapped Output & Demonstration Payloads',
            desc: 'Automatically encloses <output_format> and <example> code snippets inside <![CDATA[...]]> shields to protect SQL, HTML, or operators like < and &.'
          },
          {
            title: 'Localized SQL Assistant Preset & Instant Copy',
            desc: 'Loads a PostgreSQL natural-language-to-SQL guardrail example in EN/KO/JA to verify constraint adherence immediately.'
          }
        ],
        headings: {
          capabilitiesTitle: 'XML Guardrail Tag Hierarchy & CDATA Safety Features',
          capabilitiesSub: 'Compiles high-compliance instruction guardrails for Anthropic Claude, Gemini, and strict enterprise agents.',
          howToUseTitle: 'How to Build CDATA-Protected XML Guardrail System Prompts',
          exampleTitle: 'SQL Assistant Rules & Examples to XML Guardrail Prompt',
          inputLabel: 'Task, Line-Separated Rules & Example Schema',
          outputLabel: 'Compiled <system_prompt> XML Guardrail',
          troubleshootingTitle: 'Stopping Tag Breakout, Unescaped Operators & Rule Drift',
          troubleshootingSub: 'Prevent code snippets containing < or </task> from confusing LLM XML structural boundaries.',
          principlesTitle: 'Hierarchical XML Delimiters, Negative Constraints & CDATA Isolation',
          principlesSub: 'Why granular <rule> tags improve constraint recall over dense prose paragraphs.',
          securityTitle: 'Prompt Guardrail Boundaries & Server Defense-in-Depth',
          securitySub: 'Runs locally in RAM; prompt XML guardrails guide model behavior but never replace server RBAC or SQL parameterization.',
          faqTitle: 'XML Guardrail Generator Frequently Asked Questions',
          resourcesTitle: 'Guardrail Engineering Guides, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: '<system_prompt> 계층 가드레일 · <![CDATA[]]> 안전 격리 · 규칙 분해기',
        capabilities: [
          {
            title: '<task> · <rules> · <output_format> · <example> 계층 컴파일',
            desc: '역할 설명과 줄바꿈 단위 제약 규칙(<rule>), 출력 양식, 입출력 예시를 LLM이 잘 따르는 계층형 XML 태그로 컴파일합니다.'
          },
          {
            title: '<![CDATA[...]]> 기반 특수기호(<, >, &) 자동 격리',
            desc: '출력 포맷과 예제 블록 내부를 CDATA 섹션으로 자동 감싸 SQL·HTML·XML 부등호가 프롬프트 태그와 충돌하지 않게 보호합니다.'
          },
          {
            title: '다국어 PostgreSQL 어시스턴트 샘플 및 즉시 복사',
            desc: '언어 설정에 맞춘 SQL 번역 어시스턴트 예제를 바로 불러와 제약 준수율 차이를 실험할 수 있습니다.'
          }
        ],
        headings: {
          capabilitiesTitle: 'XML 가드레일 계층 구조 및 CDATA 보호 기능',
          capabilitiesSub: '서술형 문장에서 누락되기 쉬운 금지 규칙과 출력 포맷을 태그별 규칙 노드로 구조화합니다.',
          howToUseTitle: '작업·제약 규칙·예시 포맷을 XML 가드레일로 조립하는 방법',
          exampleTitle: '실전 예제: SQL 변환 규칙 입력과 CDATA 보호 XML 프롬프트 결과',
          inputLabel: '작업 정의 · 줄 단위 규칙 · 입출력 예시',
          outputLabel: '생성된 <system_prompt> XML 가드레일',
          troubleshootingTitle: '부등호 기호 충돌·닫는 태그 탈출·장황한 설명 억제 실패 해결',
          troubleshootingSub: 'SQL의 <, > 연산자나 사용자 입력 내 </task> 태그가 가드레일 구조를 깨는 문제를 차단합니다.',
          principlesTitle: '계층형 XML 태그와 <rule> 분리가 LLM 규칙 준수율을 높이는 원리',
          principlesSub: 'Claude·Gemini 공식 문서의 XML 태그 구조화 패턴과 Few-Shot 예시 통합 전략을 설명합니다.',
          securityTitle: '가드레일 프롬프트의 한계 및 백엔드 필수 검증 원칙',
          securitySub: 'XML 가드레일은 모델 응답 품질을 높이는 1차 장치일 뿐이며, SQL 파라미터 바인딩과 권한 검증을 대체할 수 없습니다.',
          faqTitle: 'XML 가드레일 생성기 자주 묻는 질문',
          resourcesTitle: '프롬프트 보안·설계 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: '<system_prompt>階層ガードレール · <![CDATA[]]>保護 · ルール分割',
        capabilities: [
          {
            title: '<task>/<rules>/<output_format>/<example>自動構造化',
            desc: 'タスク説明、改行ごとの<rule>リスト、期待フォーマット、入出力例をXMLタグ階層へ自動コンパイルします。'
          },
          {
            title: '<![CDATA[...]]>によるSQL・HTML記号の安全隔離',
            desc: '出力書式とサンプル例をCDATAセクションで包み、SQLやHTML内の<や&とXMLタグの衝突を防ぎます。'
          },
          {
            title: '多言語SQLアシスタント例＆即時コピー出力',
            desc: '日英韓のSQL変換ガードレール例をワンクリックで読み込み、ルール遵守型プロンプトを検証できます。'
          }
        ],
        headings: {
          capabilitiesTitle: 'XMLガードレール構成機能とCDATA保護設計',
          capabilitiesSub: '長文内で見落とされがちな禁止事項と出力規約を明示的なタグ構造として固定します。',
          howToUseTitle: 'タスク・制約・出力形式からXMLガードレールを作成する手順',
          exampleTitle: '実践例：SQL制約仕様からCDATA保護済みXMLプロンプト生成',
          inputLabel: 'タスク・行単位ルール・入出力サンプル',
          outputLabel: '生成された<system_prompt>ガードレール',
          troubleshootingTitle: '記号衝突・タグ抜け・マークダウン余剰出力の防止',
          troubleshootingSub: '不等号やコード内の終了タグ文字列による構造破綻を防ぐ実践ポイントを解説します。',
          principlesTitle: '階層XMLタグと個別<rule>分割が指示遵守率を上げる理由',
          principlesSub: 'Anthropic・Gemini推奨の構造化タグ設計とCDATA封じ込めの技術的背景を紹介します。',
          securityTitle: 'ローカル生成とアプリ側防御（Defense-in-Depth）の原則',
          securitySub: '入力はブラウザ内で完結しますが、SQL実行等では必ずパラメータ化クエリと権限検証を併用してください。',
          faqTitle: 'XMLガードレール生成 よくある質問',
          resourcesTitle: 'プロンプト安全設計ガイド・関連ツール・検証履歴'
        }
      }
    }
  },
  {
    id: 'few-shot-builder',
    relatedArticleIds: ['llm-function-calling-and-json-schema', 'prompt-engineering-best-practices'],
    locale: {
      en: {
        engineBadge: 'In-Context Few-Shot Compiler · Markdown / XML CDATA / JSON Pair Array',
        capabilities: [
          {
            title: 'Dynamic Multi-Pair Input/Output Demonstration Editor',
            desc: 'Adds, edits, and removes paired user input and assistant output shots cleanly without formatting errors.'
          },
          {
            title: '3-Format Output Switcher (Markdown, XML CDATA, JSON)',
            desc: 'Compiles the exact same demonstrations into User/Assistant Markdown blocks, CDATA-escaped XML <examples>, or structured JSON arrays.'
          },
          {
            title: 'Multilingual Classification Sample & Live Toggle',
            desc: 'Loads a localized sentiment + confidence classification benchmark in EN/KO/JA for immediate evaluation.'
          }
        ],
        headings: {
          capabilitiesTitle: 'Few-Shot Example Pair Editor & Multi-Format Compiler',
          capabilitiesSub: 'Builds clean in-context learning examples that anchor tone, classification labels, and output formatting.',
          howToUseTitle: 'How to Curate Edge-Case Shots & Compile Prompt Formats',
          exampleTitle: 'Paired Input/Output Shots to Markdown, XML & JSON Output',
          inputLabel: 'Curated Input/Output Shot Pairs & Format Toggle',
          outputLabel: 'Compiled Few-Shot Demonstration Block',
          troubleshootingTitle: 'Fixing Shot Contamination, Label Skew & Conflicting Format Rules',
          troubleshootingSub: 'Prevent models from copying sample content literally or drifting when examples lack edge cases.',
          principlesTitle: 'In-Context Learning Mechanics, Shot Diversity & 2–5 Shot Sizing',
          principlesSub: 'Why balanced demonstrations outperform verbose zero-shot instructions for formatting and classification accuracy.',
          securityTitle: 'Local Example Curation & Real-PII Scrubbing Before Sharing',
          securitySub: 'Never paste real customer names or tickets verbatim into few-shot templates—anonymize demonstrations locally first.',
          faqTitle: 'Few-Shot Builder Frequently Asked Questions',
          resourcesTitle: 'In-Context Prompting Guides, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: 'In-Context Few-Shot 빌더 · Markdown / XML CDATA / JSON 배열 전환',
        capabilities: [
          {
            title: '다중 입력·출력(Input/Output) 예제 쌍 동적 편집',
            desc: '원하는 수만큼 입출력 예제 쌍을 추가·삭제하며 일관된 응답 패턴과 라벨 형식을 손쉽게 설계합니다.'
          },
          {
            title: 'Markdown · XML CDATA · JSON 3종 포맷 즉시 컴파일',
            desc: '동일한 학습 예제를 챗봇형 Markdown(User/Assistant), XML(<examples> + CDATA), JSON 배열 중 목적에 맞게 즉시 변환합니다.'
          },
          {
            title: '다국어 감정 분류 샘플 및 실시간 포맷 비교',
            desc: '감정·신뢰도 분류 2-Shot 샘플을 바로 불러와 포맷별 토큰 구조와 가독성을 비교할 수 있습니다.'
          }
        ],
        headings: {
          capabilitiesTitle: 'Few-Shot 예제 쌍 편집기 및 3종 출력 포맷 컴파일러',
          capabilitiesSub: '장황한 규칙 설명 대신 대표 입출력 본보기를 제시해 LLM 분류·포맷 정확도를 끌어올립니다.',
          howToUseTitle: '대표·경계 사례 예제 구성 및 출력 포맷 선택 방법',
          exampleTitle: '실전 예제: 감정 분류 2-Shot 입력과 Markdown / XML 컴파일 결과',
          inputLabel: '입출력 예제(Shot) 쌍 및 포맷 선택',
          outputLabel: '컴파일된 Few-Shot 프롬프트 블록',
          troubleshootingTitle: '예제 내용 그대로 복제·라벨 편향·형식 충돌 해결',
          troubleshootingSub: '예제 개수가 너무 적거나 한쪽 라벨만 편중될 때 발생하는 모델 편향과 오동작을 교정합니다.',
          principlesTitle: 'In-Context Learning 원리와 2~5개 균형 잡힌 샷(Shot) 설계법',
          principlesSub: '챗 API(User/Assistant) 대비 XML·JSON 포맷의 유리한 상황과 엣지 케이스 배치 기준을 다룹니다.',
          securityTitle: '로컬 편집 원칙 및 고객 원문 비식별화 필수 수칙',
          securitySub: '예제에 실제 고객 상담 원문이나 이메일·계좌번호를 넣지 말고 반드시 익명화된 더미 데이터로 구성하세요.',
          faqTitle: 'Few-Shot 빌더 자주 묻는 질문',
          resourcesTitle: 'Few-Shot 프롬프트 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: 'In-Context Few-Shotコンパイラ · Markdown / XML CDATA / JSON配列',
        capabilities: [
          {
            title: '入出力ペア(Shot)の動的追加・編集・削除UI',
            desc: '複数の入力と期待出力のペアをGUI上で整然と管理し、表記揺れのないお手本セットを作成できます。'
          },
          {
            title: 'Markdown・XML CDATA・JSONの3形式ワンクリック出力',
            desc: '同じ例文セットを対話風Markdown、CDATA保護XML<examples>、JSONデータ配列へ即座にコンパイルします。'
          },
          {
            title: '多言語感情分析2-Shotサンプル内蔵',
            desc: '感情分類サンプルを読み込み、プロンプト形式ごとのトークン効率や構造差をすぐ比較できます。'
          }
        ],
        headings: {
          capabilitiesTitle: 'Few-Shot例文ビルダーとマルチフォーマット出力機能',
          capabilitiesSub: '冗長な説明の代わりに具体的な入出力例を示し、LLMの出力安定性と分類精度を高めます。',
          howToUseTitle: '代表的な入出力ペアを作成し形式変換する手順',
          exampleTitle: '実践例：感情分類2-Shotペアから構造化プロンプト生成',
          inputLabel: '入力・期待出力ペアと出力フォーマット選択',
          outputLabel: 'コンパイル済みFew-Shotブロック',
          troubleshootingTitle: '例文丸写し・ラベル偏り・指示矛盾のトラブル対策',
          troubleshootingSub: '偏った教師例による予測バイアスやフォーマット崩れを防ぐバランス調整法を解説します。',
          principlesTitle: 'In-Context Learningの仕組みと2〜5個エッジケース設計法',
          principlesSub: '対話API向けMarkdownと構造抽出向けXML・JSON形式の使い分け基準を紹介します。',
          securityTitle: 'ローカル作成環境と実データ匿名化の注意事項',
          securitySub: '顧客の実際の問い合わせ文や個人情報をそのままShot例へ流用せず、必ず匿名化ダミー例を使用してください。',
          faqTitle: 'Few-Shotビルダー よくある質問',
          resourcesTitle: 'プロンプト設計ガイド・関連ツール・検証履歴'
        }
      }
    }
  }
];
