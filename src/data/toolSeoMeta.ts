import type { CanonicalToolCategory } from './siteRegistry';

export type SeoLang = 'en' | 'ko' | 'ja';

export interface ToolSeoRecord {
  id: string;
  title: Record<SeoLang, string>;
  description: Record<SeoLang, string>;
  lastVerified: string;
  featureList: Record<SeoLang, string[]>;
}

export const TOOL_APPLICATION_CATEGORIES: Record<
  CanonicalToolCategory,
  { schemaCategory: string; subCategory: Record<SeoLang, string> }
> = {
  developer: {
    schemaCategory: 'DeveloperApplication',
    subCategory: {
      en: 'Developer & Data Utilities',
      ko: '개발자·데이터 유틸리티',
      ja: '開発者・データユーティリティ',
    },
  },
  security: {
    schemaCategory: 'SecurityApplication',
    subCategory: {
      en: 'Security & Cryptography Utilities',
      ko: '보안·암호화 유틸리티',
      ja: 'セキュリティ・暗号ユーティリティ',
    },
  },
  text: {
    schemaCategory: 'DeveloperApplication',
    subCategory: {
      en: 'Text & Markdown Utilities',
      ko: '텍스트·마크다운 유틸리티',
      ja: 'テキスト・Markdownユーティリティ',
    },
  },
  design: {
    schemaCategory: 'DesignApplication',
    subCategory: {
      en: 'Design & Media Utilities',
      ko: '디자인·미디어 유틸리티',
      ja: 'デザイン・メディアユーティリティ',
    },
  },
  ai: {
    schemaCategory: 'DeveloperApplication',
    subCategory: {
      en: 'AI & LLM Engineering Utilities',
      ko: 'AI·LLM 엔지니어링 유틸리티',
      ja: 'AI・LLMエンジニアリングツール',
    },
  },
};

