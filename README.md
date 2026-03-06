# Simple OCR

画像からテキストを抽出・読み取るシンプルなOCR (Optical Character Recognition) Webアプリケーションです。
フロントエンドはReact+Vite、バックエンドはFastAPIを採用し、OpenAIのGPT-4oモデル(LangChain経由)を用いて高精度に文字起こしを行います。

## 特徴
- 📸 **画像アップロードによるテキスト抽出** (PNG, JPEG, WEBP, GIFフォーマットに対応)
- 🤖 **OpenAI (GPT-4o)** を活用した高精度な日本語・多言語のテキスト読み取り
- ⚡ **最新の技術スタック**: React 19 + Vite (Frontend) / FastAPI + LangChain (Backend)

## 技術スタック

### フロントエンド (`/frontend`)
- React 19
- TypeScript
- Vite
- Axios
- ESLint

### バックエンド (`/backend`)
- Python (FastAPI, Uvicorn)
- LangChain (`langchain`, `langchain-openai`)
- Pydantic Settings
- python-multipart, python-dotenv

---

## 開発環境のセットアップ

### 前提条件
- Node.js (v18以上推奨)
- Python 3.9以上推奨
- OpenAI API Key

### バックエンドの起動

1. バックエンドディレクトリに移動します。
   ```bash
   cd backend
   ```
2. Python仮想環境を作成し、アクティベートします。
   ```bash
   python -m venv venv
   # Windowsの場合
   venv\Scripts\activate
   # macOS/Linuxの場合
   source venv/bin/activate
   ```
3. 依存ライブラリをインストールします。
   ```bash
   pip install -r requirements.txt
   ```
4. 環境変数を設定します。`.env.example`をコピーして`.env`を作成し、OpenAI APIキー等を設定してください。
   ```bash
   cp .env.example .env
   ```
   `.env` ファイルの内容例:
   ```env
   OPENAI_API_KEY=sk-proj-your-api-key-here
   OPENAI_MODEL_NAME=gpt-4o
   ```
5. サーバーを起動します。
   ```bash
   uvicorn main:app --reload --port 8000
   ```
   バックエンドは `http://localhost:8000` で起動します。

### フロントエンドの起動

1. フロントエンドディレクトリに移動します。
   ```bash
   cd frontend
   ```
2. パッケージをインストールします。
   ```bash
   npm install
   ```
3. 開発サーバーを起動します。
   ```bash
   npm run dev
   ```
   アプリケーションは `http://localhost:3000` で実行されます。(Viteの設定によりPort 3000に固定、APIリクエストは `/api` 以下へのアクセスが自動でProxy経由により `localhost:8000` へ転送されます。)

---

## API仕様

### `GET /api/health`
ヘルスチェックエンドポイント。バックエンドが稼働しているかを確認します。

**レスポンス**:
```json
{
  "status": "ok"
}
```

### `POST /api/extract-text`
画像ファイルを送信し、画像内のテキストを抽出します。

- **Content-Type**: `multipart/form-data`
- **Body**:
  - `file`: 画像ファイルオブジェクト (最大サイズ: 20MB)
  ※ サポート形式: `image/png`, `image/jpeg`, `image/webp`, `image/gif`

**成功時レスポンス**:
```json
{
  "extracted_text": "抽出されたテキスト内容",
  "filename": "upload-image.png"
}
```

**エラー時レスポンス (400 Bad Request)**:
- サポートされていないファイル形式の場合
- ファイルサイズが20MBを超過している場合

---

## プロジェクト構成

```text
.
├── backend/
│   ├── .env.example       # 環境変数のサンプル
│   ├── config.py          # 環境設定(Pydantic Settings)
│   ├── main.py            # FastAPIメインアプリケーション
│   ├── requirements.txt   # Python依存パッケージ
│   └── services/          # ビジネスロジック処理
│       └── ocr_service.py # LangChain/OpenAIでのOCR実行
└── frontend/
    ├── eslint.config.js
    ├── index.html
    ├── package.json
    ├── src/               # Reactコンポーネント等
    ├── tsconfig.*.json
    └── vite.config.ts     # Viteビルド＆開発サーバー設定
```
