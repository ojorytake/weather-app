# 🌤️ Weather App

React + Viteで構築した天気アプリケーションです。リアルタイムの天気情報を取得・表示できます。

## 機能

- 🌍 現在地の天気情報表示
- 🔍 都市検索による天気情報取得
- 📍 複数地点の天気比較
- 🎨 レスポンシブデザイン
- 🌙 ダークモード対応（予定）

## 技術スタック

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **言語**: JavaScript/JSX
- **スタイリング**: CSS
- **Weather API**: [OpenWeatherMap API](https://openweathermap.org/api)

## セットアップ

### 前提条件

- Node.js 16以上
- npm または yarn

### インストール

```bash
# リポジトリのクローン
git clone https://github.com/ojorytake/weather-app.git
cd weather-app

# 依存関係のインストール
npm install
```

### 開発サーバーの起動

```bash
npm run dev
```

ブラウザで `http://localhost:5173` を開いてください。

### ビルド

```bash
npm run build
```

### プレビュー

```bash
npm run preview
```

## API設定

OpenWeatherMap APIを使用しています。APIキーが必要です：

1. [OpenWeatherMap](https://openweathermap.org/api)でアカウント登録
2. APIキーを取得
3. `.env`ファイルを作成し以下を追加：

```
VITE_WEATHER_API_KEY=your_api_key_here
```

## ファイル構成

```
weather-app/
├── src/
│   ├── components/      # Reactコンポーネント
│   ├── pages/           # ページコンポーネント
│   ├── services/        # API呼び出し処理
│   ├── styles/          # スタイルシート
│   ├── App.jsx
│   └── main.jsx
├── public/              # 静的ファイル
├── index.html
├── package.json
└── vite.config.js
```

## 使い方

1. アプリを起動
2. 現在地の許可を与える（または都市名を検索）
3. 天気情報が表示されます
4. 他の都市を検索して比較

## ライセンス

このプロジェクトはMITライセンスの下で公開されています。

## サポート

質問や問題がある場合は、[Issues](https://github.com/ojorytake/weather-app/issues)をお願いします。
