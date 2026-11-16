import React from 'react';

export const blogArticlesJa: Record<string, React.ReactNode> = {
  'why-typescript-interfaces-matter': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        最新のWebアプリケーションを構築する際、データ構造の完全性と予測可能性は非常に重要です。TypeScriptのインターフェースは、オブジェクトが期待される形に一致していることをコンパイル時に構造的に保証します。これにより、実行時の「undefined」エラーに悩まされるデバッグ作業から、エディタ上での即時フィードバックへと開発体験が根本的に変わります。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">'any'と暗黙的な型推論の危険性</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        TypeScript導入以前のJavaScript開発では、データの整合性を保つためにドキュメントと実行時チェックに大きく依存していました。REST APIやデータベースクエリからJSONペイロードを取得する際、実行するまでその構造は事実上のブラックボックスです。型検査を回避する<code>any</code>を乱用すると、フィールド名の変更や型不一致が見逃され、本番環境での致命的なクラッシュにつながります。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">契約駆動開発（Contract-Driven Development）</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        TypeScriptインターフェースは、バックエンドAPIとフロントエンドUIを結ぶ明確な契約として機能します。JSONから型定義を自動生成するツールを活用すれば、APIレスポンスのスキーマ変更があった際もコンパイラが影響箇所を即座に検出してくれます。<code>extends</code>による型の継承と組み合わせることで、大規模コードベースでも一貫したドメインモデルを維持できます。
      </p>
    </div>
  ),
  'regex-mastery-for-developers': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        正規表現（Regex）は、ログ解析、入力バリデーション、複雑な文字列置換において不可欠なパターンマッチング手法です。難解に見えるバックスラッシュや量指定子の仕組みを正しく理解すれば、数十行のループ処理をわずか1行の宣言的なパターンで置き換えられます。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">量指定子と名前付きキャプチャグループ</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        <code>*</code>や<code>+</code>はデフォルトで最長一致（Greedy）で動作するため、HTMLタグや引用符の間を抽出する場合は<code>.*?</code>のような最短一致（Lazy）や否定文字クラス<code>[^"]+</code>を使い分ける必要があります。また、<code>(?&lt;year&gt;\d&#123;4&#125;)</code>のような名前付きキャプチャグループを使うと、配列インデックスに頼らず可読性の高いデータ抽出が可能になります。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">破滅的バックトラッキングの回避</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        <code>(a+)+$</code>のように量指定子がネストしたパターンは、一致しない入力に対して指数関数的な探索を引き起こし、CPUを占有してアプリを停止させる（ReDoS）原因となります。実務投入前には必ず異常系文字列でテストし、計算量が線形に収まるか確認しましょう。
      </p>
    </div>
  ),
  'secure-password-generation': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        自動化されたクレデンシャルスタッフィング攻撃が急増する現代において、人間が思いつきやすいパスワードや推測可能な乱数生成に頼ることは大きなセキュリティリスクとなります。安全な認証情報には十分な桁数と暗号論的擬似乱数生成器（CSPRNG）が不可欠です。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">Math.random()がセキュリティ用途に使えない理由</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        JavaScript標準の<code>Math.random()</code>は統計や描画向けの高速な擬似乱数であり、暗号学的な予測不可能性を保証しません。内部状態が推測されると後続の出力値が割り出される恐れがあるため、パスワード、APIシークレット、セッショントークンの生成には使用してはなりません。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">Web Crypto APIとエントロピー設計</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        ブラウザではOSのハードウェアエントロピープールを参照する<code>window.crypto.getRandomValues()</code>を利用することで、真に予測困難な乱数を生成できます。文字種数Nと長さLから計算されるエントロピー<code>L × log2(N)</code>が80〜100ビット以上になるよう長さを確保することが、総当たり攻撃への最も確実な防御策です。
      </p>
    </div>
  ),
  'jwt-security-principles': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        JSON Web Token（JWT）は、REST APIやSPAにおけるステートレス認証の標準技術として広く採用されています。しかし、エンコードと暗号化の違いや署名検証の仕組みを誤解したまま実装すると、深刻な認証バイパスや情報漏洩を招きます。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">JWTの3要素と「非暗号化」の原則</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        JWTはドットで区切られたHeader・Payload・Signatureから構成されますが、HeaderとPayloadは単に<strong>Base64URLエンコードされているだけ</strong>で暗号化されていません。誰でも中身をデコードして読めるため、パスワードや個人情報、秘密鍵などの機密データをPayloadのクレームに含めてはいけません。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">実務における検証チェックリスト</h2>
      <ul className="list-disc pl-6 space-y-2 text-slate-700 dark:text-slate-300 mb-4">
        <li><strong>署名アルゴリズムの固定：</strong><code>alg: "none"</code>攻撃やRS256からHS256へのダウングレードを防ぐため、サーバー側で検証アルゴリズムを厳格に限定します。</li>
        <li><strong>有効期限（exp）の短縮：</strong>Access Tokenの寿命を短く設定し、HttpOnly・Secure属性付きCookieのRefresh Tokenで更新する構成が推奨されます。</li>
        <li><strong>ブラウザ完結でのデバッグ：</strong>本番環境のJWTを外部サーバーへ送信するツールではなく、ローカルのみで解析できるデコーダーを使用することが安全管理の基本です。</li>
      </ul>
    </div>
  ),
  'understanding-base64': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        Base64は、画像や証明書などのバイナリデータを、JSONやメール（MIME）、HTMLのData URIといったテキスト専用プロトコル上で文字化けやデータ欠損なく安全に転送するためのエンコード方式です。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">6ビット変換とパディング（=）の仕組み</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        Base64は元のバイナリ3バイト（24ビット）を6ビットずつの4ブロックに分割し、各値（0〜63）を<code>A–Z</code>、<code>a–z</code>、<code>0–9</code>、<code>+</code>、<code>/</code>の64文字に対応付けます。データ長が3の倍数でない場合は末尾を<code>=</code>で埋め、全体のデータサイズは元より約33%増加します。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">Base64URLと暗号化との決定的な違い</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        標準Base64に含まれる<code>+</code>や<code>/</code>はURLのクエリやパスで特別な意味を持つため、JWTやOAuth 2.0では<code>-</code>と<code>_</code>に置き換えてパディングを省いた<strong>Base64URL</strong>が使われます。また、Base64は秘密鍵を持たない可逆変換であるため、機密性を確保するにはAESなどで暗号化した上でエンコードする必要があります。
      </p>
    </div>
  ),
  'webassembly-and-local-processing': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        かつてWebブラウザはサーバーから受け取ったHTMLを表示するだけの軽量ビューアでした。しかしWebAssembly（Wasm）やWeb Worker、Web Crypto API、Canvas APIの成熟により、大容量データの解析や画像最適化を外部サーバーへ送信せず端末内で完結できる時代へと進化しています。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">クライアントサイド完結アーキテクチャの利点</h2>
      <ul className="list-disc pl-6 space-y-2 text-slate-700 dark:text-slate-300 mb-4">
        <li><strong>ゼロデータ送信による機密保持：</strong>社外秘のソースコードやAPIレスポンス、JWTトークンがネットワークに流れず、サーバーログに残るリスクもありません。</li>
        <li><strong>通信待ちのない即時レスポンス：</strong>アップロードやサーバーキューの待機時間がないため、ローカルメモリ上で瞬時に処理結果を確認できます。</li>
        <li><strong>サーバー計算コストの削減：</strong>ユーザー自身の端末リソースを活用するため、アクセス増加に伴うバックエンド負荷を最小化できます。</li>
      </ul>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">標準Web APIによる安全な実装</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        重いJSON整形はWeb WorkerでUIスレッドから分離し、画像圧縮はHTML5 Canvas APIでローカル描画し、ハッシュ計算には<code>crypto.subtle.digest</code>を用いることで、プライバシーとネイティブ並みの処理速度を両立できます。
      </p>
    </div>
  ),
  'json-parsing-strategies': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        JSONはWeb APIや設定ファイルの標準形式ですが、数MB規模の巨大なペイロードやLLMが出力した構文エラーを含むJSON文字列を扱う場合、単純な<code>JSON.parse()</code>だけではUIのフリーズや例外エラーに対処しきれません。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">壊れたJSONの自動修復とスキーマ検証</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        ログから抜粋したJSONやAI生成出力には、末尾の余分なカンマ（Trailing Comma）やシングルクォート、閉じ括弧の欠落がよく混入します。開発時のデバッグでは自動修復パーサーで構造を復元した上で、JSON Schemaによって必須プロパティや型制約を検証するワークフローが有効です。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">Web Workerによるメインスレッド保護</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        巨大なJSONツリーのパースとインデント整形をメインスレッドで同期実行すると、スクロールや入力操作がブロックされます。処理をバックグラウンドのWeb Workerへオフロードし、折りたたみ可能なツリー表示を採用することで快適な操作感を維持できます。
      </p>
    </div>
  ),
  'prompt-engineering-best-practices': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        実務システムにLLMを組み込む際は、単発のチャット質問ではなく、厳格なJSON出力とプロンプトインジェクション対策を備えた決定論的なプロンプト設計が求められます。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">XMLタグによる指示と入力の境界分離</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        システム指示とユーザー入力を同じプレーンテキストに並べると、悪意ある入力によって指示が上書きされるリスクが高まります。<code>&lt;instructions&gt;</code>や<code>&lt;user_data&gt;</code>のようにXMLタグでコンテキストを明確に区切ることで、モデルの指示遵守率と安全性が大きく向上します。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">Few-Shot例示とStructured Outputs</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        複雑な分類や変換ルールは長文で説明するよりも、2〜3個の正確な入出力例（Few-Shot）を示す方がトークン効率も精度も向上します。さらにOpenAIやGeminiのStructured Output仕様に合わせて<code>additionalProperties: false</code>を含むJSON Schemaを指定すれば、後続処理でのパースエラーを確実に防げます。
      </p>
    </div>
  ),
  'uuid-version-differences': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        分散システムで中央採番サーバーを使わずに一意なIDを生成する際、UUID（Universally Unique Identifier）が広く用いられます。しかしバージョン1・4・7のどれを選ぶかによって、プライバシー性とデータベースのインデックス性能が大きく変わります。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">UUID v1・v4・v7の技術的違い</h2>
      <ul className="list-disc pl-6 space-y-2 text-slate-700 dark:text-slate-300 mb-4">
        <li><strong>UUID v1：</strong>生成時刻とMACアドレスから生成されるため、端末の特定や時刻推測につながる懸念があります。</li>
        <li><strong>UUID v4：</strong>122ビットの暗号論的乱数で構成され、予測困難性が高いため公開トークンやAPIキーに適しています。</li>
        <li><strong>UUID v7（RFC 9562）：</strong>先頭48ビットにUnixミリ秒タイムスタンプ、残りに乱数を配置し、時系列ソート性と衝突耐性を両立しています。</li>
      </ul>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">B-Treeインデックスの断片化を防ぐ選び方</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        PostgreSQLやMySQLのB-Treeインデックスに完全ランダムなUUID v4を主キーとして連続挿入すると、インデックスページの中間へのランダム書き込みが発生してページ分割（Page Split）が多発します。時系列順のUUID v7を採用することで、末尾への順次追加が可能になり書き込み性能とキャッシュ効率を大幅に改善できます。
      </p>
    </div>
  ),
  'diff-algorithms-explained': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        Gitの差分表示やコードレビューツールは、2つのテキストを比較して「どこが追加され、どこが削除されたか」を最小の変更ステップで特定します。その中核を支えているのがMyers差分アルゴリズムです。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">Myersアルゴリズムと最短編集スクリプト（SES）</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        1986年にEugene Myersが発表したアルゴリズムは、2つの文字列の比較問題を2次元グリッド上の最短経路探索として定式化します。これは最長共通部分列（LCS）を求める問題と表裏一体であり、変更箇所が一部に集中しやすいソースコードや設定ファイルの比較において高速に自然な差分を算出できます。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">行単位・単語単位・文字単位の使い分け</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        プログラムコードやJSONの比較には構造の変化を追いやすい行単位比較が適していますが、長い文章の校正やURL・正規表現の1文字違いを見つける場面では、単語単位や文字単位のハイライトに切り替えることで見落としを防げます。
      </p>
    </div>
  ),
  'optimizing-web-apps': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        Webアプリケーションの快適さと検索評価はCore Web Vitals（LCP・INP・CLS）に直結します。ユーザー操作に即応するUIを保つためには、初期バンドルサイズの抑制と高負荷処理の分離が欠かせません。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">コード分割と不要な再レンダリングの抑制</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        すべてのツールや重いライブラリを初回ロードに含めると表示開始が遅れます。<code>React.lazy</code>によるルート単位の遅延読み込みと、大量要素のメモ化・Web Workerによる非同期計算を組み合わせることで、入力時の応答遅延（INP）を大幅に抑えられます。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">画像最適化とレイアウトシフト（CLS）対策</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        ページ転送量の多くを占める画像は適切な圧縮率（75〜85%）で事前最適化し、要素に明示的な高さ・アスペクト比を設定して読み込み中の画面ガタつき（CLS）を防ぐことが重要です。
      </p>
    </div>
  ),
  'regex-performance-backtracking': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        正規表現サービス拒否（ReDoS）脆弱性は、わずか数十文字の入力によってNode.jsサーバーやブラウザのメインスレッドを数分以上にわたり停止させ得る深刻なパフォーマンス障害です。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">NFAエンジンでバックトラッキングが爆発する原因</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        JavaScriptなどの多くの正規表現エンジンはNFA（非決定性有限オートマトン）を採用しています。<code>^([a-zA-Z0-9]+)+$</code>のように繰り返し量指定子が入れ子になったパターンは、末尾で一致に失敗すると文字数に対して<code>2^n</code>通りの組み合わせを総当たりで再試行するため、急激なCPU負荷を引き起こします。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">安全な正規表現へのリファクタリング</h2>
      <ul className="list-disc pl-6 space-y-2 text-slate-700 dark:text-slate-300 mb-4">
        <li><strong>ネストした量指定子の排除：</strong><code>([a-z]+)+</code>を単一の<code>[a-z]+</code>に統合します。</li>
        <li><strong>曖昧さのない文字クラス：</strong><code>.*</code>の代わりに区切り文字を除外した<code>[^,]*</code>を使い、不要な後戻りをなくします。</li>
        <li><strong>入力文字数の事前制限：</strong>正規表現評価前に入力長のバリデーションを行います。</li>
      </ul>
    </div>
  ),
  'understanding-unix-epoch': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        Unixタイムスタンプは、1970年1月1日00:00:00 UTCからの経過時間を単一の数値で表す標準形式です。タイムゾーンやサマータイムの違いに影響されず時刻を一意に扱えるため、DBログやJWTの有効期限表現に広く採用されています。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">秒（10桁）とミリ秒（13桁）の単位ミスに注意</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        POSIX時間やJWTの<code>exp</code>クレームは<strong>秒（10桁）</strong>単位である一方、JavaScriptの<code>Date.now()</code>は<strong>ミリ秒（13桁）</strong>を返します。両者を混同して変換すると1970年1月や西暦5万年代の不正な日時になるため、API連携時は単位の桁数を必ず確認する必要があります。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">2038年問題と64ビットシステムへの移行</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        符号付き32ビット整数（<code>int32</code>）の上限値<code>2,147,483,647</code>は、UTCで<strong>2038年1月19日03:14:07</strong>に到達します。その1秒後にオーバーフローが発生して1901年へ巻き戻るのを防ぐため、長期の契約期限やタイムスタンプを扱うシステムでは64ビット整数（<code>BIGINT</code>）の採用が必須です。
      </p>
    </div>
  ),
  'the-math-behind-qr-codes': (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <p className="lead text-lg text-slate-700 dark:text-slate-300 md:text-xl md:leading-relaxed mb-6">
        QRコードは一部が汚れたり中央にブランドロゴを重ねたりしても、カメラで瞬時に元のURLやテキストを読み取ることができます。この高い復元力を支えているのが位置検出パターンとリード・ソロモン誤り訂正符号です。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">ファインダーパターンと4段階の誤り訂正レベル</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        三隅に配置された大きな四角形（ファインダーパターン）により、読み取り機は撮影角度や傾きを即座に補正できます。さらにデータ領域には復元率に応じて<strong>L（約7%）、M（約15%）、Q（約25%）、H（約30%）</strong>の誤り訂正レベルが設定でき、屋外掲示やロゴ入りQRではQまたはHレベルの選択が推奨されます。
      </p>

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">ガロア体とリード・ソロモン符号の役割</h2>
      <p className="mb-4 text-slate-700 dark:text-slate-300">
        QRコード内部では元データのビット列に対し、ガロア拡大体<code>GF(2^8)</code>上の多項式演算で算出したパリティ語（ECC）を付加しています。そのため一部のセルが欠損しても、残存するコード語から連立方程式を解くことで欠けたバイト列を数学的に復元できます。
      </p>
    </div>
  ),
};
