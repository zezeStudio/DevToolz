import React from 'react';

const CODE_CLASS =
  'not-prose overflow-x-auto rounded-lg bg-slate-900 text-slate-100 p-4 text-xs sm:text-sm font-mono leading-relaxed border border-slate-800 my-5';
const CALLOUT_CLASS =
  'not-prose bg-slate-50 dark:bg-slate-900/60 p-5 sm:p-6 rounded-xl border border-slate-200 dark:border-slate-700/80 my-6';
const LINK_CLASS =
  'text-blue-600 dark:text-blue-400 underline underline-offset-2 font-medium hover:text-blue-700 dark:hover:text-blue-300';

export const jaBlogPart1: Record<string, React.ReactNode> = {
  'why-typescript-interfaces-matter': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        現代のWebフロントエンドおよびフルスタックアプリケーションは、毎分膨大な数のネストされたJSONペイロードをやり取りしています。TypeScriptインターフェースは、JavaScriptが本番環境で1行も実行される前のコンパイル時に、フィールド名・任意属性・リテラルユニオン型がすべてのコンポーネントとAPIアダプター間で一致していることを検証する構造的な契約として機能します。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">1. &apos;any&apos;と暗黙的な型が大規模開発で破綻する理由</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        スピード重視の試作を理由にHTTPレスポンスへ<code>any</code>を割り当てたり戻り値型を省略したりすると、構造のわずかな食い違いが数十のコンポーネントへ静かに伝播します。バックエンド側で<code>user.firstName</code>を<code>user.givenName</code>へ変更してもビルドは通ってしまい、本番の決済画面やプロフィール画面で実行時クラッシュが発生します。<code>&quot;strict&quot;: true</code>のもとで暗黙の<code>any</code>を禁止すれば、あらゆるモジュール境界に明確な契約が強制されます。
      </p>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        インターフェースは通常の<code>type</code>エイリアスと異なり、ライブラリ拡張向けの宣言マージ（Declaration Merging）をサポートし、契約違反時には型名を中心とした明快なコンパイルエラーを提示します。さらにTypeScript 5の<code>satisfies</code>演算子を組み合わせれば、設定オブジェクトがインターフェースを満たすかを検証しつつ、リテラル型の補完精度も損なわずに保持できます。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2. 実行可能なコード例：API境界契約と実行時型ガード</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        TypeScriptのインターフェースはJavaScriptへのトランスパイル時にすべて消去されます。したがって外部ネットワークからのレスポンスのように信頼できない入力境界では、インターフェース定義と軽量な型述語（Type Guard）を対にして配置する必要があります。以下のコードはNode.js（<code>--experimental-strip-types</code>）またはTypeScript Playgroundでそのまま実行できます：
      </p>
      <pre className={CODE_CLASS}>
        <code>
          {[
            'interface ApiError {',
            '  code: "RATE_LIMIT" | "UNAUTHORIZED";',
            '  retryAfterSec?: number;',
            '}',
            '',
            'interface BillingAccount {',
            '  id: string;',
            '  plan: "free" | "pro" | "enterprise";',
            '  seats: number;',
            '}',
            '',
            'function isBillingAccount(input: unknown): input is BillingAccount {',
            '  if (typeof input !== "object" || input === null) return false;',
            '  const obj = input as Record<string, unknown>;',
            '  return (',
            '    typeof obj.id === "string" &&',
            '    (obj.plan === "free" || obj.plan === "pro" || obj.plan === "enterprise") &&',
            '    typeof obj.seats === "number" && Number.isFinite(obj.seats)',
            '  );',
            '}',
            '',
            'const rawPayload: unknown = JSON.parse(\'{"id":"acct_91","plan":"pro","seats":12}\');',
            'if (isBillingAccount(rawPayload)) {',
            '  console.log(`有効プラン: ${rawPayload.plan} (${rawPayload.seats}席)`);',
            '}',
            '// 実行結果 -> 有効プラン: pro (12席)',
          ].join('\n')}
        </code>
      </pre>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">3. インターフェース合成と契約駆動ツールチェーン</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        共通の監査フィールドを20個のモデルにコピーする代わりに、<code>extends</code>で基底の<code>TimestampedEntity</code>を継承したり、<code>Readonly&lt;T&gt;</code>・<code>Pick&lt;T, K&gt;</code>で読み取り専用DTOを派生させましょう。新規のREST・GraphQLエンドポイント連携時には、実際のサンプルJSONを{' '}
        <a href="/ja/json-to-ts/" className={LINK_CLASS}>
          JSON→TypeScript変換ツール
        </a>
        で即座にインターフェース化し、{' '}
        <a href="/ja/json-schema-generator/" className={LINK_CLASS}>
          JSONスキーマ生成ツール
        </a>
        で実行時バリデーション規約まで一貫管理できます。
      </p>

      <div className={CALLOUT_CLASS}>
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">実務設計の指針</h3>
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          公開オブジェクト契約や拡張可能なドメインモデルには<code>interface</code>を、状態遷移の分岐には判別可能なユニオン（<code>status: &quot;ok&quot; | &quot;error&quot;</code>）を用い、信頼できないJSONは<code>as</code>で型アサーションする前に必ず境界ガードを通過させてください。
        </p>
      </div>
    </div>
  ),

  'regex-mastery-for-developers': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        正規表現（Regex）は、何十行もの文字列分割ループを数文字の宣言的パターンへ凝縮できます。しかし量指定子の探索順序・キャプチャグループ・Unicodeフラグの仕組みを曖昧にしたまま書くと、抽出漏れや深刻なパフォーマンス障害を招きます。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">1. 最長一致（Greedy）vs 最短一致（Lazy）と否定文字クラス</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        標準の量指定子（<code>*</code>、<code>+</code>、<code>{'{m,n}'}</code>）はデフォルトで最長一致（Greedy）として動作し、可能な限り長い範囲を一致させた後、後続が失敗したときだけ1文字ずつ後退します。後ろに<code>?</code>を付ける最短一致（<code>*?</code>、<code>+?</code>）もありますが、引用符や区切り文字の内側を抽出する際は<code>&quot;([^&quot;]*)&quot;</code>のような否定文字クラスを使う方が閉じ記号を誤って跨がず高速で安全です。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2. 実行可能なコード例：名前付きキャプチャとmatchAllログ解析</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        現代のECMA-262正規表現は、名前付きキャプチャグループ（<code>(?&lt;name&gt;...)</code>）、後読み（<code>(?&lt;=...)</code>）、Unicodeプロパティエスケープ（<code>\p{'{L}'}</code>）を標準サポートしています。以下のコードをブラウザのDevToolsコンソールやNode.jsで実行すると、サーバーログを構造化オブジェクト配列として即座に抽出できます：
      </p>
      <pre className={CODE_CLASS}>
        <code>
          {[
            'const logLines = [',
            '  "2026-12-12T08:14:22Z level=ERROR service=auth latency=142ms",',
            '  "2026-12-12T08:14:25Z level=INFO service=billing latency=18ms"',
            '].join("\\n");',
            '',
            'const logPattern =',
            '  /^(?<ts>\\d{4}-\\d{2}-\\d{2}T[\\d:]+Z)\\s+level=(?<level>INFO|WARN|ERROR)\\s+service=(?<service>[a-z0-9-]+)\\s+latency=(?<ms>\\d+)ms$/gm;',
            '',
            'const parsed = [...logLines.matchAll(logPattern)].map((m) => ({',
            '  ...m.groups,',
            '  ms: Number(m.groups?.ms),',
            '}));',
            '',
            'console.log(parsed);',
            '// 実行結果 -> [{ ts: "2026-12-12T08:14:22Z", level: "ERROR", service: "auth", ms: 142 }, ...]',
          ].join('\n')}
        </code>
      </pre>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">3. Unicodeセット（vフラグ）と事前検証</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        ES2024で導入された<code>v</code>（<code>unicodeSets</code>）フラグを利用すると、文字クラスの積集合・差集合演算や複数コードポイントの絵文字プロパティもサロゲートペア崩れなく扱えます。本番適用前にはローカル完結で動作する{' '}
        <a href="/ja/regex-tester/" className={LINK_CLASS}>
          正規表現テスター
        </a>
        で境界ケースを確認し、{' '}
        <a href="/ja/text-analyzer/" className={LINK_CLASS}>
          テキスト解析ツール
        </a>
        でコーパス統計もあわせて検証しましょう。
      </p>

      <div className={CALLOUT_CLASS}>
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">正規表現を使うべきでない場面</h3>
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          HTML、ネストしたJSON、SQLのような再帰的入れ子構造を持つ文法は正規表現では正確に解析できません。構文木には専用パーサーを用い、正規表現は字句トークン・構造化ログ行・長さ上限付きの入力検証に限定しましょう。
        </p>
      </div>
    </div>
  ),

  'secure-password-generation': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        パスワードの強度は「大文字1つ・記号1つ」といった形式ルールではなく、2つの定量的条件によって決まります。1つは暗号論的擬似乱数生成器（CSPRNG）による予測不可能な一様分布、もう1つはオフラインGPU総当たり攻撃を無力化する十分なエントロピービット数です。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">1. Math.random()がセキュリティ用途で危険な理由</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        JavaScript標準の<code>Math.random()</code>はアニメーションや数値計算の高速性を優先した非暗号論的PRNG（V8ではxorshift128+）です。内部状態が決定論的に更新されるため、複数の出力値から以降の生成文字列を推測される恐れがあります。W3C Web Crypto仕様に従い、秘密情報の生成にはOSカーネルのエントロピープールを直接参照する<code>crypto.getRandomValues()</code>を必ず使用してください。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2. 実行可能なコード例：棄却サンプリングで剰余バイアスを排除</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        <code>crypto.getRandomValues()</code>を用いても、単純に<code>byte % charset.length</code>で文字を選ぶと256が文字種数で割り切れない場合に特定の文字が出やすくなる剰余バイアス（Modulo Bias）が生じます。以下の実装は棄却サンプリングにより完全に一様な分布を保証し、エントロピービット数も算出します：
      </p>
      <pre className={CODE_CLASS}>
        <code>
          {[
            'function generateSecurePassword(length = 20): { password: string; entropyBits: number } {',
            '  const charset = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*-_=+";',
            '  const maxUnbiased = Math.floor(256 / charset.length) * charset.length;',
            '  const result: string[] = [];',
            '  const buf = new Uint8Array(64);',
            '',
            '  while (result.length < length) {',
            '    crypto.getRandomValues(buf);',
            '    for (const byte of buf) {',
            '      if (byte < maxUnbiased) {',
            '        result.push(charset[byte % charset.length]);',
            '        if (result.length === length) break;',
            '      }',
            '    }',
            '  }',
            '  const entropyBits = Number((length * Math.log2(charset.length)).toFixed(1));',
            '  return { password: result.join(""), entropyBits };',
            '}',
            '',
            'console.log(generateSecurePassword(20));',
            '// 出力例 -> { password: "K9$pM2xW-7vQr8!nL4zB", entropyBits: 123.4 }',
          ].join('\n')}
        </code>
      </pre>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">3. NIST SP 800-63B指針と記憶しやすいパスフレーズ</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        NIST SP 800-63Bでは、無意味な定期変更の強制よりも十分な長さ（サービスアカウントやマスターキーには15文字以上推奨）と漏洩済みリスト照合を重視しています。人間が記憶するマスターパスフレーズには、7,776語のDiceware辞書から無作為に6語を選んで約77.5ビットのエントロピーを得る手法が実用的です。端末内完結の生成は{' '}
        <a href="/ja/password-generator/" className={LINK_CLASS}>
          パスワード生成ツール
        </a>
        、SHA-256ダイジェスト検証は{' '}
        <a href="/ja/hash-generator/" className={LINK_CLASS}>
          ハッシュ生成ツール
        </a>
        をご利用ください。
      </p>
    </div>
  ),

  'jwt-security-principles': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        JSON Web Token（RFC 7519）はステートレスなREST APIやマイクロサービス認証の標準基盤です。しかしエンコードと暗号化の混同やヘッダー検証の不備は、権限昇格や認証バイパスへ直結するため、RFC 8725に基づく厳格な検証設計が求められます。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">1. JWS署名は「完全性」の保証であり「機密性」ではない</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        一般的なJWT（JWS）はドット区切りの<code>header.payload.signature</code>からなるBase64URL文字列です。HeaderとPayloadは暗号化されておらず、トークンを入手した<strong>誰でも即座にデコードして読める平文エンコード</strong>です。機密化が必要な場合はJWE（RFC 7516）を使用し、通常のJWT Payloadにはパスワードやマイナンバー、内部APIシークレットを含めてはなりません。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2. 実行可能なコード例：Web Cryptoによる厳格なHS256検証</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        受信トークンの<code>header.alg</code>を鵜呑みにして検証分岐を決めると、<code>alg: &quot;none&quot;</code>攻撃やRS256公開鍵をHS256共通鍵として検証させる鍵混同攻撃を許してしまいます。サーバー側で許可アルゴリズムを固定し、<code>iss</code>・<code>aud</code>・<code>exp</code>クレームを検証してください：
      </p>
      <pre className={CODE_CLASS}>
        <code>
          {[
            'const b64uToBytes = (str: string) => {',
            '  const pad = "=".repeat((4 - (str.length % 4)) % 4);',
            '  const bin = atob(str.replace(/-/g, "+").replace(/_/g, "/") + pad);',
            '  return Uint8Array.from(bin, (c) => c.charCodeAt(0));',
            '};',
            '',
            'async function verifyHs256Jwt(token: string, secret: string) {',
            '  const parts = token.split(".");',
            '  if (parts.length !== 3) throw new Error("不正なJWT形式");',
            '  const [hB64, pB64, sB64] = parts;',
            '  const header = JSON.parse(new TextDecoder().decode(b64uToBytes(hB64)));',
            '  if (header.alg !== "HS256") throw new Error(`拒否されたalg: ${header.alg}`);',
            '',
            '  const key = await crypto.subtle.importKey(',
            '    "raw", new TextEncoder().encode(secret),',
            '    { name: "HMAC", hash: "SHA-256" }, false, ["verify"]',
            '  );',
            '  const valid = await crypto.subtle.verify(',
            '    "HMAC", key, b64uToBytes(sB64), new TextEncoder().encode(`${hB64}.${pB64}`)',
            '  );',
            '  if (!valid) throw new Error("署名検証に失敗しました");',
            '  const claims = JSON.parse(new TextDecoder().decode(b64uToBytes(pB64)));',
            '  if (claims.exp && claims.exp < Math.floor(Date.now() / 1000)) {',
            '    throw new Error("トークンの有効期限切れ");',
            '  }',
            '  return claims;',
            '}',
          ].join('\n')}
        </code>
      </pre>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">3. RFC 8725チェックリストと安全なローカル解析</h2>
      <ul className="list-disc pl-6 space-y-2 text-slate-700 dark:text-slate-300 mb-4">
        <li><strong>非対称署名とJWKSローテーション：</strong>マイクロサービス環境では検証側が秘密鍵を持たずに済むEdDSA（Ed25519）またはES256/RS256＋JWKSを採用しましょう。</li>
        <li><strong>短期Access TokenとHttpOnly Cookie：</strong>Access Tokenの有効期限は5〜15分に抑え、Refresh Tokenは<code>HttpOnly</code>・<code>Secure</code>・<code>SameSite=Lax</code>属性付きCookieで保護します。</li>
        <li><strong>外部送信なしのローカル検査：</strong>本番トークンを外部サービスへ送信せず、ブラウザ内のみで解析できる{' '}
          <a href="/ja/jwt-decoder/" className={LINK_CLASS}>
            JWTデコーダー
          </a>
          や{' '}
          <a href="/ja/base64-converter/" className={LINK_CLASS}>
            Base64変換ツール
          </a>
          でクレームを確認してください。
        </li>
      </ul>
    </div>
  ),

  'understanding-base64': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        Base64（IETF RFC 4648）は、任意の8ビットバイナリデータを64種類の印字可能なASCII文字へ変換し、MIMEメール・JSONペイロード・Data URI・JWTなどのテキスト専用経路を破損なく通過させる標準エンコード方式です。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">1. 24ビット分割とパディング（=）の仕組み</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        Base64の1文字はちょうど<code>6ビット</code>（値0〜63）を表現します。エンコーダーは入力バイト列3バイト（24ビット）を6ビットずつ4ブロックに分け、<code>A–Z</code>・<code>a–z</code>・<code>0–9</code>・<code>+</code>・<code>/</code>の文字テーブルへ対応付けます。3バイトが4文字になるためデータ量は約33.3%増加し、入力長が3の倍数でない場合は末尾の不足ビットを0で埋め、1〜2個の<code>=</code>パディングを付与して元のバイト境界を判別できるようにします。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2. 実行可能なコード例：日本語・絵文字対応のUTF-8 Base64URL</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        ブラウザ標準の<code>btoa(&quot;日本語&quot;)</code>はLatin-1範囲外の文字で<code>InvalidCharacterError</code>を送出します。さらに標準Base64の<code>+</code>・<code>/</code>・<code>=</code>はURLクエリで特別な意味を持つため、最初に<code>TextEncoder</code>でUTF-8バイト列へ変換してからRFC 4648 §5の<strong>Base64URL</strong>形式へ整えるのが安全です：
      </p>
      <pre className={CODE_CLASS}>
        <code>
          {[
            'function encodeBase64Url(text: string): string {',
            '  const bytes = new TextEncoder().encode(text);',
            '  let binary = "";',
            '  for (const b of bytes) binary += String.fromCharCode(b);',
            '  return btoa(binary).replace(/\\+/g, "-").replace(/\\//g, "_").replace(/=+$/, "");',
            '}',
            '',
            'function decodeBase64Url(b64u: string): string {',
            '  const pad = "=".repeat((4 - (b64u.length % 4)) % 4);',
            '  const binary = atob(b64u.replace(/-/g, "+").replace(/_/g, "/") + pad);',
            '  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));',
            '  return new TextDecoder().decode(bytes);',
            '}',
            '',
            'const encoded = encodeBase64Url("DevToolz UTF-8: 서울 · 東京 🚀");',
            'console.log(encoded);',
            'console.log(decodeBase64Url(encoded));',
            '// 実行結果 -> DevToolz UTF-8: 서울 · 東京 🚀',
          ].join('\n')}
        </code>
      </pre>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">3. エンコードは暗号化ではない</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        Base64には秘密鍵が存在しないため、誰でもミリ秒未満で元のデータへ戻せます。機密情報を保護するには、必ずAES-GCMなどの認証付き暗号化を施してから転送用フォーマットとしてBase64を適用してください。UTF-8対応の変換確認は{' '}
        <a href="/ja/base64-converter/" className={LINK_CLASS}>
          Base64変換ツール
        </a>
        、パーセントエンコーディングとの比較は{' '}
        <a href="/ja/url-encoder/" className={LINK_CLASS}>
          URLエンコーダー
        </a>
        で試せます。
      </p>
    </div>
  ),

  'webassembly-and-local-processing': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        Webブラウザは単なる文書ビューアから、ネイティブ並みの計算能力を備えたローカル実行プラットフォームへと進化しました。WebAssembly（Wasm）、Web Worker、OffscreenCanvas、Web Crypto APIを組み合わせることで、画像圧縮・大容量差分比較・暗号ハッシュ計算をサーバー送信ゼロで完結できます。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">1. クライアントローカル実行が機密性と速度を両立する理由</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        社外秘のソースコードや本番環境のJSONダンプ、公開前の製品画像を外部のクラウドツールへ送信すると、通信遅延に加えてサーバーログ残留や情報漏洩のコンプライアンスリスクが生じます。端末内処理は<strong>データ送信ゼロ</strong>のプライバシー保護、アップロード待ちなしの即時レスポンス、利用者増加に伴うバックエンド計算コストの抑制を同時に達成します。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2. 実行可能なコード例：ゼロコピー転送とWeb Crypto SHA-256</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        数MB以上のペイロードを処理してもUIスレッドを60fpsに保つには、<code>Transferable ArrayBuffer</code>でコピーなしにWeb Workerへ所有権を移譲し、暗号ハッシュ計算はネイティブC++実装で高速化される<code>crypto.subtle.digest</code>に委ねるのが定石です：
      </p>
      <pre className={CODE_CLASS}>
        <code>
          {[
            'async function sha256Hex(buffer: ArrayBuffer): Promise<string> {',
            '  const hashBuffer = await crypto.subtle.digest("SHA-256", buffer);',
            '  return Array.from(new Uint8Array(hashBuffer))',
            '    .map((b) => b.toString(16).padStart(2, "0"))',
            '    .join("");',
            '}',
            '',
            '// Transferableを指定するとメモリコピーなしでワーカースレッドへ所有権が移ります：',
            '// worker.postMessage({ bytes }, [bytes.buffer]);',
            '',
            'const sample = new TextEncoder().encode("local-first-privacy").buffer;',
            'sha256Hex(sample).then((hex) => console.log("SHA-256:", hex));',
            '// 実行結果 -> SHA-256: e309... (ネットワーク送信なしでローカルRAM上にて完了)',
          ].join('\n')}
        </code>
      </pre>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">3. Wasmと標準Web APIの適切な使い分け</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        SQLiteエンジンや特殊コーデック、ASTパーサーのようにブラウザ標準APIに存在しない処理ではRust/C++コンパイルのWebAssemblyが真価を発揮します。一方、ハッシュ計算や画像リサイズなど標準のWeb Crypto・Canvas APIで十分な領域ではネイティブAPIを優先することでダウンロードサイズを抑えられます。実際のローカル処理は{' '}
        <a href="/ja/image-compressor/" className={LINK_CLASS}>
          画像圧縮ツール
        </a>
        や{' '}
        <a href="/ja/hash-generator/" className={LINK_CLASS}>
          ハッシュ生成ツール
        </a>
        で体験できます。
      </p>
    </div>
  ),

  'json-parsing-strategies': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        JSON（RFC 8259）はWeb API・監視ログ・LLM構造化出力の標準フォーマットです。しかし数MBに及ぶストリームやIEEE-754の精度を超える64ビットID、LLM出力に含まれる末尾カンマ、プロトタイプ汚染キーの前では、単純な<code>JSON.parse()</code>だけでは堅牢性を保てません。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">1. 実務JSONパースに潜む3つの落とし穴</h2>
      <ul className="list-disc pl-6 space-y-2 text-slate-700 dark:text-slate-300 mb-4">
        <li><strong>メインスレッドの停止：</strong>25MBのJSONログをUIスレッドで同期パースすると、スクロールや入力イベントが数秒間ブロックされます。</li>
        <li><strong>大きな整数の精度欠損：</strong><code>Number.MAX_SAFE_INTEGER</code>（<code>9007199254740991</code>）を超えるSnowflake IDなどはJavaScript数値として読んだ瞬間に下位桁が丸められます。</li>
        <li><strong>プロトタイプ汚染（Prototype Pollution）：</strong>外部JSONの<code>__proto__</code>や<code>constructor</code>キーを検証せずマージ処理へ渡すと、オブジェクトプロトタイプが改ざんされる恐れがあります。</li>
      </ul>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2. 実行可能なコード例：安全なReviverとNDJSONストリーム解析</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        大規模フィードは巨大な単一配列ではなく改行区切りJSON（NDJSON）で配信し、<code>ReadableStream</code>から1行ずつ逐次パースしつつ<code>reviver</code>関数で危険なキーを除外する実装が堅牢です：
      </p>
      <pre className={CODE_CLASS}>
        <code>
          {[
            'function safeParseJson<T = unknown>(raw: string): T {',
            '  return JSON.parse(raw, (key, value) => {',
            '    if (key === "__proto__" || key === "constructor") return undefined;',
            '    return value;',
            '  }) as T;',
            '}',
            '',
            'async function* readNdjsonStream(stream: ReadableStream<Uint8Array>) {',
            '  const reader = stream.pipeThrough(new TextDecoderStream()).getReader();',
            '  let buffer = "";',
            '  while (true) {',
            '    const { value, done } = await reader.read();',
            '    if (done) break;',
            '    buffer += value;',
            '    const lines = buffer.split("\\n");',
            '    buffer = lines.pop() ?? "";',
            '    for (const line of lines) {',
            '      if (line.trim()) yield safeParseJson(line);',
            '    }',
            '  }',
            '  if (buffer.trim()) yield safeParseJson(buffer);',
            '}',
          ].join('\n')}
        </code>
      </pre>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">3. 破損JSONの正規化とJSON Schema検証</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        ログ出力やAI生成テキストから抽出したシングルクォート・末尾カンマ付きの文字列は、厳格なRFC 8259形式へ正規化した上でJSON Schema 2020-12により必須プロパティと型制約を検査しましょう。構文の整形・デバッグは{' '}
        <a href="/ja/json-formatter/" className={LINK_CLASS}>
          JSONフォーマッター
        </a>
        、スキーマ定義の作成は{' '}
        <a href="/ja/json-schema-generator/" className={LINK_CLASS}>
          JSONスキーマ生成ツール
        </a>
        で行えます。
      </p>
    </div>
  ),
};
