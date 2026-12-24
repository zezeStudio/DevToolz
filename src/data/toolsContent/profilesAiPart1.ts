import { ToolProfile } from './types';

export const aiToolProfilesPart1: ToolProfile[] = [
  {
    id: 'function-calling-builder',
    relatedArticleIds: ['llm-function-calling-and-json-schema', 'prompt-engineering-best-practices'],
    locale: {
      en: {
        engineBadge: 'OpenAI Tools · Anthropic Tool Use · Gemini Function Declarations',
        capabilities: [
          {
            title: 'Multi-Provider Tool Schema Compiler',
            desc: 'Switches output syntax instantly between OpenAI Chat/Responses tools, Anthropic input_schema blocks, and Google Gemini function_declarations.'
          },
          {
            title: 'Nested Parameter, Enum & Required Controls',
            desc: 'Defines snake_case function names, strict primitive/array/object types, comma-separated enum constraints, and required parameter lists visually.'
          },
          {
            title: 'Production Sample & Copy-Ready JSON Payload',
            desc: 'Loads a working get_weather multi-parameter template and compiles syntax-valid JSON payloads directly in browser memory.'
          }
        ],
        headings: {
          capabilitiesTitle: 'Supported Agent Tool Formats & Parameter Builder',
          capabilitiesSub: 'Translates visual function definitions into OpenAI, Anthropic, and Gemini tool-calling schemas with zero manual bracket typos.',
          howToUseTitle: 'Step-by-Step Function Schema Definition Workflow',
          exampleTitle: 'Schema Builder Configuration to Provider Tool Payload',
          inputLabel: 'Visual Function & Parameter Definition',
          outputLabel: 'Compiled Multi-Provider Tool JSON',
          troubleshootingTitle: 'Resolving Provider Naming Rejections & Ambiguous Arguments',
          troubleshootingSub: 'Fix unsupported JSON Schema keywords, regex mismatches on tool names, and vague enum/description phrasing.',
          principlesTitle: 'How LLM Tool Calling Constrains Decoding & Formats Payloads',
          principlesSub: 'Why provider schemas diverge at top-level wrappers and how type hints guide deterministic model arguments.',
          securityTitle: 'Agent Execution Safety & Schema Exposure Boundaries',
          securitySub: 'Never inject credentials or unvalidated SQL/shell sinks into tool descriptions or generated model arguments.',
          faqTitle: 'Function Calling Builder Frequently Asked Questions',
          resourcesTitle: 'Prompt Engineering Guides, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: 'OpenAI Tools · Anthropic input_schema · Gemini 선언 스키마',
        capabilities: [
          {
            title: '3대 LLM 프로바이더 툴 스키마 즉시 변환',
            desc: '동일한 함수 정의를 OpenAI tools 배열, Anthropic input_schema, Google Gemini function_declarations 포맷으로 한 번에 컴파일합니다.'
          },
          {
            title: '파라미터 타입 · Enum 제한 · 필수(Required) 체크 UI',
            desc: 'string/integer/number/boolean/array/object 타입과 쉼표 구분 Enum 값, 필수 파라미터 배열을 코드 오타 없이 구성합니다.'
          },
          {
            title: '실전 날씨 조회 샘플 및 즉시 복사 JSON 생성',
            desc: '다중 파라미터 샘플을 원클릭으로 불러와 API 요청 바디에 바로 붙여넣을 수 있는 유효 JSON을 생성합니다.'
          }
        ],
        headings: {
          capabilitiesTitle: '지원 LLM 함수 호출 규격 및 파라미터 빌더 기능',
          capabilitiesSub: '모델 제공사마다 다른 툴 호출 최상위 JSON 래퍼 구조를 시각적 폼으로 통일 생성합니다.',
          howToUseTitle: '함수 정의 및 프로바이더별 JSON 스키마 생성 방법',
          exampleTitle: '실전 예제: 함수·파라미터 구성과 OpenAI/Gemini 변환 결과',
          inputLabel: '함수 이름 · 파라미터 타입 · Enum 설정',
          outputLabel: '생성된 프로바이더별 Tool Calling JSON',
          troubleshootingTitle: 'API 400 스키마 거부 오류 및 인자 추출 실패 해결',
          troubleshootingSub: '함수명 정규식 위반, 비어 있는 description, Enum 오표기 등 실무 에러를 진단합니다.',
          principlesTitle: 'LLM Function Calling 동작 원리 및 프로바이더별 차이',
          principlesSub: '모델이 스키마를 기반으로 구조화된 인자를 생성하는 원리와 LangChain/Vercel AI SDK 연동 팁을 다룹니다.',
          securityTitle: '에이전트 권한 분리 및 스키마 보안 주의사항',
          securitySub: '모델이 반환한 함수 인자는 신뢰할 수 없는 외부 입력으로 간주하고 서버에서 반드시 재검증해야 합니다.',
          faqTitle: 'Function Calling 빌더 자주 묻는 질문',
          resourcesTitle: 'AI 엔지니어링 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: 'OpenAI Tools · Anthropic input_schema · Gemini 関数宣言対応',
        capabilities: [
          {
            title: '3大LLMプロバイダ形式へのマルチコンパイラ',
            desc: '1つの関数定義からOpenAI tools、Anthropic input_schema、Google Gemini function_declarations形式へ即座に切り替えて出力します。'
          },
          {
            title: 'パラメータ型・Enum候補・必須項目の視覚的編集',
            desc: 'string/integer/boolean/array型やカンマ区切りのEnum制約、required配列を手書きミスなく設定できます。'
          },
          {
            title: '実務サンプル読み込みと即時コピーJSON出力',
            desc: 'get_weatherテンプレートを読み込み、APIリクエストにそのまま組み込める検証済みJSONを生成します。'
          }
        ],
        headings: {
          capabilitiesTitle: '対応LLMツール呼び出し形式とスキーマ構成機能',
          capabilitiesSub: 'プロバイダごとに異なるラッパー構造とパラメータ制約をローカル環境で統一生成します。',
          howToUseTitle: 'ステップ別 Function Calling スキーマ作成手順',
          exampleTitle: '実践例：パラメータ定義からAPIツールJSONへの変換',
          inputLabel: '関数名・型・Enum制約の定義',
          outputLabel: '生成されたTool Callingペイロード',
          troubleshootingTitle: 'APIスキーマ拒否エラーと引数抽出ミスの診断',
          troubleshootingSub: '関数名命名規則違反、説明不足による誤推論、未対応キーワードによる400エラーを解消します。',
          principlesTitle: 'LLM関数呼び出しのデコード制約と各社仕様の違い',
          principlesSub: 'JSON Schemaがトークン生成を誘導する仕組みとSDK統合ワークフローを解説します。',
          securityTitle: 'ツール実行権限とエージェントセキュリティ境界',
          securitySub: 'モデルが生成した引数は必ずサーバー側で認可・型検証した後に実処理へ渡してください。',
          faqTitle: 'Function Callingビルダー よくある質問',
          resourcesTitle: 'プロンプト技術ガイド・関連ツール・検証履歴'
        }
      }
    }
  },
  {
    id: 'json-schema-generator',
    relatedArticleIds: ['json-parsing-strategies', 'why-typescript-interfaces-matter'],
    locale: {
      en: {
        engineBadge: 'Structured Outputs · additionalProperties: false · Recursive Inference',
        capabilities: [
          {
            title: 'Strict additionalProperties: false Enforcement',
            desc: 'Automatically sets additionalProperties: false and populates complete required arrays on every nested object for OpenAI & Gemini Structured Outputs.'
          },
          {
            title: 'Integer vs Float & Homogeneous Array Inference',
            desc: 'Distinguishes JSON Schema integer from floating-point number via Number.isInteger() and derives item schemas for typed arrays.'
          },
          {
            title: 'File Upload, Sample Payload & Debounced Conversion',
            desc: 'Parses pasted JSON or local .json files in 500ms debounced cycles with instant syntax diagnostics.'
          }
        ],
        headings: {
          capabilitiesTitle: 'Structured Output Schema Inference Capabilities',
          capabilitiesSub: 'Produces strict, LLM-compliant object schemas directly from representative JSON payload examples.',
          howToUseTitle: 'How to Derive a Strict LLM JSON Schema from Sample Data',
          exampleTitle: 'Sample JSON Payload to Strict Structured Output Schema',
          inputLabel: 'Representative Sample JSON Payload',
          outputLabel: 'Strict JSON Schema (additionalProperties: false)',
          troubleshootingTitle: 'Fixing LLM Structured Output Rejection Errors',
          troubleshootingSub: 'Resolve missing required properties, omitted additionalProperties: false flags, and heterogeneous array ambiguity.',
          principlesTitle: 'Constrained Decoding, Recursive Inference & OpenAI/Gemini Rules',
          principlesSub: 'How recursive type inference walks objects and enforces grammar masks during LLM token sampling.',
          securityTitle: 'Sample Privacy, Empty Array Fallback & Optional Field Rules',
          securitySub: 'Replace sensitive production values before pasting and review empty-array fallback defaults manually.',
          faqTitle: 'JSON Schema Generator Frequently Asked Questions',
          resourcesTitle: 'Schema Validation Guides, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: 'Structured Outputs · additionalProperties: false · 재귀 스키마 추론',
        capabilities: [
          {
            title: 'LLM Structured Outputs 필수 strict 규칙 자동 적용',
            desc: '중첩 객체를 포함한 모든 object 노드에 additionalProperties: false와 전체 key 기반 required 배열을 자동 삽입합니다.'
          },
          {
            title: '정수(integer)·실수(number) 분리 및 배열 항목 추론',
            desc: 'Number.isInteger()로 integer/number를 정밀 구분하고 배열 첫 요소를 기준으로 items 하위 스키마를 도출합니다.'
          },
          {
            title: 'JSON 파일 업로드 · 샘플 로드 · 실시간 디바운스 변환',
            desc: '로컬 .json 파일을 읽거나 텍스트를 입력하면 500ms 디바운스 후 즉시 오류 검사와 스키마 컴파일을 수행합니다.'
          }
        ],
        headings: {
          capabilitiesTitle: 'Structured Output 스키마 추론 엔진 및 지원 기능',
          capabilitiesSub: 'OpenAI 및 Gemini의 엄격한 JSON Schema 제약을 샘플 데이터에서 자동 추출합니다.',
          howToUseTitle: '샘플 JSON으로 엄격한 AI 출력 스키마 생성하기',
          exampleTitle: '실전 예제: API 샘플 JSON에서 Strict JSON Schema 생성',
          inputLabel: '대표 JSON 응답 샘플',
          outputLabel: '생성된 Strict JSON Schema (additionalProperties: false)',
          troubleshootingTitle: 'OpenAI / Gemini 스키마 검증 거부 및 빈 배열 추론 해결',
          troubleshootingSub: 'additionalProperties 누락, required 불일치, 빈 배열 기본 타입 문제를 바로잡습니다.',
          principlesTitle: '재귀 타입 추론 및 LLM Constrained Decoding 원리',
          principlesSub: 'LLM이 스키마 CFG 문법 마스크를 통해 100% 유효한 JSON을 보장하는 메커니즘을 정리했습니다.',
          securityTitle: '샘플 데이터 보안 및 빈 배열·선택 필드 수동 검토 안내',
          securitySub: '빈 배열은 string으로 기본 추론되며 모든 필드가 required로 잡히므로 선택 항목은 직접 조정하세요.',
          faqTitle: 'JSON 스키마 생성기 자주 묻는 질문',
          resourcesTitle: 'JSON 스키마 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: 'Structured Outputs · additionalProperties: false · 再帰型推論',
        capabilities: [
          {
            title: 'Structured Outputs準拠の厳格制約を自動付与',
            desc: 'ネストされた全オブジェクトにadditionalProperties: falseと全キーを含むrequired配列を自動で組み込みます。'
          },
          {
            title: 'integer / number精密判定と配列アイテム型推論',
            desc: 'Number.isInteger()で整数と小数を区別し、配列先頭要素からitemsスキーマを再帰生成します。'
          },
          {
            title: 'ローカルファイル読込・デバウンス即時変換',
            desc: '.jsonファイル読込や貼り付けに対し500msデバウンスでリアルタイム構文診断とスキーマ出力を行います。'
          }
        ],
        headings: {
          capabilitiesTitle: 'JSON Schema推論機能とLLM互換ルール',
          capabilitiesSub: '代表的なJSONレスポンス例からOpenAI・Geminiの構造化出力対応スキーマを自動導出します。',
          howToUseTitle: 'サンプルJSONから厳格な出力スキーマを生成する手順',
          exampleTitle: '実践例：APIサンプルJSONからStrictスキーマへの変換',
          inputLabel: '代表的なJSONペイロード例',
          outputLabel: '生成されたStrict JSON Schema',
          troubleshootingTitle: 'APIスキーマ拒否・空配列デフォルトのトラブル対処',
          troubleshootingSub: 'additionalProperties未指定エラー、required欠落、空配列やユニオン型の扱いを修正します。',
          principlesTitle: '再帰AST推論と制約付きデコーディングの仕組み',
          principlesSub: 'モデル出力を文法レベルでJSON Schemaに適合させる内部メカニズムとSDK活用法を解説します。',
          securityTitle: '機密サンプル除外と任意フィールド調整の注意点',
          securitySub: 'ダミー値を用いたローカル変換と、optionalフィールド・空配列の手動調整ポイントを確認してください。',
          faqTitle: 'JSONスキーマ生成ツール よくある質問',
          resourcesTitle: 'スキーマ設計ガイド・関連ツール・検証履歴'
        }
      }
    }
  },
  {
    id: 'json-to-ts',
    relatedArticleIds: ['why-typescript-interfaces-matter', 'json-parsing-strategies'],
    locale: {
      en: {
        engineBadge: 'Recursive Interface Emitter · Root Name Customization · Client AST',
        capabilities: [
          {
            title: 'Recursive Nested TypeScript Interface Extraction',
            desc: 'Walks nested objects and arrays to emit distinct named export interface blocks automatically in browser memory.'
          },
          {
            title: 'Custom Root Name & Unsafe Key Quoting',
            desc: 'Customize the top-level interface identifier (e.g., ApiResponse) while safely quoting hyphenated or space-containing keys.'
          },
          {
            title: 'Union Pre-Sanitization & Null Safety Mapping',
            desc: 'Pre-normalizes simple documentation union annotations and maps null literals to explicit any | null annotations.'
          }
        ],
        headings: {
          capabilitiesTitle: 'TypeScript Interface Extraction & Typing Features',
          capabilitiesSub: 'Turns raw JSON API responses into strongly typed TypeScript interfaces ready for DTOs and React state.',
          howToUseTitle: 'How to Convert JSON Payloads into TypeScript Interfaces',
          exampleTitle: 'Nested JSON API Payload to Exported TypeScript Interfaces',
          inputLabel: 'Raw JSON Payload & Root Interface Name',
          outputLabel: 'Generated TypeScript Interface Definitions',
          troubleshootingTitle: 'Resolving Invalid JSON Keys, Empty Arrays & Mixed Elements',
          troubleshootingSub: 'Diagnose Trailing Commas, heterogeneous array shapes, and optional property patterns.',
          principlesTitle: 'Recursive Object Traversal, Naming Heuristics & Zod Workflows',
          principlesSub: 'How keys become PascalCase interfaces and how to pair static types with runtime validators.',
          securityTitle: 'API Response Privacy & Compile-Time vs Runtime Safety',
          securitySub: 'TypeScript interfaces erase at runtime—combine generated types with runtime parsing at network boundaries.',
          faqTitle: 'JSON to TypeScript Frequently Asked Questions',
          resourcesTitle: 'TypeScript Guides, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: '재귀 인터페이스 추출 · 루트 타입명 지정 · 안전 키 따옴표 처리',
        capabilities: [
          {
            title: '중첩 객체·배열 기반 다중 export interface 자동 분리',
            desc: '중첩 JSON 객체를 재귀 탐색하여 최상위 루트부터 하위 중첩 타입까지 깔끔한 TypeScript interface 블록으로 추출합니다.'
          },
          {
            title: '루트 인터페이스명 지정 및 특수 키 자동 이스케이프',
            desc: '기본 Root 명칭을 원하는 도메인 이름(UserResponse 등)으로 변경하고 하이픈·공백 포함 키를 자동 따옴표 처리합니다.'
          },
          {
            title: '유니온 힌트 전처리 및 null 안전 타입 매핑',
            desc: '간단한 문서용 파이프(|) 표기를 사전 정리해 파싱 오류를 줄이고 null 값은 any | null로 명시합니다.'
          }
        ],
        headings: {
          capabilitiesTitle: 'TypeScript 인터페이스 변환 기능 및 타입 추론 규칙',
          capabilitiesSub: '백엔드 API 응답 JSON을 프론트엔드 DTO·React 상태 타입 정의로 즉시 변환합니다.',
          howToUseTitle: 'JSON 응답을 TypeScript 인터페이스로 변환하는 방법',
          exampleTitle: '실전 예제: 중첩 사용자 JSON의 다중 TS 인터페이스 생성',
          inputLabel: 'JSON 응답 데이터 및 루트 이름 설정',
          outputLabel: '생성된 export interface 코드',
          troubleshootingTitle: '빈 배열(any[]), 이질적 배열, 비표준 JSON 파싱 오류 해결',
          troubleshootingSub: '배열 첫 요소 기준 추론의 한계와 JSON 문법 오류·선택적(?) 필드 보완법을 안내합니다.',
          principlesTitle: '재귀 키 탐색 원리 및 런타임 스키마 검증(Zod) 연계',
          principlesSub: 'PascalCase 서브 인터페이스 생성 규칙과 컴파일 타임·런타임 검증 조합 전략을 다룹니다.',
          securityTitle: '응답 샘플 기밀 보호 및 타입 소거(Type Erasure) 주의사항',
          securitySub: 'TypeScript 인터페이스는 런타임 검증을 수행하지 않으므로 외부 API 경계에서는 별도 검증이 필요합니다.',
          faqTitle: 'JSON → TS 변환기 자주 묻는 질문',
          resourcesTitle: 'TypeScript 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: '再帰Interface生成 · ルート名指定 · 特殊キー自動クォート',
        capabilities: [
          {
            title: 'ネスト構造からの複数export interface自動分割',
            desc: '入れ子のJSONオブジェクトと配列を再帰的に走査し、階層ごとに独立したTypeScriptインターフェースを生成します。'
          },
          {
            title: 'ルート型名カスタマイズと識別子安全化',
            desc: '最上位インターフェース名を自由に指定でき、ハイフン等の非識別子キーは自動でクォート処理されます。'
          },
          {
            title: 'null安全マッピングとリアルタイム構文エラー検出',
            desc: 'nullをany | nullとして明示し、無効なJSON構文は即時にエラー位置とともに通知します。'
          }
        ],
        headings: {
          capabilitiesTitle: 'TypeScript型定義生成機能と推論ルール',
          capabilitiesSub: 'APIレスポンスのJSONサンプルからそのまま使える型定義コードを一瞬で構築します。',
          howToUseTitle: 'JSONからTypeScriptインターフェースを生成する手順',
          exampleTitle: '実践例：ネストAPI応答からのマルチInterface出力',
          inputLabel: '入力JSONペイロード・ルート型名',
          outputLabel: '生成されたTypeScript型定義',
          troubleshootingTitle: '空配列any[]・混在配列・JSON構文エラーの対処法',
          troubleshootingSub: '先頭要素基準推論の注意点やオプショナルプロパティ(?)への手動調整ポイントを解説します。',
          principlesTitle: '再帰トラバーサルアルゴリズムとZod/Schema併用設計',
          principlesSub: 'キー名からのPascalCase命名則とコンパイル時型検査・実行時バリデーションの使い分けを紹介します。',
          securityTitle: '本番レスポンスの秘匿化と型消去(Type Erasure)の注意',
          securitySub: 'TS型はJavaScript実行時に消滅するため、外部入力境界では必ず実行時バリデーションを行ってください。',
          faqTitle: 'JSON→TS変換ツール よくある質問',
          resourcesTitle: 'TypeScript設計ガイド・関連ツール・検証履歴'
        }
      }
    }
  },
  {
    id: 'token-counter',
    relatedArticleIds: ['llm-tokenization-and-context-budgets', 'prompt-engineering-best-practices'],
    locale: {
      en: {
        engineBadge: 'cl100k_base BPE (gpt-tokenizer) · Real-Time Cost Matrix · Zero-Upload',
        capabilities: [
          {
            title: 'Exact BPE Subword Tokenization via gpt-tokenizer',
            desc: 'Runs real cl100k_base byte-pair encoding locally in the browser—no character-division guesswork or external API calls.'
          },
          {
            title: 'Side-by-Side 6-Model Pricing Matrix',
            desc: 'Displays live token count, character count, word count, and estimated USD input/output pricing across GPT-4o, GPT-4 Turbo, Claude, and Gemini models.'
          },
          {
            title: 'Sample Prompt Presets & Confidential Local Analysis',
            desc: 'Inspects production code review prompts or proprietary RAG context entirely inside volatile client memory.'
          }
        ],
        headings: {
          capabilitiesTitle: 'Supported BPE Tokenizer & Multi-Model Pricing Matrix',
          capabilitiesSub: 'Computes real BPE token IDs via gpt-tokenizer and maps prompt length directly to 1M-token billing estimates.',
          howToUseTitle: 'How to Measure Prompt Tokens & Estimate API Costs',
          exampleTitle: 'Sample Engineering Prompt to BPE Token & Cost Breakdown',
          inputLabel: 'Prompt or System Context Text',
          outputLabel: 'Exact Token Count & Model Pricing Breakdown',
          troubleshootingTitle: 'Why Character Estimates Fail for CJK, Code & JSON Prompts',
          troubleshootingSub: 'Understand UTF-8 byte expansion in Korean/Japanese prompts and token overhead from repeated whitespace or symbols.',
          principlesTitle: 'How BPE Merging, Context Windows & 1M-Token Pricing Work',
          principlesSub: 'Inside subword frequency tables, o200k vs cl100k variance, and prompt caching economics.',
          securityTitle: 'Client-Side Prompt Confidentiality & Estimator Scope',
          securitySub: 'Your prompts never hit external APIs; note that Anthropic/Gemini use distinct tokenizers so non-OpenAI figures are approximations.',
          faqTitle: 'Token Counter Frequently Asked Questions',
          resourcesTitle: 'LLM Engineering Guides, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: 'cl100k_base BPE (gpt-tokenizer) · 6대 모델 단가 비교 · 로컬 연산',
        capabilities: [
          {
            title: 'gpt-tokenizer 기반 실제 BPE 서브워드 토큰 계측',
            desc: '단순 글자수 나눗셈이 아닌 실제 cl100k_base BPE 토크나이저를 브라우저에서 실행해 정확한 토큰 수를 계산합니다.'
          },
          {
            title: 'GPT-4o · Claude 3.5 · Gemini 1.5 실시간 비용 산출 표',
            desc: '입력과 동시에 토큰·문자·단어 수 및 주요 6개 LLM 모델의 100만 토큰당 입력/출력 예상 비용(USD)을 실시간 비교합니다.'
          },
          {
            title: '비공개 프롬프트·사내 문서 안전 검증',
            desc: '기업 내부 데이터나 RAG 문맥을 API 서버로 보내기 전 로컬 브라우저 메모리에서만 길이와 비용을 먼저 점검합니다.'
          }
        ],
        headings: {
          capabilitiesTitle: '지원 BPE 토크나이저 엔진 및 모델 비용 계산 기능',
          capabilitiesSub: '글자 수 추정이 아닌 실제 서브워드 병합 규칙으로 프롬프트 길이와 API 과금 규모를 미리 가늠합니다.',
          howToUseTitle: '프롬프트 토큰 수 계산 및 모델별 예상 비용 확인 방법',
          exampleTitle: '실전 예제: 코드 리뷰 프롬프트 입력과 토큰·비용 분석 결과',
          inputLabel: '측정할 프롬프트 또는 소스 코드 원문',
          outputLabel: '계측된 토큰 수 · 문자 통계 · 모델별 비용',
          troubleshootingTitle: '한국어·일본어·들여쓰기 코드에서 토큰이 급증하는 이유',
          troubleshootingSub: '영문 대비 비영어권 UTF-8 바이트 분할 현상과 불필요한 JSON 공백 토큰 낭비를 줄이는 법을 설명합니다.',
          principlesTitle: 'BPE(Byte-Pair Encoding) 분할 원리와 모델별 토크나이저 차이',
          principlesSub: 'cl100k_base·o200k_base·SentencePiece의 차이점과 Prompt Caching 비용 절감 구조를 정리했습니다.',
          securityTitle: '프롬프트 로컬 기밀 유지 및 비-OpenAI 추정 오차 안내',
          securitySub: '입력 텍스트는 서버로 전송되지 않으며, Claude/Gemini 비용은 cl100k 기준 근사치(±15%)로 표시됩니다.',
          faqTitle: 'AI 토큰 계산기 자주 묻는 질문',
          resourcesTitle: '프롬프트 최적화 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: 'cl100k_base BPE (gpt-tokenizer) · 6モデル単価比較 · ローカル実行',
        capabilities: [
          {
            title: 'gpt-tokenizerによる正確なBPEトークン計測',
            desc: '文字数割りの概算ではなく実際のcl100k_base BPEトークナイザをブラウザ内で動かし、精密にトークン数を算出します。'
          },
          {
            title: 'GPT-4o・Claude・Geminiリアルタイム料金見積表',
            desc: 'トークン・文字・単語数と同時に主要6モデルの1Mトークンあたり入力/出力予想コスト(USD)を比較表示します。'
          },
          {
            title: '機密プロンプトのサーバー非送信事前チェック',
            desc: '社外秘仕様書やRAGコンテキストを外部APIへ投げる前に、ローカルメモリ内だけで長さと予算を検証できます。'
          }
        ],
        headings: {
          capabilitiesTitle: 'BPEトークナイザ計測機能とモデル料金マトリクス',
          capabilitiesSub: '実際のサブワード分割アルゴリズムに基づいてプロンプト規模とAPI費用を見積もります。',
          howToUseTitle: 'トークン数とAPIコストを算出する手順',
          exampleTitle: '実践例：コードレビュープロンプトのトークン・コスト分析',
          inputLabel: '計測対象プロンプト・ドキュメント',
          outputLabel: 'BPEトークン数とモデル別コスト見積り',
          troubleshootingTitle: '日本語・コード・余分なインデントでトークンが膨らむ原因',
          troubleshootingSub: 'マルチバイトUTF-8分割やJSON空白過多による課金増を抑える実務テクニックを解説します。',
          principlesTitle: 'BPEサブワード統合アルゴリズムとトークナイザ間の差異',
          principlesSub: 'cl100k_base・o200k_base・SentencePieceの構造差とプロンプトキャッシュ活用法を紹介します。',
          securityTitle: '入力テキスト非送信ポリシーと近似誤差の範囲',
          securitySub: '入力はブラウザ外へ送信されません。なおClaude/Geminiの算出値はcl100k基準の近似値です。',
          faqTitle: 'トークン計算ツール よくある質問',
          resourcesTitle: 'LLM最適化ガイド・関連ツール・検証履歴'
        }
      }
    }
  },
  {
    id: 'llm-optimizer',
    relatedArticleIds: ['llm-tokenization-and-context-budgets', 'webassembly-and-local-processing'],
    locale: {
      en: {
        engineBadge: 'Directory Tree Compiler · Multi-File Markdown Packager · 1MB Text Guard',
        capabilities: [
          {
            title: 'Multi-File & Folder Upload via webkitRelativePath',
            desc: 'Imports entire source directories or individual files locally while automatically skipping binary payloads (null-byte check) and >1MB blobs.'
          },
          {
            title: 'Virtual Project Tree & Fenced Markdown Bundler',
            desc: 'Compiles an ASCII project directory outline followed by language-tagged Markdown code blocks with instant inline editing.'
          },
          {
            title: 'Direct Copy & Consolidated .md Download',
            desc: 'Tracks bundled character metrics and exports clean codebase-context.md documents without external repository access.'
          }
        ],
        headings: {
          capabilitiesTitle: 'Codebase Context Packaging & Filtering Capabilities',
          capabilitiesSub: 'Combines multi-file directory trees and fenced source blocks into clean single-prompt Markdown bundles.',
          howToUseTitle: 'How to Package Local Source Folders into LLM Context Markdown',
          exampleTitle: 'Uploaded Project Files to Consolidated Context Markdown',
          inputLabel: 'Uploaded Project Files & Inline Paths',
          outputLabel: 'Bundled Project Tree & Code Context Markdown',
          troubleshootingTitle: 'Avoiding Token Overflow, Lockfile Bloat & Binary Skipping',
          troubleshootingSub: 'Exclude node_modules, lockfiles, and build outputs before bundling so models stay sharp on architecture.',
          principlesTitle: 'How Context Ordering, Tree Maps & Lost-in-the-Middle Affect LLMs',
          principlesSub: 'Why leading with a project directory tree boosts cross-file reasoning and reduces refactoring hallucinations.',
          securityTitle: 'Local Read-Only File Access & Secret Filtering Checklist',
          securitySub: 'Files stay strictly in browser RAM; always omit .env files, private keys, and credentials before exporting.',
          faqTitle: 'LLM Code Context Packager Frequently Asked Questions',
          resourcesTitle: 'LLM Context Guides, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: '디렉터리 트리 생성 · 다중 소스 마크다운 번들러 · 1MB 바이너리 필터',
        capabilities: [
          {
            title: '폴더 전체 업로드(webkitRelativePath) 및 바이너리 자동 제외',
            desc: '소스 폴더나 여러 파일을 로컬에서 불러와 null 바이트 기반 바이너리 및 1MB 초과 파일을 자동 건너뛰고 텍스트 소스만 수집합니다.'
          },
          {
            title: '프로젝트 구조 트리 + 언어별 코드 블록 자동 결합',
            desc: '상단 Project Structure 트리와 각 파일의 상대 경로·확장자 기반 fenced 코드 블록을 한 번에 생성하고 인라인 편집도 지원합니다.'
          },
          {
            title: '원클릭 클립보드 복사 및 단일 .md 파일 다운로드',
            desc: '총 파일 수와 문자 길이를 확인한 뒤 Claude·ChatGPT·Gemini에 바로 첨부할 수 있는 통합 마크다운 문서를 내려받습니다.'
          }
        ],
        headings: {
          capabilitiesTitle: '코드베이스 LLM 컨텍스트 패키징 지원 기능',
          capabilitiesSub: '여러 소스 파일의 디렉터리 계층과 본문을 한 번에 읽을 수 있는 단일 마크다운 프롬프트로 묶습니다.',
          howToUseTitle: '로컬 프로젝트 폴더를 AI 질문용 마크다운으로 합치는 방법',
          exampleTitle: '실전 예제: 다중 프로젝트 파일 업로드와 통합 컨텍스트 출력',
          inputLabel: '선택한 소스 파일 목록 및 경로',
          outputLabel: '트리 구조 포함 단일 Markdown 컨텍스트',
          troubleshootingTitle: 'node_modules·락파일 토큰 폭주 및 바이너리 스킵 안내',
          troubleshootingSub: '컨텍스트 창을 낭비하는 lock 파일과 빌드 산출물을 제외해 모델 추론 정확도를 유지하세요.',
          principlesTitle: '프로젝트 트리 선행 배치와 LLM 코드 이해력 향상 원리',
          principlesSub: '파일 간 의존 관계를 먼저 제시해 환각 참조를 줄이는 컨텍스트 엔지니어링 기법을 설명합니다.',
          securityTitle: '로컬 읽기 전용 처리 및 .env·비밀키 제외 보안 수칙',
          securitySub: '코드는 서버로 업로드되지 않으나 복사·공유 전 .env, 인증서, 사내 비밀 키 포함 여부를 반드시 점검하세요.',
          faqTitle: 'LLM 코드 컨텍스트 번들러 자주 묻는 질문',
          resourcesTitle: 'AI 엔지니어링 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: 'ディレクトリツリー自動生成 · 複数ファイル統合 · 1MBバイナリ除外',
        capabilities: [
          {
            title: 'フォルダ一括読込とバイナリ・大容量ファイル自動スキップ',
            desc: 'webkitRelativePathでフォルダ階層を保持したまま読み込み、1MB超およびNULLバイト含有バイナリを自動除外します。'
          },
          {
            title: 'プロジェクトツリー＋拡張子別コードブロック生成',
            desc: '先頭の構造ツリーに続けて各ファイルのパス見出しとMarkdownコードフェンスを一括生成・編集できます。'
          },
          {
            title: '即時コピー＆Markdownドキュメント書き出し',
            desc: '文字数を把握しながら整理済みの単一コンテキストファイルをコピーまたはダウンロードできます。'
          }
        ],
        headings: {
          capabilitiesTitle: 'コードベース統合・コンテキスト最適化機能',
          capabilitiesSub: '複数ファイルに跨る構成情報とコードをLLMが把握しやすい1つのMarkdownへまとめます。',
          howToUseTitle: 'プロジェクトファイルを統合コンテキストへ変換する手順',
          exampleTitle: '実践例：複数ソースファイルから構造化Markdownへの統合',
          inputLabel: '選択されたファイル群と相対パス',
          outputLabel: 'ツリー付き統合コンテキストMarkdown',
          troubleshootingTitle: 'lockファイル・ビルド成果物によるトークン超過対策',
          troubleshootingSub: '推論精度を下げるノイズファイルや1MB上限スキップ挙動への対処方法を説明します。',
          principlesTitle: 'ディレクトリ構造提示と長文コンテキスト精度の関係',
          principlesSub: 'ファイル相関図を冒頭に置くことでクロスファイルのリファクタリング精度を高める手法を紹介します。',
          securityTitle: 'ローカル完結読込と機密(.env/鍵)除外ルール',
          securitySub: 'ファイル内容は外部送信されませんが、エクスポート前に.envや認証トークンが含まれていないか確認してください。',
          faqTitle: 'LLMコードコンテキスト最適化 よくある質問',
          resourcesTitle: 'LLM技術ガイド・関連ツール・検証履歴'
        }
      }
    }
  },
  {
    id: 'prompt-wrapper',
    relatedArticleIds: ['prompt-engineering-best-practices', 'json-parsing-strategies'],
    locale: {
      en: {
        engineBadge: 'XML Semantic Tags · Markdown Sections · Prompt Injection Boundary',
        capabilities: [
          {
            title: 'Dual XML & Markdown Structural Compilation',
            desc: 'Wraps system persona, task instructions, and source code/data into clean <system>/<instructions>/<code> XML tags or Markdown ### headings.'
          },
          {
            title: 'Instruction-vs-Data Isolation Pattern',
            desc: 'Separates untrusted user text or code snippets from authoritative system directives to mitigate prompt injection bleed.'
          },
          {
            title: 'One-Click React Optimization Sample & Instant Copy',
            desc: 'Populates a ready-to-run React refactoring example to compare XML vs Markdown prompt clarity immediately.'
          }
        ],
        headings: {
          capabilitiesTitle: 'Prompt Tagging Formats & Structural Separation Modes',
          capabilitiesSub: 'Formats multi-part prompts cleanly using Anthropic-preferred XML tags or universal Markdown headers.',
          howToUseTitle: 'How to Structure System Directives, Tasks & Reference Code',
          exampleTitle: 'Three-Part Input Fields to Wrapped XML Prompt Output',
          inputLabel: 'System Role, Instructions & Untrusted Code Input',
          outputLabel: 'Structured XML / Markdown Prompt Output',
          troubleshootingTitle: 'Preventing Raw Tag Collisions & Role Override Injection',
          troubleshootingSub: 'Handle user payloads containing closing XML tags or triple backticks without breaking prompt framing.',
          principlesTitle: 'Why Semantic XML Boundaries Outperform Flat Prompt Strings',
          principlesSub: 'How explicit delimiters stabilize attention across long system prompts and external RAG excerpts.',
          securityTitle: 'Prompt Injection Hygiene & Data Confidentiality',
          securitySub: 'Client-side assembly only—sanitize or escape untrusted tag substrings when interpolating dynamic user input.',
          faqTitle: 'Prompt Wrapper Frequently Asked Questions',
          resourcesTitle: 'Prompt Engineering Guides, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: 'XML 시맨틱 태그 · 마크다운 헤더 · 프롬프트 인젝션 경계 분리',
        capabilities: [
          {
            title: 'XML 태그 · Markdown 섹션 양방향 구조 래핑',
            desc: '시스템 역할, 작업 지시, 참조 코드/데이터를 <system>·<instructions>·<code> XML 블록 또는 ### 마크다운 섹션으로 즉시 포장합니다.'
          },
          {
            title: '지시사항과 비신뢰 데이터 경계 분리',
            desc: '사용자 원문이나 소스 코드와 시스템 명령 영역을 명확히 구분해 문맥 혼동과 프롬프트 인젝션 위험을 낮춥니다.'
          },
          {
            title: 'React 리팩토링 실전 샘플 및 즉시 복사 출력',
            desc: '실제 코드 리뷰 프롬프트 샘플을 불러와 XML 포맷과 Markdown 포맷 차이를 바로 확인하고 복사할 수 있습니다.'
          }
        ],
        headings: {
          capabilitiesTitle: '지원 프롬프트 래핑 포맷 및 구조 분리 기능',
          capabilitiesSub: '지시문과 참조 데이터가 뒤섞이지 않도록 모델 친화적인 XML/Markdown 틀로 감쌉니다.',
          howToUseTitle: '시스템 역할·명령·코드를 구조화 프롬프트로 묶는 방법',
          exampleTitle: '실전 예제: 3분할 프롬프트 입력과 XML 태그 래핑 결과',
          inputLabel: '시스템 역할 · 작업 지시 · 코드/컨텍스트 입력',
          outputLabel: '구조화된 XML / Markdown 프롬프트 출력',
          troubleshootingTitle: '코드 내 역따옴표·닫는 XML 태그 충돌 방지 방법',
          troubleshootingSub: '입력 데이터 안에 ``` 또는 </code> 문자열이 섞여 들어올 때 래퍼가 깨지는 문제를 해결합니다.',
          principlesTitle: 'XML 태그 구분이 LLM 주의 집중도와 정확도를 높이는 원리',
          principlesSub: 'Anthropic·Gemini 가이드에서 권장하는 태그 구조화와 캐싱 프리픽스 배치 원칙을 설명합니다.',
          securityTitle: '프롬프트 인젝션 방어 한계 및 로컬 처리 원칙',
          securitySub: '태그 래핑만으로 100% 보안이 보장되지는 않으므로 외부 입력 이스케이프와 출력 검증을 병행해야 합니다.',
          faqTitle: '프롬프트 래퍼 자주 묻는 질문',
          resourcesTitle: '프롬프트 설계 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: 'XMLセマンティックタグ · Markdown見出し · 指示/データ境界分離',
        capabilities: [
          {
            title: 'XMLタグとMarkdown見出しのワンクリック切替',
            desc: 'システム役割・指示・参照コードを<system>/<instructions>/<code>タグまたは### Markdown構造へ即座に成形します。'
          },
          {
            title: '指示文と非信頼コンテキストの明確な分離',
            desc: '命令領域と入力データ領域を境界タグで分け、指示無視やコンテキスト混同を抑止します。'
          },
          {
            title: '実践Reactレビュー例＆ワンクリックコピー',
            desc: 'コードレビュー用サンプルを読み込んでXML形式とMarkdown形式の読みやすさを即座に比較できます。'
          }
        ],
        headings: {
          capabilitiesTitle: 'プロンプトラッピング形式と構造化機能',
          capabilitiesSub: '長文コンテキストやコード解析プロンプトでの指示解釈エラーを減らす境界設計を提供します。',
          howToUseTitle: '役割・指示・コードを構造化プロンプトへまとめる手順',
          exampleTitle: '実践例：3入力フィールドからXML構造化プロンプトへの変換',
          inputLabel: 'System・Instructions・Code/Context入力',
          outputLabel: '生成されたXML / Markdownプロンプト',
          troubleshootingTitle: '入力内のバッククォートや終了タグ衝突の回避策',
          troubleshootingSub: 'コード断片に含まれる```や</code>が枠組みを破壊するケースの対処方法を解説します。',
          principlesTitle: 'XML構造タグがLLMのアテンションと遵守率を高める理由',
          principlesSub: '公式プロンプト推奨タグの役割分担と出力安定化のメカニズムを紹介します。',
          securityTitle: 'プロンプトインジェクション対策の限界とローカル処理',
          securitySub: 'タグ分離は重要な防御層ですが、完全な無害化や出力スキーマ検証と組み合わせて運用してください。',
          faqTitle: 'プロンプトラッパー よくある質問',
          resourcesTitle: 'プロンプト設計ガイド・関連ツール・検証履歴'
        }
      }
    }
  },
  {
    id: 'chunking-simulator',
    relatedArticleIds: ['rag-chunking-strategies-and-overlap', 'llm-tokenization-and-context-budgets'],
    locale: {
      en: {
        engineBadge: 'Sliding Window RAG Simulator · Char & Approx-Token Units · Overlap Guard',
        capabilities: [
          {
            title: 'Dual Character & Token-Equivalent Window Sizing',
            desc: 'Switches seamlessly between exact character windows and approximate 1-token ≈ 4-char sizing for RAG ingestion tuning.'
          },
          {
            title: 'Sliding Overlap Visualization & Infinite-Loop Guard',
            desc: 'Computes sequential slices with configurable overlap while safely halting if overlap meets or exceeds chunk size.'
          },
          {
            title: 'RAG Sample Passage & Per-Chunk Length Metrics',
            desc: 'Loads a multi-paragraph vector retrieval passage and inspects every chunk index and character count side by side.'
          }
        ],
        headings: {
          capabilitiesTitle: 'RAG Sliding-Window Controls & Chunk Visualizer',
          capabilitiesSub: 'Models fixed-window chunking and overlap ratios before indexing documents into a vector database.',
          howToUseTitle: 'How to Tune Chunk Size & Overlap Ratios for Vector Search',
          exampleTitle: 'RAG Technical Passage to Overlapping Vector Chunks',
          inputLabel: 'Source Document & Window / Overlap Settings',
          outputLabel: 'Indexed Chunk Slices & Character Counts',
          troubleshootingTitle: 'Fixing Mid-Sentence Splits, Zero-Progress Loops & Diluted Recall',
          troubleshootingSub: 'Diagnose context dilution from oversized windows and missing entity links when overlap is zero.',
          principlesTitle: 'Sliding Windows, Top-K Retrieval Trade-offs & Semantic Splitters',
          principlesSub: 'Why 10–20% overlap bridges boundary sentences and when to upgrade from fixed slice to recursive markdown splitters.',
          securityTitle: 'Document Privacy & English vs CJK Token Estimation Caveats',
          securitySub: 'All slicing runs locally in RAM; remember Token mode uses a 4-char heuristic tuned for Latin text rather than BPE.',
          faqTitle: 'RAG Chunking Simulator Frequently Asked Questions',
          resourcesTitle: 'RAG & Context Guides, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: '슬라이딩 윈도우 RAG 시뮬레이터 · 문자/근사 토큰 단위 · 오버랩 루프 방지',
        capabilities: [
          {
            title: '문자(Char) 및 근사 토큰(1 토큰 ≈ 4자) 단위 전환',
            desc: '임베딩 모델 스펙에 맞춰 순수 글자 수 또는 토큰 환산 크기(4자 기준)로 청크 분할 경계를 실시간 시뮬레이션합니다.'
          },
          {
            title: '오버랩(Overlap) 비율 제어 및 무한 루프 안전 차단',
            desc: '청크 경계 문맥 유지를 위한 중첩 길이를 조절하며, 오버랩이 청크 크기 이상일 때 무한 루프를 자동 방지합니다.'
          },
          {
            title: 'RAG 설명 샘플 로드 및 청크별 글자 수 검수 카드',
            desc: '벡터 검색 샘플 문서를 불러와 분할된 총 청크 수와 각 조각의 실제 절단 지점을 직관적으로 확인합니다.'
          }
        ],
        headings: {
          capabilitiesTitle: 'RAG 청킹 윈도우 제어 및 분할 시뮬레이션 기능',
          capabilitiesSub: '벡터 DB 색인 파이프라인 적용 전 문서가 어느 문장에서 잘리는지 눈으로 미리 검증합니다.',
          howToUseTitle: 'Chunk Size와 Overlap 비율을 조정해 분할 결과 확인하기',
          exampleTitle: '실전 예제: RAG 기술 문서 입력과 중첩 청크 분할 결과',
          inputLabel: '원본 문서 및 Chunk Size / Overlap 설정',
          outputLabel: '분할된 청크 목록 및 각 길이(chars)',
          troubleshootingTitle: '문맥 단절 · 검색 정확도 저하 · 오버랩 과다 설정 해결',
          troubleshootingSub: '너무 큰 청크의 노이즈 희석 문제와 0% 오버랩 시 핵심 주어 유실 문제를 점검합니다.',
          principlesTitle: '슬라이딩 윈도우 · Top-K 임베딩 효율 · Recursive 청킹 비교',
          principlesSub: '10~20% 중첩 비율 권장 근거와 프로덕션 RecursiveCharacterTextSplitter 전환 시점을 다룹니다.',
          securityTitle: '로컬 문서 처리 및 한국어·일본어 토큰 환산 오차 주의',
          securitySub: '문서는 서버로 전송되지 않으며, Token 모드는 영문 기준(4자=1토큰) 근사치를 사용하므로 한·일은 Token Counter로 교차 확인하세요.',
          faqTitle: 'RAG 청킹 시뮬레이터 자주 묻는 질문',
          resourcesTitle: 'RAG 컨텍스트 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: 'スライディングウィンドウRAG · 文字/概算トークン単位 · ループ防止',
        capabilities: [
          {
            title: '文字数(Char)と概算トークン(1トークン≒4文字)切替',
            desc: 'ベクトル埋め込みモデルのコンテキスト上限に合わせて文字ベースまたは概算トークンベースで分割幅を試算できます。'
          },
          {
            title: 'オーバーラップ制御と無限ループ安全ガード',
            desc: '文脈の途切れを防ぐ重複幅を自由に設定でき、Overlap≧Chunk Size時の無限分割を自動抑止します。'
          },
          {
            title: 'RAGサンプル文章＆分割チャンク一覧ビジュアライズ',
            desc: '生成チャンク総数と各チャンクの文字数・切断位置をリアルタイムで確認できます。'
          }
        ],
        headings: {
          capabilitiesTitle: 'RAGチャンク分割シミュレーターの制御機能',
          capabilitiesSub: 'ベクトルDB登録前に、文章がどの位置で切断・重複されるかをローカル環境で可視化します。',
          howToUseTitle: 'Chunk SizeとOverlapを調整して分割境界を検証する手順',
          exampleTitle: '実践例：RAG技術文章からオーバーラップ付きチャンク生成',
          inputLabel: '入力テキスト・単位・Chunk/Overlap設定',
          outputLabel: '分割チャンク配列と文字数表示',
          troubleshootingTitle: '文脈分断・ノイズ希釈・日本語概算誤差への対処法',
          troubleshootingSub: 'チャンク過大による検索精度低下とOverlapゼロによる主語欠落を防ぎます。',
          principlesTitle: 'スライディングウィンドウとTop-K検索精度のトレードオフ',
          principlesSub: '10〜20%オーバーラップの有効性と実務でのRecursive分割との使い分けを解説します。',
          securityTitle: 'ローカル実行ポリシーと日本語トークン換算の注意点',
          securitySub: '入力文書は外部送信されません。日本語では1トークン≒1〜2文字になるためToken Counterとの併用を推奨します。',
          faqTitle: 'RAGチャンク分割シミュレーター よくある質問',
          resourcesTitle: 'RAG設計ガイド・関連ツール・検証履歴'
        }
      }
    }
  }
];
