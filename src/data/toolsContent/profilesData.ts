import { ToolProfile } from './types';

export const dataToolProfiles: ToolProfile[] = [
  {
    id: 'json-formatter',
    relatedArticleIds: ['json-parsing-strategies', 'debugging-api-encoding-and-json-incidents'],
    locale: {
      en: {
        engineBadge: 'RFC 8259 · Web Worker Parser · jsonrepair · js-yaml',
        capabilities: [
          {
            title: 'Isolated Web Worker Formatting & Validation',
            desc: 'Indents, minifies, sorts keys alphabetically, and validates RFC 8259 syntax in a background worker with line-level error highlighting.'
          },
          {
            title: 'Recoverable Syntax Repair & Tree Inspector',
            desc: 'Detects trailing commas, single quotes, or JS comments via jsonrepair and switches seamlessly between Code text and interactive Tree View.'
          },
          {
            title: 'YAML, TypeScript & PII Masking Pipeline',
            desc: 'Converts validated JSON to YAML or TypeScript interfaces, escapes/unescapes strings, and masks email, phone, token, or password values locally.'
          }
        ],
        headings: {
          capabilitiesTitle: 'Supported JSON Capabilities & Processing Modes',
          capabilitiesSub: 'Built around strict RFC 8259 serialization, isolated worker execution, and practical API debugging actions.',
          howToUseTitle: 'Step-by-Step JSON Formatting & Debugging Workflow',
          exampleTitle: 'Real Payload Example: Minified API Response to Formatted JSON',
          inputLabel: 'Minified / Raw JSON Payload',
          outputLabel: 'Indented RFC 8259 Output',
          troubleshootingTitle: 'Common JSON Syntax Errors & Diagnostics',
          troubleshootingSub: 'Diagnose parser failures, trailing commas, single-quoted literals, and 64-bit numeric precision limits.',
          principlesTitle: 'RFC 8259 Grammar, Web Worker Isolation & CLI Workflows',
          principlesSub: 'How browser tokenization, background parsing, and local developer tools fit together.',
          securityTitle: 'Payload Privacy, PII Masking & Precision Boundaries',
          securitySub: 'Zero network calls with explicit rules for secrets, huge NDJSON streams, and Number.MAX_SAFE_INTEGER.',
          faqTitle: 'JSON Formatter Frequently Asked Questions',
          resourcesTitle: 'Engineering Guides, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: 'RFC 8259 · Web Worker 비동기 파서 · jsonrepair · js-yaml',
        capabilities: [
          {
            title: 'Web Worker 분리 포맷팅 및 줄 단위 문법 검사',
            desc: '들여쓰기 정렬, 한 줄 압축(Minify), 키 알파벳 정렬, RFC 8259 구문 검증 및 에러 줄 하이라이트를 백그라운드 스레드에서 처리합니다.'
          },
          {
            title: '구문 자동 복구(Auto-Repair) 및 트리 뷰 탐색',
            desc: '후행 쉼표나 작은따옴표·주석을 jsonrepair 엔진으로 복구하고 코드 보기와 계층형 Tree View를 즉시 전환합니다.'
          },
          {
            title: 'YAML·TypeScript 변환 및 민감 정보 마스킹',
            desc: 'JSON↔YAML 변환, TypeScript 인터페이스 추출, 문자열 이스케이프, email·token·password 필드 로컬 마스킹을 한 화면에서 지원합니다.'
          }
        ],
        headings: {
          capabilitiesTitle: '지원 JSON 기능 및 파서 처리 방식',
          capabilitiesSub: 'RFC 8259 표준 검증, Web Worker 비동기 처리, 실무 API 페이로드 변환 기능을 중심으로 설계되었습니다.',
          howToUseTitle: 'JSON 정렬·검증·복구 단계별 사용 방법',
          exampleTitle: '실전 예제: 압축된 API 응답의 계층 정렬 변환',
          inputLabel: '압축/비정형 JSON 원문 입력',
          outputLabel: '들여쓰기 정렬된 RFC 8259 결과',
          troubleshootingTitle: '자주 발생하는 JSON 문법 오류 및 해결 방법',
          troubleshootingSub: '후행 쉼표, 작은따옴표, 주석 혼입, 64비트 정수 정밀도 손실의 원인과 교정 예시입니다.',
          principlesTitle: 'RFC 8259 파싱 원리 · Web Worker 성능 · 개발 환경 연계',
          principlesSub: 'JSON 6대 데이터 타입 규격, 메인 스레드 블로킹 회피 구조, jq/VS Code 활용법을 정리했습니다.',
          securityTitle: 'API 페이로드 보안 마스킹 및 처리 한계',
          securitySub: '서버 미전송 로컬 실행 원칙과 대용량 NDJSON 스트림·JavaScript 안전 정수 범위를 확인하세요.',
          faqTitle: 'JSON 포매터 자주 묻는 질문',
          resourcesTitle: '관련 기술 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: 'RFC 8259 · Web Worker非同期解析 · jsonrepair · js-yaml',
        capabilities: [
          {
            title: 'Web Worker分離による整形・行単位エラー特定',
            desc: 'インデント整形、Minify圧縮、キー順ソート、RFC 8259構文チェックとエラー行ハイライトをバックグラウンドで実行します。'
          },
          {
            title: '破損構文の自動修復とツリービュー検査',
            desc: '末尾カンマや単一引用符をjsonrepairで検出し、生コード表示と折りたたみ可能なツリー表示を切り替えられます。'
          },
          {
            title: 'YAML・TypeScript変換と機密データマスク',
            desc: 'YAML相互変換、TypeScript型定義生成、エスケープ処理に加え、email・token等の機密フィールドをローカルで伏せ字化します。'
          }
        ],
        headings: {
          capabilitiesTitle: 'JSON整形ツールの対応機能と処理方式',
          capabilitiesSub: 'RFC 8259準拠パース、Web Worker非同期演算、API検証向けユーティリティを統合しています。',
          howToUseTitle: 'JSON整形・検証・修復のステップ別手順',
          exampleTitle: '実践例：圧縮APIレスポンスの階層フォーマット',
          inputLabel: '圧縮・未整形のJSON入力',
          outputLabel: 'RFC 8259準拠の整形済み出力',
          troubleshootingTitle: 'よくあるJSON構文エラーと修正方法',
          troubleshootingSub: '末尾カンマ・シングルクォート・コメント混入・64bit整数精度問題の診断と解決策です。',
          principlesTitle: 'RFC 8259仕様・Web Worker設計・開発環境連携',
          principlesSub: 'JSON基本型仕様、UIスレッド保護アーキテクチャ、jq/VS Code連携ワークフローを解説します。',
          securityTitle: '機密ペイロード保護・メモリ上限・非対応構文',
          securitySub: '完全ブラウザ完結処理と50MB超NDJSONや数値精度境界に関する注意点です。',
          faqTitle: 'JSONフォーマッターよくある質問',
          resourcesTitle: '技術ガイド・関連ツール・検証履歴'
        }
      }
    }
  },
  {
    id: 'base64-converter',
    relatedArticleIds: ['understanding-base64', 'debugging-api-encoding-and-json-incidents'],
    locale: {
      en: {
        engineBadge: 'RFC 4648 · TextEncoder UTF-8 · Base64URL · File DataURI',
        capabilities: [
          {
            title: 'UTF-8 Safe TextEncoder Encode & Decode',
            desc: 'Converts multi-byte Korean, Japanese, CJK, and emoji strings via TextEncoder/TextDecoder without legacy Latin-1 mojibake.'
          },
          {
            title: 'RFC 4648 Standard & URL-Safe (- / _) Toggle',
            desc: 'Switches cleanly between + / = standard Base64 and URL-safe - _ unpadded strings for query parameters and JWT segments.'
          },
          {
            title: 'Live Sync & Local Binary File Data URI Mode',
            desc: 'Encodes uploaded files directly into Data URIs in browser RAM via FileReader and strips MIME prefixes automatically when decoding.'
          }
        ],
        headings: {
          capabilitiesTitle: 'Supported Base64 Modes & Byte Encoding Engine',
          capabilitiesSub: 'Handles RFC 4648 standard Base64, Base64URL, UTF-8 byte arrays, and local binary files.',
          howToUseTitle: 'How to Encode or Decode Base64 Safely',
          exampleTitle: 'UTF-8 & Emoji Base64 Encoding Example',
          inputLabel: 'Plaintext UTF-8 String',
          outputLabel: 'RFC 4648 Base64 Output',
          troubleshootingTitle: 'Fixing InvalidCharacterError, Padding & Mojibake',
          troubleshootingSub: 'Resolve URL-safe alphabet mismatches, broken Data URI prefixes, and Latin-1 corruption.',
          principlesTitle: '24-Bit Quantum Grouping, Padding & CLI Parity',
          principlesSub: 'Understand 6-bit symbol tables, the 33% size expansion ratio, and TextEncoder workflows.',
          securityTitle: 'Encoding vs Encryption & Binary Memory Boundaries',
          securitySub: 'Base64 is reversible representation—never treat encoded tokens as confidential encryption.',
          faqTitle: 'Base64 Converter Frequently Asked Questions',
          resourcesTitle: 'RFC 4648 Guides, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: 'RFC 4648 · TextEncoder UTF-8 · Base64URL · 로컬 파일 Data URI',
        capabilities: [
          {
            title: 'TextEncoder 기반 UTF-8 다국어·이모지 무손실 변환',
            desc: '기존 btoa/atob의 Latin-1 깨짐(Mojibake) 없이 한글·일본어·이모지를 바이트 배열로 정확히 인코딩/디코딩합니다.'
          },
          {
            title: '표준 Base64 및 URL-Safe(- / _) 실시간 전환',
            desc: 'RFC 4648 표준(+, /, =)과 URL·JWT 토큰용 URL-Safe(-, _, 패딩 제거) 규격을 토글 하나로 즉시 전환합니다.'
          },
          {
            title: '실시간 양방향 모드 및 파일 Data URI 처리',
            desc: '로컬 파일 업로드 시 FileReader로 Data URI를 생성하며, 디코딩 시 data:...;base64, 접두사를 자동 정제합니다.'
          }
        ],
        headings: {
          capabilitiesTitle: '지원 Base64 변환 모드 및 인코딩 엔진',
          capabilitiesSub: 'RFC 4648 표준·URL-Safe 규격, UTF-8 바이트 변환, 파일 Data URI 처리를 지원합니다.',
          howToUseTitle: 'Base64 / Base64URL 인코딩·디코딩 단계',
          exampleTitle: '실전 예제: 다국어 UTF-8 및 이모지 Base64 변환',
          inputLabel: '원본 UTF-8 텍스트',
          outputLabel: 'Base64 인코딩 결과',
          troubleshootingTitle: '디코딩 오류 및 한글 깨짐 원인 해결',
          troubleshootingSub: 'URL-Safe 기호 혼용, 패딩(=) 누락, Latin-1 모지바케 문제의 원인과 해결법입니다.',
          principlesTitle: '24비트-6비트 매핑 원리와 33% 용량 증가 구조',
          principlesSub: '비트 단위 변환 규격, 패딩 규칙, Node.js/CLI 명령어와 동일한 처리 방식을 설명합니다.',
          securityTitle: '인코딩과 암호화의 구분 및 파일 메모리 한계',
          securitySub: 'Base64는 가역 인코딩이므로 비밀번호 보호에 사용할 수 없으며 대용량 파일 제한을 확인하세요.',
          faqTitle: 'Base64 변환기 자주 묻는 질문',
          resourcesTitle: '인코딩 기술 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: 'RFC 4648 · TextEncoder UTF-8 · Base64URL · File DataURI',
        capabilities: [
          {
            title: 'TextEncoder準拠のUTF-8マルチバイト完全対応',
            desc: '従来のbtoa/atobによる文字化けを防ぎ、日本語・韓国語・絵文字をバイト列経由で正確に変換します。'
          },
          {
            title: '標準Base64 / URLセーフ（- / _）相互切替',
            desc: 'RFC 4648標準形式とJWTやURLパラメータ向けのBase64URL形式をワンクリックで切り替えられます。'
          },
          {
            title: 'リアルタイム変換とファイルData URI生成',
            desc: 'ローカルファイルをブラウザ内でData URI化し、デコード時はMIME接頭辞を自動除去します。'
          }
        ],
        headings: {
          capabilitiesTitle: '対応Base64モードとUTF-8バイト変換仕様',
          capabilitiesSub: 'RFC 4648標準・URLセーフ形式・ファイルData URI生成に対応します。',
          howToUseTitle: 'Base64エンコード・デコードの操作手順',
          exampleTitle: '実践例：UTF-8文字列と絵文字のBase64変換',
          inputLabel: '平文UTF-8テキスト',
          outputLabel: 'RFC 4648 Base64出力',
          troubleshootingTitle: 'InvalidCharacterErrorと文字化けの解決',
          troubleshootingSub: 'URLセーフ記号の混在、パディング不足、非UTF-8文字列のエラー原因を解説します。',
          principlesTitle: '6ビット変換原理・パディング規則・33%増加仕様',
          principlesSub: 'ビット分割ロジックとクライアント/CLIでの互換実装を確認できます。',
          securityTitle: 'エンコードと暗号の違い・ファイル処理上限',
          securitySub: 'Base64は秘匿化技術ではない点とブラウザメモリ制約についてまとめています。',
          faqTitle: 'Base64変換ツールよくある質問',
          resourcesTitle: 'RFC 4648解説・関連ツール・検証履歴'
        }
      }
    }
  },
  {
    id: 'url-encoder',
    relatedArticleIds: ['debugging-api-encoding-and-json-incidents', 'understanding-base64'],
    locale: {
      en: {
        engineBadge: 'RFC 3986 · encodeURIComponent vs encodeURI · Live Mode',
        capabilities: [
          {
            title: 'Component Mode (encodeURIComponent) for Query Values',
            desc: 'Escapes &, =, ?, /, +, and UTF-8 characters strictly so arbitrary parameter values never break URL routing.'
          },
          {
            title: 'Full URL Mode (encodeURI) Preserving Protocol Delimiters',
            desc: 'Encodes spaces and non-ASCII path characters while keeping https://, ?, &, =, and / delimiters intact.'
          },
          {
            title: 'Live Conversion & Malformed Percent Error Guard',
            desc: 'Translates changes in real time and catches truncated % sequences cleanly without crashing on URIError.'
          }
        ],
        headings: {
          capabilitiesTitle: 'Component vs Full-URI Percent-Encoding Modes',
          capabilitiesSub: 'Prevents query parameter injection and double-encoding bugs across REST APIs and webhooks.',
          howToUseTitle: 'How to Encode & Decode URLs Without Breaking Delimiters',
          exampleTitle: 'Query Parameter Percent-Encoding Example',
          inputLabel: 'Raw Parameter Value / URL',
          outputLabel: 'Percent-Encoded RFC 3986 Output',
          troubleshootingTitle: 'Fixing URIError, Double Encoding & + vs %20 Mismatches',
          troubleshootingSub: 'Understand why nested redirect_uri values break and how form-urlencoded differs from RFC 3986.',
          principlesTitle: 'RFC 3986 Reserved Delimiters & UTF-8 Percent Mechanics',
          principlesSub: 'How encodeURIComponent, encodeURI, and URLSearchParams behave across browsers and backends.',
          securityTitle: 'Open-Redirect Hygiene & Callback Secret Precautions',
          securitySub: 'URL strings remain client-local here; sanitize decoded redirect URLs before routing in production.',
          faqTitle: 'URL Encoder Frequently Asked Questions',
          resourcesTitle: 'Encoding Guides, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: 'RFC 3986 · encodeURIComponent vs encodeURI · 실시간 변환',
        capabilities: [
          {
            title: '쿼리 파라미터 값 전용 Component 모드 (encodeURIComponent)',
            desc: '값 내부의 &, =, ?, /, +와 한글·이모지를 모두 % 인코딩해 URL 구조가 깨지는 것을 원천 차단합니다.'
          },
          {
            title: '전체 주소 유지 Full URI 모드 (encodeURI)',
            desc: 'https://, /, ?, &, = 등 주소 구분자는 유지한 채 경로와 검색어에 포함된 공백·다국어만 안전하게 인코딩합니다.'
          },
          {
            title: '실시간 변환 및 잘못된 % 시퀀스 예외 방어',
            desc: '잘못 잘린 % 기호 입력 시 브라우저가 URIError로 중단되지 않고 즉시 안내를 표시합니다.'
          }
        ],
        headings: {
          capabilitiesTitle: '지원 URL 인코딩 모드 및 예약 문자 처리',
          capabilitiesSub: '전체 URI 유지 모드와 개별 파라미터 인코딩 모드를 명확히 분리해 오작동을 방지합니다.',
          howToUseTitle: 'URL 인코딩·디코딩 단계별 사용법',
          exampleTitle: '실전 예제: 공백·특수문자·한글 쿼리 파라미터 변환',
          inputLabel: '원본 URL 또는 파라미터 값',
          outputLabel: 'RFC 3986 퍼센트 인코딩 결과',
          troubleshootingTitle: '이중 인코딩(%2520) · URIError · + vs %20 오류 해결',
          troubleshootingSub: 'OAuth redirect_uri 손상과 form-urlencoded 공백 기호 차이 문제를 해결합니다.',
          principlesTitle: 'RFC 3986 예약 문자 규칙 및 URLSearchParams 동작 원리',
          principlesSub: 'encodeURIComponent와 encodeURI의 스펙 차이와 UTF-8 퍼센트 시퀀스 구조를 설명합니다.',
          securityTitle: '콜백 URL 보안 검증 및 클라이언트 로컬 처리',
          securitySub: 'OAuth/API 키가 포함된 쿼리를 외부 서버 전송 없이 검증하며 오픈 리다이렉트 위험에 유의하세요.',
          faqTitle: 'URL 인코더 자주 묻는 질문',
          resourcesTitle: '인코딩 기술 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: 'RFC 3986 · encodeURIComponent vs encodeURI · ライブ変換',
        capabilities: [
          {
            title: 'クエリ値向けComponentモード（encodeURIComponent）',
            desc: '値に含まれる & や =、/、日本語を厳密に%変換し、URL構造の破壊を防ぎます。'
          },
          {
            title: 'URL全体保持モード（encodeURI）',
            desc: 'https:// や ?、&、= などの区切り記号は残したまま、パスや文字のみを安全にエンコードします。'
          },
          {
            title: 'リアルタイム変換と不正%シーケンス保護',
            desc: '途切れた%文字列によるURIErrorクラッシュを防ぎ、安全なエラーガイドを表示します。'
          }
        ],
        headings: {
          capabilitiesTitle: 'Component / Full-URI パーセントエンコード機能',
          capabilitiesSub: '用途に応じた予約文字の扱いにより、二重エンコードやクエリ破損を防ぎます。',
          howToUseTitle: 'URLエンコード・デコードの操作手順',
          exampleTitle: '実践例：特殊記号とマルチバイト文字のURL変換',
          inputLabel: '変換前のURL・パラメータ文字列',
          outputLabel: 'RFC 3986パーセントエンコード結果',
          troubleshootingTitle: '二重エンコード・URIError・+と%20の誤差解消',
          troubleshootingSub: 'OAuthリダイレクトURLの破損やフォーム形式との空白違いを診断します。',
          principlesTitle: 'RFC 3986予約文字仕様とURLSearchParams連携',
          principlesSub: 'encodeURIComponentとencodeURIの厳密な挙動差を解説します。',
          securityTitle: 'ローカルURL処理とオープンリダイレクト注意点',
          securitySub: '入力URLは送信されませんが、本番アプリではデコード後のリダイレクト先検証が必要です。',
          faqTitle: 'URLエンコーダーよくある質問',
          resourcesTitle: '関連技術記事・関連ツール・検証履歴'
        }
      }
    }
  },
  {
    id: 'jwt-decoder',
    relatedArticleIds: ['jwt-security-principles', 'understanding-unix-epoch'],
    locale: {
      en: {
        engineBadge: 'RFC 7519 · TextDecoder Base64URL · CryptoJS HS256/384/512',
        capabilities: [
          {
            title: 'Instant Base64URL Header & Payload Claim Parsing',
            desc: 'Splits dot-delimited JWS tokens in browser RAM, decodes UTF-8 payloads cleanly via TextDecoder, and formats Header & Claims.'
          },
          {
            title: 'Live Expiration (exp) & Timestamp Diagnostics',
            desc: 'Converts numeric exp, iat, and nbf Unix epoch seconds to readable local timestamps and highlights active vs expired status.'
          },
          {
            title: 'Local HMAC (HS256 / HS384 / HS512) Signature Verification & Signing',
            desc: 'Verifies symmetric HMAC token integrity locally with a shared dev secret and lets you encode test HS256/384/512 JWTs offline.'
          }
        ],
        headings: {
          capabilitiesTitle: 'JWT Inspection, Expiry Analysis & HMAC Capabilities',
          capabilitiesSub: 'Inspect OIDC/OAuth2 claims and test symmetric HMAC signatures completely offline.',
          howToUseTitle: 'How to Inspect Claims & Verify Test Signatures',
          exampleTitle: 'Example JWT String to Decoded Payload Claims',
          inputLabel: 'Raw Base64URL JWT String (Header.Payload.Signature)',
          outputLabel: 'Decoded Payload Claims & Expiry Status',
          troubleshootingTitle: 'Diagnosing 401 Expiry, Alg Confusion & JWE Tokens',
          troubleshootingSub: 'Fix "Bearer " prefix errors, millisecond exp mistakes, and RS256 vs HS256 validation bugs.',
          principlesTitle: 'RFC 7519 JWS Mechanics & Backend Verification Workflow',
          principlesSub: 'How Header.Payload.Signature binds cryptographic integrity and integrates with Node.js jose.',
          securityTitle: 'Session Token Privacy, Payload Exposure & Key Boundaries',
          securitySub: 'JWT payloads are readable without keys—never embed passwords, and never paste live prod keys.',
          faqTitle: 'JWT Decoder Frequently Asked Questions',
          resourcesTitle: 'JWT Security Guides, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: 'RFC 7519 · TextDecoder Base64URL · 로컬 HS256/384/512 검증',
        capabilities: [
          {
            title: 'Base64URL 3단 구조 분리 및 UTF-8 클레임 파싱',
            desc: '점(.)으로 구분된 JWS 토큰을 브라우저 메모리에서 즉시 분리하고 TextDecoder로 한글·이모지 클레임까지 손실 없이 디코딩합니다.'
          },
          {
            title: 'exp·iat·nbf 만료 시간 실시간 진단',
            desc: 'Unix 초 단위 타임스탬프를 현지 일시로 변환해 현재 시각 기준 유효/만료 여부를 즉각 판별합니다.'
          },
          {
            title: '로컬 HS256/HS384/HS512 서명 검증 및 테스트 발급',
            desc: '개발용 공유 비밀키를 입력해 HMAC 서명 무결성을 오프라인 검증하거나 테스트용 JWT를 직접 생성할 수 있습니다.'
          }
        ],
        headings: {
          capabilitiesTitle: '지원 JWT 디코딩 및 로컬 HMAC 검증 기능',
          capabilitiesSub: 'OIDC·OAuth2 클레임 분석, 만료 시간 계산, 대칭 HMAC 서명 테스트를 브라우저에서 실행합니다.',
          howToUseTitle: 'JWT 디코딩·만료 확인·서명 검증 단계',
          exampleTitle: '실전 예제: JWS 문자열에서 추출한 Payload 클레임',
          inputLabel: '원본 JWT 문자열 (Header.Payload.Signature)',
          outputLabel: '디코딩된 Payload 클레임 및 만료 진단',
          troubleshootingTitle: '401 만료 오류 · 알고리즘 혼동 · JWE 파싱 문제 해결',
          troubleshootingSub: 'Bearer 접두사 혼입, 밀리초 exp 오입력, alg:none 취약점과 RS256 공개키 검증 범위를 확인하세요.',
          principlesTitle: 'RFC 7519 서명 원리 · 페이로드 경량화 · 서버 검증 연계',
          principlesSub: 'Header·Payload·Signature 결합 구조와 Node.js jose 라이브러리 모범 사례를 다룹니다.',
          securityTitle: '세션 토큰 비밀 유지 및 비대칭 서명 한계',
          securitySub: 'Payload는 암호문이 아니므로 민감 정보를 담지 마시고 운영 마스터 키 입력은 피하세요.',
          faqTitle: 'JWT 디코더 자주 묻는 질문',
          resourcesTitle: 'JWT 보안 아키텍처 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: 'RFC 7519 · TextDecoder Base64URL · CryptoJS HS256/384/512',
        capabilities: [
          {
            title: 'Base64URL分解とUTF-8マルチバイト復号',
            desc: 'Header.Payload.Signatureをローカルで即座に分割し、TextDecoderにより日本語クレームも文字化けなく表示します。'
          },
          {
            title: 'exp・iat・nbf有効期限のリアルタイム判定',
            desc: 'Unix秒タイムスタンプをローカル日時へ変換し、トークンの有効・期限切れ状態を瞬時に確認できます。'
          },
          {
            title: 'ローカルHS256/HS384/HS512署名検証・テスト生成',
            desc: '開発用シークレットを用いた対称HMAC署名のローカル検証およびテストトークン生成に対応しています。'
          }
        ],
        headings: {
          capabilitiesTitle: 'JWT解析・期限診断・HMAC検証機能',
          capabilitiesSub: 'RFC 7519クレーム検査とオフラインHMAC署名チェックを提供します。',
          howToUseTitle: 'JWTデコードと署名テストの操作手順',
          exampleTitle: '実践例：JWT文字列から抽出したPayloadクレーム',
          inputLabel: '生JWT文字列（Header.Payload.Signature）',
          outputLabel: '復号されたPayloadクレームと有効状態',
          troubleshootingTitle: '401失効・アルゴリズム混乱・JWE形式のエラー対策',
          troubleshootingSub: 'Bearer接頭辞、ミリ秒expの誤設定、alg:none脆弱性の回避策を解説します。',
          principlesTitle: 'RFC 7519署名構造・サイズ最適化・バックエンド実装',
          principlesSub: '署名検証の原理とNode.js joseライブラリでの安全な許可アルゴリズム指定方法を紹介します。',
          securityTitle: 'セッショントークン管理と非対称鍵の制約',
          securitySub: 'Payloadに秘密情報を含めない原則およびRS256/JWEの検証範囲について確認してください。',
          faqTitle: 'JWTデコーダーよくある質問',
          resourcesTitle: 'JWTセキュリティ記事・関連ツール・検証履歴'
        }
      }
    }
  },
  {
    id: 'uuid-generator',
    relatedArticleIds: ['uuid-version-differences', 'understanding-unix-epoch'],
    locale: {
      en: {
        engineBadge: 'RFC 9562 · v1 / v3 / v4 / v5 / v7 · Batch Export & Validator',
        capabilities: [
          {
            title: 'Multi-Version RFC 9562 Generation (v1, v3, v4, v5, v7)',
            desc: 'Generate CSPRNG random v4, Unix-ms time-ordered v7 for B-tree indexes, timestamp v1, or deterministic namespace v3/v5 UUIDs.'
          },
          {
            title: 'Flexible Batch Formatting for SQL & JSON Seeds',
            desc: 'Emit up to 100 UUIDs with optional hyphens, uppercase hex, single/double quotes, and comma/space/newline separators.'
          },
          {
            title: 'Built-In UUID Format & Version Inspector',
            desc: 'Paste any existing UUID string into the validator panel to verify canonical RFC compliance and extract its exact version.'
          }
        ],
        headings: {
          capabilitiesTitle: 'Supported UUID Versions, Batch Formats & Inspector',
          capabilitiesSub: 'Covers RFC 9562 v1, v3, v4, v5, and time-ordered v7 generation plus instant string validation.',
          howToUseTitle: 'How to Generate, Format & Validate UUIDs',
          exampleTitle: 'Generation Config to RFC 9562 UUID Output',
          inputLabel: 'Version & Formatting Options',
          outputLabel: 'Generated RFC 9562 UUID',
          troubleshootingTitle: 'Fixing Namespace Validation, Hyphen Stripping & Index Fragmentation',
          troubleshootingSub: 'Avoid v3/v5 namespace errors and eliminate B-tree page splits by choosing UUID v7 when appropriate.',
          principlesTitle: '128-Bit Layout, Version/Variant Nibbles & DB Index Locality',
          principlesSub: 'How UUID v4 entropy compares against v7 monotonic timestamp prefixes in PostgreSQL and MySQL.',
          securityTitle: 'CSPRNG Unpredictability vs Timestamp Disclosure in v1/v7',
          securitySub: 'Know when public IDs should stay opaque (v4) versus sortable (v7) and zero-storage limits.',
          faqTitle: 'UUID Generator Frequently Asked Questions',
          resourcesTitle: 'RFC 9562 Articles, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: 'RFC 9562 · v1 / v3 / v4 / v5 / v7 · 일괄 포맷팅 및 검증기',
        capabilities: [
          {
            title: 'RFC 9562 전 버전 지원 (v1·v3·v4·v5·v7)',
            desc: '암호학적 난수 v4는 물론 DB 인덱스용 시간 정렬 v7, 타임스탬프 v1, 네임스페이스 결정론적 v3/v5 생성을 모두 지원합니다.'
          },
          {
            title: 'SQL·JSON 시드 데이터용 일괄 서식 옵션',
            desc: '최대 100개 일괄 생성, 하이픈 제거, 대소문자 전환, 쉼표·줄바꿈 구분자 및 작은따옴표/큰따옴표 감싸기를 제공합니다.'
          },
          {
            title: '기존 UUID 유효성 및 버전 판별기 내장',
            desc: '보유한 UUID 문자열을 입력하면 RFC 규격 적합 여부와 실제 버전 번호(1~7)를 즉시 판별합니다.'
          }
        ],
        headings: {
          capabilitiesTitle: '지원 UUID 버전 · 서식 옵션 및 검증 기능',
          capabilitiesSub: '분산 식별자 v4부터 B-tree 최적화 v7까지 용도에 맞는 표준 UUID를 즉시 발급하고 검증합니다.',
          howToUseTitle: '용도별 UUID 생성 및 일괄 출력 단계',
          exampleTitle: '실전 예제: 옵션 설정에 따른 UUID v4 출력 형식',
          inputLabel: '생성 옵션 및 포맷 조건',
          outputLabel: '생성된 RFC 표준 UUID',
          troubleshootingTitle: 'v3/v5 네임스페이스 오류 · DB 인덱스 단편화 해결',
          troubleshootingSub: '랜덤 v4의 B-tree 페이지 분할 현상을 시간순 v7으로 개선하는 방법과 형식 오류를 안내합니다.',
          principlesTitle: '128비트 구조 · 버전/변형 니블 및 PostgreSQL 성능 원리',
          principlesSub: '13번째·17번째 16진수 비트 규칙과 v4 vs v7 데이터베이스 인덱스 지역성을 비교합니다.',
          securityTitle: '식별자 예측 불가능성 및 v1/v7 타임스탬프 노출 주의',
          securitySub: '생성 시각 노출을 피해야 하는 보안 토큰에는 v4를 사용하고, 브라우저 외부 전송 없이 처리됩니다.',
          faqTitle: 'UUID 생성기 자주 묻는 질문',
          resourcesTitle: 'UUID 심층 아티클 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: 'RFC 9562 · v1 / v3 / v4 / v5 / v7 · 一括出力・検証ツール',
        capabilities: [
          {
            title: 'RFC 9562全バージョン対応（v1・v3・v4・v5・v7）',
            desc: '乱数ベースv4に加え、DBインデックス向けの時系列ソート対応v7、v1、名前空間ベースのv3/v5を生成できます。'
          },
          {
            title: 'SQL・JSON投入用の一括フォーマット出力',
            desc: '最大100件の生成、ハイフン有無、大文字小文字、カンマ区切り、クォート付与を柔軟に調整できます。'
          },
          {
            title: '内蔵UUIDフォーマット・バージョン診断機能',
            desc: '既存のUUID文字列を貼り付けるだけでRFC準拠性とバージョン番号を即座にチェックできます。'
          }
        ],
        headings: {
          capabilitiesTitle: '対応UUIDバージョンとフォーマット・検証機能',
          capabilitiesSub: 'v4・v7生成から大量シード出力、文字列バリデーションまでカバーします。',
          howToUseTitle: 'UUID生成・整形・検証の手順',
          exampleTitle: '実践例：指定フォーマットによるUUID生成結果',
          inputLabel: 'バージョン・書式条件',
          outputLabel: '生成されたRFC準拠UUID',
          troubleshootingTitle: '名前空間エラー・ハイフン不整合・DB性能劣化の解決',
          troubleshootingSub: 'ランダムv4によるB-tree断片化をUUID v7で緩和する設計比較を解説します。',
          principlesTitle: '128ビット構成・バージョンビット・DBインデックス局所性',
          principlesSub: '13文字目/17文字目の識別仕様とPostgreSQL等での書き込み性能差を説明します。',
          securityTitle: '乱数予測耐性とv1/v7の時刻露出に関する注意',
          securitySub: '時刻推測を避けたい公開トークンにはv4を選択してください。ブラウザ外への保存はありません。',
          faqTitle: 'UUID生成ツールよくある質問',
          resourcesTitle: 'RFC 9562解説記事・関連ツール・検証履歴'
        }
      }
    }
  },
  {
    id: 'unix-timestamp',
    relatedArticleIds: ['understanding-unix-epoch', 'jwt-security-principles'],
    locale: {
      en: {
        engineBadge: 'POSIX Epoch · Auto sec/ms Threshold · Batch Converter',
        capabilities: [
          {
            title: 'Live Epoch Clock & Bidirectional Date/ISO Conversion',
            desc: 'Monitors live epoch seconds alongside bidirectional integer-to-ISO-8601/local date translation and localized relative time.'
          },
          {
            title: 'Smart Seconds vs. Milliseconds Heuristic (|ts| >= 1e11)',
            desc: 'Automatically distinguishes 10-digit Unix seconds from 13-digit JavaScript milliseconds, supporting negative pre-1970 epochs.'
          },
          {
            title: 'Multi-Line Batch Log Timestamp Converter',
            desc: 'Converts newline-delimited epoch timestamps copied directly from database exports or production logs in one pass.'
          }
        ],
        headings: {
          capabilitiesTitle: 'Epoch Clock, Precision Detection & Batch Log Features',
          capabilitiesSub: 'Handles POSIX seconds, JavaScript milliseconds, negative pre-1970 integers, and bulk log conversion.',
          howToUseTitle: 'How to Convert Single or Batch Unix Timestamps',
          exampleTitle: 'Epoch Seconds to UTC ISO-8601 & Localized Time Example',
          inputLabel: 'Numeric Epoch Timestamp (sec or ms)',
          outputLabel: 'Converted UTC / Local ISO-8601 Date',
          troubleshootingTitle: 'Fixing Year-1970 Millisecond Bugs & Timezone Confusion',
          troubleshootingSub: 'Diagnose 10-digit vs 13-digit mismatches, whitespace-padded inputs, and signed 32-bit Y2K38 overflow.',
          principlesTitle: 'POSIX 86,400-Second Day Model, Leap Seconds & Y2K38',
          principlesSub: 'Why Unix time ignores leap seconds, stores UTC universally, and shifts cleanly across language runtimes.',
          securityTitle: 'Local Conversion Privacy & Sub-Millisecond Precision Notes',
          securitySub: 'Understand browser Date precision, UTC vs local timezone display, and non-monotonic NTP behavior.',
          faqTitle: 'Unix Timestamp Converter Frequently Asked Questions',
          resourcesTitle: 'Epoch & Y2K38 Guides, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: 'POSIX 에포크 · 초/밀리초 자동 판별 · 다중 행 일괄 변환',
        capabilities: [
          {
            title: '실시간 현재 에포크 시계 및 양방향 날짜·ISO 변환',
            desc: '현재 Unix 초/ISO 시각을 실시간 표시하며 숫자 타임스탬프와 날짜/시간 문자열을 양방향으로 즉시 변환합니다.'
          },
          {
            title: '초(10자리) vs 밀리초(13자리) 자동 판별 및 음수 지원',
            desc: '공백 제거 후 절댓값 1e11 이상은 밀리초, 미만은 초 단위로 자동 인식하며 1970년 이전 음수 에포크도 계산합니다.'
          },
          {
            title: '로그·DB 덤프용 다중 행 일괄(Batch) 변환',
            desc: '여러 줄로 붙여넣은 타임스탬프 목록을 한 번에 ISO·현지 날짜 문자열로 변환해 복사할 수 있습니다.'
          }
        ],
        headings: {
          capabilitiesTitle: '지원 타임스탬프 단위 판별 및 일괄 변환 기능',
          capabilitiesSub: '초·밀리초 자동 정규화, 다국어 상대 시각 표시, 대량 로그 일괄 파싱을 지원합니다.',
          howToUseTitle: '단일·배치 타임스탬프 변환 사용 방법',
          exampleTitle: '실전 예제: Unix 초 타임스탬프의 UTC 및 현지 시각 변환',
          inputLabel: '유닉스 타임스탬프 입력 (초 또는 밀리초)',
          outputLabel: '변환된 UTC / ISO-8601 일시',
          troubleshootingTitle: '1970년 1월 오출력 · 10자리/13자리 단위 혼동 해결',
          troubleshootingSub: '초와 밀리초 혼용 버그, 공백 포함 입력 오류, 32비트 2038년 오버플로우 원인을 진단합니다.',
          principlesTitle: 'POSIX 86,400초 모델 · 윤초 처리 · Y2K38 대비 원리',
          principlesSub: 'UTC 단일 타임라인 기준, 언어별 에포크 반환 단위 차이, 64비트 시간 마이그레이션 기준을 다룹니다.',
          securityTitle: '시간대 오해 주의 및 나노초/부동소수점 정밀도 한계',
          securitySub: '브라우저 Date 객체의 밀리초 해상도 한계와 단조 시계(Monotonic Clock)와의 차이를 확인하세요.',
          faqTitle: '유닉스 타임스탬프 자주 묻는 질문',
          resourcesTitle: '에포크·Y2K38 심층 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: 'POSIXエポック · 秒/ミリ秒自動判別 · 一括変換モード',
        capabilities: [
          {
            title: 'リアルタイムエポック時計と双方向ISO変換',
            desc: '現在時刻のUnix秒を常時表示し、数値タイムスタンプとISO-8601/ローカル日時を双方向変換します。'
          },
          {
            title: '秒・ミリ秒の自動判別と1970年以前（負数）対応',
            desc: '空白除去後の絶対値から10桁の秒と13桁のミリ秒を自動認識し、負のエポック値も正確に処理します。'
          },
          {
            title: '複数行バッチ変換によるログ一括デコード',
            desc: 'DBダンプやアクセスログからコピーした複数行のタイムスタンプをまとめて日時一覧へ変換します。'
          }
        ],
        headings: {
          capabilitiesTitle: '単位自動判別・バッチ変換のサポート仕様',
          capabilitiesSub: 'POSIX秒/ミリ秒の自動正規化と多言語相対時刻表示を備えています。',
          howToUseTitle: '単発・一括タイムスタンプ変換の手順',
          exampleTitle: '実践例：Unix秒からUTC ISO-8601日時への変換',
          inputLabel: 'Unixタイムスタンプ数値（秒またはミリ秒）',
          outputLabel: '変換後のUTC・ローカル日時',
          troubleshootingTitle: '1970年1月誤表示・単位ミス・2038年問題の解決',
          troubleshootingSub: '秒とミリ秒の取り違えや32ビット符号付き整数オーバーフローの原因と回避策を解説します。',
          principlesTitle: 'POSIX 86,400秒モデル・うるう秒・Y2K38移行原則',
          principlesSub: '言語間の単位差異、UTC基準の利点、64ビット時間設計について説明します。',
          securityTitle: 'ブラウザDate精度制約とタイムゾーン注意点',
          securitySub: 'マイクロ秒/ナノ秒入力の丸め仕様およびローカル表示との違いに留意してください。',
          faqTitle: 'Unixタイムスタンプよくある質問',
          resourcesTitle: 'エポック・Y2K38記事・関連ツール・検証履歴'
        }
      }
    }
  },
  {
    id: 'regex-tester',
    relatedArticleIds: ['regex-mastery-for-developers', 'regex-performance-backtracking'],
    locale: {
      en: {
        engineBadge: 'ECMAScript RegExp · Match & Replace · Synced Highlight · Cheat Sheet',
        capabilities: [
          {
            title: 'Real-Time Scroll-Synced Highlighting & 2,000-Match Guard',
            desc: 'Renders color-coded match spans synchronized directly to editor scroll offsets while capping captures safely at 2,000 hits.'
          },
          {
            title: 'Indexed & Named Capture Groups + Replace Preview',
            desc: 'Inspects $1, $2, and (?<name>...) groups per match and switches to Replace mode to test substitution templates live.'
          },
          {
            title: 'Flag Toggles (g, i, m, s, u, y) & Preset Cheat Sheet',
            desc: 'Includes one-click pattern presets for emails, URLs, IPv4/dates, and quick reference syntax panels.'
          }
        ],
        headings: {
          capabilitiesTitle: 'Match Highlighting, Capture Groups & Replace Capabilities',
          capabilitiesSub: 'Evaluated directly against browser ECMAScript RegExp with built-in loop safeguards.',
          howToUseTitle: 'How to Test, Debug & Replace Regex Patterns',
          exampleTitle: 'Capture Group Extraction Example',
          inputLabel: 'Regex Pattern, Flags & Sample Text',
          outputLabel: 'Matched Substrings & Capture Groups',
          troubleshootingTitle: 'Fixing ReDoS Backtracking, Zero-Width Loops & Dialect Errors',
          troubleshootingSub: 'Eliminate nested quantifiers (a+)+ and escape literal dots or slashes cleanly.',
          principlesTitle: 'NFA Backtracking Engine, Lookarounds & Unicode Flags',
          principlesSub: 'How JS RegExp evaluates quantifiers, named groups, and production validation.',
          securityTitle: 'ReDoS CPU Safety, Log Privacy & Unsupported PCRE Syntax',
          securitySub: 'Know the difference between JS RegExp and PCRE/RE2 engines before deploying patterns.',
          faqTitle: 'Regex Tester Frequently Asked Questions',
          resourcesTitle: 'Regex & ReDoS Engineering Guides, Related Tools & Ledger'
        }
      },
      ko: {
        engineBadge: 'ECMAScript RegExp · 매칭/치환 모드 · 스크롤 동기 하이라이트 · 치트시트',
        capabilities: [
          {
            title: '스크롤 동기화 실시간 하이라이트 및 2,000건 상한 보호',
            desc: '긴 텍스트에서도 입력창 스크롤에 맞춰 매칭 하이라이트를 정확히 정렬하며 과다 매칭(2,000건 초과)으로 인한 브라우저 멈춤을 막습니다.'
          },
          {
            title: '번호·명명 캡처 그룹 분해 및 치환(Replace) 시뮬레이션',
            desc: '매칭별 $1·$2 및 (?<name>...) 그룹 값을 나열하고, Replace 탭에서 치환 문자열 결과를 즉시 검증합니다.'
          },
          {
            title: 'g·i·m·s·u·y 플래그 제어 및 실무 치트시트',
            desc: '이메일·IP·날짜·URL 등 실무 검증 패턴 예시와 플래그 토글을 바로 불러와 테스트할 수 있습니다.'
          }
        ],
        headings: {
          capabilitiesTitle: '지원 정규식 디버깅·캡처·치환 기능',
          capabilitiesSub: '브라우저 표준 V8 ECMAScript RegExp 엔진 기반 실시간 검증과 과다 매칭 방어 로직을 제공합니다.',
          howToUseTitle: '정규표현식 작성·그룹 검증·치환 테스트 단계',
          exampleTitle: '실전 예제: 날짜 패턴 매칭 및 캡처 그룹 분리',
          inputLabel: '정규식 패턴 · 플래그 · 테스트 문장',
          outputLabel: '전체 매칭 및 캡처 그룹 결과',
          troubleshootingTitle: 'ReDoS 파국적 백트래킹 · 이스케이프 누락 · 문법 차이 해결',
          troubleshootingSub: '중첩 수량자 (a+)+ 로 인한 서버 지연과 0-길이 매칭 무한 루프 원인을 해결합니다.',
          principlesTitle: 'NFA 백트래킹 동작 원리 · 전후방 탐색 · u/v 플래그',
          principlesSub: '탐욕적/게으른 수량자 비교, Named Group 활용, Node.js/RE2 실무 적용법을 다룹니다.',
          securityTitle: 'ReDoS 서비스 거부 방어 및 PCRE 비지원 구문 안내',
          securitySub: '운영 백엔드에 적용하기 전 입력 길이 제한과 RE2/JS 엔진 호환성 차이를 반드시 점검하세요.',
          faqTitle: '정규식 테스터 자주 묻는 질문',
          resourcesTitle: '정규식·ReDoS 심층 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: 'ECMAScript RegExp · 一致/置換モード · スクロール同期ハイライト',
        capabilities: [
          {
            title: 'スクロール同期ハイライトと2,000件上限ガード',
            desc: '長文スクロール時も入力位置とハイライト表示を一致させ、大量マッチによるフリーズを2,000件制限で防止します。'
          },
          {
            title: 'キャプチャグループ展開と置換（Replace）プレビュー',
            desc: '$1/$2や名前付きグループの抽出結果を一覧表示し、置換テンプレートの適用結果を即確認できます。'
          },
          {
            title: 'フラグ切替（g/i/m/s/u/y）と実践チートシート',
            desc: 'メール・日付・URL等の定番パターンや各種フラグをワンクリックで試せます。'
          }
        ],
        headings: {
          capabilitiesTitle: '正規表現ハイライト・グループ解析・置換機能',
          capabilitiesSub: 'ブラウザ標準V8 ECMAScript RegExpエンジンによる忠実な評価を行います。',
          howToUseTitle: '正規表現テスト・グループ確認・置換の手順',
          exampleTitle: '実践例：日付パターンとキャプチャグループの抽出',
          inputLabel: '正規表現パターン・フラグ・対象テキスト',
          outputLabel: 'マッチ文字列とグループ抽出結果',
          troubleshootingTitle: '破滅的バックトラッキング・エスケープ漏れ対策',
          troubleshootingSub: 'ネスト量指定子(a+)+によるCPU高騰（ReDoS）や0幅ループの解消方法です。',
          principlesTitle: 'NFAエンジン挙動・先読み後読み・Unicodeフラグ',
          principlesSub: '量指定子の動作やバックエンドでの安全な線形時間パターン設計を解説します。',
          securityTitle: 'ReDoS対策・ローカル検証・PCREとの方言差',
          securitySub: 'JS RegExp非対応の所有量指定子やログ入力のプライバシー境界を確認してください。',
          faqTitle: '正規表現テスターよくある質問',
          resourcesTitle: '正規表現・ReDoS解説記事・関連ツール・検証履歴'
        }
      }
    }
  },
  {
    id: 'diff-checker',
    relatedArticleIds: ['diff-algorithms-explained', 'json-parsing-strategies'],
    locale: {
      en: {
        engineBadge: 'Myers O(ND) Diff · Line / Word / Char · Split & Unified View',
        capabilities: [
          {
            title: 'Line, Word & Character Granularity Switching',
            desc: 'Switch between structural line diffs, token-level word diffs, and single-character highlights for typos and numbers.'
          },
          {
            title: 'Side-by-Side Split & Unified Inline Layouts',
            desc: 'Compare wide config files in two-column Split mode or switch to compact Unified inline mode on smaller viewports.'
          },
          {
            title: 'Instant Left/Right Swap & Dark-Aware Theme Sync',
            desc: 'Swap Original and Modified inputs in one click and render accessible red/green diff bands synced with light/dark themes.'
          }
        ],
        headings: {
          capabilitiesTitle: 'Diff Granularities & Visual Comparison Modes',
          capabilitiesSub: 'Powered by Myers shortest-edit-script diffing completely inside browser memory.',
          howToUseTitle: 'How to Compare Two Files or Code Snippets',
          exampleTitle: 'Before & After Code Diff Output Example',
          inputLabel: 'Original vs. Modified Text Pairs',
          outputLabel: 'Unified / Split Diff Highlight Output',
          troubleshootingTitle: 'Eliminating False Whole-File Diffs (Key Order & CRLF/LF)',
          troubleshootingSub: 'Normalize JSON key ordering and line endings so only genuine semantic edits stand out.',
          principlesTitle: 'Myers O(ND) Edit Graph & Semantic Git Diff Workflows',
          principlesSub: 'How minimal insertion/deletion paths work and how to pair with jq -S and git diff.',
          securityTitle: 'Local .env Comparison Privacy & AST Limitations',
          securitySub: 'Proprietary code and secrets remain offline; note raw text matching vs AST move awareness.',
          faqTitle: 'Diff Checker Frequently Asked Questions',
          resourcesTitle: 'Diff Algorithm Guides, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: 'Myers O(ND) Diff · 줄/단어/글자 단위 · Split & Unified 뷰',
        capabilities: [
          {
            title: '줄(Line)·단어(Word)·글자(Char) 3단계 비교 정밀도',
            desc: '설정 파일의 구조 비교부터 숫자 한 자리, 오타, 공백 차이까지 원하는 세분화 수준으로 전환할 수 있습니다.'
          },
          {
            title: '좌우 분할(Split) 및 통합(Unified) 레이아웃 전환',
            desc: '넓은 화면에서는 좌우 나란히 대조하고, 모바일이나 좁은 창에서는 한 줄 통합 인라인 뷰로 깔끔하게 확인합니다.'
          },
          {
            title: '좌우 반전(Swap) 및 다크·라이트 테마 자동 연동',
            desc: '기준본과 수정본을 잘못 넣었을 때 즉시 맞바꿀 수 있으며 테마에 최적화된 적색/녹색 하이라이트를 제공합니다.'
          }
        ],
        headings: {
          capabilitiesTitle: '지원 Diff 비교 정밀도 및 뷰어 모드',
          capabilitiesSub: 'Git과 동일한 Myers 최단 편집 거리 알고리즘을 브라우저 메모리에서 즉시 실행합니다.',
          howToUseTitle: '두 텍스트·설정 파일 차이 비교 방법',
          exampleTitle: '실전 예제: 코드 수정 전후 변경 라인 시각화',
          inputLabel: '원본(Original) 및 수정본(Modified) 코드',
          outputLabel: '추가(+) · 삭제(-) 하이라이트 결과',
          troubleshootingTitle: '전체가 빨갛게 물드는 가짜 차이(CRLF·키 순서) 해결',
          troubleshootingSub: '줄바꿈(CRLF vs LF) 불일치와 JSON 키 순서 차이로 인한 노이즈 제거 방법을 안내합니다.',
          principlesTitle: 'Myers O(ND) 편집 그래프 원리와 jq -S · Git 연계',
          principlesSub: '최소 편집 스크립트 탐색 과정, 대용량 DOM 최적화, 터미널 diff 연계 팁을 정리했습니다.',
          securityTitle: '사내 .env 비밀 파일 로컬 비교 및 문자열 비교 한계',
          securitySub: '서버 업로드 없이 안전하게 대조하되, AST 이동 감지 불가 및 한 줄 압축 파일 주의점을 확인하세요.',
          faqTitle: 'Diff 체커 자주 묻는 질문',
          resourcesTitle: 'Diff 알고리즘 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: 'Myers O(ND) Diff · 行/単語/文字単位 · Split・Unified表示',
        capabilities: [
          {
            title: '行・単語・文字の3段階比較粒度',
            desc: '構造差分の把握に適した行比較から、タイポや数値1桁を検出する単語・文字単位まで切り替えられます。'
          },
          {
            title: '左右分割（Split）とインライン（Unified）切替',
            desc: 'PC画面での並列確認と狭い画面での縦統合表示を用途に応じて選択できます。'
          },
          {
            title: 'ワンクリック左右入替とテーマ連動カラー',
            desc: '比較対象の入れ替えやダーク/ライトテーマに応じた視認性の高いハイライトを備えています。'
          }
        ],
        headings: {
          capabilitiesTitle: '差分比較の粒度・レイアウト仕様',
          capabilitiesSub: 'Myers最短編集スクリプトによる高速ローカル差分比較を実行します。',
          howToUseTitle: 'テキスト・コード差分チェックの操作手順',
          exampleTitle: '実践例：変更前後のソースコード差分ハイライト',
          inputLabel: '比較対象の元テキスト・変更後テキスト',
          outputLabel: '追加・削除ハイライト出力',
          troubleshootingTitle: '改行コード(CRLF/LF)やJSONキー順ノイズの解消',
          troubleshootingSub: '意図しない全行差分を防ぐためのフォーマット事前正規化を紹介します。',
          principlesTitle: 'Myers O(ND)探索グラフ・DOM負荷管理・Git/jq連携',
          principlesSub: '編集グラフの計算原理と大容量比較時のLineモード活用法を解説します。',
          securityTitle: '.env機密比較の安全性とAST非対応の制約',
          securitySub: 'ソースコードの外部送信はありません。文字列ベース比較の特性もあわせてご確認ください。',
          faqTitle: 'Diffチェッカーよくある質問',
          resourcesTitle: 'Diffアルゴリズム記事・関連ツール・検証履歴'
        }
      }
    }
  }
];
