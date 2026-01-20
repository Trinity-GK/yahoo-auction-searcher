# Yahoo Auction Searcher

A desktop application built with Nuxt 4 and Electron for searching Yahoo! Auctions Japan (ヤフオク) listings.

## Features

- **Search Yahoo! Auctions Japan** - Search millions of auction listings directly
- **Advanced Filtering** - Filter by price range, buy now price, item condition, and more
- **Multiple Sort Options** - Sort by relevance, price (high/low), ending time, newest, or bid count
- **Flexible Display** - Choose between list view or grid layouts (3-10 columns)
- **Bilingual Interface** - Full support for English and Japanese (英語・日本語対応)
- **URL State Persistence** - Search parameters are saved in the URL for easy sharing and bookmarking
- **Desktop App** - Runs as a standalone Electron application
- **Modern UI** - Built with Nuxt UI components and Tailwind CSS

## Tech Stack

- **Frontend**: Vue 3, Nuxt 4, Nuxt UI
- **Desktop**: Electron
- **Internationalization**: @nuxtjs/i18n
- **Styling**: Tailwind CSS

## Setup

Install dependencies:

```bash
npm install
```

## Development

### Web Development (Nuxt only)

Start the Nuxt development server:

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Electron Development

To run the app in Electron:

1. First, start the Nuxt dev server in one terminal:
```bash
npm run dev
```

2. Then, in another terminal, start Electron:
```bash
npm run electron:dev
```

## Production Build

Build the application for production:

```bash
npm run build
```

Build Electron app:

```bash
npm run electron:build
```

## Project Structure

```
├── app/                    # Vue application
│   └── app.vue            # Main application component
├── electron/              # Electron main process
├── i18n/                  # Internationalization
│   └── locales/
│       ├── en.json       # English translations
│       └── ja.json       # Japanese translations
├── server/               # Nuxt server
│   ├── api/             # API endpoints
│   └── utils/           # Server utilities
└── public/              # Static assets
```

## Usage

1. Enter a search query in the search box
2. Optionally configure filters:
   - Sort order (relevance, price, ending time, etc.)
   - Price range (min/max)
   - Buy now price range
   - Item condition (new, used, etc.)
   - Additional options (free shipping, has image, etc.)
3. Click "Search" to find listings
4. Adjust the layout using the dropdown (list or grid view)
5. Click "View Auction" to open items on Yahoo! Auctions Japan

---

# ヤフオク検索アプリ

Nuxt 4とElectronで構築された、ヤフオク（Yahoo!オークション）の商品を検索するためのデスクトップアプリケーションです。

## 機能

- **ヤフオク検索** - 数百万件のオークション出品を直接検索
- **詳細フィルター** - 価格帯、即決価格、商品の状態などでフィルタリング
- **並び替えオプション** - 関連度、価格（高い/安い順）、終了間近、新着、入札数で並び替え
- **柔軟な表示** - リスト表示またはグリッド表示（3〜10列）を選択可能
- **二言語対応** - 英語と日本語の完全サポート
- **URL状態保存** - 検索パラメータがURLに保存され、共有やブックマークが簡単
- **デスクトップアプリ** - スタンドアロンのElectronアプリとして動作
- **モダンUI** - Nuxt UIコンポーネントとTailwind CSSで構築

## 技術スタック

- **フロントエンド**: Vue 3、Nuxt 4、Nuxt UI
- **デスクトップ**: Electron
- **国際化**: @nuxtjs/i18n
- **スタイリング**: Tailwind CSS

## セットアップ

依存関係をインストール:

```bash
npm install
```

## 開発

### Web開発（Nuxtのみ）

Nuxt開発サーバーを起動:

```bash
npm run dev
```

アプリは `http://localhost:3000` で利用可能になります。

### Electron開発

Electronでアプリを実行する場合:

1. 最初に、ターミナルでNuxt開発サーバーを起動:
```bash
npm run dev
```

2. 別のターミナルでElectronを起動:
```bash
npm run electron:dev
```

## 本番ビルド

本番用にアプリケーションをビルド:

```bash
npm run build
```

Electronアプリをビルド:

```bash
npm run electron:build
```

## 使い方

1. 検索ボックスに検索キーワードを入力
2. 必要に応じてフィルターを設定:
   - 並び替え（関連度、価格、終了間近など）
   - 価格帯（最低/最高）
   - 即決価格帯
   - 商品の状態（未使用、中古など）
   - その他のオプション（送料無料、画像ありなど）
3. 「検索」をクリックして商品を検索
4. ドロップダウンでレイアウトを変更（リストまたはグリッド表示）
5. 「オークションを見る」をクリックしてヤフオクの商品ページを開く
