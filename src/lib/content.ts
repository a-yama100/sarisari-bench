import type { Lang } from './i18n'

// サイトの文字（日本語・英語）。h1 の文字は、各ページの h1 にまとめて置く
export const CONTENT = {
  ja: {
    h1: {
      home: 'サリサリストア経営のAIベンチマーク',
      leaderboard: 'AIモデルの順位表',
      models: '評価したAIモデルの一覧',
      runs: 'すべての実行結果',
      runDetail: '実行結果の詳細',
      privacy: 'プライバシーポリシー',
      terms: '利用規約',
    },
    nav: {
      home: 'ホーム',
      leaderboard: 'リーダーボード',
      models: 'モデル',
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
        'AIモデルにフィリピンの小さな商店（サリサリストア）を経営させ、その力を比べるベンチマークです。各モデルが30日間お店を運営し、最終日の手元の現金で成績を比べます。',
      intro:
        'AIに実際の業務を任せる場面が増えてきました。ただ、お店の経営では、一度だけでなく毎日よい判断を続ける必要があります。Sarisari-Bench は、この点を確かめるための仕組みです。各モデルは模擬のサリサリストアで商品の仕入れと値付けを行い、30日間を通して判断がぶれないかを記録します。',
      roiTitle: '投資収益率（ROI）',
      roiNote: (cash: string) =>
        `最終日の現金が、元手の ₱${cash} の何％にあたるかを示します（クリックすると詳細を表示します）`,
      cashTitle: '現金残高の推移',
      cashNote: 'モデルごとの、1日あたりの平均の現金残高です（凡例をクリックすると、モデルの詳細を表示します）',
      exploreTitle: '各ページの案内',
      cards: {
        leaderboard: { title: 'リーダーボード', text: 'モデルの順位とスコアを見る' },
        models: { title: 'モデル', text: 'AIモデルごとの成績を比べる' },
        runs: { title: '実行結果', text: '1回ごとの実行の詳細を見る' },
      },
      faqTitle: 'よくある質問',
      faq: [
        {
          question: 'Sarisari-Bench とは何ですか？',
          answer:
            'フィリピンの小さな商店（サリサリストア）の経営を模擬し、AIエージェントの力を測るベンチマークです。AIモデルが30日間にわたり、筋の通った経営判断を続けられるかを評価します。',
        },
        {
          question: 'どのように評価するのですか？',
          answer:
            '各AIモデルは 10,000 PHP の元手から始め、30日間、在庫の管理、お客様の需要への対応、仕入れの判断を行います。主な指標は最終日の現金残高で、収益性と判断の質を表します。',
        },
        {
          question: 'どのAIモデルに対応していますか？',
          answer:
            '主要な API のモデル（GPT-4o、Claude、Gemini）と、Ollama や LM Studio で動かすローカルの LLM に対応しています。ローカルのモデルには Llama、Phi、CodeLlama、Gemma などがあります。',
        },
        {
          question: 'サリサリストアとは何ですか？',
          answer:
            'フィリピンの住宅地でよく見かける、小さな商店です。お菓子や飲み物、缶詰、日用品などを少量ずつ販売しています。',
        },
        {
          question: '自分でベンチマークを実行するには、どうすればよいですか？',
          answer:
            'GitHub からリポジトリを取得し、付属の Python スクリプト（run_benchmark.py）を使うと、手元でモデルを試せます。お持ちの API キーか、ローカルの LLM の環境を使います。',
        },
      ],
      jsonLdDescription:
        'フィリピンのサリサリストアの経営を模擬する、AIエージェントのベンチマークです。AIモデルが30日間、筋の通った判断で模擬のお店を運営できるかを測ります。',
    },
    leaderboard: {
      rank: '順位',
      model: 'モデル',
      provider: '提供元',
      avgScore: '平均スコア',
      runs: '実行回数',
      note: '順位は、30日間の模擬経営を終えた時点の、現金残高の平均で決めています。',
    },
    models: {
      context: (n: string) => `コンテキスト長：${n} トークン`,
    },
    modelDetail: {
      provider: '提供元：',
      contextLength: 'コンテキスト長：',
      tokens: 'トークン',
      notes: 'メモ：',
      recentRuns: '最近の実行',
      runId: '実行ID',
      seed: 'シード',
      status: '状態',
      finalScore: '最終スコア',
      started: '開始日',
      noRuns: 'このモデルの実行は、まだありません。',
    },
    runs: {
      runId: '実行ID',
      model: 'モデル',
      seed: 'シード',
      days: '日数',
      status: '状態',
      finalScore: '最終スコア',
      date: '日付',
      empty: '実行結果は、まだありません。',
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
      totalRevenue: '売上の合計',
      totalProfit: '利益の合計',
      totalStockouts: '欠品の合計',
      dailyMetrics: '日ごとの指標',
      day: '日',
      cash: '現金',
      revenue: '売上',
      profit: '利益',
      inventory: '在庫額',
      stockouts: '欠品',
      dayN: (n: number) => `${n}日目`,
      noMetrics: (status: string) => `まだ指標がありません（実行の状態：${status}）。`,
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
    } as Record<string, string>,
    backend: {
      api: 'API',
      local: 'ローカル',
    } as Record<string, string>,
    charts: {
      noData: 'まだベンチマークのデータがありません。手元でシミュレーションを実行すると、結果が表示されます。',
      modelPrefix: 'モデル：',
      avgScore: '平均スコア',
      averageScore: '平均スコア',
      basedOn: (runs: number, models: number) => `${models} モデル、合計 ${runs} 回の実行に基づきます`,
      dayAxis: '日',
      cashAxis: '現金 (₱)',
      dayLabel: (d: string | number) => `${d}日目`,
      daysSuffix: (d: number) => ` / ${d}日`,
      returnLabel: '収益率',
      roiName: '投資収益率',
      rank: '順位',
      model: 'モデル',
      finalCash: '最終の現金 (₱)',
      profit: '利益 (₱)',
      initialCash: (v: string) => `元手：${v}（100%）`,
      performance: '相対成績',
      relativePerformance: '相対成績',
      score: 'スコア (₱)',
      cashAndInventory: '現金と在庫額',
      dailyRevenueProfit: '1日の売上と利益',
      dailyStockouts: '1日の欠品数',
      cash: '現金',
      inventory: '在庫額',
      revenue: '売上',
      profitLine: '利益',
      stockouts: '欠品数',
    },
    meta: {
      homeTitle: 'Sarisari-Bench｜サリサリストア経営で比べるAIベンチマーク',
      homeDescription:
        'フィリピンのサリサリストアの経営を30日間模擬し、AIモデルの判断力を比べるベンチマークです。現金、在庫、利益の推移から、モデルの成績を評価します。',
      ogTitle: 'Sarisari-Bench｜AIエージェントのベンチマーク',
      ogDescription:
        'AIモデルがフィリピンのサリサリストアを30日間経営したら、どうなるか。現金の管理、在庫の判断、経営の方針を比べます。',
      ogAlt: 'Sarisari-Bench｜サリサリストア経営のAIベンチマーク',
      leaderboard: {
        title: 'リーダーボード',
        description: '30日間の模擬経営を終えた時点の、平均の現金残高でAIモデルを順位付けしています。',
      },
      models: {
        title: 'モデル一覧',
        description: 'Sarisari-Bench で評価したAIモデルの一覧です。提供元やコンテキスト長などを掲載しています。',
      },
      modelDetail: {
        title: 'モデルの詳細',
        description: 'AIモデルの情報と、最近のベンチマークの実行結果です。',
      },
      runs: {
        title: '実行結果の一覧',
        description: 'Sarisari-Bench で行ったベンチマークの実行結果の一覧です。モデル、シード、日数、最終スコアを掲載しています。',
      },
      runDetail: {
        title: '実行結果の詳細',
        description: 'ベンチマーク1回分の実行結果です。日ごとの現金、売上、利益、在庫、欠品の推移を掲載しています。',
      },
      privacy: {
        title: 'プライバシーポリシー',
        description: 'Sarisari-Bench のプライバシーポリシーです。集める情報と、その使い道を説明しています。',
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
      roiTitle: 'Return on Investment',
      roiNote: (cash: string) => `Final cash as percentage of initial ₱${cash} (click to view details)`,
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
      returnLabel: 'Return',
      roiName: 'Return on Investment',
      rank: 'Rank',
      model: 'Model',
      finalCash: 'Final Cash (₱)',
      profit: 'Profit (₱)',
      initialCash: (v: string) => `Initial cash: ${v} (100%)`,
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
