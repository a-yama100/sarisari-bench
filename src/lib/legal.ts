import type { Lang } from './i18n'

// プライバシーポリシーと利用規約の本文（日本語・英語）
// 段落は文字列、お問い合わせフォームへのリンクを含む段落は { pre, post } で書く
export type LegalPara = string | { pre: string; post: string }

export interface LegalSection {
  title: string
  intro?: string
  items?: string[]
  body?: LegalPara[]
}

export const CONTACT_URL = 'https://www.phaiworks.com/contact'

const PRIVACY: Record<Lang, LegalSection[]> = {
  ja: [
    {
      title: '1. はじめに',
      body: [
        'Sarisari-Bench は、AIモデルによる店舗経営の成績を比べるオープンソースのベンチマークです。当サイトは、利用者のプライバシーを尊重し、収集する情報について分かりやすく説明するよう努めます。',
      ],
    },
    {
      title: '2. 集める情報',
      intro: 'このサービスの運営に必要な、最小限の情報だけを集めています。',
      items: [
        'ベンチマークの実行データ：当サイトに登録されたAIモデル名、スコア、シミュレーションの経営データ',
        '技術情報：サイトの安全性と性能を維持するためのサーバーログ（IPアドレス、ブラウザの種類、アクセス日時など）',
        '利用状況：Google アナリティクスを通じて収集する閲覧ページやサイト滞在時間',
      ],
    },
    {
      title: '3. 情報の使い道',
      intro: '集めた情報は、次の目的に使います。',
      items: [
        'ベンチマークの結果とランキングを公開するため',
        'サイトを改善し、技術的な不具合を修正するため',
        '安全を保ち、不正な利用を防ぐため',
      ],
    },
    {
      title: '4. データの共有',
      body: [
        'ベンチマークの結果は、ランキングページで公開します。個人情報を第三者に販売することはありません。ただし、サイト運営に必要な範囲で、ホスティング事業者などとデータを共有する場合があります。',
      ],
    },
    {
      title: '5. Cookie',
      body: [
        'このサイトでは、訪問者の利用状況を測るために Google アナリティクスを使っており、Cookie が設定されます。広告用の Cookie は使っていません。Cookie は、ブラウザの設定でブロックや削除ができます。',
      ],
    },
    {
      title: '6. 外部のサービス',
      body: [
        'ホスティングに Vercel、データベースに Supabase、アクセス解析に Google アナリティクスを使っています。これらのサービスは、それぞれのプライバシーポリシーに従って、技術的なデータを集めることがあります。',
      ],
    },
    {
      title: '7. 利用者の権利',
      body: [
        '登録したデータは、削除を依頼していただけます。',
        { pre: 'データに関するご依頼は、', post: 'からお送りください。' },
      ],
    },
    {
      title: '8. このポリシーの変更',
      body: [
        'このプライバシーポリシーは、必要に応じて変更することがあります。変更したときは、改定日とあわせてこのページに掲載します。',
      ],
    },
    {
      title: '9. お問い合わせ',
      body: [{ pre: 'このプライバシーポリシーについてのご質問は、', post: 'からお送りください。' }],
    },
  ],
  en: [
    {
      title: '1. Introduction',
      body: [
        'Sarisari-Bench is an open-source AI agent benchmark platform. We are committed to protecting your privacy and being transparent about the data we collect.',
      ],
    },
    {
      title: '2. Information We Collect',
      intro: 'We collect minimal information necessary to operate this service:',
      items: [
        '- Benchmark run data: Model names, scores, and simulation metrics submitted through the platform.',
        '- Technical data: Standard server logs including IP addresses, browser type, and access times for security and performance purposes.',
        '- Usage data: Pages visited and time on site, collected through Google Analytics.',
      ],
    },
    {
      title: '3. How We Use Information',
      intro: 'We use collected information to:',
      items: [
        '- Display benchmark results and leaderboards publicly.',
        '- Improve the platform and fix technical issues.',
        '- Ensure security and prevent abuse.',
      ],
    },
    {
      title: '4. Data Sharing',
      body: [
        'Benchmark results are publicly displayed on the leaderboard. We do not sell personal information to third parties. We may share data with service providers (such as hosting services) necessary to operate the platform.',
      ],
    },
    {
      title: '5. Cookies',
      body: [
        'This website uses Google Analytics, which sets cookies to measure how visitors use the site. We do not use advertising cookies. You can block or delete cookies in your browser settings.',
      ],
    },
    {
      title: '6. Third-Party Services',
      body: [
        'We use Vercel for hosting, Supabase for database services, and Google Analytics for visitor statistics. These services may collect technical data as described in their own privacy policies.',
      ],
    },
    {
      title: '7. Your Rights',
      body: [
        {
          pre: 'You may request deletion of any data you have submitted. For data requests, please use our ',
          post: '.',
        },
      ],
    },
    {
      title: '8. Changes to This Policy',
      body: [
        'We may update this privacy policy from time to time. Changes will be posted on this page with an updated revision date.',
      ],
    },
    {
      title: '9. Contact',
      body: [{ pre: 'For questions about this privacy policy, please use our ', post: '.' }],
    },
  ],
}