export const toolSeoMetaMap: Record<string, ToolSeoRecord> = {
  "json-formatter": {
    "id": "json-formatter",
    "title": {
      "en": "JSON Formatter & Validator - Format and Validate JSON Online",
      "ko": "JSON 포매터 & 정렬 검사기 - 무료 온라인 JSON 정렬",
      "ja": "JSON整形・検証ツール - 無料オンラインJSONフォーマッター"
    },
    "description": {
      "en": "Free online JSON Formatter and Validator. Beautify minified JSON, pinpoint syntax errors by line, and inspect API responses in your browser.",
      "ko": "한 줄로 압축된 복잡한 JSON 데이터를 읽기 쉽게 자동 정렬하고 문법 오류 위치를 즉시 찾아주는 무료 웹 도구입니다. 100% 브라우저 처리로 데이터 유출 걱정 없이 안전합니다.",
      "ja": "圧縮されたJSONデータを瞬時に見やすくインデント整形・構文チェックできる無料Webツール。完全ブラウザ完結でデータ送信なし。"
    },
    "lastVerified": "2026-12-13",
    "featureList": {
      "en": [
        "Isolated Web Worker Formatting & Validation",
        "Recoverable Syntax Repair & Tree Inspector",
        "YAML, TypeScript & PII Masking Pipeline"
      ],
      "ko": [
        "Web Worker 분리 포맷팅 및 줄 단위 문법 검사",
        "구문 자동 복구(Auto-Repair) 및 트리 뷰 탐색",
        "YAML·TypeScript 변환 및 민감 정보 마스킹"
      ],
      "ja": [
        "Web Worker分離による整形・行単位エラー特定",
        "破損構文の自動修復とツリービュー検査",
        "YAML・TypeScript変換と機密データマスク"
      ]
    }
  },
  "base64-converter": {
    "id": "base64-converter",
    "title": {
      "en": "Base64 Encoder / Decoder - Free Online Base64 Tool",
      "ko": "Base64 인코더 / 디코더 - 텍스트 및 이미지 Base64 변환기",
      "ja": "Base64エンコーダー / デコーダー - 無料オンライン変換ツール"
    },
    "description": {
      "en": "Convert text, images, and binary data to Base64 format or decode Base64 strings back to original text. Supports URL-safe Base64 and UTF-8 encoding.",
      "ko": "텍스트나 이미지를 Base64 문자열로 인코딩하고, Base64 데이터를 원래 텍스트로 안전하게 디코딩합니다. 한글 UTF-8 및 URL-Safe 옵션을 완벽 지원합니다.",
      "ja": "テキストや画像をBase64形式にエンコード、またはBase64文字列を元のデータにデコード。UTF-8およびURLセーフなBase64を完全サポート。"
    },
    "lastVerified": "2026-12-12",
    "featureList": {
      "en": [
        "UTF-8 Safe TextEncoder Encode & Decode",
        "RFC 4648 Standard & URL-Safe (- / _) Toggle",
        "Live Sync & Local Binary File Data URI Mode"
      ],
      "ko": [
        "TextEncoder 기반 UTF-8 다국어·이모지 무손실 변환",
        "표준 Base64 및 URL-Safe(- / _) 실시간 전환",
        "실시간 양방향 모드 및 파일 Data URI 처리"
      ],
      "ja": [
        "TextEncoder準拠のUTF-8マルチバイト完全対応",
        "標準Base64 / URLセーフ（- / _）相互切替",
        "リアルタイム変換とファイルData URI生成"
      ]
    }
  },
  "url-encoder": {
    "id": "url-encoder",
    "title": {
      "en": "URL Encoder / Decoder - Free Online Percent-Encoding Tool",
      "ko": "URL 인코더 / 디코더 - 퍼센트 인코딩 및 URL 디코딩 도구",
      "ja": "URLエンコーダー / デコーダー - パーセントエンコード無料ツール"
    },
    "description": {
      "en": "Safely encode special characters into percent-encoded (%XX) format or decode encoded URLs back to human-readable strings. Supports RFC 3986 standards.",
      "ko": "URL에 포함된 한글, 공백, 특수문자를 RFC 3986 규격의 퍼센트 인코딩(%XX)으로 변환하거나, 인코딩된 복잡한 주소를 읽기 쉬운 원문으로 디코딩합니다.",
      "ja": "URLクエリパラメータの特殊文字や日本語をRFC 3986標準のパーセントエンコード（%XX）に変換、またはデコードして可読化します。"
    },
    "lastVerified": "2026-12-13",
    "featureList": {
      "en": [
        "Component Mode (encodeURIComponent) for Query Values",
        "Full URL Mode (encodeURI) Preserving Protocol Delimiters",
        "Live Conversion & Malformed Percent Error Guard"
      ],
      "ko": [
        "쿼리 파라미터 값 전용 Component 모드 (encodeURIComponent)",
        "전체 주소 유지 Full URI 모드 (encodeURI)",
        "실시간 변환 및 잘못된 % 시퀀스 예외 방어"
      ],
      "ja": [
        "クエリ値向けComponentモード（encodeURIComponent）",
        "URL全体保持モード（encodeURI）",
        "リアルタイム変換と不正%シーケンス保護"
      ]
    }
  },
  "json-to-ts": {
    "id": "json-to-ts",
    "title": {
      "en": "JSON to TypeScript Converter - Generate TS Interfaces Instantly",
      "ko": "JSON to TypeScript 변환기 - TS 인터페이스 및 타입 자동 생성",
      "ja": "JSON to TypeScript 変換ツール - 型定義を自動生成"
    },
    "description": {
      "en": "Instantly convert raw JSON payloads into clean, type-safe TypeScript interfaces and types. Supports nested objects, custom root names, and array item typing.",
      "ko": "복잡한 JSON 데이터를 정밀 분석하여 타입 안전한 TypeScript 인터페이스 및 타입 정의 코드로 즉시 변환합니다. 중첩 객체 분리 및 배열 타입 자동 추론 지원.",
      "ja": "JSONデータを解析し、型安全なTypeScriptインターフェース・型定義コードを自動生成。ネストされたオブジェクトや配列の型推論に対応。"
    },
    "lastVerified": "2026-12-12",
    "featureList": {
      "en": [
        "Recursive Nested TypeScript Interface Extraction",
        "Custom Root Name & Unsafe Key Quoting",
        "Union Pre-Sanitization & Null Safety Mapping"
      ],
      "ko": [
        "중첩 객체·배열 기반 다중 export interface 자동 분리",
        "루트 인터페이스명 지정 및 특수 키 자동 이스케이프",
        "유니온 힌트 전처리 및 null 안전 타입 매핑"
      ],
      "ja": [
        "ネスト構造からの複数export interface自動分割",
        "ルート型名カスタマイズと識別子安全化",
        "null安全マッピングとリアルタイム構文エラー検出"
      ]
    }
  },
  "json-schema-generator": {
    "id": "json-schema-generator",
    "title": {
      "en": "JSON Schema Generator - Online JSON to Schema Converter",
      "ko": "JSON 스키마 생성기 - JSON to JSON Schema 자동 생성",
      "ja": "JSONスキーマジェネレーター - JSONからスキーマ仕様を自動生成"
    },
    "description": {
      "en": "Generate strict JSON Schema objects (type, properties, required, additionalProperties: false) from sample JSON for Structured Outputs and API validation.",
      "ko": "샘플 JSON 데이터로부터 type, properties, required, additionalProperties: false 규칙을 갖춘 엄격한 JSON Schema를 자동 생성합니다.",
      "ja": "サンプルJSONからtype・properties・required・additionalProperties: falseを備えた厳密なJSONスキーマを自動生成します。"
    },
    "lastVerified": "2026-12-12",
    "featureList": {
      "en": [
        "Strict additionalProperties: false Enforcement",
        "Integer vs Float & Homogeneous Array Inference",
        "File Upload, Sample Payload & Debounced Conversion"
      ],
      "ko": [
        "LLM Structured Outputs 필수 strict 규칙 자동 적용",
        "정수(integer)·실수(number) 분리 및 배열 항목 추론",
        "JSON 파일 업로드 · 샘플 로드 · 실시간 디바운스 변환"
      ],
      "ja": [
        "Structured Outputs準拠の厳格制約を自動付与",
        "integer / number精密判定と配列アイテム型推論",
        "ローカルファイル読込・デバウンス即時変換"
      ]
    }
  },
  "jwt-decoder": {
    "id": "jwt-decoder",
    "title": {
      "en": "JWT Decoder - Decode & Inspect JSON Web Tokens Online",
      "ko": "JWT 디코더 - JSON Web Token 디코딩 및 클레임 분석기",
      "ja": "JWTデコーダー - JSON Web Token解析・検証無料ツール"
    },
    "description": {
      "en": "Securely decode and inspect JSON Web Tokens (JWT) in your browser. View Header algorithms, Payload claims, and expiry without server uploads.",
      "ko": "브라우저에서 JSON Web Token(JWT)의 Header와 Payload를 안전하게 디코딩합니다. 토큰 만료 시간(exp), 발급자(iss), 사용자 권한 클레임을 서버 전송 없이 즉시 확인하세요.",
      "ja": "ブラウザ上で安全にJWTトークンをデコード・解析。Header、Payload、有効期限（exp）を外部送信なしで瞬時に確認できます。"
    },
    "lastVerified": "2026-12-13",
    "featureList": {
      "en": [
        "Instant Base64URL Header & Payload Claim Parsing",
        "Live Expiration (exp) & Timestamp Diagnostics",
        "Local HMAC (HS256 / HS384 / HS512) Signature Verification & Signing"
      ],
      "ko": [
        "Base64URL 3단 구조 분리 및 UTF-8 클레임 파싱",
        "exp·iat·nbf 만료 시간 실시간 진단",
        "로컬 HS256/HS384/HS512 서명 검증 및 테스트 발급"
      ],
      "ja": [
        "Base64URL分解とUTF-8マルチバイト復号",
        "exp・iat・nbf有効期限のリアルタイム判定",
        "ローカルHS256/HS384/HS512署名検証・テスト生成"
      ]
    }
  },
  "password-generator": {
    "id": "password-generator",
    "title": {
      "en": "Password Generator - Strong & Secure Random Password Generator",
      "ko": "비밀번호 생성기 - 안전하고 강력한 무작위 비밀번호 생성",
      "ja": "パスワード生成器 - 強力で安全なランダムパスワード自動生成"
    },
    "description": {
      "en": "Generate strong, unpredictable random passwords with customizable length, numbers, symbols, and ambiguous character filters using cryptographic entropy.",
      "ko": "영문 대소문자, 숫자, 특수문자 조합 및 헷갈리는 문자 제외 옵션을 지원하는 고보안 무작위 비밀번호 생성기입니다. Web Crypto API 기반의 암호학적 난수를 사용합니다.",
      "ja": "Web Crypto APIの暗号学的乱数を用いた高セキュリティなランダムパスワード生成ツール。長さ、記号、紛らわしい文字の除外などを自由に設定可能。"
    },
    "lastVerified": "2026-12-13",
    "featureList": {
      "en": [
        "Unbiased Web Crypto CSPRNG Character & Word Sampling",
        "Granular Enterprise Policy Controls",
        "Live Entropy Meter, Masked Display & QR Mobile Transfer"
      ],
      "ko": [
        "모듈로 편향 없는 Web Crypto CSPRNG 난수 · 단어 추출",
        "엔터프라이즈 비밀번호 정책 필터 및 대량 발급",
        "엔트로피 비트 계측, 30초 자동 가림 및 오프라인 QR 전달"
      ],
      "ja": [
        "バイアス排除型 Web Crypto CSPRNG 乱数・単語抽出",
        "厳格ポリシーフィルタと最大20件の一括発行",
        "リアルタイムエントロピー表示・自動伏せ字・QR転送"
      ]
    }
  },
  "hash-generator": {
    "id": "hash-generator",
    "title": {
      "en": "Hash Generator - MD5, SHA-1, SHA-256, SHA-512 Online",
      "ko": "해시 생성기 - MD5, SHA-1, SHA-256, SHA-512 암호화 해시 계산",
      "ja": "ハッシュ生成ツール - MD5, SHA-1, SHA-256, SHA-512 オンライン計算"
    },
    "description": {
      "en": "Calculate cryptographic checksums including MD5, SHA-1, SHA-256, and SHA-512 in real time for integrity verification and password digests.",
      "ko": "텍스트나 파일에 대한 MD5, SHA-1, SHA-256, SHA-512 단방향 암호화 해시를 실시간 계산합니다. 파일 무결성 체크섬 확인 및 데이터 핑거프린트 도출에 필수적인 도구입니다.",
      "ja": "テキストからMD5、SHA-1、SHA-256、SHA-512などの暗号学的ハッシュ値をリアルタイム計算。データの完全性検証やチェックサム確認に最適。"
    },
    "lastVerified": "2026-12-12",
    "featureList": {
      "en": [
        "6 Simultaneous One-Way Hash Algorithms",
        "Keyed HMAC Authentication Mode",
        "Hexadecimal & Base64 (SRI) Digest Formatting"
      ],
      "ko": [
        "6종 단방향 암호화 해시 동시 산출 (텍스트 & 파일)",
        "비밀키 기반 HMAC 무결성 서명 모드",
        "Hex(16진수) 및 Base64(SRI) 출력 인코딩 전환"
      ],
      "ja": [
        "6種類の暗号学的ハッシュ同時計算",
        "HMACシークレット鍵付き認証モード",
        "Hex / Base64（SRI）出力形式切替"
      ]
    }
  },
  "uuid-generator": {
    "id": "uuid-generator",
    "title": {
      "en": "UUID Generator - Generate RFC 4122 v4 UUIDs Online",
      "ko": "UUID 생성기 - v4 고유 식별자 대량 생성 도구",
      "ja": "UUID生成ツール - RFC 4122 v4準拠のGUID/UUID自動生成"
    },
    "description": {
      "en": "Generate cryptographically random UUID v4 identifiers instantly. Supports batch output, hyphen toggling, casing options, and JSON export.",
      "ko": "암호학적 난수 기반의 RFC 4122 v4 UUID(GUID)를 실시간 생성합니다. 대량 생성(최대 100개), 하이픈 제거, 대소문자 변환 및 JSON 내보내기를 지원합니다.",
      "ja": "暗号学的乱数に基づくRFC 4122 v4 UUID（GUID）を生成。一括生成、ハイフン有無、大文字/小文字切替、JSON形式エクスポートに対応。"
    },
    "lastVerified": "2026-12-12",
    "featureList": {
      "en": [
        "Multi-Version RFC 9562 Generation (v1, v3, v4, v5, v7)",
        "Flexible Batch Formatting for SQL & JSON Seeds",
        "Built-In UUID Format & Version Inspector"
      ],
      "ko": [
        "RFC 9562 전 버전 지원 (v1·v3·v4·v5·v7)",
        "SQL·JSON 시드 데이터용 일괄 서식 옵션",
        "기존 UUID 유효성 및 버전 판별기 내장"
      ],
      "ja": [
        "RFC 9562全バージョン対応（v1・v3・v4・v5・v7）",
        "SQL・JSON投入用の一括フォーマット出力",
        "内蔵UUIDフォーマット・バージョン診断機能"
      ]
    }
  },
  "diff-checker": {
    "id": "diff-checker",
    "title": {
      "en": "Diff Checker - Compare Text, Code & JSON Differences Online",
      "ko": "Diff 체커 - 텍스트 및 코드 차이점 비교 도구",
      "ja": "Diffチェッカー - テキスト・コードの差分比較ツール"
    },
    "description": {
      "en": "Compare two text files, code snippets, or JSON documents side-by-side or in unified inline view. Highlights added, removed, and modified lines with precision.",
      "ko": "두 개의 텍스트나 소스 코드, 환경설정 파일의 차이점을 나란히(Side-by-side) 또는 한 줄(Inline)로 시각화하여 변경 내역을 빠르고 정밀하게 검출합니다.",
      "ja": "2つのテキスト、コード、JSON設定ファイルの差分を並列表示（Side-by-Side）またはインライン表示で視覚的に比較・検出します。"
    },
    "lastVerified": "2026-12-12",
    "featureList": {
      "en": [
        "Line, Word & Character Granularity Switching",
        "Side-by-Side Split & Unified Inline Layouts",
        "Instant Left/Right Swap & Dark-Aware Theme Sync"
      ],
      "ko": [
        "줄(Line)·단어(Word)·글자(Char) 3단계 비교 정밀도",
        "좌우 분할(Split) 및 통합(Unified) 레이아웃 전환",
        "좌우 반전(Swap) 및 다크·라이트 테마 자동 연동"
      ],
      "ja": [
        "行・単語・文字の3段階比較粒度",
        "左右分割（Split）とインライン（Unified）切替",
        "ワンクリック左右入替とテーマ連動カラー"
      ]
    }
  },
  "regex-tester": {
    "id": "regex-tester",
    "title": {
      "en": "Regex Tester - Regular Expression Tester & Debugger",
      "ko": "정규식 테스터 - 정규표현식 실시간 테스트 및 캡처 그룹 디버거",
      "ja": "正規表現テスター - リアルタイムRegex検証・キャプチャ確認ツール"
    },
    "description": {
      "en": "Test and debug regular expressions with real-time match highlighting, capture group extraction, flag toggles (g, i, m, s), and pattern examples.",
      "ko": "정규표현식(Regex)을 실시간으로 테스트하고 매칭된 텍스트와 캡처 그룹을 즉시 시각화합니다. 이메일, 전화번호 등 자주 쓰는 정규식 치트시트 제공.",
      "ja": "正規表現のリアルタイムマッチング検証、キャプチャグループの展開、フラグ切替（g, i, m, s）をサポート。よく使う正規表現のチートシート付き。"
    },
    "lastVerified": "2026-12-12",
    "featureList": {
      "en": [
        "Real-Time Scroll-Synced Highlighting & 2,000-Match Guard",
        "Indexed & Named Capture Groups + Replace Preview",
        "Flag Toggles (g, i, m, s, u, y) & Preset Cheat Sheet"
      ],
      "ko": [
        "스크롤 동기화 실시간 하이라이트 및 2,000건 상한 보호",
        "번호·명명 캡처 그룹 분해 및 치환(Replace) 시뮬레이션",
        "g·i·m·s·u·y 플래그 제어 및 실무 치트시트"
      ],
      "ja": [
        "スクロール同期ハイライトと2,000件上限ガード",
        "キャプチャグループ展開と置換（Replace）プレビュー",
        "フラグ切替（g/i/m/s/u/y）と実践チートシート"
      ]
    }
  },
  "unix-timestamp": {
    "id": "unix-timestamp",
    "title": {
      "en": "Unix Timestamp Converter - Epoch Seconds & Milliseconds to Date",
      "ko": "Unix 타임스탬프 변환기 - Epoch 초/밀리초 날짜 변환",
      "ja": "Unixタイムスタンプ変換ツール - エポック秒/ミリ秒を日時に相互変換"
    },
    "description": {
      "en": "Convert Unix epoch timestamps (seconds or milliseconds) to UTC and local dates, or convert calendar dates back to Unix timestamps in real time.",
      "ko": "초 및 밀리초 단위의 Unix 타임스탬프(Epoch Time)를 현지 시각(KST) 및 표준시(UTC)로 상호 변환합니다. 백엔드 DB 시간 및 로그 타임스탬프 분석에 최적화되었습니다.",
      "ja": "エポック秒・ミリ秒とローカル日時（JST）・協定世界時（UTC）を相互変換。現在時刻のリアルタイム表示やログ解析に最適。"
    },
    "lastVerified": "2026-12-12",
    "featureList": {
      "en": [
        "Live Epoch Clock & Bidirectional Date/ISO Conversion",
        "Smart Seconds vs. Milliseconds Heuristic (|ts| >= 1e11)",
        "Multi-Line Batch Log Timestamp Converter"
      ],
      "ko": [
        "실시간 현재 에포크 시계 및 양방향 날짜·ISO 변환",
        "초(10자리) vs 밀리초(13자리) 자동 판별 및 음수 지원",
        "로그·DB 덤프용 다중 행 일괄(Batch) 변환"
      ],
      "ja": [
        "リアルタイムエポック時計と双方向ISO変換",
        "秒・ミリ秒の自動判別と1970年以前（負数）対応",
        "複数行バッチ変換によるログ一括デコード"
      ]
    }
  },
  "text-analyzer": {
    "id": "text-analyzer",
    "title": {
      "en": "Text Analyzer - Word Count, Character Count & Read Time Tool",
      "ko": "텍스트 분석기 - 글자수, 단어수, 바이트(Byte) 및 읽기 시간 계산",
      "ja": "テキスト分析ツール - 文字数、単語数、バイト数、読了時間計算"
    },
    "description": {
      "en": "Analyze character count (with/without spaces), word count, UTF-8 byte size, read time, and keyword frequency in real time for SEO and DB limits.",
      "ko": "공백 포함/제외 글자수, 단어수, 줄(Line)수, UTF-8 바이트 크기, 예상 읽기 시간 및 키워드 출현 빈도를 실시간 분석합니다. 블로그 원고, 자소서 및 DB 컬럼 길이 검증에 필수적입니다.",
      "ja": "文字数（空白込み/除外）、単語数、行数、UTF-8バイト数、読了時間、キーワード出現頻度をリアルタイム分析。SEO記事作成や文字数制限チェックに最適。"
    },
    "lastVerified": "2026-12-12",
    "featureList": {
      "en": [
        "Multi-Metric Character, Word, Line & Paragraph Counter",
        "Exact UTF-8 Byte Size Calculation",
        "Find & Replace With Undo History & Top Keyword Density"
      ],
      "ko": [
        "공백 포함/제외 글자수·단어·문장·문단·읽기 시간 실시간 측정",
        "UTF-8 바이트 용량 정확 계산",
        "상위 빈출 키워드 밀도 분석 및 찾기/바꾸기"
      ],
      "ja": [
        "文字数（空白含む/除く）・単語数・行数・読了時間の即時算出",
        "UTF-8バイトサイズ精密計算",
        "頻出キーワード分布と検索・一括置換（Undo付き）"
      ]
    }
  },
  "markdown-editor": {
    "id": "markdown-editor",
    "title": {
      "en": "Markdown Editor - Free Online Markdown Editor & Live Preview",
      "ko": "마크다운 에디터 - 실시간 미리보기 & HTML 변환기",
      "ja": "Markdownエディター - リアルタイムプレビュー＆HTML変換無料ツール"
    },
    "description": {
      "en": "Write and preview GitHub Flavored Markdown (GFM) with live split-screen rendering, syntax highlighting, table generation, and one-click HTML / Markdown export.",
      "ko": "GitHub Flavored Markdown(GFM) 규격을 완벽 지원하는 실시간 분할 화면 마크다운 에디터입니다. 표, 체크리스트, 코드 블록을 즉시 렌더링하고 HTML로 변환합니다.",
      "ja": "GitHub Flavored Markdown（GFM）完全準拠のリアルタイムプレビュー付きエディタ。テーブルやチェックリストに対応し、HTML形式でのエクスポートも可能。"
    },
    "lastVerified": "2026-12-12",
    "featureList": {
      "en": [
        "Edit, Split Live Preview & Preview-Only Modes",
        "GitHub Flavored Markdown (GFM) & XSS-Safe Rendering",
        "One-Click Toolbar, .md / .html Download & HTML Copy"
      ],
      "ko": [
        "편집 · 분할(Split) · 미리보기 3모드 및 스크롤 동기화",
        "GFM 표·체크리스트 지원 및 XSS 안전 렌더링",
        "서식 툴바, HTML 클립보드 복사 및 .md / .html 파일 저장"
      ],
      "ja": [
        "編集・分割・プレビュー切替とスクロール同期",
        "GFMテーブル・チェックリスト対応＆XSS保護",
        "ツールバー補助・HTMLコピー・.md/.html保存"
      ]
    }
  },
  "color-converter": {
    "id": "color-converter",
    "title": {
      "en": "Color Converter - HEX, RGB, HSL, CMYK Online Color Tool",
      "ko": "색상 변환기 - HEX, RGB, HSL, CMYK 상호 변환 및 팔레트",
      "ja": "カラー変換ツール - HEX, RGB, HSL, CMYK 相互変換＆パレット"
    },
    "description": {
      "en": "Convert colors seamlessly across HEX, RGB, HSL, and CMYK formats with real-time visual picker, WCAG contrast ratio analysis, and CSS code copy.",
      "ko": "HEX(#000000), RGB, HSL, CMYK 색상 코드를 실시간으로 상호 변환합니다. 웹 접근성(WCAG) 명도 대비비 검사 및 CSS 색상 코드 즉시 복사 지원.",
      "ja": "HEX、RGB、HSL、CMYK形式のカラーコードを相互変換。ビジュアルカラーピッカー、WCAGコントラスト比チェック、CSS出力に対応。"
    },
    "lastVerified": "2026-12-12",
    "featureList": {
      "en": [
        "Synchronized HEX, RGB(A), HSL(A) & CMYK Conversions",
        "WCAG 2.1 AA/AAA Contrast Auditor & EyeDropper",
        "Local Image Palette Extractor & Color History"
      ],
      "ko": [
        "HEX · RGB · HSL · CMYK 실시간 양방향 변환 및 CSS 변수 출력",
        "WCAG 2.1 AA/AAA 명도 대비(Contrast Ratio) 및 EyeDropper 스포이드",
        "로컬 이미지 주요 색상 팔레트 자동 추출"
      ],
      "ja": [
        "HEX・RGB・HSL・CMYK双方向変換＆CSS変数出力",
        "WCAG 2.1 AA/AAAコントラスト検証＆スポイト機能",
        "ローカル画像からの代表カラーパレット抽出"
      ]
    }
  },
  "qr-code": {
    "id": "qr-code",
    "title": {
      "en": "QR Code Generator - Custom QR Codes with Colors & Download",
      "ko": "QR 코드 생성기 - 고해상도 맞춤형 QR 코드 생성 및 다운로드",
      "ja": "QRコード作成ツール - 無料オンライン高画質QRコード生成"
    },
    "description": {
      "en": "Generate high-resolution QR codes for URLs, Wi-Fi, text, and contacts. Customize colors, error correction levels, and export as PNG or SVG.",
      "ko": "웹사이트 URL, Wi-Fi 접속, 텍스트, 명함 정보를 담은 고해상도 QR 코드를 생성합니다. 색상 커스텀, 오류 복원율(ECC) 설정, PNG/SVG 다운로드를 지원합니다.",
      "ja": "URL、Wi-Fi接続、テキスト用の高画質QRコードを無料作成。カラーカスタマイズ、誤り訂正レベル設定、PNG/SVG画像ダウンロードに対応。"
    },
    "lastVerified": "2026-12-17",
    "featureList": {
      "en": [
        "5 Structured Payload Builders (Text/URL, Wi-Fi, vCard, Email, SMS)",
        "Reed-Solomon Error Correction (L 7% / M 15% / Q 25% / H 30%)",
        "Color, Margin, Logo Overlay & High-DPI PNG / Vector SVG Export"
      ],
      "ko": [
        "5종 전용 페이로드 빌더 (URL·Wi-Fi·vCard 명함·Email·SMS)",
        "리드-솔로몬 오류 정정 4단계 (L 7% · M 15% · Q 25% · H 30%)",
        "커스텀 컬러 · 여백 · 로고 삽입 및 SVG 벡터 / PNG 다운로드"
      ],
      "ja": [
        "5種類の専用フォーマット生成（URL・Wi-Fi・vCard・Email・SMS）",
        "リード・ソロモン誤り訂正レベル調整（L/M/Q/H 最大30%）",
        "配色・余白・ロゴ重ね合わせとSVGベクター/PNG保存"
      ]
    }
  },
  "image-compressor": {
    "id": "image-compressor",
    "title": {
      "en": "Image Compressor - Compress PNG, JPEG & WebP Online Free",
      "ko": "이미지 압축기 - PNG·JPEG·WebP 브라우저 용량 최적화 도구",
      "ja": "画像圧縮ツール - PNG、JPEG、WebP無料オンライン軽量化"
    },
    "description": {
      "en": "Re-encode JPEG, PNG, and WebP images locally via HTML5 Canvas with adjustable quality (PNG converts to WebP below 100%).",
      "ko": "HTML5 Canvas로 JPEG·PNG·WebP 이미지를 브라우저 로컬에서 품질 조절 압축합니다(PNG는 품질 100% 미만 시 WebP 변환).",
      "ja": "HTML5 CanvasでJPEG・PNG・WebP画像をブラウザ内で画質調整・再エンコードします（PNGは品質100%未満でWebP変換）。"
    },
    "lastVerified": "2026-12-12",
    "featureList": {
      "en": [
        "Zero-Upload HTML5 Canvas 2D Re-Encoding",
        "Smart Format Selection (WebP, JPEG & Lossless PNG)",
        "Real-Time Quality Slider, Size Reduction % & Visual Preview"
      ],
      "ko": [
        "서버 업로드 없는 HTML5 Canvas 2D 로컬 재인코딩",
        "투명 배경 보존 WebP · JPEG · 비손실 PNG 자동 포맷 최적화",
        "품질 슬라이더(1~100%), 용량 절감률 및 나란히 비교 뷰"
      ],
      "ja": [
        "アップロード不要の HTML5 Canvas 2D ローカル再エンコード",
        "透過対応WebP・JPEG・可逆PNGの自動最適フォーマット",
        "品質スライダー・削減率メータ・並列プレビュー比較"
      ]
    }
  },
  "token-counter": {
    "id": "token-counter",
    "title": {
      "en": "LLM Token Counter - Calculate Tokens for GPT-4o, Claude & Gemini",
      "ko": "LLM 토큰 계산기 - GPT-4o, Claude, Gemini 실시간 토큰 및 API 비용 계산",
      "ja": "LLMトークン計算機 - GPT-4o, Claude, Geminiのトークン数＆コスト試算"
    },
    "description": {
      "en": "Measure BPE tokens locally with gpt-tokenizer (o200k_base) and estimate API costs for GPT, Claude, and Gemini presets (non-OpenAI counts are approximate).",
      "ko": "gpt-tokenizer(o200k_base) 기반으로 로컬에서 BPE 토큰 수를 계산하고 GPT·Claude·Gemini 모델별 예상 API 비용을 산출합니다(타사 모델은 추정치).",
      "ja": "gpt-tokenizer（o200k_base）でBPEトークン数をローカル計測し、GPT・Claude・GeminiのAPI費用を試算します（OpenAI以外は概算値）。"
    },
    "lastVerified": "2026-12-13",
    "featureList": {
      "en": [
        "Local BPE Tokenization via gpt-tokenizer (o200k_base)",
        "Side-by-Side 6-Model Cost Estimate Matrix",
        "Sample Prompt Presets & Confidential Local Analysis"
      ],
      "ko": [
        "gpt-tokenizer(o200k_base) 기반 로컬 BPE 토큰 계측",
        "GPT · Claude · Gemini 6개 모델 예상 비용 비교 표",
        "비공개 프롬프트·사내 문서 안전 검증"
      ],
      "ja": [
        "gpt-tokenizer（o200k_base）によるローカルBPE計測",
        "GPT・Claude・Gemini 6モデルの推定料金比較表",
        "機密プロンプトのサーバー非送信事前チェック"
      ]
    }
  },
  "llm-optimizer": {
    "id": "llm-optimizer",
    "title": {
      "en": "LLM Context Optimizer - Package Files & Code for AI Prompts",
      "ko": "LLM 컨텍스트 최적화기 - 코드베이스 및 다중 파일 프롬프트 패키징",
      "ja": "LLMコンテキスト最適化ツール - コードベースのAIプロンプト化"
    },
    "description": {
      "en": "Format multiple source files, directory structures, and system instructions into a single token-efficient Markdown prompt ready for ChatGPT, Claude, and Gemini.",
      "ko": "여러 개의 소스 코드 파일과 프로젝트 디렉토리 구조를 토큰 효율적인 단일 마크다운 프롬프트로 깔끔하게 정리하고 패키징합니다.",
      "ja": "複数ファイルやディレクトリ構造を、ChatGPTやClaudeが理解しやすいトークン効率の高い単一プロンプトへ自動成形・パッケージング。"
    },
    "lastVerified": "2026-12-12",
    "featureList": {
      "en": [
        "Multi-File & Folder Upload via webkitRelativePath",
        "Virtual Project Tree & Fenced Markdown Bundler",
        "Direct Copy & Consolidated .md Download"
      ],
      "ko": [
        "폴더 전체 업로드(webkitRelativePath) 및 바이너리 자동 제외",
        "프로젝트 구조 트리 + 언어별 코드 블록 자동 결합",
        "원클릭 클립보드 복사 및 단일 .md 파일 다운로드"
      ],
      "ja": [
        "フォルダ一括読込とバイナリ・大容量ファイル自動スキップ",
        "プロジェクトツリー＋拡張子別コードブロック生成",
        "即時コピー＆Markdownドキュメント書き出し"
      ]
    }
  },
  "prompt-wrapper": {
    "id": "prompt-wrapper",
    "title": {
      "en": "Prompt Wrapper - XML Tag & Role-Based Prompt Structuring",
      "ko": "프롬프트 래퍼 - XML 태그 및 역할 기반 프롬프트 구조화 도구",
      "ja": "プロンプトラッパー - XMLタグ・ロール別プロンプト構造化ツール"
    },
    "description": {
      "en": "Wrap and structure raw instructions into XML tags (instructions, context, constraints) following Anthropic Claude and OpenAI best practices.",
      "ko": "단순 텍스트 지시문을 Anthropic Claude 및 OpenAI 표준 모범 사례인 고성능 XML 태그(instructions, context, constraints) 구조로 자동 감싸줍니다.",
      "ja": "生の指示文をAnthropic ClaudeやOpenAIのベストプラクティスであるXMLタグ（instructions、constraints等）で構造化・カプセル化。"
    },
    "lastVerified": "2026-12-12",
    "featureList": {
      "en": [
        "Dual XML & Markdown Structural Compilation",
        "Instruction-vs-Data Isolation Pattern",
        "One-Click React Optimization Sample & Instant Copy"
      ],
      "ko": [
        "XML 태그 · Markdown 섹션 양방향 구조 래핑",
        "지시사항과 비신뢰 데이터 경계 분리",
        "React 리팩토링 실전 샘플 및 즉시 복사 출력"
      ],
      "ja": [
        "XMLタグとMarkdown見出しのワンクリック切替",
        "指示文と非信頼コンテキストの明確な分離",
        "実践Reactレビュー例＆ワンクリックコピー"
      ]
    }
  },
  "chunking-simulator": {
    "id": "chunking-simulator",
    "title": {
      "en": "RAG Chunking Simulator - Visualize Vector Search Chunk Splits",
      "ko": "RAG 청킹 시뮬레이터 - 벡터 임베딩 텍스트 분할 및 오버랩 시각화",
      "ja": "RAGチャンキングシミュレーター - ベクトル検索用テキスト分割の可視化"
    },
    "description": {
      "en": "Simulate and visualize RAG text chunking strategies. Experiment with character or token chunk sizes, overlap percentages, and recursive splitters.",
      "ko": "검색 증강 생성(RAG) 파이프라인의 벡터 임베딩 품질을 좌우하는 텍스트 청크 분할 및 오버랩(Overlap) 경계를 실시간 인터랙티브 시각화합니다.",
      "ja": "RAG（検索拡張生成）におけるテキスト分割戦略をシミュレーション。チャンクサイズや重複率（Overlap）の境界をリアルタイムに色分け可視化。"
    },
    "lastVerified": "2026-12-13",
    "featureList": {
      "en": [
        "Dual Character & Token-Equivalent Window Sizing",
        "Sliding Overlap Visualization & Infinite-Loop Guard",
        "RAG Sample Passage & Per-Chunk Length Metrics"
      ],
      "ko": [
        "문자(Char) 및 근사 토큰(1 토큰 ≈ 4자) 단위 전환",
        "오버랩(Overlap) 비율 제어 및 무한 루프 안전 차단",
        "RAG 설명 샘플 로드 및 청크별 글자 수 검수 카드"
      ],
      "ja": [
        "文字数(Char)と概算トークン(1トークン≒4文字)切替",
        "オーバーラップ制御と無限ループ安全ガード",
        "RAGサンプル文章＆分割チャンク一覧ビジュアライズ"
      ]
    }
  },
  "system-prompt": {
    "id": "system-prompt",
    "title": {
      "en": "System Prompt Generator - Production System Prompts for AI",
      "ko": "시스템 프롬프트 생성기 - 실무용 고성능 AI 시스템 프롬프트 빌더",
      "ja": "システムプロンプト生成ツール - 実務向け高精度AI指示文ジェネレーター"
    },
    "description": {
      "en": "Craft battle-tested system prompts with strict personas, tone rules, JSON output constraints, and safeguards for OpenAI, Claude, and Gemini.",
      "ko": "명확한 페르소나, 어조 가이드, JSON 스키마 강제 출력 규칙, 환각 방지 및 금지어(Negative Constraints)를 탑재한 엔터프라이즈급 시스템 프롬프트를 원클릭 생성합니다.",
      "ja": "ペルソナ設定、トーン指定、JSON強制出力、ハルシネーション防止ルールを組み込んだ高品質なシステムプロンプトを簡単作成。"
    },
    "lastVerified": "2026-12-12",
    "featureList": {
      "en": [
        "Visual Role + Typed Field Schema Compiler",
        "Strict JSON.parse()-Safe System Directive",
        "Product Extraction Sample & One-Click Copy"
      ],
      "ko": [
        "역할(Role) + 추출 필드 타입·설명 통합 빌더",
        "마크다운·군더더기 배제 JSON-Only 시스템 프롬프트 생성",
        "상품 정보 추출 샘플 및 원클릭 복사"
      ],
      "ja": [
        "システム役割＋型付き出力フィールド視覚ビルダー",
        "Markdown装飾・前置き禁止のJSON-Only指示文合成",
        "商品情報抽出サンプル＆ワンクリックコピー"
      ]
    }
  },
  "prompt-variable-injector": {
    "id": "prompt-variable-injector",
    "title": {
      "en": "Prompt Variable Injector - Dynamic Template Interpolator",
      "ko": "프롬프트 변수 주입기 - 동적 템플릿 변수 치환 및 대량 생성",
      "ja": "プロンプト変数挿入ツール - 動的テンプレート置換＆一括生成"
    },
    "description": {
      "en": "Interpolate dynamic variables like {{username}} or {{context}} into prompt templates with real-time preview and batch prompt generation.",
      "ko": "프롬프트 템플릿 내의 {{이름}}, {{데이터}} 등 중괄호 변수를 실시간 치환하고 여러 데이터셋을 결합하여 맞춤형 프롬프트를 대량 생성합니다.",
      "ja": "{{username}}や{{query}}などの動的変数をテンプレートに瞬時置換。複数データセットを用いた一括プロンプト生成に対応。"
    },
    "lastVerified": "2026-12-12",
    "featureList": {
      "en": [
        "Automatic {{variable}} Placeholder Detection",
        "Regex-Escaped Live Template Interpolation",
        "Localized Marketing Sample & Instant Reset"
      ],
      "ko": [
        "템플릿 내 {{variable}} 플레이스홀더 자동 인식",
        "특수문자 이스케이프 적용 실시간 문자열 치환",
        "실무 마케팅 카피 샘플 내장 및 원클릭 복사"
      ],
      "ja": [
        "テンプレート内{{variable}}の自動検出と入力欄生成",
        "正規表現エスケープ対応の即時プレビュー置換",
        "実務コピー作成サンプル＆ワンクリックコピー"
      ]
    }
  },
  "prompt-token-splitter": {
    "id": "prompt-token-splitter",
    "title": {
      "en": "Prompt Token Splitter - Split Long Texts for LLM Context Limits",
      "ko": "프롬프트 토큰 분할기 - LLM 컨텍스트 한도 맞춤형 텍스트 분할",
      "ja": "プロンプトトークン分割ツール - LLMコンテキスト上限に合わせた長文分割"
    },
    "description": {
      "en": "Divide long documents, logs, and codebases into sequential token-safe prompts with continuum headers, part counters, and context overlap.",
      "ko": "초대형 문서, 로그 파일, 거대 소스코드를 LLM 컨텍스트 한도에 맞게 안전한 순차 프롬프트(Part 1 of N)로 자동 분할하고 연속성 헤더를 부여합니다.",
      "ja": "長大なドキュメントやコードを、AIのコンテキスト上限に収まる連続プロンプト（Part 1/N）に自動分割。前後の文脈を維持する連結指示付き。"
    },
    "lastVerified": "2026-12-12",
    "featureList": {
      "en": [
        "Paragraph-Boundary BPE Token Partitioning",
        "Automatic Continuation Part [N/M] Context Headers",
        "Live Total Token Badge & Per-Part Copy Tracking"
      ],
      "ko": [
        "문단(Paragraph) 경계 우선 BPE 토큰 분할",
        "연속 입력용 [Part N/M] 응답 대기 지시문 자동 첨부",
        "실시간 총 토큰 표기 및 파트별 복사 상태 추적"
      ],
      "ja": [
        "段落境界優先のBPE実トークン分割",
        "分割入力用 [Part N/M] 待機プロンプト自動付加",
        "リアルタイム総トークン表示＆パート別コピー管理"
      ]
    }
  },
  "llm-parameter-playground": {
    "id": "llm-parameter-playground",
    "title": {
      "en": "LLM Parameter Playground - Simulate Temperature, Top-P & Penalties",
      "ko": "LLM 파라미터 시뮬레이터 - Temperature, Top-P, Penalty 원리 시각화",
      "ja": "LLMパラメータシミュレーター - Temperature, Top-P, ペナルティの可視化"
    },
    "description": {
      "en": "Interactive guide for LLM generation parameters: adjust Temperature, Top-P, Frequency Penalty, and Presence Penalty sliders to inspect behavioral effects.",
      "ko": "Temperature, Top-P, Frequency Penalty, Presence Penalty 슬라이더를 조절하며 각 생성 파라미터의 동작 특성과 권장 범위를 확인하는 인터랙티브 가이드입니다.",
      "ja": "Temperature・Top-P・Frequency Penalty・Presence Penaltyの4つのスライダーを動かし、生成挙動の違いと推奨設定を確認できるインタラクティブガイド。"
    },
    "lastVerified": "2026-12-12",
    "featureList": {
      "en": [
        "Real-Time 4-Parameter Decoding Simulator",
        "Dynamic Causal Parameter Diagnostics Panel",
        "Instant Regime Presets & Hallucination Boundary Alerts"
      ],
      "ko": [
        "Temperature · Top-P · Frequency · Presence 4축 실시간 시뮬레이션",
        "현재 슬라이더 조합에 맞춘 실시간 인과 해설 패널",
        "고온(>1.0) 붕괴 및 페널티 부작용 사전 학습"
      ],
      "ja": [
        "4軸サンプリングスライダーのリアルタイム挙動可視化",
        "現在値に応じた動的パラメータ診断解説パネル",
        "API課金ゼロで学べる高Temperature崩壊・反復挙動"
      ]
    }
  },
  "xml-guardrail-generator": {
    "id": "xml-guardrail-generator",
    "title": {
      "en": "XML Guardrail Generator - AI Safety & Anti-Hallucination Rules",
      "ko": "XML 가드레일 생성기 - 환각 방지 및 AI 안전 규칙 빌더",
      "ja": "XMLガードレール生成ツール - ハルシネーション防止＆AI安全規則策定"
    },
    "description": {
      "en": "Generate production-grade safety guardrails, refusal triggers, and anti-hallucination XML rules for enterprise OpenAI and Claude deployments.",
      "ko": "기업용 AI 배포 시 필수적인 환각(Hallucination) 방지 규칙, 거절 트리거(Refusal Criteria), 탈옥 차단 가드레일을 표준화된 XML 컨테이너로 손쉽게 생성합니다.",
      "ja": "企業向けAI導入に不可欠なハルシネーション防止策、回答拒絶トリガー、脱獄防止ルールをXMLコンテナ形式で自動生成。"
    },
    "lastVerified": "2026-12-12",
    "featureList": {
      "en": [
        "Structured <system_prompt> Hierarchy Compiler",
        "CDATA-Wrapped Output & Demonstration Payloads",
        "Localized SQL Assistant Preset & Instant Copy"
      ],
      "ko": [
        "<task> · <rules> · <output_format> · <example> 계층 컴파일",
        "<![CDATA[...]]> 기반 특수기호(<, >, &) 자동 격리",
        "다국어 PostgreSQL 어시스턴트 샘플 및 즉시 복사"
      ],
      "ja": [
        "<task>/<rules>/<output_format>/<example>自動構造化",
        "<![CDATA[...]]>によるSQL・HTML記号の安全隔離",
        "多言語SQLアシスタント例＆即時コピー出力"
      ]
    }
  },
  "few-shot-builder": {
    "id": "few-shot-builder",
    "title": {
      "en": "Few-Shot Prompt Builder - Input/Output Example Pair Structuring",
      "ko": "Few-Shot 예시 빌더 - 입출력 예시 쌍(Input/Output) 구조화 도구",
      "ja": "Few-Shotプロンプトビルダー - 入出力サンプル対の構造化ツール"
    },
    "description": {
      "en": "Build and format Few-Shot input/output example pairs for LLM prompts with edge cases, XML encapsulation, JSON formatting, and negative rules.",
      "ko": "LLM의 답변 정확도와 포맷 준수율을 획기적으로 끌어올리는 Few-Shot 예시 쌍(입력과 기대 출력)을 직관적으로 작성하고 XML 표준 서식으로 패키징합니다.",
      "ja": "AIの回答精度とフォーマット遵守率を劇的に高めるFew-Shot（入出力実例）を簡単に作成。XMLカプセル化やエッジケース対応の構造化に対応。"
    },
    "lastVerified": "2026-12-12",
    "featureList": {
      "en": [
        "Dynamic Multi-Pair Input/Output Demonstration Editor",
        "3-Format Output Switcher (Markdown, XML CDATA, JSON)",
        "Multilingual Classification Sample & Live Toggle"
      ],
      "ko": [
        "다중 입력·출력(Input/Output) 예제 쌍 동적 편집",
        "Markdown · XML CDATA · JSON 3종 포맷 즉시 컴파일",
        "다국어 감정 분류 샘플 및 실시간 포맷 비교"
      ],
      "ja": [
        "入出力ペア(Shot)の動的追加・編集・削除UI",
        "Markdown・XML CDATA・JSONの3形式ワンクリック出力",
        "多言語感情分析2-Shotサンプル内蔵"
      ]
    }
  },
  "function-calling-builder": {
    "id": "function-calling-builder",
    "title": {
      "en": "Function Calling Builder - OpenAI & Anthropic Tool Definition Tool",
      "ko": "Function Calling 빌더 - OpenAI 및 Anthropic Tool 스키마 생성기",
      "ja": "Function Callingビルダー - OpenAI＆Anthropicツール定義作成"
    },
    "description": {
      "en": "Visually define function parameters, descriptions, and JSON Schemas to generate OpenAI, Anthropic Claude, and Gemini tool calling payloads.",
      "ko": "함수 이름, 상세 설명, 매개변수(Parameter) 타입을 시각적으로 설계하여 OpenAI, Claude, Gemini API에서 즉시 호출 가능한 표준 Function Calling / Tools 스키마 코드를 자동 생성합니다.",
      "ja": "関数名、説明文、引数型を直感的に定義し、OpenAIやClaudeのAPIで即座に利用できる「tools」定義JSONスキーマを自動生成。"
    },
    "lastVerified": "2026-12-13",
    "featureList": {
      "en": [
        "Multi-Provider Tool Schema Compiler",
        "Nested Parameter, Enum & Required Controls",
        "Production Sample & Copy-Ready JSON Payload"
      ],
      "ko": [
        "3대 LLM 프로바이더 툴 스키마 즉시 변환",
        "파라미터 타입 · Enum 제한 · 필수(Required) 체크 UI",
        "실전 날씨 조회 샘플 및 즉시 복사 JSON 생성"
      ],
      "ja": [
        "3大LLMプロバイダ形式へのマルチコンパイラ",
        "パラメータ型・Enum候補・必須項目の視覚的編集",
        "実務サンプル読み込みと即時コピーJSON出力"
      ]
    }
  }
};
