import { ToolProfile } from './types';

export const securityAndUtilityProfiles: ToolProfile[] = [
  {
    id: 'password-generator',
    relatedArticleIds: ['secure-password-generation', 'webassembly-and-local-processing'],
    locale: {
      en: {
        engineBadge: 'NIST SP 800-63B · CSPRNG Rejection Sampling · Zero-Storage',
        capabilities: [
          {
            title: 'Unbiased Web Crypto CSPRNG Character & Word Sampling',
            desc: 'Uses window.crypto.getRandomValues() with rejection sampling (no Math.random(), zero modulo bias) in both Random and Passphrase modes.'
          },
          {
            title: 'Granular Enterprise Policy Controls',
            desc: 'Supports length 6–64, ambiguous glyph filtering (i, l, 1, L, o, 0, O), start-with-letter, no-sequential rules, and batch generation (1–20).'
          },
          {
            title: 'Live Entropy Meter, Masked Display & QR Mobile Transfer',
            desc: 'Computes real-time pool entropy bits, masks output by default with 30s auto-hide, and renders offline QR codes for mobile handoff.'
          }
        ],
        headings: {
          capabilitiesTitle: 'Cryptographic Generation Modes & Policy Controls',
          capabilitiesSub: 'Designed around hardware-backed CSPRNG sampling, enterprise character rules, and volatile RAM isolation.',
          howToUseTitle: 'How to Configure & Generate Strong Credentials',
          exampleTitle: 'Security Policy Configuration to Sample Generated Secret',
          inputLabel: 'Selected Policy & Entropy Constraints',
          outputLabel: 'Generated CSPRNG Secret Sample',
          troubleshootingTitle: 'Fixing Predictable RNG Bugs & Target System Character Rejections',
          troubleshootingSub: 'Prevent Math.random() flaws, shell/URI character conflicts, and lookalike transcription typos.',
          principlesTitle: 'Entropy Bits Math (E = L × log2 N) & CSPRNG Architecture',
          principlesSub: 'Why uniform rejection sampling matters and how to pair generated secrets with vaults or CLI tools.',
          securityTitle: 'Zero-Storage Volatility, Clipboard & Screen-Share Hygiene',
          securitySub: 'Secrets never leave RAM or touch localStorage/cookies—follow these operational limits when copying.',
          faqTitle: 'Password Generator Frequently Asked Questions',
          resourcesTitle: 'Entropy Guides, Related Security Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: 'NIST SP 800-63B · Web Crypto 기각 샘플링 · 무저장 휘발성',
        capabilities: [
          {
            title: '모듈로 편향 없는 Web Crypto CSPRNG 난수 · 단어 추출',
            desc: '일반 문자열과 패스프레이즈 모드 모두 Math.random() 없이 window.crypto.getRandomValues() 기각 샘플링으로 균등 난수를 뽑습니다.'
          },
          {
            title: '엔터프라이즈 비밀번호 정책 필터 및 대량 발급',
            desc: '6~64자 길이, 혼동 문자(0/O, 1/l/I) 제외, 영문 시작 필수, 연속 문자 차단 규칙과 1~20개 동시 발급을 지원합니다.'
          },
          {
            title: '엔트로피 비트 계측, 30초 자동 가림 및 오프라인 QR 전달',
            desc: '실시간 엔트로피(bits) 강도를 계산하며 기본 마스킹(보기 후 30초 자동 숨김)과 모바일 입력용 로컬 QR 코드를 제공합니다.'
          }
        ],
        headings: {
          capabilitiesTitle: '지원 비밀번호 생성 모드 · 정책 필터 및 보호 기능',
          capabilitiesSub: '단순 변환 도구가 아닌 OS 커널 CSPRNG 기반 난수 생성과 엔트로피·휘발성 보호에 최적화되어 있습니다.',
          howToUseTitle: '보안 요구사항에 맞춘 비밀번호·패스프레이즈 생성 방법',
          exampleTitle: '실전 예제: 적용된 보안 정책 조건과 생성 결과 샘플',
          inputLabel: '적용된 길이 · 문자셋 정책 조건',
          outputLabel: '생성된 고강도 암호 샘플',
          troubleshootingTitle: '예측 가능한 난수 결함 · 시스템 특수문자 충돌 해결',
          troubleshootingSub: 'Math.random() 사용 시 보안 취약점과 DB URI·방화벽 장비의 허용 문자 충돌을 해결합니다.',
          principlesTitle: '엔트로피 수식 (E = L × log2 N) 및 CSPRNG 동작 원리',
          principlesSub: '운영체제 난수 풀 샘플링, 20자 vs 패스프레이즈 비트 강도, OpenSSL/Vault 연계 실무를 설명합니다.',
          securityTitle: '무저장(Zero-Storage) 원칙 · 클립보드 및 QR 보안 주의',
          securitySub: '생성 직후 쿠키나 localStorage에 기록되지 않으며, 복사 후 OS 클립보드 히스토리 및 화면 공유에 유의하세요.',
          faqTitle: '비밀번호 생성기 자주 묻는 질문',
          resourcesTitle: '암호학적 엔트로피 가이드 · 연관 보안 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: 'NIST SP 800-63B · Web Crypto 棄却サンプリング · 完全非保存',
        capabilities: [
          {
            title: 'バイアス排除型 Web Crypto CSPRNG 乱数・単語抽出',
            desc: 'ランダム文字モード・パスフレーズモード双方でMath.random()を排除し、棄却サンプリング付きCSPRNGで一様生成します。'
          },
          {
            title: '厳格ポリシーフィルタと最大20件の一括発行',
            desc: '6〜64文字、類似文字(0/O, 1/l/I)除外、先頭英字強制、連続文字禁止、区切り文字指定に対応します。'
          },
          {
            title: 'リアルタイムエントロピー表示・自動伏せ字・QR転送',
            desc: 'ビット強度の算出、表示30秒後の自動マスク復帰、スマホ入力向けのオフラインQR出力を備えています。'
          }
        ],
        headings: {
          capabilitiesTitle: 'パスワード生成モード・ポリシー制御・保護機能',
          capabilitiesSub: 'OSカーネルCSPRNG乱数と揮発性メモリ完結設計により安全な認証情報を発行します。',
          howToUseTitle: '要件に合わせた安全パスワード作成手順',
          exampleTitle: '実践例：ポリシー指定条件と生成シークレット例',
          inputLabel: '指定した長さ・文字種ポリシー',
          outputLabel: '生成されたCSPRNGパスワード例',
          troubleshootingTitle: 'Math.random()脆弱性とシステム許容文字衝突の回避',
          troubleshootingSub: '予測可能なPRNGの危険性およびDB接続文字列での記号衝突エラーへの対策です。',
          principlesTitle: 'エントロピー計算式・CSPRNG動作・CLI/Vault運用',
          principlesSub: 'E = L × log2(N)による強度算出、パスフレーズ比較、OpenSSL/Bitwarden連携を解説します。',
          securityTitle: '完全非保存設計・クリップボード履歴・QR表示の注意',
          securitySub: 'ストレージへ一切書き込まれませんが、画面共有中の表示やOS履歴の残存にご注意ください。',
          faqTitle: 'パスワード生成器よくある質問',
          resourcesTitle: 'エントロピー技術解説・関連セキュリティツール・検証履歴'
        }
      }
    }
  },
  {
    id: 'hash-generator',
    relatedArticleIds: ['secure-password-generation', 'webassembly-and-local-processing'],
    locale: {
      en: {
        engineBadge: 'CryptoJS · MD5 / SHA-1 / SHA-256 / SHA-512 / SHA-3 · HMAC · Text & File',
        capabilities: [
          {
            title: '6 Simultaneous One-Way Hash Algorithms',
            desc: 'Computes MD5, SHA-1, SHA-256, SHA-512, SHA-3, and RIPEMD-160 digests live from UTF-8 text or dropped local files.'
          },
          {
            title: 'Keyed HMAC Authentication Mode',
            desc: 'Switches seamlessly into HMAC mode with your secret key to verify API webhook signatures locally.'
          },
          {
            title: 'Hexadecimal & Base64 (SRI) Digest Formatting',
            desc: 'Toggles output formatting between lowercase Hex (for CLI parity) and Base64 (for HTML integrity attributes).'
          }
        ],
        headings: {
          capabilitiesTitle: 'Supported Digest Algorithms, File Mode & HMAC Keying',
          capabilitiesSub: 'Zero-upload local checksums and HMAC verification across text and binary files.',
          howToUseTitle: 'How to Compute File Checksums or HMAC Signatures',
          exampleTitle: 'Plaintext to Cryptographic SHA-256 Digest Example',
          inputLabel: 'Source Plaintext / File Payload',
          outputLabel: 'Computed Fixed-Length Digest',
          troubleshootingTitle: 'Fixing CLI Hash Mismatches (Trailing \\n) & Legacy Collision Risks',
          troubleshootingSub: 'Resolve echo newline discrepancies against sha256sum and avoid MD5/SHA-1 misuse.',
          principlesTitle: 'One-Way Avalanche Math, ArrayBuffer File Hashing & CLI Parity',
          principlesSub: 'How CryptoJS processes UTF-8 bytes and matches printf | sha256sum or Node crypto.',
          securityTitle: 'Fast Hash vs Password KDF Warnings & Browser RAM Limits',
          securitySub: 'Never store user passwords with plain SHA-256; use Argon2id/bcrypt and mind >500MB file limits.',
          faqTitle: 'Hash Generator Frequently Asked Questions',
          resourcesTitle: 'Crypto & Local Processing Guides, Related Tools & Ledger'
        }
      },
      ko: {
        engineBadge: 'CryptoJS · MD5~SHA-3 · HMAC 키 서명 · 텍스트 및 로컬 파일 모드',
        capabilities: [
          {
            title: '6종 단방향 암호화 해시 동시 산출 (텍스트 & 파일)',
            desc: 'MD5, SHA-1, SHA-256, SHA-512, SHA-3, RIPEMD-160 다이제스트를 문자열이나 드롭한 로컬 파일에서 즉시 계산합니다.'
          },
          {
            title: '비밀키 기반 HMAC 무결성 서명 모드',
            desc: '공유 시크릿 키를 결합해 HmacSHA256·HmacSHA512 등의 API 웹훅 서명을 로컬에서 검증할 수 있습니다.'
          },
          {
            title: 'Hex(16진수) 및 Base64(SRI) 출력 인코딩 전환',
            desc: 'sha256sum 대조용 Hex 포맷과 <script integrity>용 Base64 출력을 자유롭게 전환합니다.'
          }
        ],
        headings: {
          capabilitiesTitle: '지원 해시 알고리즘 · 파일 검사 및 HMAC 인증 기능',
          capabilitiesSub: '파일 무결성 체크섬 확인부터 웹훅 HMAC 서명 테스트까지 브라우저 메모리에서 처리합니다.',
          howToUseTitle: '텍스트·파일 해시 및 HMAC 계산 방법',
          exampleTitle: '실전 예제: UTF-8 문자열의 SHA-256 다이제스트 산출',
          inputLabel: '원본 문자열 또는 파일 입력',
          outputLabel: '산출된 고정 길이 해시 다이제스트',
          troubleshootingTitle: '터미널(sha256sum) 결과 불일치 · MD5 충돌 취약점 해결',
          troubleshootingSub: 'echo 명령의 숨은 개행문자(\\n) 차이와 레거시 해시 오용 문제를 교정합니다.',
          principlesTitle: '단방향 눈사태 효과 · 인메모리 파일 해싱 · CLI 호환',
          principlesSub: 'CryptoJS 바이트 처리, ArrayBuffer 읽기, printf/Node.js crypto 대조 방법을 설명합니다.',
          securityTitle: '비밀번호 저장용 KDF(Argon2/bcrypt) 권고 및 대용량 파일 한계',
          securitySub: '고속 해시(SHA-256)는 파일 검증용이며 비밀번호 저장에 부적합합니다. 1GB+ 파일은 OS CLI를 권장합니다.',
          faqTitle: '해시 생성기 자주 묻는 질문',
          resourcesTitle: '암호화·로컬 처리 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: 'CryptoJS · MD5〜SHA-3 · HMAC鍵認証 · テキスト＆ファイル対応',
        capabilities: [
          {
            title: '6種類の暗号学的ハッシュ同時計算',
            desc: 'MD5・SHA-1・SHA-256・SHA-512・SHA-3・RIPEMD-160を文字列またはローカルファイルから即座に算出します。'
          },
          {
            title: 'HMACシークレット鍵付き認証モード',
            desc: '秘密鍵を入力してHmacSHA256等のWebhook署名を外部送信なしで検証できます。'
          },
          {
            title: 'Hex / Base64（SRI）出力形式切替',
            desc: 'CLI検証向けのHex表記とHTML integrity属性向けのBase64表記を切り替え可能です。'
          }
        ],
        headings: {
          capabilitiesTitle: '対応アルゴリズム・ファイル計測・HMAC認証仕様',
          capabilitiesSub: 'テキストとバイナリファイルのチェックサム計算およびHMAC検証に対応します。',
          howToUseTitle: 'ハッシュ値・HMAC署名の算出手順',
          exampleTitle: '実践例：文字列からSHA-256ダイジェストの生成',
          inputLabel: '元のテキスト・ファイルデータ',
          outputLabel: '生成された固定長ハッシュ値',
          troubleshootingTitle: 'CLI不一致(末尾改行)とMD5衝突脆弱性の解消',
          troubleshootingSub: 'echoコマンドによる\\n混入やレガシーハッシュ誤用の原因を解説します。',
          principlesTitle: '雪崩効果の原理・インメモリ処理・CLI互換性',
          principlesSub: 'UTF-8バイト変換仕様とsha256sum/Node cryptoの対照確認方法を紹介します。',
          securityTitle: 'パスワード保存用KDF推奨と巨大ファイルのメモリ上限',
          securitySub: 'パスワード保管にはArgon2id等を使用し、1GB超ファイルはOS CLIをご利用ください。',
          faqTitle: 'ハッシュ生成ツールよくある質問',
          resourcesTitle: 'セキュリティ・ローカル演算記事・関連ツール・検証履歴'
        }
      }
    }
  },
  {
    id: 'text-analyzer',
    relatedArticleIds: ['regex-mastery-for-developers', 'regex-performance-backtracking'],
    locale: {
      en: {
        engineBadge: 'Blob UTF-8 Bytes · Keyword Density · Find & Replace · Read Time',
        capabilities: [
          {
            title: 'Multi-Metric Character, Word, Line & Paragraph Counter',
            desc: 'Measures characters with/without spaces, word count, sentence/paragraph counts, and estimated reading/speaking duration live.'
          },
          {
            title: 'Exact UTF-8 Byte Size Calculation',
            desc: 'Computes exact UTF-8 byte length via Blob([text]).size (3 bytes per CJK character, 4 bytes per emoji) for strict database and form limits.'
          },
          {
            title: 'Find & Replace With Undo History & Top Keyword Density',
            desc: 'Inspects top repeating terms visually and supports safe find-and-replace editing with undo history.'
          }
        ],
        headings: {
          capabilitiesTitle: 'Text Metrics, Byte Encoding & Keyword Analysis Features',
          capabilitiesSub: 'Built for copywriters, Korean/Japanese portal forms, SEO writers, and localization teams.',
          howToUseTitle: 'How to Analyze Character, Byte & Keyword Metrics',
          exampleTitle: 'Multilingual UTF-8 Byte & Word Count Example',
          inputLabel: 'Draft Prose / Multilingual String',
          outputLabel: 'Calculated Character, Word & Byte Report',
          troubleshootingTitle: 'Solving UTF-8 Byte Rejections, ZWJ Emojis & Whitespace Splits',
          troubleshootingSub: 'Diagnose why Korean/Japanese text fails strict 2000-byte limits or why .length counts emoji clusters.',
          principlesTitle: 'Blob UTF-8 Byte Math, Segmenter Rules & Localization Specs',
          principlesSub: 'How UTF-8 multi-byte encoding works across SQL VARCHAR, HR portals, and social limits.',
          securityTitle: 'Offline Draft Privacy & Zero-Persistence Boundaries',
          securitySub: 'Draft essays, resumes, and copy stay purely inside browser memory with zero remote storage.',
          faqTitle: 'Text Analyzer Frequently Asked Questions',
          resourcesTitle: 'Text Processing Guides, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: 'Blob UTF-8 바이트 · Intl.Segmenter · 키워드 밀도 · 찾기/바꾸기',
        capabilities: [
          {
            title: '공백 포함/제외 글자수·단어·문장·문단·읽기 시간 실시간 측정',
            desc: '자기소개서, 블로그 원고, SNS 포스트의 분량과 예상 읽기 시간을 입력 즉시 산출합니다.'
          },
          {
            title: 'UTF-8 바이트 용량 정확 계산',
            desc: '브라우저 표준 Blob([text]).size로 한글 3바이트·이모지 4바이트 기준의 정확한 UTF-8 바이트 길이를 바로 확인합니다.'
          },
          {
            title: '상위 빈출 키워드 밀도 분석 및 찾기/바꾸기',
            desc: '문서 내 반복 단어 TOP 분포를 파악하고 일괄 찾기·바꾸기와 되돌리기(Undo) 편집을 지원합니다.'
          }
        ],
        headings: {
          capabilitiesTitle: '지원 텍스트 계측 · 바이트 계산 및 키워드 분석 기능',
          capabilitiesSub: '한글 멀티바이트 DB 제약, 이력서 글자수 검증, SEO 밀도 점검에 맞춰 구성되었습니다.',
          howToUseTitle: '글자수·바이트·키워드 분석 사용 방법',
          exampleTitle: '실전 예제: 한글·영문 혼합 텍스트의 글자 및 바이트 산출',
          inputLabel: '분석할 텍스트 원문',
          outputLabel: '글자수 · 단어수 · UTF-8 바이트 통계',
          troubleshootingTitle: '바이트 초과 오류 · 결합 이모지 글자수 차이 해결',
          troubleshootingSub: 'DB VARCHAR 초과나 채용 사이트 바이트 불일치, ZWJ 이모지 길이 차이를 설명합니다.',
          principlesTitle: 'UTF-8 vs EUC-KR 바이트 인코딩 원리와 단어 밀도 산출',
          principlesSub: '멀티바이트 문자 크기, 줄바꿈 문자 차이, Intl.Segmenter 기준을 다룹니다.',
          securityTitle: '원고·자소서 기밀 유지 및 메모리 한계',
          securitySub: '작성 중인 비공개 원고나 이력서는 외부로 전송·저장되지 않습니다.',
          faqTitle: '텍스트 분석기 자주 묻는 질문',
          resourcesTitle: '텍스트·정규식 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: 'UTF-8バイト計測 · キーワード頻度 · 検索置換 · 読了時間試算',
        capabilities: [
          {
            title: '文字数（空白含む/除く）・単語数・行数・読了時間の即時算出',
            desc: '記事執筆、エントリーシート、SNS投稿の文字数制約をリアルタイムで確認できます。'
          },
          {
            title: 'UTF-8バイトサイズ精密計算',
            desc: '日本語1文字あたり3バイトを消費するUTF-8正確なバイト長とDBカラム上限の目安を算出します。'
          },
          {
            title: '頻出キーワード分布と検索・一括置換（Undo付き）',
            desc: 'よく使われる単語の偏りを可視化し、履歴付きのテキスト一括置換を行えます。'
          }
        ],
        headings: {
          capabilitiesTitle: '文字数・バイト計測・キーワード解析仕様',
          capabilitiesSub: '日本語マルチバイト規格、フォーム制限確認、SEOライティングに最適化されています。',
          howToUseTitle: 'テキスト分析・置換の操作手順',
          exampleTitle: '実践例：日英混在テキストの文字数とUTF-8バイト算出',
          inputLabel: '解析対象のテキスト',
          outputLabel: '文字数・単語数・バイト統計結果',
          troubleshootingTitle: 'DBバイト超過・結合絵文字カウント差異の原因解決',
          troubleshootingSub: 'Shift_JIS/UTF-8の文字サイズ違いやZWJ絵文字のUTF-16コード単位挙動を解説します。',
          principlesTitle: 'UTF-8マルチバイト計算原理とテキスト分割仕様',
          principlesSub: 'Blob([text]).sizeを用いたUTF-8バイト計算とIntl.Segmenterによる文字境界カウントの仕組みを紹介します。',
          securityTitle: '原稿のローカル保護と非保存方針',
          securitySub: '下書きや履歴書データがサーバーへ送信・保存されることはありません。',
          faqTitle: 'テキスト分析ツールよくある質問',
          resourcesTitle: 'テキスト処理解説・関連ツール・検証履歴'
        }
      }
    }
  },
  {
    id: 'markdown-editor',
    relatedArticleIds: ['diff-algorithms-explained', 'optimizing-web-apps'],
    locale: {
      en: {
        engineBadge: 'GFM Tables & Tasks · Scroll Sync · XSS-Escaped HTML · MD/HTML Export',
        capabilities: [
          {
            title: 'Edit, Split Live Preview & Preview-Only Modes',
            desc: 'Switches seamlessly between distraction-free writing, synchronized side-by-side GFM preview, and full-width reading view.'
          },
          {
            title: 'GitHub Flavored Markdown (GFM) & XSS-Safe Rendering',
            desc: 'Renders tables, task lists, strikethroughs, and code fences cleanly while escaping raw HTML tags against script injection.'
          },
          {
            title: 'One-Click Toolbar, .md / .html Download & HTML Copy',
            desc: 'Inserts headings, lists, links, tables, and code blocks quickly and exports clean Markdown or standalone HTML files.'
          }
        ],
        headings: {
          capabilitiesTitle: 'GFM Authoring, Synchronized Preview & Export Capabilities',
          capabilitiesSub: 'Safe client-side Markdown editing with XSS escaping, scroll sync, and instant file downloads.',
          howToUseTitle: 'How to Write, Preview & Export GFM Markdown',
          exampleTitle: 'Markdown Syntax to Rendered Document Structure',
          inputLabel: 'Raw GFM Markdown Source',
          outputLabel: 'Rendered HTML / Document Output',
          troubleshootingTitle: 'Fixing Broken Tables, NaN Scroll Sync & Escaped Raw HTML',
          troubleshootingSub: 'Resolve GFM blank-line spacing rules, HTML escaping behavior, and non-scrollable edge cases.',
          principlesTitle: 'CommonMark / GFM Parsing Pipeline & AST Sanitization',
          principlesSub: 'How remark/react-markdown tokenizes blocks safely without dangerouslySetInnerHTML.',
          securityTitle: 'Intentional HTML Tag Escaping & Session-Only Drafts',
          securitySub: 'Raw <script>/<iframe> tags stay neutralized for XSS safety; export .md files before closing tabs.',
          faqTitle: 'Markdown Editor Frequently Asked Questions',
          resourcesTitle: 'Frontend & Diff Guides, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: 'GFM 표·체크박스 · 스크롤 동기화 · XSS 이스케이프 · MD/HTML 내보내기',
        capabilities: [
          {
            title: '편집 · 분할(Split) · 미리보기 3모드 및 스크롤 동기화',
            desc: '작성·동시 미리보기·전체 읽기 뷰를 자유롭게 전환하며 긴 문서에서도 에디터와 프리뷰 스크롤을 동기화합니다.'
          },
          {
            title: 'GFM 표·체크리스트 지원 및 XSS 안전 렌더링',
            desc: 'GitHub Flavored Markdown 표, 취소선, 할 일 목록을 렌더링하며 보안을 위해 원시 HTML 태그는 자동 이스케이프합니다.'
          },
          {
            title: '서식 툴바, HTML 클립보드 복사 및 .md / .html 파일 저장',
            desc: '단축 툴바로 표·코드 블록을 빠르게 삽입하고 완성된 문서를 HTML 또는 Markdown 파일로 즉시 내려받습니다.'
          }
        ],
        headings: {
          capabilitiesTitle: '지원 GFM 마크다운 편집 및 안전한 내보내기 기능',
          capabilitiesSub: 'XSS 보안 이스케이프, 동기화 스크롤, HTML/MD 다운로드가 결합된 브라우저 워크스페이스입니다.',
          howToUseTitle: '마크다운 작성 · 실시간 미리보기 · 내보내기 순서',
          exampleTitle: '실전 예제: 마크다운 원문과 렌더링 구조 변환',
          inputLabel: '원본 GFM 마크다운 입력',
          outputLabel: '렌더링 및 HTML 변환 결과',
          troubleshootingTitle: '표 깨짐 · 원시 HTML 비표시 · 빈 줄 규격 오류 해결',
          troubleshootingSub: 'GFM 표 구분선 누락, XSS 방지를 위한 태그 이스케이프 동작, 코드 블록 중첩 문제를 해결합니다.',
          principlesTitle: 'CommonMark / GFM AST 파싱과 XSS 무해화 원리',
          principlesSub: 'react-markdown과 remark-gfm이 안전하게 DOM 노드를 생성하는 내부 동작을 설명합니다.',
          securityTitle: '세션 전용 초안 보관 및 원시 HTML 차단 안내',
          securitySub: '작성 중인 문서는 탭을 닫으면 사라지므로 반드시 .md 또는 .html로 내보내 보관하세요.',
          faqTitle: '마크다운 에디터 자주 묻는 질문',
          resourcesTitle: '문서 비교·성능 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: 'GFM表・タスク · スクロール同期 · XSSエスケープ · MD/HTML出力',
        capabilities: [
          {
            title: '編集・分割・プレビュー切替とスクロール同期',
            desc: '執筆集中モード、左右プレビュー、閲覧モードを切り替え、長文スクロール位置を同期表示します。'
          },
          {
            title: 'GFMテーブル・チェックリスト対応＆XSS保護',
            desc: 'GitHub準拠の表やタスクリストを描画しつつ、スクリプト挿入を防ぐため生HTMLタグは安全にエスケープします。'
          },
          {
            title: 'ツールバー補助・HTMLコピー・.md/.html保存',
            desc: '見出し・コード・表の簡単挿入と、完成したMarkdownまたはHTMLファイルのダウンロードに対応します。'
          }
        ],
        headings: {
          capabilitiesTitle: 'GFM編集・安全レンダリング・出力機能',
          capabilitiesSub: 'クライアント完結でREADMEや技術文書を安全に作成・出力できます。',
          howToUseTitle: 'Markdown作成・確認・エクスポートの手順',
          exampleTitle: '実践例：GFM記法からHTML構造への変換',
          inputLabel: 'Markdownソース入力',
          outputLabel: 'レンダリング・HTML出力結果',
          troubleshootingTitle: '表崩れ・生HTML無効化・コードブロック入れ子の解決',
          troubleshootingSub: 'GFM空行ルール、意図的なXSSタグ無害化仕様、バッククォート数調整を解説します。',
          principlesTitle: 'CommonMark / GFM構文木解析と安全描画メカニズム',
          principlesSub: 'AST経由の安全なReact要素生成と非同期スクロール制御の仕組みを説明します。',
          securityTitle: 'セッション限定保存と生HTMLエスケープ規定',
          securitySub: '下書きはブラウザ終了時に消去されるため、作業後は必ずファイル保存してください。',
          faqTitle: 'Markdownエディターよくある質問',
          resourcesTitle: '差分・Web最適化記事・関連ツール・検証履歴'
        }
      }
    }
  },
  {
    id: 'color-converter',
    relatedArticleIds: ['optimizing-web-apps', 'the-math-behind-qr-codes'],
    locale: {
      en: {
        engineBadge: 'colord · HEX / RGB / HSL / CMYK · WCAG 2.1 Contrast · EyeDropper & Image Palette',
        capabilities: [
          {
            title: 'Synchronized HEX, RGB(A), HSL(A) & CMYK Conversions',
            desc: 'Translates color inputs bidirectionally via colord and generates ready-to-paste CSS Custom Properties (--color-primary).'
          },
          {
            title: 'WCAG 2.1 AA/AAA Contrast Auditor & EyeDropper',
            desc: 'Checks text readability contrast ratios against white/black backgrounds and samples screen pixels via the EyeDropper API.'
          },
          {
            title: 'Local Image Palette Extractor & Color History',
            desc: 'Drag and drop any image onto Canvas in browser memory to extract dominant brand colors without uploading files.'
          }
        ],
        headings: {
          capabilitiesTitle: 'Color Formats, WCAG Contrast & Local Palette Extraction',
          capabilitiesSub: 'Bidirectional color space math, CSS variables, screen sampling, and zero-upload palette extraction.',
          howToUseTitle: 'How to Convert Colors, Audit Contrast & Extract Palettes',
          exampleTitle: 'HEX to RGB, HSL & CSS Variables Conversion Example',
          inputLabel: 'Source Color Code (HEX / RGB / HSL)',
          outputLabel: 'Converted Spaces & CSS Custom Properties',
          troubleshootingTitle: 'Fixing Contrast Failures, CMYK Print Shift & Shorthand HEX Bugs',
          troubleshootingSub: 'Avoid low-contrast pastel UI text, #RGB vs #RGBA confusion, and uncalibrated screen-to-print expectations.',
          principlesTitle: 'sRGB Relative Luminance, HSL Cylinder & CSS Token Architecture',
          principlesSub: 'How WCAG 2.1 calculates 4.5:1 / 7:1 contrast ratios and converts cylindrical HSL coordinates.',
          securityTitle: 'Zero-Upload Canvas Sampling & Print ICC Profile Limits',
          securitySub: 'Uploaded palette images stay inside Canvas RAM; use dedicated CMYK ICC profiles before commercial offset printing.',
          faqTitle: 'Color Converter Frequently Asked Questions',
          resourcesTitle: 'Frontend Optimization Guides, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: 'colord · HEX / RGB / HSL / CMYK · WCAG 명도 대비 · 스포이드 & 이미지 팔레트',
        capabilities: [
          {
            title: 'HEX · RGB · HSL · CMYK 실시간 양방향 변환 및 CSS 변수 출력',
            desc: '어떤 색상 포맷으로 입력해도 나머지 모든 색공간과 CSS Custom Properties 코드를 즉시 동기화합니다.'
          },
          {
            title: 'WCAG 2.1 AA/AAA 명도 대비(Contrast Ratio) 및 EyeDropper 스포이드',
            desc: '배경 대비 텍스트 가독성 등급(4.5:1 / 7:1)을 실시간 검사하고 지원 브라우저에서 화면 픽셀 색상을 직접 추출합니다.'
          },
          {
            title: '로컬 이미지 주요 색상 팔레트 자동 추출',
            desc: '브랜드 이미지나 시안을 드롭하면 서버 업로드 없이 브라우저 Canvas에서 대표 색상 팔레트를 뽑아냅니다.'
          }
        ],
        headings: {
          capabilitiesTitle: '지원 색공간 변환 · 접근성 명도 대비 · 팔레트 추출 기능',
          capabilitiesSub: '웹 디자인 토큰 설계, WCAG 접근성 검수, 로컬 이미지 색상 추출 워크플로우를 하나로 통합했습니다.',
          howToUseTitle: '컬러 코드 변환 · 대비 검증 · 이미지 팔레트 사용법',
          exampleTitle: '실전 예제: HEX 컬러의 RGB·HSL·CSS 변수 변환',
          inputLabel: '원본 컬러 코드 (HEX 등)',
          outputLabel: '변환된 색공간 및 CSS 변수 출력',
          troubleshootingTitle: '접근성 명도 대비 미달 · 인쇄 CMYK 오차 문제 해결',
          troubleshootingSub: '연한 파스텔 텍스트의 가독성 저하, 3/8자리 HEX 혼동, 화면 RGB와 인쇄물 색감 차이를 설명합니다.',
          principlesTitle: 'WCAG 상대 휘도 수식 · HSL 좌표계 · CSS 토큰 설계 원리',
          principlesSub: '상대 휘도(Relative Luminance) 계산과 브라우저 Canvas 픽셀 샘플링 동작 방식을 다룹니다.',
          securityTitle: '로컬 Canvas 이미지 처리 및 인쇄용 ICC 프로파일 한계',
          securitySub: '업로드한 디자인 시안은 외부로 전송되지 않으며, 상업 인쇄용 CMYK는 별도 ICC 교정이 필요합니다.',
          faqTitle: '컬러 코드 변환기 자주 묻는 질문',
          resourcesTitle: '프론트엔드·디자인 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: 'colord · HEX/RGB/HSL/CMYK · WCAGコントラスト · スポイト＆画像パレット',
        capabilities: [
          {
            title: 'HEX・RGB・HSL・CMYK双方向変換＆CSS変数出力',
            desc: 'どの色空間から入力しても全形式とCSSカスタムプロパティを即座に同期生成します。'
          },
          {
            title: 'WCAG 2.1 AA/AAAコントラスト検証＆スポイト機能',
            desc: '文字の可読性基準（4.5:1 / 7:1）を自動判定し、対応ブラウザでは画面上の色を直接サンプリングできます。'
          },
          {
            title: 'ローカル画像からの代表カラーパレット抽出',
            desc: '画像ファイルをサーバー送信せずCanvasメモリ内で解析し、主要配色パレットを自動抽出します。'
          }
        ],
        headings: {
          capabilitiesTitle: '色空間変換・WCAG検証・パレット抽出機能',
          capabilitiesSub: 'UIトークン設計、アクセシビリティ基準判定、画像カラー抽出を一括支援します。',
          howToUseTitle: 'カラー変換・コントラスト確認・パレット抽出手順',
          exampleTitle: '実践例：HEXカラーからRGB・HSL・CSS変数への変換',
          inputLabel: '元のカラーコード',
          outputLabel: '各色空間とCSS変数出力',
          troubleshootingTitle: 'コントラスト不足・印刷時CMYK色ズレの原因解決',
          troubleshootingSub: '薄色テキストの可読性低下、#RGBA桁数ミス、ディスプレイRGBと印刷CMYKの差を解説します。',
          principlesTitle: 'WCAG相対輝度計算・HSL色空間・Canvas抽出原理',
          principlesSub: 'colordの変換仕様とCSSデザインシステムへの組み込み方を説明します。',
          securityTitle: '画像ローカル処理と商業印刷ICCプロファイルの制約',
          securitySub: '参照画像は外部送信されません。印刷入稿時は専用ソフトのICCプロファイル調整が必要です。',
          faqTitle: 'カラーコード変換よくある質問',
          resourcesTitle: 'Web最適化・デザイン記事・関連ツール・検証履歴'
        }
      }
    }
  },
  {
    id: 'qr-code',
    relatedArticleIds: ['the-math-behind-qr-codes', 'understanding-base64'],
    locale: {
      en: {
        engineBadge: 'ISO/IEC 18004 · Reed-Solomon L/M/Q/H · Wi-Fi/vCard · SVG & PNG',
        capabilities: [
          {
            title: '5 Structured Payload Builders (Text/URL, Wi-Fi, vCard, Email, SMS)',
            desc: 'Assembles standard WIFI:T:WPA;S:...;, BEGIN:VCARD, mailto:, and sms: payloads automatically without manual syntax guessing.'
          },
          {
            title: 'Reed-Solomon Error Correction (L 7% / M 15% / Q 25% / H 30%)',
            desc: 'Adjusts GF(2^8) parity overhead dynamically so QR codes stay scannable even on curved packaging or with center logo overlays.'
          },
          {
            title: 'Color, Margin, Logo Overlay & High-DPI PNG / Vector SVG Export',
            desc: 'Customizes foreground/background colors and outputs crisp scalable SVG vectors alongside raster PNG downloads.'
          }
        ],
        headings: {
          capabilitiesTitle: 'Payload Templates, Error Correction & Vector Export Features',
          capabilitiesSub: 'ISO/IEC 18004 client-side rendering for URLs, Wi-Fi credentials, vCards, and print SVG artwork.',
          howToUseTitle: 'How to Build, Style & Export Scannable QR Codes',
          exampleTitle: 'Wi-Fi Credential Fields to Encoded QR Payload',
          inputLabel: 'Structured Wi-Fi / URL Payload String',
          outputLabel: 'Encoded QR Code & Correction Spec',
          troubleshootingTitle: 'Fixing Unscannable Inverted Colors, Wi-Fi Semicolons & PNG CORS',
          troubleshootingSub: 'Preserve dark-on-light contrast, 4-module quiet zones, and use SVG if a remote logo lacks CORS headers.',
          principlesTitle: 'GF(2^8) Reed-Solomon Parity, Finder Patterns & Mask Scoring',
          principlesSub: 'How ISO/IEC 18004 splits data codewords, applies 8 masks, and tolerates 30% physical damage.',
          securityTitle: 'Zero Payload Storage, Quiet Zone Rules & Remote Logo CORS Notice',
          securitySub: 'QR payloads render strictly offline; only an optional external Logo URL is fetched directly by your browser.',
          faqTitle: 'QR Code Generator Frequently Asked Questions',
          resourcesTitle: 'Reed-Solomon Math Guides, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: 'ISO/IEC 18004 · Reed-Solomon L/M/Q/H · Wi-Fi/vCard · SVG & PNG',
        capabilities: [
          {
            title: '5종 전용 페이로드 빌더 (URL·Wi-Fi·vCard 명함·Email·SMS)',
            desc: '복잡한 WIFI:T:WPA;... 또는 BEGIN:VCARD 규격을 외우지 않아도 입력 폼만으로 표준 QR 문자열을 자동 조립합니다.'
          },
          {
            title: '리드-솔로몬 오류 정정 4단계 (L 7% · M 15% · Q 25% · H 30%)',
            desc: '인쇄물 손상이나 중앙 로고 삽입 시에도 스캔이 복구되도록 GF(2^8) 오류 정정 여분 비율을 세밀하게 조절합니다.'
          },
          {
            title: '커스텀 컬러 · 여백 · 로고 삽입 및 SVG 벡터 / PNG 다운로드',
            desc: '대형 인쇄물용 무손실 SVG 벡터 파일과 웹/문서용 고해상도 PNG 이미지를 브라우저에서 즉시 내보냅니다.'
          }
        ],
        headings: {
          capabilitiesTitle: '지원 QR 페이로드 · 오류 정정 · 벡터/이미지 출력 기능',
          capabilitiesSub: 'ISO/IEC 18004 규격을 준수하며 URL, 와이파이, 전자명함 생성과 인쇄용 SVG 출력을 지원합니다.',
          howToUseTitle: '스캔 인식률 높은 QR 코드 생성·내보내기 방법',
          exampleTitle: '실전 예제: Wi-Fi 접속 정보의 표준 QR 페이로드 구성',
          inputLabel: 'Wi-Fi · URL 구조화 페이로드',
          outputLabel: '생성된 QR 스펙 및 오류 정정 결과',
          troubleshootingTitle: '스캔 실패(색상 반전·여백 부족) 및 외부 로고 PNG CORS 해결',
          troubleshootingSub: '어두운 배경+밝은 모듈 반전 오류와 외부 로고 URL 사용 시 CORS 차단(SVG 권장)을 해결합니다.',
          principlesTitle: 'GF(2^8) 리드-솔로몬 부호 및 QR 마스크 평가 원리',
          principlesSub: '위치 탐지 패턴(Finder Pattern), 인코딩 모드별 용량 효율, 30% 복원 수학 구조를 설명합니다.',
          securityTitle: '로컬 생성 보안 · Quiet Zone 여백 및 외부 로고 URL 동작',
          securitySub: '입력한 Wi-Fi 비밀번호는 서버로 전송되지 않으며, 선택적 로고 URL만 브라우저에서 직접 로드합니다.',
          faqTitle: 'QR 코드 생성기 자주 묻는 질문',
          resourcesTitle: 'QR 수학 원리 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: 'ISO/IEC 18004 · Reed-Solomon L/M/Q/H · Wi-Fi/vCard · SVG/PNG',
        capabilities: [
          {
            title: '5種類の専用フォーマット生成（URL・Wi-Fi・vCard・Email・SMS）',
            desc: '特殊なWIFI:やVCARD書式を覚えることなく、フォーム入力だけで標準規格のQRペイロードを構築します。'
          },
          {
            title: 'リード・ソロモン誤り訂正レベル調整（L/M/Q/H 最大30%）',
            desc: '中央ロゴ配置や印刷汚れがあっても読み取り復元できるよう誤り訂正符号の比率を選択できます。'
          },
          {
            title: '配色・余白・ロゴ重ね合わせとSVGベクター/PNG保存',
            desc: '拡大印刷でも劣化しないベクターSVGと汎用PNGの両形式でダウンロード可能です。'
          }
        ],
        headings: {
          capabilitiesTitle: '対応QRペイロード・誤り訂正・出力仕様',
          capabilitiesSub: 'ISO/IEC 18004準拠で各種実用データ構造とSVG/PNG出力に対応します。',
          howToUseTitle: 'QRコード作成・装飾・書き出し手順',
          exampleTitle: '実践例：Wi-Fi接続情報の標準QRペイロード生成',
          inputLabel: 'Wi-Fi・URL構造化データ',
          outputLabel: 'QRコード生成仕様と訂正レベル',
          troubleshootingTitle: '読み取り不良（反転配色・余白不足）とロゴPNG CORS制約',
          troubleshootingSub: '濃色モジュール維持、4セルクワイエットゾーン、CORS非対応ロゴ時のSVG利用を解説します。',
          principlesTitle: 'GF(2^8)リード・ソロモン数学とマスクパターン評価',
          principlesSub: '位置検出パターンや符号化モードの違い、最大30%損傷耐性の仕組みを説明します。',
          securityTitle: 'ローカル生成の安全性と任意外部ロゴURLの挙動',
          securitySub: 'Wi-Fiパスワード等のデータは一切外部送信されません。任意指定したロゴ画像URLのみ直接取得されます。',
          faqTitle: 'QRコード作成ツールよくある質問',
          resourcesTitle: 'QR数学記事・関連ツール・検証履歴'
        }
      }
    }
  },
  {
    id: 'image-compressor',
    relatedArticleIds: ['optimizing-web-apps', 'webassembly-and-local-processing'],
    locale: {
      en: {
        engineBadge: 'HTML5 Canvas 2D · WebP / JPEG / PNG · EXIF Stripper · Zero-Upload',
        capabilities: [
          {
            title: 'Zero-Upload HTML5 Canvas 2D Re-Encoding',
            desc: 'Compresses images entirely inside browser memory using high-quality Canvas smoothing—sensitive photos never touch remote servers.'
          },
          {
            title: 'Smart Format Selection (WebP, JPEG & Lossless PNG)',
            desc: 'Preserves PNG transparency automatically (converting transparent PNGs below 100% quality to compact alpha-enabled WebP) and keeps JPEG natively.'
          },
          {
            title: 'Real-Time Quality Slider, Size Reduction % & Visual Preview',
            desc: 'Inspects side-by-side Original vs Compressed previews with checkerboard transparency and live KB/percentage reduction telemetry.'
          }
        ],
        headings: {
          capabilitiesTitle: 'Canvas Compression Formats & Alpha-Preservation Behavior',
          capabilitiesSub: 'Re-encodes JPEG, PNG, and WebP locally with live quality sliders and accurate extension exports.',
          howToUseTitle: 'How to Compress & Optimize Images in Your Browser',
          exampleTitle: 'Quality Setting & Format Conversion Size Savings Example',
          inputLabel: 'Source High-Resolution Asset Spec',
          outputLabel: 'Canvas Compressed WebP / JPEG Spec',
          troubleshootingTitle: 'Fixing File-Size Inflation, Broken Transparency & Animation Loss',
          troubleshootingSub: 'Understand why re-compressing tiny WebPs at 95% grows size and why animated GIFs flatten to 1 frame.',
          principlesTitle: 'Canvas Raster Re-Encoding, WebP Efficiency & Core Web Vitals (LCP)',
          principlesSub: 'How lossy quantization shrinks asset payloads and cuts LCP load latency for modern web apps.',
          securityTitle: 'Automatic EXIF GPS/Camera Stripping & 4K+ Tab Memory Limits',
          securitySub: 'Canvas drawing inherently strips private EXIF location metadata and avoids server storage.',
          faqTitle: 'Image Compressor Frequently Asked Questions',
          resourcesTitle: 'Web Performance Guides, Related Tools & Verification Ledger'
        }
      },
      ko: {
        engineBadge: 'HTML5 Canvas 2D · WebP / JPEG / PNG · EXIF 자동 제거 · 서버 미전송',
        capabilities: [
          {
            title: '서버 업로드 없는 HTML5 Canvas 2D 로컬 재인코딩',
            desc: '사진이나 UI 시안을 외부 서버로 보내지 않고 브라우저 Canvas 2D 메모리 내에서 고품질 보간(high smoothing)으로 압축합니다.'
          },
          {
            title: '투명 배경 보존 WebP · JPEG · 비손실 PNG 자동 포맷 최적화',
            desc: '투명 PNG는 품질 100% 시 무손실 PNG를 유지하고, 100% 미만 압축 시 알파 채널을 지원하는 고효율 WebP로 자동 변환합니다.'
          },
          {
            title: '품질 슬라이더(1~100%), 용량 절감률 및 나란히 비교 뷰',
            desc: '원본/압축 용량(KB)과 절감 비율(%)을 즉시 계산하며 투명 체크무늬 배경 위에서 화질 변화를 실시간 대조합니다.'
          }
        ],
        headings: {
          capabilitiesTitle: '지원 이미지 압축 포맷 및 Canvas 처리 방식',
          capabilitiesSub: '투명 배경 유지형 WebP 변환, JPEG 품질 제어, 무전송 EXIF 제거를 하나의 로컬 엔진으로 처리합니다.',
          howToUseTitle: '브라우저 내 이미지 압축 및 최적화 단계',
          exampleTitle: '실전 예제: 고화질 원본의 WebP/JPEG 압축 용량 절감',
          inputLabel: '원본 이미지 파일 사양',
          outputLabel: 'Canvas 재인코딩 압축 결과',
          troubleshootingTitle: '용량 역전 현상 · 투명 배경 손실 · 움직이는 GIF 정지 문제 해결',
          troubleshootingSub: '이미 압축된 작은 파일에 고품질을 주었을 때 용량이 커지는 이유와 애니메이션 프레임 제한을 안내합니다.',
          principlesTitle: '래스터 캔버스 재인코딩과 Core Web Vitals(LCP) 개선 원리',
          principlesSub: '손실 양자화, WebP vs JPEG 효율, 웹 페이지 로딩 속도 최적화 실무 기준을 설명합니다.',
          securityTitle: 'EXIF 위치/기기 정보 자동 삭제 및 초고해상도 메모리 한계',
          securitySub: 'Canvas 재그리기 과정에서 GPS·카메라 EXIF 메타데이터가 자동 소거되며 수만 픽셀 이미지는 메모리를 주의하세요.',
          faqTitle: '이미지 압축기 자주 묻는 질문',
          resourcesTitle: '웹 성능·로컬 연산 가이드 · 연관 도구 · 검수 이력'
        }
      },
      ja: {
        engineBadge: 'HTML5 Canvas 2D · WebP / JPEG / PNG · EXIF自動削除 · 非送信',
        capabilities: [
          {
            title: 'アップロード不要の HTML5 Canvas 2D ローカル再エンコード',
            desc: '画像を外部サーバーへ送信せず、ブラウザ内のCanvas 2D描画エンジンで高品質リサンプリング圧縮します。'
          },
          {
            title: '透過対応WebP・JPEG・可逆PNGの自動最適フォーマット',
            desc: '透過PNGは品質100%でPNG維持、99%以下ではアルファチャンネル対応の高効率WebPへ自動最適化します。'
          },
          {
            title: '品質スライダー・削減率メータ・並列プレビュー比較',
            desc: '圧縮前後のファイルサイズと削減率（%）を即時算出し、透過チェック柄背景で画質を確認できます。'
          }
        ],
        headings: {
          capabilitiesTitle: '対応画像フォーマットとCanvas圧縮仕様',
          capabilitiesSub: '透過維持型WebP圧縮・JPEG品質調整・EXIF自動削除をブラウザ内で完結させます。',
          howToUseTitle: '画像圧縮・軽量化のステップ別手順',
          exampleTitle: '実践例：高画質アセットのCanvas圧縮削減効果',
          inputLabel: '圧縮前の画像ファイル仕様',
          outputLabel: 'Canvas再エンコード後の出力仕様',
          troubleshootingTitle: 'サイズ増加・透過崩れ・アニメーション消失の原因解消',
          troubleshootingSub: '圧縮済み画像の再圧縮肥大化やGIFアニメーションが1フレーム化されるCanvas仕様を解説します。',
          principlesTitle: 'Canvasラスタ再符号化とLCPパフォーマンス改善原理',
          principlesSub: '非可逆量子化とWebP活用によるCore Web Vitals最適化の実践手法を説明します。',
          securityTitle: 'EXIF位置情報自動除去と高解像度メモリ上限',
          securitySub: 'Canvas再描画によりGPSや撮影情報EXIFが自動削除されます。超高解像度画像ではRAM上限にご注意ください。',
          faqTitle: '画像圧縮ツールよくある質問',
          resourcesTitle: 'Web最適化・ローカル処理記事・関連ツール・検証履歴'
        }
      }
    }
  }
];
