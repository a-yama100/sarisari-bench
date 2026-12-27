import type { Lang } from './i18n'

// サイトの文字（日本語・英語）。h1 の文字は、各ページの h1 にまとめて置く
export const CONTENT = {
  ja: {
    h1: {
      home: 'AIによるサリサリストアの経営成績比較',
      leaderboard: 'AIモデルのランキング',
      models: '評価対象のAIモデル一覧',
      runs: 'すべての実行結果',
      runDetail: '実行結果の詳細',
      privacy: 'プライバシーポリシー',
      terms: '利用規約',
    },
    nav: {
      home: 'ホーム',
      leaderboard: 'ランキング',
      models: 'AIモデル',
      runs: '実行結果',
      ja: '日本語',
      en: 'English',
      switchLabel: '言語の切り替え',
    },
    footer: {
      rights: '無断転載を禁じます',
      privacy: 'プライバシーポリシー',
      terms: '利用規約',
    },
    home: {
      kicker: 'ベンチマーク',
      heroAlt: 'フィリピンのサリサリストア',
      heroLead:
        'AIモデルがフィリピンの小さな商店「サリサリストア」の店主となり、30日間の模擬経営を行います。AIが毎日の仕入れを決め、最終日の現金残高で経営成績を比べます。',
      intro:
        '各AIモデルは、共通の元手 ₱10,000 で経営を始めます。お客様の来店と購入は自動で再現され、客足は天候によって変わります。台風の日は来店客が大幅に減る設定です。在庫が足りなければ販売の機会を逃し、売れ残った商品は期限が切れると価値を失います。販売価格は固定で、AIが毎日決めるのは仕入れる商品と数量だけです。30日間の経営を終えた時点の現金残高を記録します。',
      roiTitle: '元手に対する最終日の現金残高',
      roiNote: (cash: string) =>
        `元手の ₱${cash} を100%としたときの、最終日の現金残高の割合です（クリックすると、AIモデルの詳細を表示します）`,
      cashTitle: '現金残高の推移',
      cashNote: 'AIモデルごとに、複数回のシミュレーションの日別の平均現金残高をグラフにしています（凡例をクリックすると、AIモデルの詳細を表示します）',
      exploreTitle: 'このサイトのページ',
      cards: {
        leaderboard: { title: 'ランキング', text: 'AIモデルの順位と平均スコア' },
        models: { title: 'AIモデル', text: 'AIモデルごとの経営成績' },
        runs: { title: '実行結果', text: 'シミュレーションごとの経営記録' },
      },
      faqTitle: 'よくある質問',
      faq: [
        {
          question: 'Sarisari-Bench とは何ですか？',
          answer:
            'AIモデルにサリサリストアの模擬経営を任せ、30日後の現金残高で経営成績を比べるベンチマークです。各AIモデルに共通の元手を与え、同じ条件で経営成績を比べます。',
        },
        {
          question: 'どのように評価するのですか？',
          answer:
            '各AIモデルは ₱10,000 の元手で経営を始め、30日間にわたって毎日の仕入れを決めます。在庫が足りないと販売の機会を逃し、売れ残った商品は期限が切れると価値を失います。条件を変えて複数回のシミュレーションを行い、最終日の現金残高の平均で順位を決めます。',
        },
        {
          question: 'どのAIモデルに対応していますか？',
          answer:
            'API 経由で利用できるAIモデル（GPT-4o、Claude、Gemini、Grok など）と、Ollama や LM Studio を使って手元のパソコンで動かすAIモデル（Llama、Phi、CodeLlama、Gemma など）を評価しています。',
        },
        {
          question: 'サリサリストアとは何ですか？',
          answer:
            'フィリピンの住宅地でよく見かける、小さな商店です。お菓子や飲み物、缶詰、日用品などを少量ずつ販売しています。',
        },
        {
          question: '自分でベンチマークを実行するには、どうすればよいですか？',
          answer:
            'GitHub からプログラムを取得し、付属の Python スクリプト（run_benchmark.py）を実行すると、ご自身のパソコンでもAIモデルを評価できます。利用するAIサービスの API キー、またはAIモデルを手元で動かせる環境が必要です。',
        },
      ],
      jsonLdDescription:
        'AIモデルにフィリピンのサリサリストアを30日間経営させ、最終日に残った現金で成績を比べるベンチマークです。',
    },
    leaderboard: {
      rank: '順位',
      model: 'モデル',
      provider: '提供元',
      avgScore: '平均スコア',
      runs: '実行回数',
      note: '順位は、30日間の経営を終えた時点の現金残高の平均で決めています。',
    },
    models: {
      context: (n: string) => `コンテキスト長：${n} トークン`,
    },
    modelDetail: {
      provider: '提供元：',
      contextLength: 'コンテキスト長：',
      tokens: 'トークン',
      notes: 'メモ：',
      recentRuns: '最近の実行結果',
      runId: '実行ID',
      seed: 'シード',
      status: '状態',
      finalScore: '最終スコア',
      started: '開始日',
      noRuns: 'このAIモデルの実行結果はまだありません。',
    },
    runs: {
      runId: '実行ID',
      model: 'モデル',
      seed: 'シード',
      days: '日数',
      status: '状態',
      finalScore: '最終スコア',
      date: '日付',
      empty: '実行結果はまだありません。',
      emptyNote: 'ベンチマークを実行すると、ここに結果が表示されます。',
    },
    runDetail: {
      notFound: '実行結果が見つかりません',
      back: '実行結果の一覧に戻る',
      model: 'モデル',
      seed: 'シード',
      days: '日数',
      finalScore: '最終スコア',
      started: '開始日時',
      finished: '終了日時',
      totalRevenue: '売上合計',
      totalProfit: '利益合計',
      totalStockouts: '欠品数の合計',
      dailyMetrics: '日別の経営データ',
      day: '日',
      cash: '現金残高',
      revenue: '売上',
      profit: '利益',
      inventory: '在庫額',
      stockouts: '欠品数',
      dayN: (n: number) => `${n}日目`,
      noMetrics: (status: string) => `経営データはまだありません（実行状況：${status}）。`,
    },
    legal: {
      back: 'ホームに戻る',
      lastUpdated: '最終更新日：2026年11月',
      viewTerms: '利用規約を見る',
      viewPrivacy: 'プライバシーポリシーを見る',
      contactForm: 'お問い合わせフォーム',
    },
    status: {
      completed: '完了',
      running: '実行中',
      pending: '待機中',
      failed: '失敗',
      excluded: '集計対象外',
    } as Record<string, string>,
    backend: {
      api: 'API',
      local: 'ローカル',
    } as Record<string, string>,
    charts: {
      noData: 'ベンチマークの実行結果はまだありません。シミュレーションを実行すると、ここに結果が表示されます。',
      modelPrefix: 'モデル：',
      avgScore: '平均スコア',
      averageScore: '平均スコア',
      basedOn: (runs: number, models: number) => `${models}種類のAIモデルで、合計${runs}回のシミュレーションを行った結果です`,
      dayAxis: '日',
      cashAxis: '現金残高 (₱)',
      dayLabel: (d: string | number) => `${d}日目`,
      daysSuffix: (d: number) => ` / ${d}日`,
      returnLabel: '元手比',
      roiName: '元手に対する割合',
      rank: '順位',
      model: 'モデル',
      finalCash: '最終日の現金残高 (₱)',
      profit: '元手からの増減 (₱)',
      initialCash: (v: string) => `元手：${v}（100%）`,
      performance: 'モデル間の成績比較',
      relativePerformance: 'モデル間の成績比較',
      score: 'スコア (₱)',
      cashAndInventory: '現金残高と在庫額の推移',
      dailyRevenueProfit: '日別の売上と利益',
      dailyStockouts: '日別の欠品数',
      cash: '現金残高',
      inventory: '在庫額',
      revenue: '売上',
      profitLine: '利益',
      stockouts: '欠品数',
    },
    meta: {
      homeTitle: 'Sarisari-Bench｜AIによるサリサリストアの経営成績比較',
      homeDescription:
        'AIモデルがフィリピンのサリサリストアを30日間模擬経営し、最終日の現金残高で経営成績を比べます。日別の現金残高・売上・利益・在庫の推移も公開しています。',
      ogTitle: 'Sarisari-Bench｜AIモデルの店舗経営シミュレーション',
      ogDescription:
        'AIモデルがフィリピンのサリサリストアを30日間経営すると、手元にいくら現金が残るのでしょうか。店舗経営のシミュレーションで、AIモデルごとの経営成績を比べます。',
      ogAlt: 'Sarisari-Bench｜AIによるサリサリストアの経営成績比較',
      leaderboard: {
        title: 'ランキング',
        description: '30日間の経営を終えた時点の現金残高の平均で、AIモデルの順位を決めています。',
      },
      models: {
        title: 'モデル一覧',
        description: 'Sarisari-Bench で評価したAIモデルの一覧です。各AIモデルの提供元やコンテキスト長などを掲載しています。',
      },
      modelDetail: {
        title: 'モデルの詳細',
        description: 'AIモデルの情報と、最近のベンチマークの実行結果です。',
      },
      runs: {
        title: '実行結果の一覧',
        description: 'Sarisari-Bench の実行結果の一覧です。使用したAIモデル、シード値（同じ条件を再現するための数値）、経営日数、最終スコアを掲載しています。',
      },
      runDetail: {
        title: '実行結果の詳細',
        description: '1回のシミュレーションの経営記録です。日別の現金残高・売上・利益・在庫・欠品数の推移を掲載しています。',
      },
      privacy: {
        title: 'プライバシーポリシー',
        description: 'Sarisari-Bench のプライバシーポリシーです。収集する情報の種類と利用目的を説明しています。',
      },
      terms: {
        title: '利用規約',
        description: 'Sarisari-Bench の利用規約です。サービスを利用するときの条件を定めています。',
      },
    },
  },
  en: {
    h1: {
      home: 'Sarisari-Bench',
      leaderboard: 'Leaderboard',
      models: 'Models',
      runs: 'All Runs',
      runDetail: 'Run Details',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
    },
    nav: {
      home: 'Home',
      leaderboard: 'Leaderboard',
      models: 'Models',
      runs: 'Runs',
      ja: '日本語',
      en: 'English',
      switchLabel: 'Language',
    },
    footer: {
      rights: 'All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
    },
    home: {
      kicker: 'Benchmark',
      heroAlt: 'Sari-sari store in the Philippines',
      heroLead:
        'A benchmark that lets AI models run a small Philippine neighborhood store. Each model runs a simulated store for 30 days, and we compare how much cash it has at the end.',
      intro:
        'AI models are starting to handle real business tasks. Running a business, however, means making good decisions day after day, not just once. Sarisari-Bench tests exactly that: each model restocks products and sets prices in a simulated sari-sari store, and we track whether its decisions stay sensible for the whole 30 days.',
      roiTitle: 'Final Cash vs. Starting Capital',
      roiNote: (cash: string) => `Final cash as a percentage of the starting capital of ₱${cash} (click to view the model's details)`,
      cashTitle: 'Cash Balance Over Time',
      cashNote: 'Average daily cash balance by model (click legend to view model details)',
      exploreTitle: 'Explore',
      cards: {
        leaderboard: { title: 'Leaderboard', text: 'View model rankings and scores' },
        models: { title: 'Models', text: 'Compare AI model performance' },
        runs: { title: 'Runs', text: 'Explore individual run details' },
      },
      faqTitle: 'Frequently Asked Questions',
      faq: [
        {
          question: 'What is Sarisari-Bench?',
          answer:
            'Sarisari-Bench is an AI agent benchmark that simulates managing a sari-sari store (small neighborhood store) in the Philippines. It evaluates how well AI models can make coherent business decisions over a 30-day period.',
        },
        {
          question: 'How does the benchmark work?',
          answer:
            'Each AI model starts with 10,000 PHP and must manage inventory, handle customer demand, and make purchasing decisions over 30 simulated days. The primary metric is the final cash balance, measuring profitability and decision-making quality.',
        },
        {
          question: 'Which AI models are supported?',
          answer:
            'Sarisari-Bench supports major API models (GPT-4o, Claude, Gemini) and local LLMs via Ollama and LM Studio, including Llama, Phi, CodeLlama, and Gemma models.',
        },
        {
          question: 'What is a sari-sari store?',
          answer:
            'A sari-sari store is a small neighborhood convenience store commonly found in the Philippines. They sell everyday items like snacks, drinks, canned goods, and household essentials in small quantities.',
        },
        {
          question: 'How can I run the benchmark myself?',
          answer:
            'You can clone the repository from GitHub and use the provided Python scripts (run_benchmark.py) to test models locally with your own API keys or local LLM setup.',
        },
      ],
      jsonLdDescription:
        'An AI agent benchmark for managing a sari-sari store in the Philippines. Measure the ability of models to stay coherent and manage a simulated business over 30 days.',
    },
    leaderboard: {
      rank: 'Rank',
      model: 'Model',
      provider: 'Provider',
      avgScore: 'Avg Score',
      runs: 'Runs',
      note: 'Rankings based on average final cash balance after 30-day simulations.',
    },
    models: {
      context: (n: string) => `Context: ${n} tokens`,
    },
    modelDetail: {
      provider: 'Provider:',
      contextLength: 'Context Length:',
      tokens: 'tokens',
      notes: 'Notes:',
      recentRuns: 'Recent Runs',
      runId: 'Run ID',
      seed: 'Seed',
      status: 'Status',
      finalScore: 'Final Score',
      started: 'Started',
      noRuns: 'No runs yet for this model.',
    },
    runs: {
      runId: 'Run ID',
      model: 'Model',
      seed: 'Seed',
      days: 'Days',
      status: 'Status',
      finalScore: 'Final Score',
      date: 'Date',
      empty: 'No runs yet.',
      emptyNote: 'Benchmark runs will appear here once executed.',
    },
    runDetail: {
      notFound: 'Run not found',
      back: 'Back to Runs',
      model: 'Model',
      seed: 'Seed',
      days: 'Days',
      finalScore: 'Final Score',
      started: 'Started',
      finished: 'Finished',
      totalRevenue: 'Total Revenue',
      totalProfit: 'Total Profit',
      totalStockouts: 'Total Stockouts',
      dailyMetrics: 'Daily Metrics',
      day: 'Day',
      cash: 'Cash',
      revenue: 'Revenue',
      profit: 'Profit',
      inventory: 'Inventory',
      stockouts: 'Stockouts',
      dayN: (n: number) => `Day ${n}`,
      noMetrics: (status: string) => `No metrics available yet. Run is ${status}.`,
    },
    legal: {
      back: 'Back to Home',
      lastUpdated: 'Last updated: November 2026',
      viewTerms: 'View Terms of Service',
      viewPrivacy: 'View Privacy Policy',
      contactForm: 'contact form',
    },
    status: {} as Record<string, string>,
    backend: {} as Record<string, string>,
    charts: {
      noData: 'No benchmark data yet. Run simulations locally to see results.',
      modelPrefix: 'Model: ',
      avgScore: 'Avg Score',
      averageScore: 'Average Score',
      basedOn: (runs: number, models: number) => `Based on ${runs} total runs across ${models} models`,
      dayAxis: 'Day',
      cashAxis: 'Cash (₱)',
      dayLabel: (d: string | number) => `Day ${d}`,
      daysSuffix: (d: number) => ` / ${d}d`,
      returnLabel: 'vs. Starting Capital',
      roiName: 'Final cash vs. starting capital',
      rank: 'Rank',
      model: 'Model',
      finalCash: 'Final Cash (₱)',
      profit: 'Change from starting capital (₱)',
      initialCash: (v: string) => `Starting capital: ${v} (100%)`,
      performance: 'Performance',
      relativePerformance: 'Relative Performance',
      score: 'Score (₱)',
      cashAndInventory: 'Cash and Inventory Value',
      dailyRevenueProfit: 'Daily Revenue and Profit',
      dailyStockouts: 'Daily Stockouts',
      cash: 'Cash',
      inventory: 'Inventory',
      revenue: 'Revenue',
      profitLine: 'Profit',
      stockouts: 'Stockouts',
    },
    meta: {
      homeTitle: 'Sarisari-Bench - AI Agent Benchmark for Store Management',
      homeDescription:
        'An AI agent benchmark simulating sari-sari store management in the Philippines. Evaluate LLM decision-making over 30-day business scenarios with cash, inventory, and profit metrics.',
      ogTitle: 'Sarisari-Bench - AI Agent Benchmark',
      ogDescription:
        'Evaluate AI models managing a Philippine sari-sari store. 30-day simulation measuring cash management, inventory decisions, and business strategy.',
      ogAlt: 'Sarisari-Bench - AI Store Management Benchmark',
      leaderboard: { title: 'Leaderboard', description: '' },
      models: { title: 'Models', description: '' },
      modelDetail: { title: 'Model Details', description: '' },
      runs: { title: 'All Runs', description: '' },
      runDetail: { title: 'Run Details', description: '' },
      privacy: {
        title: 'Privacy Policy',
        description: 'Privacy policy for Sarisari-Bench AI agent benchmark platform.',
      },
      terms: {
        title: 'Terms of Service',
        description: 'Terms of service for Sarisari-Bench AI agent benchmark platform.',
      },
    },
  },
} as const

export type Content = (typeof CONTENT)['ja'] | (typeof CONTENT)['en']

export function getContent(lang: Lang) {
  return CONTENT[lang]
}

// 状態（completed など）の表示名。日本語のページだけ訳し、無いものはそのまま出す
export function statusLabel(lang: Lang, status: string): string {
  const map = CONTENT[lang].status as Record<string, string>
  return map[status] ?? status
}

export function backendLabel(lang: Lang, backend: string): string {
  const map = CONTENT[lang].backend as Record<string, string>
  return map[backend] ?? backend
}

export function dateLocale(lang: Lang): string | undefined {
  return lang === 'ja' ? 'ja-JP' : undefined
}
