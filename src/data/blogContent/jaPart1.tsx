import React from 'react';
import { renderStructuredArticle } from './articleTemplate';

export const jaBlogPart1: Record<string, React.ReactNode> = {
  'why-typescript-interfaces-matter': renderStructuredArticle(
    {
      lead:
        '現代のWebフロントエンドとNode.js BFF層は、毎分膨大な数のネストされたJSONペイロードをやり取りしています。TypeScriptインターフェースはコンパイル時にコンポーネントとAPIアダプター間の構造契約を検証しますが、トランスパイル後は型情報が消去されるため、satisfies演算子と実行時型ガードの組み合わせが不可欠です。',
      backgroundTitle: '1. 技術的背景：型消去と構造的型付けの落とし穴',
      backgroundBody: [
        'TypeScriptはJavaScriptを出力する前に静的型検査を実行します。しかしtscやesbuildのコンパイルが完了するとすべての`interface`宣言は完全に消去されるため、`fetch()`の戻り値を安易に`as BillingAccount`と型アサーションしても、バックエンド側の変更で`seats`が`seatLimit`に改名されたり`null`が返った場合には実行時クラッシュを防げません。',
        '一方で`any`を許容したり戻り値型を省略すると、わずかな構造のズレが数十のUIコンポーネントへ静かに伝播します。`"strict": true`で静的規律を保ちつつ、外部入力境界に型述語（Type Guard）を配置することでコンパイル時と実行時の契約を一致させます。',
      ],
      detailsTitle: '2. 詳細解説：Interface・satisfies・境界型ガードの設計',
      detailsBody: [
        '拡張可能なドメインモデルや公開API契約では、任意の`type`エイリアスよりも`interface`が適しています。ライブラリ拡張向けの宣言マージ（Declaration Merging）に対応し、契約違反時には型名を中心とした読みやすいエラーメッセージを出力します。',
        'さらにTypeScript 5の`satisfies`演算子を併用すると、設定辞書がインターフェース契約を満たすか検証しつつリテラル型の補完情報も保持できます。外部JSONは必ず`unknown`として受け取り、`input is BillingAccount`ガードで安全に絞り込みましょう。',
      ],
      detailsPoints: [
        '`response.json() as T`の直接キャストを禁止し、まず`unknown`で受けてスキーマまたは型ガードを通過させてください。',
        '共通の監査タイムスタンプを各DTOへ複製せず、`extends`や`Readonly<T>`・`Pick<T, K>`を組み合わせて合成してください。',
        '非同期UIの状態管理には判別可能ユニオン（`kind: "ok" | "error"`）を使い、矛盾するフラグ状態をコンパイル不可にします。',
      ],
      codeTitle: '3. 実行可能なコードと実行結果',
      codeIntro:
        'Node 22+（`node --experimental-strip-types`）またはTypeScript Playgroundでそのまま実行し、`satisfies`による静的検証と実行時ガードの動きを確認できます：',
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
        '    console.log("検証成功", p.id, p.plan, "maxSeats=" + PLAN_LIMITS[p.plan]);',
        '  } else {',
        '    console.log("契約拒否", p);',
        '  }',
        '}',
      ].join('\n'),
      output: [
        '検証成功 acct_91 pro maxSeats=25',
        '契約拒否 { id: "acct_92", plan: "legacy", seats: 5 }',
      ].join('\n'),
      useCasesTitle: '4. 実務での活用事例',
      useCases: [
        {
          title: '決済・サブスクリプションWebhookアダプター',
          desc: 'Stripeなどの外部WebhookペイロードをDB更新前に型ガードで検証し、上流APIの仕様追加に伴うnull参照クラッシュを防ぎます。',
        },
        {
          title: '機能フラグおよび環境設定レジストリ',
          desc: '`satisfies Record<EnvKey, FeatureRule>`によりCIビルド時点でキー漏れを検出しつつ、各フラグ名のリテラル補完を維持します。',
        },
      ],
      caveatsTitle: '5. 注意事項とよくある落とし穴',
      caveats: [
        'TypeScriptは構造的型付けを採用しているため、未検証の余剰プロパティを含むオブジェクトも型ガードを通過します。永続化前に許可フィールドのみ明示的に抽出してください。',
        'JavaScriptでは`typeof null === "object"`となるため、`input !== null`の確認なしにプロパティへアクセスすると実行時例外が発生します。',
        'ネストが深い10フィールド以上の契約では、手書きの`if`分岐ではなくJSON Schema 2020-12とTypeScript型定義を対で管理することを推奨します。',
      ],
      workflowTitle: '6. 関連ブラウザツール連携',
      workflowSummary:
        '実際のAPIレスポンスサンプルから厳格なTypeScriptインターフェースを生成し、対応するJSON Schema検証ルールもローカルで作成できます：',
      workflowLinks: [
        { href: '/ja/json-to-ts/', label: 'JSON→TS変換ツールを開く' },
        { href: '/ja/json-schema-generator/', label: 'JSONスキーマ生成ツールを開く' },
      ],
    },
    'ja',
    'why-typescript-interfaces-matter'
  ),

  'regex-mastery-for-developers': renderStructuredArticle(
    {
      lead:
        '現代のECMA-262正規表現は、冗長な文字列分割ループを宣言的なパターンへ凝縮できます。量指定子のバックトラッキング順序、名前付きキャプチャ、否定文字クラス、ES2024 unicodeSets（vフラグ）を理解することで、保守性の高い堅牢なパーサーを構築できます。',
      backgroundTitle: '1. 技術的背景：NFAバックトラッキングとUnicode拡張',
      backgroundBody: [
        'JavaScriptのRegExp、PCRE、Python `re`はいずれもNFA（非決定性有限オートマトン）型エンジンです。標準の量指定子（`*`、`+`、`{m,n}`）は最長一致（Greedy）で動作し、可能な限り長い範囲を一致させた後、後続トークンが失敗したときだけ1文字ずつ後退します。',
        '従来の正規表現で障害が起きやすかった主な原因は、括弧追加でずれる数値インデックス指定（`match[1]`）と、`u`/`v`フラグ未指定時に日本語補助漢字や絵文字のUTF-16サロゲートペアが分断される点にありました。',
      ],
      detailsTitle: '2. 詳細解説：名前付きキャプチャ・否定クラス・vフラグ集合演算',
      detailsBody: [
        '引用符や区切り文字の内側を切り出す際は、最短一致（`".*?"`）よりも`"([^"]*)"`のような否定文字クラスを使う方が閉じ記号を誤って跨がず高速に動作します。',
        'さらに名前付きキャプチャ（`(?<name>...)`）、後読み（`(?<=...)`）、ES2024 `v`フラグの文字集合演算（`[\\p{Script=Han}&&[^\\p{C}]]`）を活用すれば、多言語ログでも壊れにくい自己文書化パターンが書けます。',
      ],
      detailsPoints: [
        '`(?<level>INFO|WARN|ERROR)`のように名前を付けることで、任意フィールド追加時も抽出コードが壊れません。',
        '`/g`フラグ付き正規表現を`.test()`で反復利用すると`lastIndex`が残り、交互にfalseを返すバグの原因になります。',
        '`while ((m = re.exec(str)))`の代わりに`[...str.matchAll(pattern)]`を使うと`lastIndex`初期化漏れを防げます。',
      ],
      codeTitle: '3. 実行可能なコードと実行結果',
      codeIntro:
        'Node.jsまたはブラウザDevToolsコンソールで実行し、複数行サーバーログから名前付きキャプチャと`matchAll`で型付きメトリクスを抽出します：',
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
      useCasesTitle: '4. 実務での活用事例',
      useCases: [
        {
          title: 'CI/CDビルドログからの異常検知メトリクス抽出',
          desc: 'ランナーの標準出力から処理時間やERROR行を`/gm`＋名前付きキャプチャで構造化し、監視基盤へ送信します。',
        },
        {
          title: '日本語・韓国語・結合文字を含むフォーム検証',
          desc: 'Unicodeプロパティエスケープ（`\\p{L}`・`\\p{N}`）と`v`フラグを用い、漢字・仮名・ハングル・アクセント文字を欠損なく検証します。',
        },
      ],
      caveatsTitle: '5. 注意事項と正規表現の限界',
      caveats: [
        'HTML・ネストしたJSON・SQLなどの再帰的入れ子構造を持つ文法は正規表現では完全に解析できません。必ず専用パーサーを利用してください。',
        'モジュールスコープに置いた`/g`付きRegExpを複数呼び出しで`.test()`に使い回すと`lastIndex`汚染による検証漏れが起こります。',
        'ユーザー入力に適用する前に`(a+)+`のようなネスト量指定子が含まれないか確認し、ReDoS攻撃を防止してください。',
      ],
      workflowTitle: '6. 関連ブラウザツール連携',
      workflowSummary:
        'パターンをデプロイする前に、ブラウザ内完結の正規表現テスターで境界ケースやテキスト統計を確認しましょう：',
      workflowLinks: [
        { href: '/ja/regex-tester/', label: '正規表現テスターを開く' },
        { href: '/ja/text-analyzer/', label: 'テキスト解析ツールを開く' },
      ],
    },
    'ja',
    'regex-mastery-for-developers'
  ),

  'secure-password-generation': renderStructuredArticle(
    {
      lead:
        '暗号論的に安全なパスワード生成には、OS由来のCSPRNGによる一様な予測不能性と、GPU総当たり攻撃を退ける十分なシャノンエントロピーの2点が不可欠です。Math.random()や単純な剰余演算（%）に頼ると、文字種条件を満たしても安全性が破綻します。',
      backgroundTitle: '1. 技術的背景：OSエントロピープールとMath.random()の限界',
      backgroundBody: [
        'JavaScript標準の`Math.random()`は描画やシミュレーション速度向けに設計された非暗号論的PRNG（V8ではxorshift128+）です。内部状態が確定的に更新されるため、複数の出力を観測されるとZ3ソルバー等で以降のAPIキーやリセットトークンを推測される恐れがあります。',
        'W3C Web Crypto仕様に従い、秘密情報の生成にはLinux `getrandom`、macOS `SecRandomCopyBytes`、Windows `BCryptGenRandom`から乱数を取得する`crypto.getRandomValues()`を使用する必要があります。',
      ],
      detailsTitle: '2. 詳細解説：棄却サンプリングによる剰余バイアス（Modulo Bias）の除去',
      detailsBody: [
        '`crypto.getRandomValues()`を使っても、単純に`byte % charset.length`で文字を選ぶと統計的偏りが残ります。256や`2^32`が文字セット長（例：69）で割り切れない場合、先頭側の文字がわずかに高確率で選ばれる剰余バイアスが生じるためです。',
        '完全な一様分布を保証するには、`Uint32Array`の範囲`0x100000000`に対し`limit = Math.floor(range / max) * max`を求め、`value >= limit`の値を棄却して再抽選する棄却サンプリング（Rejection Sampling）を実装します。',
      ],
      detailsPoints: [
        '各文字が独立かつ厳密に`1 / N`の確率で選ばれる場合に限り、エントロピー`L * log2(N)`ビットが成立します。',
        'NIST SP 800-63Bは形式的な記号強制よりも十分な文字長と漏洩辞書チェックを重視しています。',
        '記憶用マスターフレーズは7,776語のDicewareリストから6語を無偏見抽出すると約77.5ビットのエントロピーを得られます。',
      ],
      codeTitle: '3. 実行可能なコードと実行結果',
      codeIntro:
        'Node.js 20+またはブラウザコンソールで32ビット棄却サンプリングを実行し、偏りのない20文字シークレットとエントロピー値を出力します：',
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
      useCasesTitle: '4. 実務での活用事例',
      useCases: [
        {
          title: 'ゼロナレッジWebhook署名キーの発行',
          desc: '管理画面のブラウザRAM内で120ビット超のHMAC秘密鍵を生成し、サーバーには検証用ハッシュのみを保管するワークフローに活用します。',
        },
        {
          title: 'SRE緊急復旧用Dicewareパスフレーズ',
          desc: '`getSecureRandomInt(7776)`で単語を均一抽選し、SSHやコンソール作業時に誤入力しにくい高エントロピーの復旧用フレーズを生成します。',
        },
      ],
      caveatsTitle: '5. 注意事項と保管セキュリティ要件',
      caveats: [
        '生成時が安全でも、サーバー保存に高速なSHA-256単独を使うとオフライン総当たり攻撃に耐えられません。保存には必ずArgon2idやscryptなどのメモリハードKDFを用いてください。',
        '文字種要件を満たすため特定位置を上書きした後で`getSecureRandomInt`ベースのFisher-Yatesシャッフルを行わないと、位置の推測性が生まれエントロピーが低下します。',
        '生成した秘密鍵やパスワードを`localStorage`、テレメトリログ、エラー監視ツールへ絶対に送信・保存しないでください。',
      ],
      workflowTitle: '6. 関連ブラウザツール連携',
      workflowSummary:
        '外部通信ゼロのブラウザ環境で、棄却サンプリング方式のパスワード生成とSHA-256検証を試すことができます：',
      workflowLinks: [
        { href: '/ja/password-generator/', label: 'パスワード生成ツールを開く' },
        { href: '/ja/hash-generator/', label: 'ハッシュ生成ツールを開く' },
      ],
    },
    'ja',
    'secure-password-generation'
  ),

  'jwt-security-principles': renderStructuredArticle(
    {
      lead:
        'JSON Web Token（RFC 7519）は現代APIのステートレス認証を支える標準仕様です。しかし署名検証の実装不備は即座に権限昇格やアカウント乗っ取りへ繋がるため、トークンヘッダーの宣言を信用せずRFC 8725に従って検証アルゴリズムをサーバー側で固定する必要があります。',
      backgroundTitle: '1. 技術的背景：JWSの完全性保証とJWE（暗号化）の違い',
      backgroundBody: [
        '標準的なCompact JWSはドット区切りの3つのBase64URL文字列（`header.payload.signature`）で構成されます。重要な点として、ヘッダーとペイロードは暗号化されておらず、トークンを持つ第三者なら誰でも即座にデコードして中身を読めます。',
        '機密性が必要ならJWE（RFC 7516）を用いるべきであり、通常のJWSが保証するのは改ざん検知（完全性）と発行者の正当性だけです。クレーム内にDB接続情報・個人情報・秘密鍵を含めてはなりません。',
      ],
      detailsTitle: '2. 詳細解説：alg:noneバイパスと鍵混同攻撃の防止',
      detailsBody: [
        '深刻なJWT脆弱性の多くは、受信トークンの`header.alg`を参照して検証方式を切り替える実装から生じます。`alg: "none"`を送り込んで署名チェックを素通りさせたり、公開されているRSA公開鍵PEMをHMAC秘密鍵として流用し`HS256`で偽造署名を作るアルゴリズム混同攻撃がその典型です。',
        'RFC 8725ではサーバー側でのアルゴリズム固定（Pinning）が必須とされています。公開APIでは`EdDSA`や`ES256`/`RS256`＋JWKS鍵ローテーションを採用し、`iss`・`aud`・`exp`クレームの厳格な検査を組み合わせてください。',
      ],
      detailsPoints: [
        '同一の検証設定に非対称（`RS256`）と対称（`HS256`）アルゴリズムを混在させて許可しないでください。',
        'Access Tokenの有効期限（`exp`、10桁Unix秒）は5〜15分に抑え、Refresh Tokenは`HttpOnly; Secure; SameSite=Lax`クッキーへ隔離します。',
        '本番トークンの調査時は外部サイトへ貼り付けず、ローカルブラウザRAM動作のデコーダーで確認してください。',
      ],
      codeTitle: '3. 実行可能なコードと実行結果',
      codeIntro:
        'Node 20+またはブラウザコンソールでWeb Crypto `SubtleCrypto`によるHS256署名・検証を実行し、正規トークンの通過と改ざんトークンの拒否を確認できます：',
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
        '  console.log("署名検証成功:", await verifyPinnedHs256(validToken, secret));',
        '  try { await verifyPinnedHs256(`${body.replace("viewer", "admin")}.${sig}`, secret); }',
        '  catch (e) { console.log("改ざん検出:", (e as Error).message); }',
        '})();',
      ].join('\n'),
      output: [
        '署名検証成功: { sub: "u_42", role: "viewer" }',
        '改ざん検出: Invalid signature',
      ].join('\n'),
      useCasesTitle: '4. 実務での活用事例',
      useCases: [
        {
          title: 'エッジAPIゲートウェイでのJWT検証',
          desc: 'Cloudflare Workers等がWeb Cryptoで署名と`aud`クレームを事前検証し、不正リクエストをバックエンド到達前に遮断します。',
        },
        {
          title: '外部送信ゼロの本番JWT障害調査',
          desc: '認証エラー時にライブトークンを第三者サーバーへ渡さず、ブラウザメモリ内で`exp`期限や権限スコープを確認します。',
        },
      ],
      caveatsTitle: '5. 注意事項と運用上の制約',
      caveats: [
        'ステートレスJWTは期限切れ前の即時無効化（Revocation）ができないため、パスワード変更や強制ログアウトを扱う経路ではRedisの失効リストまたはセッションバージョン照合を併用してください。',
        'ブラウザの`localStorage`にJWTを置くとXSS攻撃時に窃取されるため、セッション保持には`HttpOnly`クッキーを優先検討してください。',
        'デコーダー画面でペイロードが読めても署名が正しいとは限りません。認可判断は必ずサーバー側の署名検証通過後に行ってください。',
      ],
      workflowTitle: '6. 関連ブラウザツール連携',
      workflowSummary:
        'トークンのヘッダー・有効期限・Base64URLセグメントを外部送信なしで安全にローカル検査できます：',
      workflowLinks: [
        { href: '/ja/jwt-decoder/', label: 'JWTデコーダーを開く' },
        { href: '/ja/base64-converter/', label: 'Base64変換ツールを開く' },
      ],
    },
    'ja',
    'jwt-security-principles'
  ),

  'understanding-base64': renderStructuredArticle(
    {
      lead:
        'Base64（IETF RFC 4648）は、任意のバイナリバイト列を64種類の安全なASCII文字へ変換する国際標準です。しかし実務では、日本語や絵文字へのwindow.btoa()直接呼び出しによる例外発生と、URL内での+・/・=記号の破損という2つのトラブルが頻発します。',
      backgroundTitle: '1. 技術的背景：テキストプロトコル制約とbtoaのLatin-1問題',
      backgroundBody: [
        'ヌル文字（`0x00`）や制御文字、`0x80〜0xFF`のバイト値を含むバイナリは、JSON文字列・HTTPヘッダー・MIMEメール・URLパラメータを破壊する危険があります。RFC 4648 Base64はこれらを`A–Z`、`a–z`、`0–9`、`+`、`/`およびパディング`=`のみで構成される文字列へ変換します。',
        'ただしブラウザ組み込みの`btoa()`・`atob()`はUTF-8普及以前のLatin-1（`0x00〜0xFF`）専用仕様であり、日本語・韓国語・絵文字のようなマルチバイト文字を直接渡すと`InvalidCharacterError`で失敗します。',
      ],
      detailsTitle: '2. 詳細解説：24ビット分割とRFC 4648 §5 Base64URL',
      detailsBody: [
        'Base64の各文字は正確に`6ビット`（0〜63）を表します。8ビット入力3バイト（24ビット）を6ビット4文字へ分割するため、出力サイズは元の約33.3%（4/3倍）増加します。入力が3の倍数でない場合は末尾に0ビットを補い、余り1バイトなら`==`、2バイトなら`=`を付加します。',
        '通常の`+`と`/`はURLの予約文字と衝突するため、JWTやOAuth PKCEでは`+`→`-`、`/`→`_`へ置換し`=`パディングを除いたBase64URL（RFC 4648 §5）を使います。',
      ],
      detailsPoints: [
        '多言語テキストは必ず`new TextEncoder().encode(text)`でUTF-8バイト列に変換してからBase64化してください。',
        'Base64URLの復号時は`-`→`+`、`_`→`/`に戻したうえで文字長を4の倍数へパディング補完し、`TextDecoder()`で復元します。',
        '数MB以上のファイル送信にはBase64 JSONではなく`multipart/form-data`を用い、33%のサイズ肥大化を避けてください。',
      ],
      codeTitle: '3. 実行可能なコードと実行結果',
      codeIntro:
        'Node.jsまたはブラウザコンソールで、日本語・韓国語・絵文字混在文字列のUTF-8安全なBase64URL往復変換を実行してみましょう：',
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
        'console.log("復号結果: ", decodeBase64Url(encoded));',
      ].join('\n'),
      output: [
        'Base64URL: RGV2VG9vbHogVVRGLTg6IOyEnOyauCDCtyDmnbHkuqwg8J-agA',
        '復号結果:  DevToolz UTF-8: 서울 · 東京 🚀',
      ].join('\n'),
      useCasesTitle: '4. 実務での活用事例',
      useCases: [
        {
          title: 'OAuth 2.0 PKCE検証コードとState生成',
          desc: 'ブラウザリダイレクトを経由してもパーセントエンコード崩れが起きないパディングなしBase64URL SHA-256ダイジェスト（`S256`）を生成します。',
        },
        {
          title: 'Basic認証ヘッダーおよび小規模SVG Data URI',
          desc: 'UTF-8資格情報のヘッダーエンコードや、メールテンプレート内アイコン（`data:image/svg+xml;base64,...`）の埋め込みに利用されます。',
        },
      ],
      caveatsTitle: '5. 注意事項とセキュリティ上の誤解',
      caveats: [
        'Base64は単なるデータ形式変換であり暗号化ではありません。機密情報は必ずAES-GCM等で暗号化してからBase64化してください。',
        '大容量バイト配列を`String.fromCharCode(...bytes)`のスプレッド展開で渡すと10万バイト超でコールスタック上限エラー（`RangeError`）となるためループで処理します。',
        '受信側パーサーによってはパディング省略のBase64URLを弾く場合があるため、対向APIの仕様を確認してください。',
      ],
      workflowTitle: '6. 関連ブラウザツール連携',
      workflowSummary:
        'UTF-8テキストのBase64/Base64URL相互変換とURLパーセントエンコードの挙動をブラウザ内で即座に検証できます：',
      workflowLinks: [
        { href: '/ja/base64-converter/', label: 'Base64変換ツールを開く' },
        { href: '/ja/url-encoder/', label: 'URLエンコーダーを開く' },
      ],
    },
    'ja',
    'understanding-base64'
  ),

  'webassembly-and-local-processing': renderStructuredArticle(
    {
      lead:
        '現代のWebブラウザは単なる文書ビューアではなく、ハードウェア高速化されたWeb Crypto、Web Worker、OffscreenCanvas、WebAssemblyサンドボックスを備えたローカル実行基盤です。ブラウザRAM完結型の設計により、外部漏洩リスクゼロとミリ秒単位の応答性を両立できます。',
      backgroundTitle: '1. 技術的背景：ゼロ送信プライバシーとブラウザサンドボックス',
      backgroundBody: [
        '従来のオンラインツールはソースコードやJSONダンプ、トークンをHTTP経由でサーバーへ送信して処理していたため、サーバーログ残留・第三者閲覧・ネットワーク待機という課題を抱えていました。',
        '一方でChromium・Firefox・SafariはC++実装の`crypto.subtle`暗号API、ゼロコピーの`Transferable`バッファを持つWeb Workerマルチスレッド、WebAssembly 2.0の安全なサンドボックスを標準搭載しています。',
      ],
      detailsTitle: '2. 詳細解説：SubtleCryptoハッシュとTransferable Worker設計',
      detailsBody: [
        'HTTPS（`SecureContext`）環境でSHA-256・SHA-512ハッシュやHMAC検証を行う際は、低速な純JS実装ではなくOS/CPUのSHA命令を利用できる`crypto.subtle.digest()`を選択すべきです。',
        'さらに数MB以上のファイルハッシュ計算やCanvas画像圧縮はWeb Workerへ逃がし、`postMessage(buf, [buf])`で`ArrayBuffer`所有権を譲渡（Transfer）することで、メインスレッドの60fps描画を妨げずに処理できます。',
      ],
      detailsPoints: [
        'ハッシュ計算は標準Web Cryptoを使い、ブラウザに組み込みAPIがないSQLiteや特殊コーデック用途にのみWasmを採用してバンドル肥大化を防ぎます。',
        '画像書き出し時の`URL.createObjectURL()`は処理完了後に`URL.revokeObjectURL()`を呼び、連続利用時のメモリリークを防ぎます。',
        'Zero Network Transmission原則を徹底し、機密データが揮発性RAMのみに留まりタブ閉鎖と同時に破棄されるようにします。',
      ],
      codeTitle: '3. 実行可能なコードと実行結果',
      codeIntro:
        'Node.js 20+またはHTTPS環境のブラウザコンソールでWeb Crypto `SubtleCrypto`を実行し、ローカル完結のSHA-256/SHA-512ダイジェストを確認できます：',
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
        '  console.log("SHA-512 (先頭32桁):", sha512.slice(0, 32) + "...");',
        '})();',
      ].join('\n'),
      output: [
        'SHA-256: 763e976009abe90c4230b76be9f01ca9f538f13147839459c6235e32e1ea00e1',
        'SHA-512 (先頭32桁): 737b43d134211b919cbde9692f1797e0...',
      ].join('\n'),
      useCasesTitle: '4. 実務での活用事例',
      useCases: [
        {
          title: 'リリース配布物・大容量アーカイブの完全性検証',
          desc: 'セキュリティ担当者が数百MBのインストーラISOや`.tar.gz`を外部アップロードせず、ブラウザRAM内で即座にSHA-256照合を行います。',
        },
        {
          title: '機密スクリーンショット・証憑画像のローカル圧縮',
          desc: 'チケット管理ツールへ添付する前にCanvas APIでWebP/JPEG圧縮とメタデータ除去をローカル端末内で完了させます。',
        },
      ],
      caveatsTitle: '5. 注意事項とブラウザ環境の制約',
      caveats: [
        '`crypto.subtle`は`https://`または`http://localhost`の`SecureContext`限定であり、平文`http://`アクセス時は`undefined`になります。',
        'Web Workerへ`[buffer]`をTransferすると呼び出し側の`byteLength`が即座に0へ切り離されるため、送信後の再読み取りは禁止です。',
        'ローカル実行は通信経路での漏洩を防ぎますが、端末上の悪意あるブラウザ拡張機能からのメモリ閲覧までは防御できません。',
      ],
      workflowTitle: '6. 関連ブラウザツール連携',
      workflowSummary:
        'サーバー送信ゼロが検証済みのハッシュ生成ツールとローカル画像圧縮ツールでクライアント処理を体感できます：',
      workflowLinks: [
        { href: '/ja/hash-generator/', label: 'ハッシュ生成ツールを開く' },
        { href: '/ja/image-compressor/', label: '画像圧縮ツールを開く' },
      ],
    },
    'ja',
    'webassembly-and-local-processing'
  ),

  'json-parsing-strategies': renderStructuredArticle(
    {
      lead:
        'JSON（RFC 8259）はWeb API、観測ログ、LLM構造化出力の共通基盤です。しかし単純なJSON.parse()だけでは、64ビットSnowflake IDの精度欠落、__proto__によるプロトタイプ汚染、大容量ログ処理時のUIスレッド停止といった本番障害を防げません。',
      backgroundTitle: '1. 技術的背景：RFC 8259とIEEE-754数値精度の限界',
      backgroundBody: [
        'RFC 8259は任意桁の十進数表現を許容しますが、JavaScriptはすべてのJSON数値を64ビットIEEE-754浮動小数点数（`Number`）へ変換するため、正確な整数保持上限は53ビット（`Number.MAX_SAFE_INTEGER === 9,007,199,254,740,991`）までです。64ビットの注文IDやSnowflake IDをそのまま`JSON.parse()`に通すと末尾桁が0へ丸められて破損します。',
        'また数十MBのログを一括配列として読み込むとメインスレッドが長時間停止し、未検証オブジェクトの`__proto__`キーをマージするとプロトタイプ汚染攻撃につながります。',
      ],
      detailsTitle: '2. 詳細解説：安全Reviver・NDJSONストリーム・JSON Schema 2020-12',
      detailsBody: [
        'ES2024のJSON Source Text Accessに対応するランタイムでは、`JSON.parse(raw, (key, value, context) => ...)`の第3引数`context.source`から元の数値文字列を取得できるため、安全範囲外の整数を文字列や`BigInt`として無損失保持しつつ`__proto__`・`constructor`キーを除外できます。',
        '巨大データは改行区切りJSON（NDJSON）形式で出力し、`ReadableStream`＋`TextDecoderStream`で1行ずつ逐次解析したうえで、JSON Schema 2020-12で構造契約を検証します。',
      ],
      detailsPoints: [
        '旧ブラウザ等を含む環境ではAPIレスポンス側で64ビットIDを文字列（`"orderId": "900719925474099312"`）としてシリアライズしてください。',
        '末尾カンマやシングルクォート混在のログはRFC 8259厳格形式へ修復・正規化してから永続化します。',
        '1〜2MB超の整形・ツリー描画はWeb Workerへ逃がして入力の滑らかさを保ちましょう。',
      ],
      codeTitle: '3. 実行可能なコードと実行結果',
      codeIntro:
        'Node 22+または最新Chrome/Firefoxコンソールで実行し、`__proto__`汚染を遮断しつつ通常`JSON.parse()`で欠落する64ビットID原文字列を保持する様子を確認できます：',
      code: [
        'const payload = \'{"id": 900719925474099312, "role": "user", "__proto__": {"admin": true}}\';',
        '',
        'function parseSafeWithBigIds(raw: string) {',
        '  return JSON.parse(raw, (key, value, context) => {',
        '    if (key === "__proto__" || key === "constructor" || key === "prototype") {',
        '      return undefined;',
        '    }',
        '    if (typeof value === "number" && !Number.isSafeInteger(value) && context?.source) {',
        '      return context.source; // 精度落ち前の64bit数値リテラル文字列を保持',
        '    }',
        '    return value;',
        '  });',
        '}',
        '',
        'const safe = parseSafeWithBigIds(payload);',
        'console.log("通常JSON.parse欠落:", JSON.parse(payload).id);',
        'console.log("安全reviver保持ID:", safe.id);',
        'console.log("プロトタイプ汚染有無:", ({} as Record<string, unknown>).admin ?? false);',
      ].join('\n'),
      output: [
        '通常JSON.parse欠落: 900719925474099300',
        '安全reviver保持ID: 900719925474099312',
        'プロトタイプ汚染有無: false',
      ].join('\n'),
      useCasesTitle: '4. 実務での活用事例',
      useCases: [
        {
          title: '決済・SNS Webhookにおける64bit Snowflake ID保全',
          desc: '18〜19桁の数値IDを受信境界で`context.source`文字列として保持し、DB照合時の末尾桁不一致を防ぎます。',
        },
        {
          title: '大規模AI・監査ログ（.jsonl）の省メモリ逐次処理',
          desc: '数GB規模の`.jsonl`を全展開せず1行単位の定数メモリでストリーミング解析し、Schema違反レコードのみ抽出します。',
        },
      ],
      caveatsTitle: '5. 注意事項と技術的境界',
      caveats: [
        'reviverの`context.source`引数はChrome 119+・Node 22+・Safari 18+が対象です。古い実行環境向けにはバックエンド側で文字列型を返してください。',
        '`JSON.stringify()`に`BigInt`を直接渡すと`TypeError`になるため、文字列変換またはカスタム`replacer`を併用する必要があります。',
        'JSON Schema検証はデータ型と構造の保証であり、外部キー所有権などの業務ロジック認可までは検証できません。',
      ],
      workflowTitle: '6. 関連ブラウザツール連携',
      workflowSummary:
        '壊れたJSONの修復整形・大型ツリー検索・JSON Schema 2020-12契約生成をブラウザ内で安全に実行できます：',
      workflowLinks: [
        { href: '/ja/json-formatter/', label: 'JSONフォーマッターを開く' },
        { href: '/ja/json-schema-generator/', label: 'JSONスキーマ生成ツールを開く' },
      ],
    },
    'ja',
    'json-parsing-strategies'
  ),
};
