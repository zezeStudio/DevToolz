import { SupportedLang, ToolTechnicalGuide } from './types';

export const aiToolGuidesPart2: Record<string, Record<SupportedLang, ToolTechnicalGuide>> = {
  'prompt-token-splitter': {
    en: {
      principles: {
        title: 'Exact BPE Token Partitioning & Sequential Prompt Framing',
        body: 'Encodes oversized prompts using gpt-tokenizer BPE tokens, slices them cleanly to stay within a user-selected token ceiling, and optionally prepends "Part X of Y" continuity instructions so models ingest multi-part payloads sequentially.',
        points: [
          'Computes live currentTokenCount from real BPE encoding rather than word estimates.',
          'Optional continuity headers tell the chat model to hold final analysis until all parts arrive.'
        ]
      },
      errorAnalysis: {
        title: 'Mid-Code/Mid-Sentence Cuts & Premature Model Replies',
        body: 'Sending raw 20,000-token server logs straight into chat interfaces triggers hard truncation errors. Splitting arbitrarily without a "wait until the final part" wrapper causes the LLM to analyze Part 1 prematurely.',
        points: [
          'Keep continuity wrapper prompts enabled whenever pasting parts sequentially into ChatGPT/Claude.',
          'Reserve ~500–1,000 tokens below the model limit for your own question and continuity header.'
        ]
      },
      productionCases: {
        title: 'Analyzing Giant Stack Traces, Transcripts & Code Dumps in Chat',
        body: 'Break 30,000-token Sentry logs, legal transcripts, or database schema exports into digestible sequential prompt parts with one-click per-part copy.',
        points: [
          'Check currentTokenCount first; if your payload fits inside a single limit, skip unnecessary splitting.',
          'Use sequential Part 1..N framing during manual debugging in web chat UIs.'
        ]
      },
      comparison: {
        title: 'Truncated Single Paste vs. Framed Sequential Token Chunks',
        invalidLabel: 'Broken (oversized paste truncated or analyzed mid-stream)',
        invalidCode: `User pastes 18,000 tokens -> Chat UI silently drops the middle 8,000 tokens!`,
        validLabel: 'Clean Token-Bounded Sequential Parts',
        validCode: `[Part 1/3 — Read and reply ONLY "Ready for Part 2"]
...first 6,000 tokens...
[Part 2/3 — Hold until Part 3]
...next 6,000 tokens...`,
        explanation: 'Bounded BPE chunks paired with hold-until-final-part framing ensure the full document enters conversation history without silent mid-text truncation.'
      },
      performance: {
        title: 'In-Browser BPE Slicing & Per-Part Copy Workflow',
        body: 'gpt-tokenizer encodes and slices multi-megabyte strings inside browser RAM in fractions of a second without uploading sensitive logs.',
        points: [
          'Inspect per-part copy badges so you never lose track when pasting Part 4 of 6.',
          'For vector database RAG pipelines requiring overlap rather than sequential chat, use Chunking Simulator.'
        ]
      },
      security: {
        title: 'Local Splitting of Audit Logs & Meeting Transcripts',
        body: 'Splitting sensitive production logs or internal interview transcripts runs completely locally—no fragment touches any remote server prior to your chosen chat paste.',
        points: [
          'Redact secrets/PII before pasting split chunks into external consumer chat sessions.',
          'Clear browser tab inputs after finishing incident log analysis.'
        ]
      },
      devEnvironment: {
        title: 'Map-Reduce Summarization & Batch API Architecture',
        body: 'In automated Node.js/Python backends, replace manual sequential chat pasting with Map-Reduce pipelines: summarize each token-bounded chunk in parallel, then synthesize a final reduce pass.',
        points: [
          'Prefer 4,000–8,000 token chunks per map call for sharper comprehension than 100k single dumps.',
          'Verify exact token limits per target tier (free vs pro chat limits differ significantly).'
        ]
      },
      limitations: {
        title: 'Chat Memory Retention & Multi-Byte Split Boundaries',
        body: 'Even after splitting into 10 parts, a chat session whose total context window is smaller than the combined sum will eventually evict Part 1 via sliding window.',
        points: [
          'Verify total combined tokens fit inside the destination chat model context window.',
          'Token-index slicing may occasionally bisect a markdown code fence across adjacent parts.'
        ]
      }
    },
    ko: {
      principles: {
        title: '실제 BPE 토큰 단위 분할과 순차 이어붙이기 프레이밍',
        body: 'gpt-tokenizer BPE 인코딩으로 긴 텍스트를 지정한 토큰 한도 이하 조각으로 정확히 자르고, 선택적으로 "Part X of Y (마지막 파트까지 대기)" 연속 지시 프롬프트를 자동 삽입합니다.',
        points: [
          '단어 어림셈이 아니라 실제 BPE 인코딩 길이(currentTokenCount) 기준으로 분할합니다.',
          '파트별 개별 복사 버튼과 복사 완료 표시로 여러 차례 붙여넣기 실수를 방지합니다.'
        ]
      },
      errorAnalysis: {
        title: '무단 절삭 오류 및 1번 파트 조기 답변 현상',
        body: '2만 토큰짜리 에러 로그를 채팅창에 통째로 넣으면 앞뒤가 잘리거나 에러가 납니다. 반대로 이어붙이기 지시문 없이 조각만 넣으면 AI가 1편만 보고 성급히 결론을 내려버립니다.',
        points: [
          '연속 입력 시에는 프롬프트 래핑 옵션을 켜서 "모든 파트 입력 완료 전까지 요약하지 마세요" 지시를 포함하세요.',
          '모델 최대 한도에서 지시문과 질문 여유분(500~1,000토큰)을 뺀 값을 한도로 잡으세요.'
        ]
      },
      productionCases: {
        title: '대형 스택 트레이스, 회의록, DB 스키마 덤프 순차 분석',
        body: '긴 Sentry 로그, 녹취록, 대용량 SQL 덤프를 웹 채팅 UI 입력 제한에 맞춰 안전한 파트로 쪼갠 뒤 순서대로 붙여넣어 전체 맥락 분석을 수행합니다.',
        points: [
          '먼저 상단 실시간 토큰 수를 보고 한 번에 들어가는 크기면 분할 없이 그대로 활용하세요.',
          '외부 로그 분할 도구 설치 없이 브라우저에서 즉시 파트를 나눌 수 있습니다.'
        ]
      },
      comparison: {
        title: '한도 초과 절삭과 순차 토큰 분할 프레이밍 비교',
        invalidLabel: '실패 (거대 로그 통째 붙여넣기로 중간 유실)',
        invalidCode: `18,000토큰 로그 통째 전송 -> 채팅 UI가 조용히 중간 8,000토큰을 잘라버림!`,
        validLabel: '토큰 한도 준수 + 대기 지시 포함 분할',
        validCode: `[Part 1/3 — 읽고 "Part 2 준비됨"만 답하세요]
...앞부분 6,000토큰...
[Part 2/3 — Part 3까지 분석 보류]
...중간 6,000토큰...`,
        explanation: 'BPE 토큰 기준으로 자르고 완료 대기 지시문을 붙이면 컨텍스트 중간 누락 없이 전체 문서를 대화 이력에 온전히 적재할 수 있습니다.'
      },
      performance: {
        title: '로컬 BPE 슬라이싱과 멀티 파트 작업 효율',
        body: '수 MB 텍스트도 브라우저 RAM에서 순식간에 인코딩·분할되며 네트워크 업로드 대기 시간이 없습니다.',
        points: [
          '현재 어느 파트까지 복사했는지 인덱스 UI가 추적해 줍니다.',
          '순차 채팅이 아닌 벡터 DB 임베딩용 중첩(Overlap) 분할은 Chunking Simulator를 쓰세요.'
        ]
      },
      security: {
        title: '민감 장애 로그 및 내부 회의록 로컬 분할',
        body: '장애 로그와 내부 회의 녹취록을 분할하는 과정은 전적으로 사용자 브라우저 내부에서만 실행됩니다.',
        points: [
          '외부 AI 채팅에 각 파트를 넣기 전 고객 PII나 인증 토큰 포함 여부를 먼저 확인하세요.',
          '분석 종료 후에는 탭을 닫아 메모리의 로그 사본을 비우세요.'
        ]
      },
      devEnvironment: {
        title: '백엔드 Map-Reduce 요약 파이프라인 전환 팁',
        body: '수동 웹 채팅 분할 작업이 반복된다면 서버 코드에서 각 파트를 병렬로 1차 요약(Map)하고 결과를 다시 합쳐 최종 요약(Reduce)하는 자동 파이프라인으로 옮기는 것이 정석입니다.',
        points: [
          'Map 호출당 4,000~8,000토큰 단위 처리가 100k 한 번 호출보다 세부 누락이 적습니다.',
          '무료/유료 채팅 플랜마다 단일 메시지 입력 상한이 다르므로 목적지에 맞게 한도를 설정하세요.'
        ]
      },
      limitations: {
        title: '대화창 전체 컨텍스트 합계 한계 및 코드 펜스 분할',
        body: '메시지를 10개로 나누더라도 모델의 전체 컨텍스트 윈도우 합계를 넘기면 앞선 Part 1이 망각될 수 있으며, 기계적 토큰 분할은 간혹 마크다운 코드 블록 중간을 자를 수 있습니다.',
        points: [
          '총합 토큰 수가 최종 모델 컨텍스트 크기를 넘지 않는지 함께 체크하세요.',
          '분할 지점에서 코드 블록이 끊길 때는 한도 토큰을 여유 있게 조절하는 편이 좋습니다.'
        ]
      }
    },
    ja: {
      principles: {
        title: '実BPEトークン分割と順次投入フレーミング',
        body: 'gpt-tokenizerのBPE符号化により長文を指定トークン上限以下に精密分割し、必要に応じて「Part X of Y（最終パートまで回答待機）」の連続指示プロンプトを自動付与します。',
        points: [
          '文字数概算ではなく実BPEトークン数（currentTokenCount）基準で分割します。',
          'パート別のコピー完了状態表示により長文貼り付け時の抜け漏れを防ぎます。'
        ]
      },
      errorAnalysis: {
        title: '無言切り捨てエラーとPart 1時点でのフライング回答',
        body: '2万トークンのログをそのままチャット欄へ貼るとエラーまたは中間欠落が起きます。逆に待機指示なしに分割送信するとAIがPart 1だけで結論を出してしまいます。',
        points: [
          '連続送信時は「全パート完了まで要約を待つ」プロンプト付与オプションをオンにしてください。',
          '上限設定はモデル最大値から質問文・待機指示分の500〜1,000トークンを差し引いた値にします。'
        ]
      },
      productionCases: {
        title: '巨大スタックトレース・議事録・DBダンプのチャット解析',
        body: '長い監視ログや文字起こしテキスト、SQLスキーマダンプをWebチャットUIの1回上限に合わせて安全に分割し、順番に投入して全体解析を行えます。',
        points: [
          'まず現在トークン数を確認し、1回で収まる場合は不要な分割を避けられます。',
          '専用スクリプトを組まずブラウザだけで即座に長文分割を行えます。'
        ]
      },
      comparison: {
        title: '上限超過の無言欠落と順次トークン分割フレーミングの比較',
        invalidLabel: '失敗（巨大ログ一括投入による中間欠落）',
        invalidCode: `18,000トークンのログを一括送信 -> チャットUIが中間の8,000トークンを無言で切り捨て！`,
        validLabel: 'トークン制限準拠＋待機指示付き分割',
        validCode: `[Part 1/3 — 読んで "Part 2準備完了" とだけ返答してください]
...先頭6,000トークン...
[Part 2/3 — Part 3まで分析を保留]
...中間6,000トークン...`,
        explanation: 'BPE境界で分割し待機プロンプトを添えることで、文書全体を欠落なく会話履歴へ読み込ませられます。'
      },
      performance: {
        title: 'ローカルBPEスライスと多パート作業の快適性',
        body: '数MBの文字列もブラウザメモリ内で即座にトークン化・分割でき、外部サーバーへのアップロード待ちがありません。',
        points: [
          'コピー済みインデックス表示で現在何パート目まで貼ったかを確実に追えます。',
          '順次チャットではなくRAGベクトルDB用の重複（Overlap）分割にはChunking Simulatorをお使いください。'
        ]
      },
      security: {
        title: '障害ログや社内会議録のブラウザ内分割',
        body: '機密ログや社内インタビュー議事録の分割処理は完全にブラウザ内完結のため、外部サービスへ送信されることはありません。',
        points: [
          '外部AIチャットへ貼る前に個人情報や認証トークンのマスク漏れがないか確認してください。',
          '解析終了後はタブを閉じてメモリ内のテキストを破棄してください。'
        ]
      },
      devEnvironment: {
        title: 'Map-Reduce自動パイプラインへの発展',
        body: '定常的に長文処理が発生する場合は、プログラム側で各チャンクを並列要約（Map）してから最終統合（Reduce）するアーキテクチャへ移行するのが定石です。',
        points: [
          '10万トークン一括投入より4,000〜8,000トークン単位のMap処理の方が細部の取りこぼしが減ります。',
          'チャットサービスの無料/有料プラン差による入力制限に合わせて分割上限を調整してください。'
        ]
      },
      limitations: {
        title: '会話履歴合計の上限とコードブロック分断',
        body: '10パートに分けてもチャットモデル側の総コンテキスト窓を超えると古いPart 1が押し出されます。また機械的トークン分割ではコードフェンス途中で切れる場合があります。',
        points: [
          '全パートの合計トークン数が送信先モデルの最大コンテキスト内に収まるか確認してください。',
          'コードブロック跨ぎを減らすためトークン上限には余裕を持たせるのがコツです。'
        ]
      }
    }
  },
  'llm-parameter-playground': {
    en: {
      principles: {
        title: 'Temperature, Top-P, Frequency & Presence Penalty Mechanics',
        body: 'Interactive simulator demonstrating how inference sampling parameters reshape token probability distributions, determinism, and repetition across OpenAI, Anthropic, and Gemini APIs—generating ready-to-paste SDK configs.',
        points: [
          'Temperature scales logit sharpness before softmax; 0.0 selects near-deterministic greedy peaks while >1.0 flattens tail probabilities.',
          'Top-P (nucleus sampling) retains only the smallest token set whose cumulative probability reaches P.'
        ]
      },
      errorAnalysis: {
        title: 'Combining High Temperature + Low Top-P & Extreme Penalties',
        body: 'Cranking both Temperature >1.3 and Top-P = 1.0 injects incoherent gibberish tokens, whereas setting Frequency Penalty >1.5 suppresses normal English articles ("the", "is") or breaks repeated JSON keys!',
        points: [
          'OpenAI/Anthropic docs advise tuning EITHER Temperature OR Top-P—not aggressively tweaking both simultaneously.',
          'High frequency_penalty breaks structured JSON because closing braces and repeated key names get penalized.'
        ]
      },
      productionCases: {
        title: 'Task Presets: Code/JSON (0.0–0.2) vs. Creative Copy (0.7–0.9)',
        body: 'Select tested parameter profiles for SQL/JSON extraction, RAG Q&A, customer support, and brainstorming, then export exact Python/JSON config snippets straight into your API client.',
        points: [
          'Extraction & Tool Calling: Temperature 0.0–0.1, Top-P 1.0, Penalties 0.0.',
          'Brainstorming & Marketing Prose: Temperature 0.7–0.85, Presence Penalty ~0.3 to encourage fresh topic angles.'
        ]
      },
      comparison: {
        title: 'Broken High-Penalty JSON Extraction vs. Deterministic Config',
        invalidLabel: 'Broken JSON Config (high temperature + frequency penalty)',
        invalidCode: `{
  "temperature": 1.2,
  "top_p": 0.95,
  "frequency_penalty": 1.4 // Penalizes repeated JSON braces & key tokens!
}`,
        validLabel: 'Deterministic Extraction Config',
        validCode: `{
  "temperature": 0.0,
  "top_p": 1.0,
  "frequency_penalty": 0.0,
  "presence_penalty": 0.0
}`,
        explanation: 'JSON schemas rely on repeating syntax characters ({}, "", colons) and consistent keys; keeping temperature near 0 and penalties at 0 preserves syntactic fidelity.'
      },
      performance: {
        title: 'Zero-Cost Interactive Probability Visualization',
        body: 'Explore token distribution curves and compare deterministic vs creative profiles instantly in your browser without burning paid inference credits.',
        points: [
          'Set tight realistic max_tokens bounds on server API calls to guard against runaway generation latency.',
          'Sampling controls affect token selection speed negligibly compared to output token count.'
        ]
      },
      security: {
        title: 'Reproducibility & Stop-Sequence Safety',
        body: 'Low temperature improves auditability and compliance consistency in regulated domains, though no sampling setting eliminates prompt injection on its own.',
        points: [
          'Use stop sequences or Structured Outputs alongside Temperature 0 when parsing deterministic pipelines.',
          'Simulated samples run completely locally with zero external API keys required.'
        ]
      },
      devEnvironment: {
        title: 'Provider Differences: OpenAI vs. Anthropic vs. Gemini',
        body: 'OpenAI supports frequency_penalty and presence_penalty (-2.0 to 2.0), whereas Anthropic Claude defaults primarily to temperature (0.0–1.0) and top_p/top_k, and Google Gemini caps temperature up to 2.0 with topK.',
        points: [
          'Note OpenAI reasoning models (o1/o3/o4-mini) fix or ignore temperature/top_p altogether.',
          'Always verify valid parameter ranges per provider SDK version before deploying.'
        ]
      },
      limitations: {
        title: 'Conceptual Probability Simulation vs. Live Model Weights',
        body: 'The playground simulates theoretical token probability curves and parameter interaction rules offline rather than executing live GPU forward passes against proprietary model weights.',
        points: [
          'Even temperature = 0 does not guarantee 100% bitwise determinism across sparse MoE GPU batches without fixed seeds.',
          'Evaluate finalized parameter presets on real validation datasets before production rollout.'
        ]
      }
    },
    ko: {
      principles: {
        title: 'Temperature, Top-P, Frequency/Presence 페널티 동작 원리',
        body: '추론 샘플링 파라미터가 토큰 확률 분포, 결정론적 일관성, 단어 반복 억제에 미치는 영향을 인터랙티브하게 시뮬레이션하고 OpenAI·Anthropic·Gemini용 API 설정 코드를 생성합니다.',
        points: [
          'Temperature는 로짓(Logit) 분포의 날카로움을 조절하며, 0.0은 최고 확률 토큰을 택하고 1.0 이상은 비주류 토큰 확률을 키웁니다.',
          'Top-P(Nucleus Sampling)는 누적 확률이 P에 도달하는 최소 상위 토큰 후보군만 남깁니다.'
        ]
      },
      errorAnalysis: {
        title: 'Temperature+Top-P 동시 과잉 및 JSON 출력 깨짐 원인',
        body: 'Temperature를 1.3 이상으로 올리고 Top-P도 높이면 문맥이 붕괴되며, 특히 frequency_penalty를 1.0 이상 주면 JSON의 반복 괄호와 키 이름 출력까지 억제되어 구문 파손이 발생합니다.',
        points: [
          'OpenAI/Anthropic 공식 가이드는 Temperature와 Top-P 중 한 가지만 조절할 것을 권장합니다.',
          'JSON·코드 생성에서는 frequency_penalty와 presence_penalty를 0.0으로 두어야 안전합니다.'
        ]
      },
      productionCases: {
        title: '작업별 권장 프리셋: JSON/코드(0.0~0.2) vs 창작(0.7~0.9)',
        body: 'SQL·JSON 데이터 추출, RAG 질의응답, 고객 응대, 마케팅 카피 브레인스토밍 등 목적별 최적 파라미터 프로필을 비교해 백엔드 API 설정에 그대로 복사합니다.',
        points: [
          '데이터 추출·함수 호출: Temperature 0.0~0.1, Top-P 1.0, 페널티 0.0.',
          '아이디어·카피 작성: Temperature 0.7~0.85, Presence Penalty ~0.3으로 새로운 주제 다양성 확보.'
        ]
      },
      comparison: {
        title: 'JSON이 깨지는 잘못된 페널티 설정과 결정론적 추출 설정 비교',
        invalidLabel: '오류 유발 (높은 Temperature + 높은 빈도 페널티)',
        invalidCode: `{
  "temperature": 1.2,
  "top_p": 0.95,
  "frequency_penalty": 1.4 // 반복되는 JSON 키와 괄호 출력까지 억제!
}`,
        validLabel: '안정적인 결정론적 추출 설정',
        validCode: `{
  "temperature": 0.0,
  "top_p": 1.0,
  "frequency_penalty": 0.0,
  "presence_penalty": 0.0
}`,
        explanation: 'JSON 출력은 동일한 따옴표, 중괄호, 배열 키 패턴이 반복되어야 합니다. Temperature와 페널티를 0으로 두어야 구문 붕괴를 막을 수 있습니다.'
      },
      performance: {
        title: 'API 과금 없는 확률 분포 사전 시뮬레이션',
        body: '유료 API를 수십 번 호출해 감으로 맞추는 대신 브라우저에서 확률 분포 변화와 작업별 권장값을 즉시 시뮬레이션하고 비교할 수 있습니다.',
        points: [
          '실제 서비스에서는 응답 폭주 지연 방지를 위해 적절한 max_tokens 상한을 반드시 함께 지정하세요.',
          '샘플링 파라미터 자체보다 생성 출력 토큰 수가 API 응답 속도를 좌우합니다.'
        ]
      },
      security: {
        title: '감사 추적성과 재현성 확보',
        body: '규제 산업이나 QA 파이프라인에서는 낮은 Temperature(0.0~0.1)를 써야 동일 입력에 일관된 답변을 얻어 감사·검증이 쉬워집니다. 단, 파라미터 조정만으로 인젝션을 막을 수는 없습니다.',
        points: [
          '결정론적 파싱 파이프라인에는 Temperature 0과 Structured Outputs를 병행하세요.',
          '시뮬레이션은 외부 API 키 없이 브라우저 로컬에서만 동작합니다.'
        ]
      },
      devEnvironment: {
        title: '공급사별 지원 파라미터 차이 (OpenAI·Anthropic·Gemini)',
        body: 'OpenAI는 frequency/presence_penalty(-2.0~2.0)를 지원하지만 Anthropic Claude는 주로 temperature(0~1)와 top_p/top_k를, Gemini는 temperature(0~2)와 topK를 지원합니다.',
        points: [
          'OpenAI 추론 특화 모델(o1/o3 계열)은 temperature/top_p 설정이 고정되거나 무시됩니다.',
          'SDK 호출 전 대상 모델 문서에서 지원 파라미터 범위를 확인하세요.'
        ]
      },
      limitations: {
        title: '이론적 확률 시뮬레이션과 실제 MoE GPU 비결정성',
        body: '본 도구는 실제 클라우드 GPU 가중치 추론 대신 이론적 로짓/샘플링 확률 분포와 파라미터 상호작용을 시뮬레이션합니다.',
        points: [
          'Temperature를 0.0으로 둬도 분산 MoE GPU 배치 연산 특성상 100% 비트 단위 동일 출력이 보장되진 않습니다.',
          '최종 파라미터 조합은 반드시 실제 평가 데이터셋(Eval)으로 A/B 검증하세요.'
        ]
      }
    },
    ja: {
      principles: {
        title: 'Temperature・Top-P・Frequency/Presenceペナルティの原理',
        body: '推論サンプリングパラメータがトークン確率分布・再現性・繰り返し抑制に与える影響を対話的にシミュレートし、OpenAI・Anthropic・Gemini用の設定コードを生成します。',
        points: [
          'Temperatureはロジット分布の鋭さを調整し、0.0は決定的ピーク寄り、1.0超は低確率語を拾いやすくします。',
          'Top-P（Nucleus Sampling）は累積確率がPに達する最小の上位候補集合のみを残します。'
        ]
      },
      errorAnalysis: {
        title: 'Temperature+Top-Pの同時過剰調整とJSON構文崩壊',
        body: 'Temperatureを1.3超かつTop-Pも高くすると文脈が破綻します。特にfrequency_penaltyを1.0以上にするとJSONの閉じ括弧やキー名の反復まで抑制され、パース不能な壊れた出力になります。',
        points: [
          'OpenAI・Anthropicの公式指針ではTemperatureとTop-Pのどちらか片方のみ調整することが推奨されます。',
          'JSONやコード生成ではfrequency_penaltyとpresence_penaltyを0.0に固定するのが安全です。'
        ]
      },
      productionCases: {
        title: '用途別推奨設定：JSON/コード（0.0〜0.2）vs 創作（0.7〜0.9）',
        body: 'SQL・JSON抽出、RAG QA、カスタマー対応、コピーライティングなど用途別の最適パラメータを確認し、そのままSDK設定へ反映できます。',
        points: [
          '構造化抽出・ツール呼び出し：Temperature 0.0〜0.1、Top-P 1.0、ペナルティ 0.0。',
          '企画ブレスト・表現多様化：Temperature 0.7〜0.85、Presence Penalty ~0.3。'
        ]
      },
      comparison: {
        title: 'JSONを壊す過剰ペナルティと決定論的抽出設定の比較',
        invalidLabel: '破損リスク（高Temperature ＋ 強い頻度ペナルティ）',
        invalidCode: `{
  "temperature": 1.2,
  "top_p": 0.95,
  "frequency_penalty": 1.4 // 反復されるJSONキーや括弧まで抑制される！
}`,
        validLabel: '安定した決定論的抽出設定',
        validCode: `{
  "temperature": 0.0,
  "top_p": 1.0,
  "frequency_penalty": 0.0,
  "presence_penalty": 0.0
}`,
        explanation: 'JSON出力は同じ括弧やキー名の反復が必須です。Temperatureとペナルティを0に保つことで構文の安定性を確保できます。'
      },
      performance: {
        title: 'API消費ゼロでの確率分布シミュレーション',
        body: '本番APIを何度も叩いて試行錯誤する代わりに、ブラウザ上で各パラメータの効き方と用途別プロファイルを瞬時に比較できます。',
        points: [
          '本番APIコール時は暴走遅延を防ぐため適切なmax_tokens上限を必ず設定してください。',
          '生成速度の大半はサンプリング設定より出力トークン長に依存します。'
        ]
      },
      security: {
        title: '監査再現性とストップシーケンス併用',
        body: '業務用途では低Temperature（0.0〜0.1）により同一入力への再現性を高められますが、パラメータだけでプロンプトインジェクションを無効化することはできません。',
        points: [
          '確実な構文制約が必要な場合はTemperature 0とAPIのStructured Outputsを併用してください。',
          'シミュレーションはAPIキー不要でブラウザ内で完結します。'
        ]
      },
      devEnvironment: {
        title: 'プロバイダー別パラメータ差異（OpenAI・Anthropic・Gemini）',
        body: 'OpenAIはfrequency/presence_penalty（-2.0〜2.0）を持ちますが、Anthropic Claudeはtemperature（0〜1）とtop_p/top_k中心、Geminiはtemperature（0〜2）とtopKを採用しています。',
        points: [
          'OpenAIの推論特化モデル（o1/o3系）ではtemperatureやtop_pが無視または固定されます。',
          '利用するSDK・モデルバージョンの仕様上限を事前に確認してください。'
        ]
      },
      limitations: {
        title: '理論的確率シミュレーションと実推論の非決定性',
        body: '実際のモデル重み推論を行うのではなく、理論的な確率分布カーブとパラメータ相互作用をオフライン再現しています。',
        points: [
          'temperature = 0にしても疎なMoE GPUバッチ処理の都合上、100%ビット単位の一致は保証されません。',
          '最終的な最適値は実データの評価セット（Eval）で検証してください。'
        ]
      }
    }
  },
  'xml-guardrail-generator': {
    en: {
      principles: {
        title: 'Structured XML Guardrail Directives (<task>, <constraints>, <examples>)',
        body: 'Generates standardized Anthropic-recommended XML prompt skeletons organizing <task_description>, <output_format>, <strict_constraints>, and optional <examples><example><input><output> blocks cleanly.',
        points: [
          'Separates behavioral invariants and refusal conditions inside explicit <strict_constraints> boundaries.',
          'Improves adherence on Claude and frontier reasoning models compared to flat prose instructions.'
        ]
      },
      errorAnalysis: {
        title: 'Weak Soft Suggestions vs. Unambiguous Refusal Rules',
        body: 'Soft hints ("please try to stay brief and accurate") get ignored under conflicting user inputs, while omitting negative refusal paths leaves models improvising unsupported claims.',
        points: [
          'State explicit binary constraints ("Output ONLY valid JSON; omit preambles") inside <strict_constraints>.',
          'Include a concrete input/output pair inside <examples> whenever formatting nuances matter.'
        ]
      },
      productionCases: {
        title: 'Anti-Hallucination Policy Enforcement & Deterministic Extraction',
        body: 'Build hardened extraction, PII redaction, and medical/legal disclaimer prompts where the model must refuse off-topic questions or emit exact fallback flags.',
        points: [
          'Wrap compliance disclaimers and citation-only rules inside <strict_constraints>.',
          'Pair directly with Prompt Wrapper when injecting untrusted external documents into <context>.'
        ]
      },
      comparison: {
        title: 'Soft Prose Request vs. XML Guardrail Specification',
        invalidLabel: 'Weak (soft prose easily overridden by user chat)',
        invalidCode: `Please extract order numbers politely and try not to make things up if missing.`,
        validLabel: 'Enforced XML Guardrail Structure',
        validCode: `<task_description>Extract order IDs from user text.</task_description>
<output_format>JSON {"orderId": string | null}</output_format>
<strict_constraints>
- NEVER fabricate an orderId not explicitly present in the input.
- If absent, output {"orderId": null} with zero conversational filler.
</strict_constraints>`,
        explanation: 'Separating task, format, and binary constraints in XML tags focuses attention and defines exact fallback values when evidence is missing.'
      },
      performance: {
        title: 'Higher First-Pass Accuracy & Lower Retry Overhead',
        body: 'Clear XML guardrails add ~20–40 structural tokens while sharply lowering downstream schema validation retries and human moderation escalations.',
        points: [
          'Keep constraints concise, non-contradictory, and bulleted for lowest token waste.',
          'Instant browser assembly with zero API calls.'
        ]
      },
      security: {
        title: 'Prompt Guardrails Are Not Backend Access Controls',
        body: 'XML guardrails curb accidental hallucinations and naive jailbreaks, yet determined adversarial inputs can bypass prompt-level rules—always enforce permissions and output filters in backend code.',
        points: [
          'Never skip regex/JSON Schema sanitization on model outputs before saving to DB or rendering UI.',
          'Draft confidential business compliance policies safely offline in browser memory.'
        ]
      },
      devEnvironment: {
        title: 'Anthropic Claude Messages API & Evals Workflow',
        body: 'Copy the generated XML blueprint straight into Anthropic system prompts or OpenAI developer messages, and test against adversarial edge cases in CI eval suites.',
        points: [
          'Include one clear <example> showing a refusal/null case alongside a happy-path case.',
          'Pair with System Prompt Generator or Few-Shot Builder as tasks grow complex.'
        ]
      },
      limitations: {
        title: 'Deterministic Guarantees & Context Dilution',
        body: 'Stacking 30+ strict rules inside <strict_constraints> dilutes model compliance across every rule—prioritize the top 5–7 truly critical invariants.',
        points: [
          'Models still behave probabilistically; critical safety/financial gates require deterministic code checks.',
          'Verify user-injected text never passes raw closing </strict_constraints> tags.'
        ]
      }
    },
    ko: {
      principles: {
        title: 'XML 가드레일 구조(<task>, <output_format>, <strict_constraints>)',
        body: '작업 정의(<task_description>), 출력 형식(<output_format>), 엄격한 제약(<strict_constraints>), 입출력 예시(<examples>)를 Anthropic 권장 XML 계층 구조로 자동 생성합니다.',
        points: [
          '환각 금지·거절 조건·출력 형식 제약을 독립 XML 블록으로 분리해 주의 집중도를 높입니다.',
          'Claude 및 최신 추론 모델에서 평문 나열보다 높은 규칙 준수율을 이끌어냅니다.'
        ]
      },
      errorAnalysis: {
        title: '모호한 권고형 문구와 거절 경로(Refusal) 누락 오류',
        body: '"가능하면 정확하고 간결하게 답해주세요" 같은 부드러운 권유는 사용자의 상충 요청 앞에서 쉽게 무시되며, 정보 부재 시 거절 규칙이 없으면 모델이 그럴듯한 거짓 정보를 지어냅니다.',
        points: [
          '<strict_constraints> 안에는 이분법적으로 검증 가능한 명확한 규칙만 적으세요.',
          '정상 예시뿐 아니라 정보가 없을 때 반환할 null/거절 예시를 <examples>에 포함하세요.'
        ]
      },
      productionCases: {
        title: '할루시네이션 차단, 정책 준수 챗봇, 정형 추출 파이프라인',
        body: '약관·법률·의료 등 정확도가 중요한 QA 봇의 근거 기반 답변 강제, 불필요한 서론/인사말 제거, PII 마스킹 가드레일 설계에 즉시 활용됩니다.',
        points: [
          '인용 근거가 없으면 "확인 불가"로 답하도록 <strict_constraints>에 못 박을 수 있습니다.',
          '외부 문서 주입이 필요하면 Prompt Wrapper의 <context> 태그와 함께 조합하세요.'
        ]
      },
      comparison: {
        title: '느슨한 자연어 요청과 XML 가드레일 명세 비교',
        invalidLabel: '취약한 지시 (사용자 채팅에 쉽게 휩쓸리는 권고문)',
        invalidCode: `주문 번호를 친절하게 뽑아주고, 없으면 가급적 지어내지 말아주세요.`,
        validLabel: '엄격한 XML 가드레일 구조',
        validCode: `<task_description>입력 텍스트에서 주문 번호를 추출하세요.</task_description>
<output_format>JSON {"orderId": string | null}</output_format>
<strict_constraints>
- 입력에 명시되지 않은 orderId를 절대 추측하거나 생성하지 마세요.
- 없으면 사족 없이 {"orderId": null}만 출력하세요.
</strict_constraints>`,
        explanation: '작업·형식·금지 제약을 XML 태그로 분리하고 예외 시 정확한 null 반환 규격을 지정하면 거짓 추출과 사족 출력을 크게 줄일 수 있습니다.'
      },
      performance: {
        title: '초회 성공률 향상으로 재시도·검수 비용 절감',
        body: 'XML 구조 태그는 20~40토큰만 추가되지만 포맷 오류 재시도 호출과 운영자 수동 검수 부담을 크게 낮춰 전체 비용을 절감합니다.',
        points: [
          '제약 항목은 서로 모순되지 않게 핵심 5~7개 이내로 압축하는 것이 가장 효과적입니다.',
          '브라우저에서 즉시 조립·복사할 수 있습니다.'
        ]
      },
      security: {
        title: '프롬프트 가드레일은 서버 접근 통제를 대체하지 않습니다',
        body: 'XML 가드레일은 우발적 환각과 단순 탈옥을 줄여주지만 악의적 공격을 100% 막지 못합니다. 최종 권한 검증과 출력 필터링은 반드시 백엔드 코드에서 처리해야 합니다.',
        points: [
          '모델 출력을 DB에 저장하거나 실행하기 전 서버 측 JSON Schema·화이트리스트 검증을 유지하세요.',
          '내부 컴플라이언스 정책 초안은 외부 서버 전송 없이 로컬 브라우저에서 작성됩니다.'
        ]
      },
      devEnvironment: {
        title: 'Anthropic Claude Messages API 및 CI Eval 연계',
        body: '생성된 XML 가드레일을 Claude system 파라미터나 OpenAI developer 메시지에 넣고, 적대적 테스트 케이스와 함께 자동 평가(Eval)를 돌려 품질을 유지하세요.',
        points: [
          '<examples>에 정상 케이스와 거절/null 케이스를 짝지어 넣으면 준수율이 급상승합니다.',
          '복수 예제가 더 필요하면 Few-Shot Builder를 함께 활용하세요.'
        ]
      },
      limitations: {
        title: '과다 규칙으로 인한 지시 희석과 확률적 한계',
        body: '<strict_constraints> 안에 30개가 넘는 규칙을 쏟아부으면 각 규칙의 이행률이 떨어집니다. 정말 치명적인 제약만 선별해야 합니다.',
        points: [
          '금융·보안·결제 분기처럼 100% 결정론이 필요한 통제는 반드시 코드 레벨 가드로 구현하세요.',
          '사용자 입력 문자열에 닫는 태그(</strict_constraints>)가 포함되지 않도록 이스케이프하세요.'
        ]
      }
    },
    ja: {
      principles: {
        title: 'XMLガードレール構造（<task>, <output_format>, <strict_constraints>）',
        body: 'タスク定義（<task_description>）、出力形式（<output_format>）、厳格制約（<strict_constraints>）、入出力例（<examples>）をAnthropic推奨のXML階層で生成します。',
        points: [
          'ハルシネーション禁止・拒否条件・形式制約を専用XMLタグへ隔離し注意集中度を高めます。',
          'Claudeや最新推論モデルにおいて平文指示より高いルール遵守率を引き出します。'
        ]
      },
      errorAnalysis: {
        title: '曖昧なお願い表現と拒否フォールバック欠如の罠',
        body: '「なるべく簡潔に正確に答えてください」といった柔らかい表現はユーザー入力と競合した際に無視されやすく、情報不足時の拒否ルールがないとモデルが嘘を補完します。',
        points: [
          '<strict_constraints>内には検証可能な明確な二値ルールのみを記載してください。',
          '正常例だけでなく情報不在時のnull／拒否例も<examples>へ含めると安定します。'
        ]
      },
      productionCases: {
        title: 'ハルシネーション抑止・規約遵守ボット・定型抽出',
        body: '規約やサポートQAでの根拠限定回答の強制、前置き・挨拶文の排除、個人情報マスク用ガードレールの設計にそのまま活用できます。',
        points: [
          '根拠がない場合は即座に「該当情報なし」を返す制約を明確に組み込めます。',
          '外部文書を差し込む場合はPrompt Wrapperの<context>構造と組み合わせてください。'
        ]
      },
      comparison: {
        title: '曖昧な散文依頼とXMLガードレール仕様の比較',
        invalidLabel: '弱い指示（会話の流れで容易に上書きされる）',
        invalidCode: `注文番号を丁寧に抽出して、見当たらなければなるべく捏造しないでください。`,
        validLabel: '厳格なXMLガードレール構造',
        validCode: `<task_description>入力テキストから注文番号を抽出する。</task_description>
<output_format>JSON {"orderId": string | null}</output_format>
<strict_constraints>
- 入力に明記されていないorderIdを絶対に推測・捏造しないこと。
- 存在しない場合は会話文を添えず {"orderId": null} のみを出力すること。
</strict_constraints>`,
        explanation: 'タスク・形式・禁止制約をXMLタグで分離し、欠損時の正確なnull出力を定義することで捏造と余計な前置きを大幅に防げます。'
      },
      performance: {
        title: '初回成功率向上によるリトライ削減',
        body: 'XML構造タグの追加は20〜40トークン程度ですが、形式崩れによる再実行や人手レビューのコストを大幅に削減できます。',
        points: [
          '制約ルールは互いに矛盾しないよう重要な5〜7項目へ厳選するのが最も効果的です。',
          'ブラウザ上で即座に組み立ててコピーできます。'
        ]
      },
      security: {
        title: 'プロンプトガードレールはアクセス制御の代替にならない',
        body: 'XMLガードレールは偶発的ハルシネーションや単純な逸脱を抑えますが、悪意ある脱獄攻撃を100%防ぐものではありません。権限確認と出力検証は必ずサーバーコードで行ってください。',
        points: [
          'AI出力をDB保存やコマンド実行へ渡す前にJSON Schema等で必ず検証してください。',
          '社内のコンプライアンス設計データもブラウザ外へ送信されません。'
        ]
      },
      devEnvironment: {
        title: 'Claude Messages API・CI評価スイート連携',
        body: '生成したXMLガードレールをClaudeのsystem欄やOpenAIのdeveloperメッセージへ貼り付け、敵対的テストケースを含むEvalで回帰検証を行います。',
        points: [
          '<examples>に成功例と拒否／null例の両方を入れると遵守精度が跳ね上がります。',
          '多数の入出力ペアを作りたい場合はFew-Shotビルダーを併用してください。'
        ]
      },
      limitations: {
        title: '制約過多による遵守低下と確率的限界',
        body: '<strict_constraints>内に30個以上のルールを詰め込むと各ルールの遵守率が希薄化します。本当に譲れない中核制約に絞る必要があります。',
        points: [
          '決済や権限に関わる100%確実な制御は必ず決定論的プログラムコードで実装してください。',
          'ユーザー入力内に</strict_constraints>閉じタグ文字列が紛れ込まないよう無害化してください。'
        ]
      }
    }
  },
  'few-shot-builder': {
    en: {
      principles: {
        title: 'In-Context Few-Shot Conditioning Across Markdown, XML & JSON',
        body: 'Constructs clean Input/Output demonstration pairs and formats them interactively across Markdown (### Example N), XML (<examples><example>), or OpenAI/Anthropic multi-turn JSON message arrays ([{"role":"user"},{"role":"assistant"}]).',
        points: [
          'Demonstrates exact edge-case formatting directly rather than writing pages of abstract rules.',
          'Supports instant format switching between Markdown prose, Claude XML, and JSON chat turns.'
        ]
      },
      errorAnalysis: {
        title: 'Label Imbalance, Contradictory Shots & Over-Specific Overfitting',
        body: 'Supplying 5 examples that all share the same positive class ("APPROVED") biases models away from returning "REJECTED". Contradictory formatting between Shot 1 and Shot 2 confuses output schemas completely.',
        points: [
          'Always balance representative classes—include happy paths, edge cases, and negative/null examples.',
          'Keep every example output strictly identical in JSON keys, punctuation, and tone.'
        ]
      },
      productionCases: {
        title: 'Sentiment/Tag Classification, Tone Transfer & Legacy Parsing',
        body: 'Teach smaller, cheaper models (GPT-4o-mini, Claude Haiku, Gemini Flash) to match flagship quality on structured JSON extraction, SQL dialect translation, or custom brand copywriting using 3–5 crisp examples.',
        points: [
          'JSON export drops directly into API messages arrays as synthetic user/assistant history turns.',
          'Use XML export inside Claude system prompts or XML Guardrail blocks.'
        ]
      },
      comparison: {
        title: 'Verbose Zero-Shot Prose vs. Balanced Multi-Turn Few-Shot Shots',
        invalidLabel: 'Biased Zero-Shot / Single-Class Examples',
        invalidCode: `Classify bug severity as LOW, MED, or HIGH.
Ex 1: "Button misaligned" -> LOW
Ex 2: "Typo in footer" -> LOW`,
        validLabel: 'Balanced Multi-Class Few-Shot JSON Messages',
        validCode: `[
  {"role": "user", "content": "Button misaligned on /about"},
  {"role": "assistant", "content": "{\\"severity\\":\\"LOW\\",\\"area\\":\\"UI\\"}"},
  {"role": "user", "content": "500 error on /checkout webhook"},
  {"role": "assistant", "content": "{\\"severity\\":\\"HIGH\\",\\"area\\":\\"Billing\\"}"}
]`,
        explanation: 'Balanced class coverage (LOW and HIGH) paired with identical JSON outputs locks schema format and calibration far better than single-class or rule-only prompts.'
      },
      performance: {
        title: '3–5 Shot Sweet Spot & Smaller-Model Cost Savings',
        body: '3–5 curated examples frequently allow fast mini/flash models to hit flagship accuracy at a fraction of the latency and cost. Beyond ~8–10 static examples, diminishing returns and input token cost rise quickly.',
        points: [
          'Verify total few-shot overhead in Token Counter—static shots benefit automatically from Prompt Caching.',
          'Instant browser formatting with zero external network traffic.'
        ]
      },
      security: {
        title: 'Sanitizing Training Examples of Real Customer PII',
        body: 'Never copy real unredacted customer emails, credit card snippets, or real support tickets into reusable few-shot libraries—even synthetic examples can get echoed by models on edge inputs.',
        points: [
          'Replace real names, emails, and IDs with realistic synthetic placeholders locally.',
          'Keep proprietary classification heuristics secure inside local browser assembly.'
        ]
      },
      devEnvironment: {
        title: 'OpenAI Chat Messages, Anthropic XML & Eval Versioning',
        body: 'Paste exported JSON arrays straight ahead of the live user turn in OpenAI/Anthropic chat arrays, or embed XML <examples> inside System Prompt instructions.',
        points: [
          'Make sure JSON assistant outputs in multi-turn format match your exact production schema parser.',
          'Store finalized few-shot sets in version control and evaluate changes whenever updating shots.'
        ]
      },
      limitations: {
        title: 'Example Context Budget & Order Bias',
        body: 'Models subtly favor formatting patterns shown in the very last example (recency bias) and cannot safely rely on 50+ static shots inside standard prompt windows.',
        points: [
          'Place the trickiest or canonical edge-case example near the end of the shot list.',
          'For hundreds of category examples, switch from static few-shot to dynamic embedding retrieval or fine-tuning.'
        ]
      }
    },
    ko: {
      principles: {
        title: 'Markdown·XML·JSON 멀티턴 퓨샷(Few-Shot) 컨디셔닝',
        body: '입력/출력 예제 쌍을 작성하면 Markdown(### Example N), Claude 친화적 XML(<examples>), 그리고 OpenAI/Anthropic API messages 배열에 바로 넣는 JSON 멀티턴 포맷으로 즉시 변환해 줍니다.',
        points: [
          '수십 줄의 추상적 설명 대신 3~5개의 구체적 입출력 예시로 출력 형식과 판단 기준을 학습시킵니다.',
          '용도에 맞게 Markdown·XML·JSON 3가지 형식을 한 번에 전환해 복사할 수 있습니다.'
        ]
      },
      errorAnalysis: {
        title: '클래스 편향, 예제 간 포맷 불일치, 과적합 오류',
        body: '5개 예제를 모두 "정상(APPROVED)" 사례로만 채우면 모델이 거절 사례에서도 습관적으로 승인을 내리고, Example 1과 2의 JSON 키나 따옴표 형식이 다르면 모델 출력이 뒤죽박죽이 됩니다.',
        points: [
          '성공 사례뿐 아니라 예외·거절·null 반환 사례를 균형 있게 섞어 넣으세요.',
          '모든 예제 출력의 JSON 키 순서, 구두점, 어조를 100% 일관되게 맞추세요.'
        ]
      },
      productionCases: {
        title: '경량 모델(Mini/Flash) 정확도 향상, 티켓 분류, 문체 이식',
        body: '3~5개의 정제된 퓨샷 예제를 붙이면 GPT-4o-mini, Claude Haiku, Gemini Flash 같은 저비용 경량 모델로도 대형 모델 수준의 정형 JSON 추출과 사내 브랜드 어조를 구현할 수 있습니다.',
        points: [
          'JSON 내보내기 결과는 API messages 배열의 user/assistant 선행 턴으로 그대로 삽입 가능합니다.',
          'XML 내보내기는 Claude 시스템 프롬프트나 XML 가드레일 내부에 바로 붙이기 좋습니다.'
        ]
      },
      comparison: {
        title: '편향된 단일 클래스 예시와 균형 잡힌 JSON 퓨샷 비교',
        invalidLabel: '편향 예시 (한 클래스만 나열 + 비정형 출력)',
        invalidCode: `버그 심각도를 LOW, MED, HIGH로 분류해.
예시 1: "버튼 위치 어긋남" -> LOW
예시 2: "푸터 오타" -> LOW`,
        validLabel: '균형 잡힌 JSON 멀티턴 퓨샷 배열',
        validCode: `[
  {"role": "user", "content": "/about 버튼 정렬 어긋남"},
  {"role": "assistant", "content": "{\\"severity\\":\\"LOW\\",\\"area\\":\\"UI\\"}"},
  {"role": "user", "content": "/checkout 웹훅 500 에러"},
  {"role": "assistant", "content": "{\\"severity\\":\\"HIGH\\",\\"area\\":\\"Billing\\"}"}
]`,
        explanation: 'LOW와 HIGH 클래스를 균형 있게 포함하고 일관된 JSON 출력 스키마를 보여주면 경량 모델에서도 분류 기준과 JSON 형식이 안정적으로 고정됩니다.'
      },
      performance: {
        title: '3~5개 퓨샷 스윗스팟과 프롬프트 캐싱 효율',
        body: '대부분의 분류·변환 태스크는 3~5개 예제에서 효율이 정점에 달합니다. 10개를 넘기면 토큰 비용만 늘고 정확도 상승폭은 둔화됩니다. 정적 퓨샷 블록은 API 프롬프트 캐싱 혜택도 그대로 받습니다.',
        points: [
          '전체 예제 블록의 토큰 부담을 Token Counter로 함께 점검해 보세요.',
          '조립과 포맷 전환은 브라우저에서 즉시 실행됩니다.'
        ]
      },
      security: {
        title: '예제 데이터 내 실제 고객 PII 가명화 원칙',
        body: '실무 퓨샷 라이브러리에 고객의 실제 이메일, 실명, 카드번호가 담긴 티켓 원문을 그대로 넣지 마세요. 모델이 드문 경계 입력에서 예제 데이터를 그대로 되풀이해 유출할 수 있습니다.',
        points: [
          '실제 운영 데이터 대신 현실적인 가명(합성 더미 데이터)으로 치환한 예제를 사용하세요.',
          '사내 도메인 분류 기준과 예제는 외부 노출 없이 브라우저 로컬에서만 편집됩니다.'
        ]
      },
      devEnvironment: {
        title: 'Chat API user/assistant 턴 삽입 및 Eval 관리',
        body: 'JSON 포맷으로 복사한 퓨샷 배열을 실제 사용자 질문 직전에 배치하거나, XML 블록을 System Prompt에 포함시켜 Git으로 버전 관리하세요.',
        points: [
          'assistant 역할 예제의 문자열이 실제 백엔드 JSON 파서가 기대하는 형식과 정확히 일치해야 합니다.',
          '예제 1개를 고칠 때마다 기존 평가(Eval) 세트 점수가 떨어지지 않는지 회귀 테스트하세요.'
        ]
      },
      limitations: {
        title: '최신순 편향(Recency Bias)과 대규모 예제 수 한계',
        body: '모델은 마지막에 제시된 예제의 형식과 레이블에 영향을 강하게 받는 경향(Recency Bias)이 있으며, 수백 개 예제를 프롬프트에 다 넣을 수는 없습니다.',
        points: [
          '가장 중요하거나 헷갈리기 쉬운 경계 사례를 예제 목록의 뒤쪽에 배치하세요.',
          '예제가 수십~수백 개 이상 필요하다면 동적 유사 예제 검색(Dynamic RAG Few-Shot)이나 파인튜닝을 고려하세요.'
        ]
      }
    },
    ja: {
      principles: {
        title: 'Markdown・XML・JSONマルチターンFew-Shot構築',
        body: '入出力ペア例を作成するだけで、Markdown（### Example N）、Claude向けXML（<examples>）、およびOpenAI/Anthropicのmessages配列（user/assistantターン）形式のJSONへ即座に出力変換します。',
        points: [
          '長大な抽象ルールを書く代わりに3〜5個の具体例で出力フォーマットと判断軸を直接示せます。',
          '用途に合わせてMarkdown・XML・JSON形式をワンクリックで切り替えられます。'
        ]
      },
      errorAnalysis: {
        title: 'クラス偏り・例示間の表記揺れ・過剰適合の原因',
        body: '5つの例すべてを同じ正常クラスで埋めるとモデルが異常入力でも承認しがちになります。またExample 1と2でJSONのキー表記が揺れると出力形式が崩壊します。',
        points: [
          '正常例だけでなく例外・拒否・null出力の例をバランス良く含めてください。',
          'すべての例示出力でJSONキー順・句読点・トーンを完全に統一してください。'
        ]
      },
      productionCases: {
        title: '軽量モデルの精度底上げ・問い合わせ分類・文体統一',
        body: '3〜5個の洗練されたFew-Shot例を添えるだけで、GPT-4o-mini・Claude Haiku・Gemini Flash等の安価で高速なモデルでも上位モデル並みのJSON抽出・文体再現が可能になります。',
        points: [
          'JSON出力はAPIのmessages配列先頭にそのまま疑似会話履歴として組み込めます。',
          'XML出力はClaudeのシステムプロンプトやXMLガードレール内に最適です。'
        ]
      },
      comparison: {
        title: '偏った単一クラス例と均衡したJSON Few-Shotの比較',
        invalidLabel: '偏りあり（同クラスばかり＋非構造出力）',
        invalidCode: `バグ重要度をLOW/MED/HIGHで分類して。
例1: "ボタン位置ズレ" -> LOW
例2: "フッター誤字" -> LOW`,
        validLabel: '均衡したJSONマルチターンFew-Shot配列',
        validCode: `[
  {"role": "user", "content": "/about でボタン位置がズレている"},
  {"role": "assistant", "content": "{\\"severity\\":\\"LOW\\",\\"area\\":\\"UI\\"}"},
  {"role": "user", "content": "/checkout Webhookで500エラー発生"},
  {"role": "assistant", "content": "{\\"severity\\":\\"HIGH\\",\\"area\\":\\"Billing\\"}"}
]`,
        explanation: 'LOWとHIGHを均等に含めつつ同一JSONスキーマを示すことで、軽量モデルでも判定基準と出力フォーマットが安定します。'
      },
      performance: {
        title: '3〜5ショットの最適点とプロンプトキャッシュ効果',
        body: '多くの分類・抽出タスクでは3〜5個の厳選例が費用対効果のピークです。固定のFew-Shotプレフィックスは各社APIのプロンプトキャッシュによる割引対象にもなります。',
        points: [
          '全体のトークン増加分はToken Counterで併せて計測しておくと安心です。',
          '形式変換はブラウザ内で即座に完了します。'
        ]
      },
      security: {
        title: '例示データ内の実顧客個人情報（PII）匿名化',
        body: '再利用するFew-Shot集へ実顧客の本名やメールアドレス、実チケット生文をそのまま入れないでください。極端な入力時にモデルが例示内の実データをオウム返しするリスクがあります。',
        points: [
          '必ず現実的な架空ダミーデータへ置き換えた例を使用してください。',
          '社内の判定基準や例示セットは外部送信されずローカルブラウザ内だけで編集できます。'
        ]
      },
      devEnvironment: {
        title: 'Chat APIメッセージ連結とEvalバージョン管理',
        body: 'JSON出力した配列を本番ユーザー入力の直前に連結するか、XMLブロックをSystem Promptへ組み込んでGitでバージョン管理してください。',
        points: [
          'assistantターン例の出力文字列がバックエンドのJSONパーサー仕様と完全一致している必要があります。',
          '例を1件修正するたびにEvalセットで回帰テストを回す運用が推奨されます。'
        ]
      },
      limitations: {
        title: '直近バイアス（Recency Bias）と大量例示の上限',
        body: 'LLMは末尾に置かれた例のフォーマットやラベルに影響されやすい傾向があり、また数百個の例を常時プロンプトへ載せることはできません。',
        points: [
          '特に迷いやすい境界ケースや基準としたい形式を例示リストの後半へ配置してください。',
          '数十〜数百種類の例が必要な場合は動的RAG Few-Shotやファインチューニングをご検討ください。'
        ]
      }
    }
  },
  'function-calling-builder': {
    en: {
      principles: {
        title: 'Provider Tool-Use Schemas: OpenAI vs. Anthropic vs. Gemini',
        body: 'Visually designs function names, descriptions, typed parameters (string, integer, number, boolean, array, object), required flags, and enum choices, outputting valid specs for OpenAI (tools.function.parameters), Anthropic (input_schema), and Google Gemini (functionDeclarations).',
        points: [
          'Notice subtle structural differences: Anthropic uses input_schema while OpenAI nests parameters inside function.',
          'Google Gemini Function Calling expects uppercase JSON types (OBJECT, STRING, INTEGER) in typed SDK schemas.'
        ]
      },
      errorAnalysis: {
        title: 'Vague Parameter Descriptions, Missing Enums & Wrong Nesting',
        body: 'Models pick wrong functions or hallucinate argument formats (e.g., "next Friday" instead of "YYYY-MM-DD") when descriptions omit expected formats, or crash API requests when mixing Anthropic input_schema keys into OpenAI tools.',
        points: [
          'Document exact units and formats inside every parameter description ("ISO 8601 date YYYY-MM-DD", "cents integer").',
          'Use enum lists whenever valid arguments belong to a closed set such as ["USD", "KRW", "JPY"].'
        ]
      },
      productionCases: {
        title: 'Weather/DB Lookup Tools, Order Refunds & Multi-Provider Agents',
        body: 'Scaffold identical agent tool definitions cleanly across OpenAI GPT-4o, Anthropic Claude 3.5, and Gemini APIs without hand-rewriting boilerplate JSON schemas per SDK.',
        points: [
          'Switch the Provider tab to export provider-compliant JSON straight into Python or TypeScript SDK payloads.',
          'Mark truly mandatory fields as Required while keeping optional filters unchecked.'
        ]
      },
      comparison: {
        title: 'Ambiguous Unconstrained Tool vs. Self-Documenting Schema',
        invalidLabel: 'Error-Prone (missing descriptions, enums, and required flags)',
        invalidCode: `{
  "name": "refund",
  "parameters": {
    "type": "object",
    "properties": { "id": { "type": "string" }, "reason": { "type": "string" } }
  }
}`,
        validLabel: 'Production-Ready Self-Documenting Tool Schema',
        validCode: `{
  "type": "function",
  "function": {
    "name": "issue_order_refund",
    "description": "Issue a partial or full refund for a verified order ID.",
    "parameters": {
      "type": "object",
      "properties": {
        "order_id": { "type": "string", "description": "Order ID matching ORD-XXXX" },
        "reason": { "type": "string", "enum": ["damaged", "late_delivery", "customer_request"] }
      },
      "required": ["order_id", "reason"]
    }
  }
}`,
        explanation: 'Clear verb_noun naming, explicit format hints (ORD-XXXX), enum constraints, and required arrays cut invalid tool-call arguments dramatically.'
      },
      performance: {
        title: 'Hidden Tool Token Overhead & Tool Count Budget',
        body: 'Every defined tool name, description, and parameter schema is serialized into hidden system input tokens on every API call. Concise descriptions keep multi-tool agents fast and affordable.',
        points: [
          'Keep active tools per turn concise (~5–15 focused tools); avoid dumping 50 unrelated schemas simultaneously.',
          'Zero latency schema assembly inside local browser memory.'
        ]
      },
      security: {
        title: 'Never Trust Model Tool Arguments Without Authorization Checks',
        body: 'Tool arguments emitted by an LLM are untrusted user-influenced inputs—always verify session user ownership, numeric bounds, and confirmation gates before executing destructive tools like refunds or deletes.',
        points: [
          'Validate decoded tool_call JSON arguments again on your backend (e.g., verify user owns order_id).',
          'Schema drafting happens offline with zero exposure of internal endpoint structures.'
        ]
      },
      devEnvironment: {
        title: 'OpenAI strict: true, Anthropic Tool Use & Gemini SDK',
        body: 'Paste OpenAI exports into tools: [...], Anthropic exports into tools: [{ name, description, input_schema }], and Gemini exports into tools: [{ functionDeclarations: [...] }].',
        points: [
          'Enable additionalProperties: false and strict: true on OpenAI when strict schema enforcement is supported.',
          'Keep parameter keys in clean snake_case matching backend controller signatures.'
        ]
      },
      limitations: {
        title: 'Flat Parameter Builder vs. Deeply Nested Object Properties',
        body: 'The visual builder models top-level typed properties (including array/object declarations and string enums) rapidly; deeply nested multi-level sub-object schemas can be refined cleanly in JSON Formatter afterward.',
        points: [
          'Gemini REST/SDK versions vary slightly on strict uppercase Type enum casing—confirm against your installed @google/genai SDK.',
          'Always wire backend error messages cleanly back as tool responses so the agent can self-correct.'
        ]
      }
    },
    ko: {
      principles: {
        title: 'OpenAI · Anthropic · Gemini 3사 도구 호출(Tool Use) 스키마 규격',
        body: '함수명, 설명, 파라미터 타입(string, integer, number, boolean, array, object), 필수(required), Enum 목록을 시각적으로 설계하면 OpenAI(function.parameters), Anthropic(input_schema), Gemini(functionDeclarations) 3가지 표준 JSON으로 즉시 변환합니다.',
        points: [
          'Anthropic은 input_schema 키를, OpenAI는 function 객체 내부 parameters 키를 쓰는 등 공급사별 구조 차이를 자동 변환합니다.',
          'Google Gemini 스키마 규격의 대문자 타입 표기(OBJECT, STRING, INTEGER 등)까지 맞춥니다.'
        ]
      },
      errorAnalysis: {
        title: '부실한 파라미터 설명, Enum 누락, 공급사 키 혼용 오류',
        body: '설명에 날짜 포맷("YYYY-MM-DD")을 안 적으면 모델이 "다음 주 금요일" 같은 문자열을 넘겨 백엔드 파싱이 깨지며, OpenAI용 parameters 스키마를 Claude에 그대로 보내면 400 API 스키마 에러가 납니다.',
        points: [
          '모든 파라미터 description에 정확한 단위·포맷 예시(예: "원화 정수", "ORD-XXXX")를 적으세요.',
          '허용 값이 정해진 상태·통화 필드는 자유 문자열 대신 Enum 콤마 목록으로 제한하세요.'
        ]
      },
      productionCases: {
        title: '멀티 모델 에이전트 호환, 환불 API, 사내 DB 조회 툴 정의',
        body: '동일한 주문 환불·DB 조회·알림 발송 함수를 OpenAI GPT-4o, Claude 3.5 Sonnet, Gemini SDK에 맞춰 중복 수작업 없이 한 번에 스캐폴딩합니다.',
        points: [
          '상단 공급사(OpenAI / Anthropic / Gemini) 탭만 눌러 각 SDK 포맷을 즉시 비교·복사하세요.',
          '필수 인자만 required 체크하고 선택 필터는 비워 유연한 호출을 유도합니다.'
        ]
      },
      comparison: {
        title: '모호한 자유 문자열 도구와 자기설명형 스키마 비교',
        invalidLabel: '오류 유발 (설명·Enum·필수 인자 누락)',
        invalidCode: `{
  "name": "refund",
  "parameters": {
    "type": "object",
    "properties": { "id": { "type": "string" }, "reason": { "type": "string" } }
  }
}`,
        validLabel: '실무형 자기설명 Tool Schema',
        validCode: `{
  "type": "function",
  "function": {
    "name": "issue_order_refund",
    "description": "검증된 주문 ID에 대해 전액 또는 부분 환불을 처리합니다.",
    "parameters": {
      "type": "object",
      "properties": {
        "order_id": { "type": "string", "description": "ORD-XXXX 형식의 주문 번호" },
        "reason": { "type": "string", "enum": ["damaged", "late_delivery", "customer_request"] }
      },
      "required": ["order_id", "reason"]
    }
  }
}`,
        explanation: '명확한 동사_명사 함수명, 형식 힌트(ORD-XXXX), Enum 제한, required 지정이 결합되면 잘못된 인자 생성률이 극적으로 줄어듭니다.'
      },
      performance: {
        title: '도구 스키마의 숨은 토큰 비용과 적정 개수',
        body: '등록된 모든 도구의 이름·설명·파라미터 JSON 스키마는 매 API 요청의 시스템 입력 토큰을 차지합니다. 불필요한 도구 50개를 한꺼번에 넣으면 지연 시간과 오선택 확률이 높아집니다.',
        points: [
          '한 턴에 활성화하는 도구는 꼭 필요한 5~15개 이내로 유지하고 설명을 간결히 쓰세요.',
          '스키마 조립과 변환은 브라우저 로컬에서 즉시 실행됩니다.'
        ]
      },
      security: {
        title: 'LLM이 생성한 도구 인자 무신뢰 및 서버 권한 검증',
        body: '모델이 채워준 tool_call 인자(order_id, amount 등)는 사용자 프롬프트에 의해 조작될 수 있는 비신뢰 입력입니다. 환불·삭제 같은 상태 변경 도구는 반드시 서버에서 세션 소유권과 한도를 재검증하세요.',
        points: [
          '현재 로그인 사용자가 해당 order_id의 실제 소유자인지 백엔드 DB에서 반드시 체크해야 합니다.',
          '사내 내부 API 엔드포인트 스펙을 외부 전송 없이 브라우저에서 안전하게 설계할 수 있습니다.'
        ]
      },
      devEnvironment: {
        title: 'OpenAI strict: true, Anthropic Tool Use, Gemini SDK 적용',
        body: '출력된 JSON을 OpenAI tools 배열, Anthropic tools 배열, Gemini functionDeclarations 배열에 그대로 복사해 SDK 호출부로 연결하세요.',
        points: [
          'OpenAI 환경에서는 strict: true와 additionalProperties: false를 함께 주면 스키마 준수가 더 견고해집니다.',
          '파라미터 키는 백엔드 코드와 맞춘 일관된 snake_case로 작성하면 매핑이 깔끔합니다.'
        ]
      },
      limitations: {
        title: '1단계 평면 빌더 범위와 깊은 중첩 객체 편집',
        body: '최상위 파라미터 목록(배열/객체 타입 및 Enum 포함)을 빠르게 설계하는 데 최적화되어 있으며, 다단계로 깊게 중첩된 하위 object 내부 속성이 필요할 때는 생성 결과를 JSON Formatter에서 세밀하게 보강할 수 있습니다.',
        points: [
          'Gemini SDK 버전에 따라 Type enum 대문자 규칙 세부 사항을 공식 SDK 타입과 한 번 더 대조하세요.',
          '백엔드 도구 실행 실패 시 에러 메시지를 모델에 다시 반환해 재시도할 수 있게 설계하세요.'
        ]
      }
    },
    ja: {
      principles: {
        title: 'OpenAI・Anthropic・Gemini 3社のTool Useスキーマ仕様',
        body: '関数名・説明・パラメータ型（string, integer, number, boolean, array, object）・必須フラグ・Enum候補をGUIで定義し、OpenAI（function.parameters）、Anthropic（input_schema）、Gemini（functionDeclarations）の3形式へ即時変換します。',
        points: [
          'Anthropicのinput_schemaやOpenAIのfunction.parametersなどプロバイダー別の構造差を自動吸収します。',
          'Google Gemini SDK向けの大文字型名（OBJECT, STRING, INTEGER等）にも対応しています。'
        ]
      },
      errorAnalysis: {
        title: '説明不足・Enum欠落・プロバイダー別キー混同のエラー',
        body: 'descriptionに日付書式（YYYY-MM-DD）を書かないとモデルが「来週金曜」等の自然文を渡してパースエラーを起こします。またOpenAI用キーをそのままClaudeへ送ると400バリデーションエラーになります。',
        points: [
          '各パラメータのdescriptionには単位や書式例（「整数円」「ORD-XXXX」）を明記してください。',
          '値が限定される項目は自由文字列にせずEnumリストで候補を絞り込みましょう。'
        ]
      },
      productionCases: {
        title: 'マルチプロバイダー対応エージェント・DB照会・返金API定義',
        body: '注文返金や社内DB検索といったツール定義を、OpenAI・Claude・Geminiの各SDK向けに手書きで書き直す手間なく一括設計できます。',
        points: [
          '上部のプロバイダータブを切り替えるだけで各社フォーマットへ瞬時に変換されます。',
          '必須引数のみRequiredにチェックし、任意フィルタは外して柔軟に呼び出せるようにします。'
        ]
      },
      comparison: {
        title: '曖昧なツール定義と自己記述的な本番スキーマの比較',
        invalidLabel: '不備あり（説明・Enum・必須指定の欠落）',
        invalidCode: `{
  "name": "refund",
  "parameters": {
    "type": "object",
    "properties": { "id": { "type": "string" }, "reason": { "type": "string" } }
  }
}`,
        validLabel: '本番仕様の自己記述型Tool Schema',
        validCode: `{
  "type": "function",
  "function": {
    "name": "issue_order_refund",
    "description": "確認済みの注文IDに対して全額または一部返金を実行する。",
    "parameters": {
      "type": "object",
      "properties": {
        "order_id": { "type": "string", "description": "ORD-XXXX形式の注文ID" },
        "reason": { "type": "string", "enum": ["damaged", "late_delivery", "customer_request"] }
      },
      "required": ["order_id", "reason"]
    }
  }
}`,
        explanation: '明確な動詞_名詞の関数名、フォーマット例（ORD-XXXX）、Enum制約、required配列を組み合わせることで不正引数の発生を激減させられます。'
      },
      performance: {
        title: 'ツール定義が消費する隠れトークンと適正数',
        body: '登録されたすべてのツール名・説明・スキーマは毎回の入力トークンを消費します。50個ものツールを一度に渡すとレイテンシ増大と誤選択を招きます。',
        points: [
          '1ターンに有効化するツールは関連性の高い5〜15個以内に絞り、説明も簡潔に保ちましょう。',
          'スキーマ組み立てと変換はブラウザ内で即座に完了します。'
        ]
      },
      security: {
        title: 'LLMが生成した引数への不信前提とサーバー認可チェック',
        body: 'モデルが出力するtool_call引数（order_idや金額等）はユーザー発話で誘導され得る非信頼データです。返金・削除などの変更系ツール実行前には必ずサーバーで所有者権限と上限を再検証してください。',
        points: [
          'ログインユーザー本人がそのorder_idの正当な所有者であるかDBで必ず確認してください。',
          '社内API設計のドラフト作成も外部通信なしにブラウザ内で完結します。'
        ]
      },
      devEnvironment: {
        title: 'OpenAI strict: true・Anthropic・Gemini SDKへの適用',
        body: '出力JSONをOpenAIのtools配列、Anthropicのtools配列、GeminiのfunctionDeclarations配列へそのまま貼り付けて利用できます。',
        points: [
          'OpenAIではstrict: trueとadditionalProperties: falseを有効にすると型厳格性が一段と高まります。',
          'パラメータ名はバックエンド処理と一致するsnake_caseで統一すると保守しやすいです。'
        ]
      },
      limitations: {
        title: '1階層パラメータビルダーと深いネスト構造の編集',
        body: 'トップレベルの型付きプロパティ（array/object宣言およびEnum含む）の迅速な設計に特化しています。多層ネストの子プロパティを細かく定義する場合は出力JSONをJSONフォーマッター等で補完してください。',
        points: [
          'Gemini SDKのバージョンによってType大文字表記仕様が異なる場合があるため公式型定義もご確認ください。',
          'ツール実行エラー時は適切なエラーメッセージをモデルへ返して自己修正できるように設計しましょう。'
        ]
      }
    }
  }
};