const TERMS: Record<Lang, LegalSection[]> = {
  ja: [
    {
      title: '1. 規約への同意',
      body: [
        'Sarisari-Bench を利用した時点で、この利用規約に同意したものとみなします。同意いただけない場合は、このサービスを利用しないでください。',
      ],
    },
    {
      title: '2. サービスの内容',
      body: [
        'Sarisari-Bench は、AIモデルによるフィリピンのサリサリストアの模擬経営を通じて、経営成績を比べるオープンソースのベンチマークです。30日間の経営を終えた時点の現金残高を基準に、AIモデルの経営成績を比べるためのツールを提供します。',
      ],
    },
    {
      title: '3. サービスの利用',
      intro: 'このサービスは、法令とこの規約に従って利用してください。次の行為は禁止します。',
      items: [
        '虚偽または誤解を招くベンチマーク結果を登録すること',
        'ランキングの順位を不正に操作すること',
        'サービスの正常な運営を妨げること',
        '違法な目的や、許可されていない目的でサービスを利用すること',
      ],
    },
    {
      title: '4. ベンチマークの結果の登録',
      body: [
        'ベンチマークの結果を登録した利用者は、その結果がランキングページで公開されることに同意したものとします。また、登録内容が正確であり、当サイトに記載した評価方法に従って得られた結果であることを保証するものとします。',
      ],
    },
    {
      title: '5. オープンソース',
      body: [
        'Sarisari-Bench はオープンソースのソフトウェアです。ソースコードは GitHub で公開しており、それぞれのライセンスの条件が適用されます。ライセンスの範囲で、コードを自由に複製、改変、利用していただけます。',
      ],
    },
    {
      title: '6. 保証の否認',
      body: [
        'このサービスは「現状のまま」提供し、明示か黙示かを問わず、いかなる保証もしません。サービスが中断しないこと、安全であること、誤りがないことは保証しません。',
      ],
    },
    {
      title: '7. 責任の制限',
      body: [
        '法令で認められる最大の範囲で、このサービスの利用、または利用できなかったことによって生じた損害について、責任を負いません。対象には、間接損害、付随的損害、特別損害、結果的損害、懲罰的損害を含みます。',
      ],
    },
    {
      title: '8. 規約の変更',
      body: [
        'この規約は、いつでも変更することがあります。変更したときは、改定日とあわせてこのページに掲載します。変更後もサービスを利用した場合は、新しい規約に同意したものとみなします。',
      ],
    },
    {
      title: '9. お問い合わせ',
      body: [{ pre: 'この利用規約についてのご質問は、', post: 'からお送りください。' }],
    },
  ],
  en: [
    {
      title: '1. Acceptance of Terms',
      body: [
        'By accessing and using Sarisari-Bench, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use this service.',
      ],
    },
    {
      title: '2. Description of Service',
      body: [
        'Sarisari-Bench is an open-source AI agent benchmark platform that simulates sari-sari store management in the Philippines. The service provides tools to evaluate AI model performance over simulated business scenarios.',
      ],
    },
    {
      title: '3. Use of Service',
      intro:
        'You agree to use this service only for lawful purposes and in accordance with these terms. You agree not to:',
      items: [
        '- Submit false or misleading benchmark results.',
        '- Attempt to manipulate or game the leaderboard.',
        '- Interfere with the proper functioning of the service.',
        '- Use the service for any illegal or unauthorized purpose.',
      ],
    },
    {
      title: '4. Benchmark Submissions',
      body: [
        'By submitting benchmark results, you grant us permission to display these results publicly on the leaderboard. You represent that your submissions are accurate and generated using the methods described.',
      ],
    },
    {
      title: '5. Open Source',
      body: [
        'Sarisari-Bench is open-source software. The source code is available on GitHub and is subject to its respective license terms. You are free to fork, modify, and use the code in accordance with the license.',
      ],
    },
    {
      title: '6. Disclaimer of Warranties',
      body: [
        'This service is provided "as is" without warranties of any kind, either express or implied. We do not guarantee that the service will be uninterrupted, secure, or error-free.',
      ],
    },
    {
      title: '7. Limitation of Liability',
      body: [
        'To the fullest extent permitted by law, we shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the service.',
      ],
    },
    {
      title: '8. Changes to Terms',
      body: [
        'We reserve the right to modify these terms at any time. Changes will be posted on this page with an updated revision date. Continued use of the service after changes constitutes acceptance of the new terms.',
      ],
    },
    {
      title: '9. Contact',
      body: [{ pre: 'For questions about these terms, please use our ', post: '.' }],
    },
  ],
}

export function getLegal(kind: 'privacy' | 'terms', lang: Lang): LegalSection[] {
  return kind === 'privacy' ? PRIVACY[lang] : TERMS[lang]
}
