export type Lang = "en" | "ja";

interface Phase { number: string; title: string; description: string; }
interface Project { title: string; category: string; description: string; tag: string; }
interface Service { title: string; description: string; }
interface Comparison { title: string; description: string; weakness: string; weaknessDesc: string; }

export interface Translation {
  meta: { title: string; description: string };
  nav: Record<string, string>;
  hero: Record<string, string>;
  about: Record<string, string>;
  process: { label: string; headingBefore: string; headingHighlight: string; headingAfter: string; phases: Phase[]; supportKanji: string; supportTitle: string; supportDesc: string };
  services: { label: string; headingBefore: string; headingHighlight: string; headingAfter: string; items: Service[] };
  projects: { label: string; headingBefore: string; headingHighlight: string; headingAfter: string; projects: Project[] };
  comparison: { label: string; headingBefore: string; headingHighlight: string; headingAfter: string; items: Comparison[] };
  contact: Record<string, string>;
  footer: Record<string, string>;
}

export const translations: Record<Lang, Translation> = {
  en: {
    meta: {
      title: "Sachindra Thakur — App Developer | Osaka, Japan",
      description: "Crafting digital experiences with purpose. Mobile & web application developer based in Osaka, Japan.",
    },
    nav: {
      logo: "ST",
      home: "Home",
      about: "About",
      process: "Process",
      work: "Work",
      contact: "Contact",
      talk: "Let's Talk",
      langEn: "EN",
      langJa: "JA",
    },
    hero: {
      badge: "App Developer & Designer",
      subtitle: "Mobile & Web App Developer",
      description: "Specializing in React Native, Flutter, and Next.js — I build performant, polished applications that users love. From concept to launch.",
      ctaProjects: "See All Projects",
      ctaContact: "Contact Now",
    },
    about: {
      label: "ABOUT ME",
      headingBefore: "Your",
      headingHighlight: "Dedicated",
      headingAfter: "Developer.",
      available: "Available for work",
      greeting: "Hello, I'm Sachindra Thakur",
      role: "App Developer & Designer — Osaka, Japan",
      bio1: "I'm a dedicated App Developer & Designer based in the vibrant city of Osaka, Japan. I specialize in creative design with seamless technical execution to craft exceptional digital experiences that drive results.",
      bio2: "I blend clean architecture with intuitive user interfaces to build products that scale. After years of working across time zones, I'm now based in Osaka — where the balance of precision and creativity fuels every project I touch.",
      keywords: "Keywords",
      connectText: "Connect with me",
      connectArrow: "→",
    },
    process: {
      label: "PROCESS",
      headingBefore: "How We",
      headingHighlight: "Work",
      headingAfter: "Together.",
      phases: [
        {
          number: "01",
          title: "Let's Get In Touch",
          description: "Start by reaching out through our contact page. We'll discuss your project, goals, and ideas to find the best path forward.",
        },
        {
          number: "02",
          title: "Grab Your Designs",
          description: "Tell me your unique vision, and I'll create stunning, functional designs that perfectly align with your goals.",
        },
        {
          number: "03",
          title: "Kickstart Development",
          description: "I expertly transform your designs into a powerful, scalable application, fully ready to launch.",
        },
        {
          number: "04",
          title: "And Hand Over",
          description: "Receive a fully tested, polished, and high-quality product tailored to your needs with ongoing support.",
        },
      ],
      supportKanji: "支援",
      supportTitle: "I'm with you every step of the way.",
      supportDesc: "From first contact to final delivery, I ensure a seamless, transparent experience alongside you at each step.",
    },
    services: {
      label: "SERVICES",
      headingBefore: "Development",
      headingHighlight: "Services",
      headingAfter: "That Deliver.",
      items: [
        {
          title: "App Design",
          description: "Designing intuitive, user-centric mobile and web app interfaces that boost engagement, conversions, and growth.",
        },
        {
          title: "UI/UX Design",
          description: "Crafting bold, engaging, and versatile UI/UX designs that elevate your product.",
        },
        {
          title: "Visual Identity",
          description: "Crafting distinctive, scalable brand identities that embody your vision and values.",
        },
        {
          title: "Prototyping",
          description: "Bringing ideas to life with interactive, user-centered prototypes that simplify complexity.",
        },
      ],
    },
    projects: {
      label: "PROJECTS",
      headingBefore: "Recent",
      headingHighlight: "Work",
      headingAfter: "& Case Studies.",
      projects: [
        { title: "Fitness Tracker App", category: "Mobile App", description: "A cross-platform fitness app with real-time activity tracking and health insights.", tag: "React Native" },
        { title: "E-Commerce Platform", category: "Web App", description: "Full-stack marketplace with inventory management, payments, and analytics.", tag: "Next.js" },
        { title: "Social Dashboard", category: "UI/UX Design", description: "Analytics dashboard with data visualization and role-based access control.", tag: "Figma" },
        { title: "Task Management System", category: "Mobile App", description: "Team collaboration app with real-time sync, offline mode, and push notifications.", tag: "Flutter" },
        { title: "Food Delivery App", category: "Mobile App", description: "Restaurant discovery, real-time order tracking, and driver routing.", tag: "React Native" },
        { title: "Portfolio CMS", category: "Web App", description: "Headless CMS built for creatives to showcase and manage their work.", tag: "Sanity" },
      ],
    },
    comparison: {
      label: "WHY ME",
      headingBefore: "Why",
      headingHighlight: "Partner",
      headingAfter: "With Me.",
      items: [
        {
          title: "Skilled Professional",
          description: "Gain access to top-tier talent with years of experience, ensuring flawless execution.",
          weakness: "Amateur Designer",
          weaknessDesc: "Lack of experience may result in design inconsistencies and overlooked details.",
        },
        {
          title: "Future-Ready Designs",
          description: "Crafting modern, scalable designs that grow with your business and stay ahead of trends.",
          weakness: "Outdated Concepts",
          weaknessDesc: "Stale designs that don't reflect current trends or your evolving brand narrative.",
        },
        {
          title: "Client-Centric Collaboration",
          description: "Your vision leads the way — I work closely with you to bring ideas to life with precision and creativity.",
          weakness: "Detached Communication",
          weaknessDesc: "Lack of collaboration and poor feedback loops can result in misaligned outcomes.",
        },
        {
          title: "Timely Project Tracking",
          description: "Stay informed with regular progress updates and timely deliverables.",
          weakness: "Unstructured & Unreliable",
          weaknessDesc: "Inconsistent timelines and last-minute changes can compromise quality.",
        },
      ],
    },
    contact: {
      label: "CONTACT",
      headingBefore1: "Let's Build",
      headingHighlight1: "Something",
      headingHighlight2: "Great",
      headingAfter1: "Together.",
      description: "Have a project in mind? Reach out and let's discuss how we can bring your ideas to life — from concept to launch.",
      ctaPrimary: "Contact Me",
      ctaSecondary: "View My Work",
      footer: "Crafted in Osaka with care",
    },
    footer: {
      name: "Sachindra Thakur",
      rights: "All rights reserved.",
      navAbout: "About",
      navProjects: "Projects",
      navServices: "Services",
      navContact: "Contact",
    },
  },
  ja: {
    meta: {
      title: "Sachindra Thakur — アプリ開発者 | 大阪、日本",
      description: "目的を持って、デジタル体験を作り出す。大阪を拠点とするモバイル＆Web アプリ開発者。",
    },
    nav: {
      logo: "ST",
      home: "ホーム",
      about: "紹介",
      process: "プロセス",
      work: "実績",
      contact: "お問い合わせ",
      talk: "ご相談",
      langEn: "EN",
      langJa: "日本語",
    },
    hero: {
      badge: "アプリ開発者 & デザイナー",
      subtitle: "モバイル & Web アプリ開発者",
      description: "React Native、Flutter、Next.js を専門とし、ユーザーに愛される高品質なアプリを構築します。構想からリリースまで。",
      ctaProjects: "実績を見る",
      ctaContact: "お問い合わせ",
    },
    about: {
      label: "自己紹介",
      headingBefore: "あなたの",
      headingHighlight: "専属",
      headingAfter: "開発者",
      available: "お仕事募集中",
      greeting: "こんにちは、サチン・タクールです",
      role: "アプリ開発者 & デザイナー — 大阪、日本",
      bio1: "大阪を拠点とするアプリ開発者＆デザイナーです。クリエイティブなデザインとシームレスな技術実行を組み合わせ、結果を生み出す優れたデジタル体験を作り上げます。",
      bio2: "クリーンなアーキテクチャと直感的なUIを組み合わせ、スケーラブルな製品を構築します。複数のタイムゾーンでの活動を経て、現在は大阪を拠点に、精密さと創造性のバランスで、すべてのプロジェクトに情熱を注いでいます。",
      keywords: "キーワード",
      connectText: "つながる",
      connectArrow: "→",
    },
    process: {
      label: "プロセス",
      headingBefore: "一緒に",
      headingHighlight: "仕事",
      headingAfter: "をする方法",
      phases: [
        {
          number: "01",
          title: "まずはご連絡",
          description: "お問い合わせページからお気軽にご連絡ください。プロジェクトの目標やアイデアをお伺いし、最適なアプローチをご提案します。",
        },
        {
          number: "02",
          title: "デザイン制作",
          description: "お客様のビジョンをお聞かせください。目標に合った美しく機能的なデザインを作り上げます。",
        },
        {
          number: "03",
          title: "開発スタート",
          description: "デザインを基に、強力でスケーラブルなアプリケーションに仕上げていきます。リリース準備万端でお届けします。",
        },
        {
          number: "04",
          title: "完成品のお渡し",
          description: "しっかりテストされ、磨き上げられた高品質なプロダクトを、継続サポート付きでお渡しします。",
        },
      ],
      supportKanji: "支援",
      supportTitle: "どんな時も味方です。",
      supportDesc: "最初のお問い合わせから最終納品まで、すべてのステップでシームレスで透明性の高い体験をお届けします。",
    },
    services: {
      label: "サービス",
      headingBefore: "開発",
      headingHighlight: "サービス",
      headingAfter: "をお届けします。",
      items: [
        {
          title: "アプリデザイン",
          description: "エンゲージメント、コンバージョン、成長を促進する直感的なモバイル＆Web アプリインターフェースをデザインします。",
        },
        {
          title: "UI/UX デザイン",
          description: "大胆で魅力的、そして多用途なUI/UXデザインで、あなたのプロダクトを次のレベルへ。",
        },
        {
          title: "ビジュアルアイデンティティ",
          description: "ビジョンと価値観を体現する独自のブランドアイデンティティを構築します。",
        },
        {
          title: "プロトタイピング",
          description: "複雑さをシンプルにする、インタラクティブでユーザー中心のプロトタイプでアイデアを形にします。",
        },
      ],
    },
    projects: {
      label: "実績",
      headingBefore: "最近の",
      headingHighlight: "実績",
      headingAfter: "& ケーススタディ",
      projects: [
        { title: "フィットネストラッカー", category: "モバイルアプリ", description: "リアルタイムの活動追跡とヘルスインサイトを提供するクロスプラットフォームフィットネスアプリ。", tag: "React Native" },
        { title: "Eコマースプラットフォーム", category: "ウェブアプリ", description: "在庫管理、決済、分析機能を備えたフルスタックマーケットプレイス。", tag: "Next.js" },
        { title: "ソーシャルダッシュボード", category: "UI/UX デザイン", description: "データ可視化とロールベースのアクセスコントロールを備えた分析ダッシュボード。", tag: "Figma" },
        { title: "タスク管理システム", category: "モバイルアプリ", description: "リアルタイム同期、オフラインモード、プッシュ通知を備えたチームコラボレーションアプリ。", tag: "Flutter" },
        { title: "フードデリバリーアプリ", category: "モバイルアプリ", description: "レストラン発見、リアルタイム注文追跡、配送員ルーティング機能。", tag: "React Native" },
        { title: "ポートフォリオ CMS", category: "ウェブアプリ", description: "クリエイターが自分の作品を展示・管理するためのヘッドレスCMS。", tag: "Sanity" },
      ],
    },
    comparison: {
      label: "選ばれる理由",
      headingBefore: "なぜ",
      headingHighlight: "選ばれる",
      headingAfter: "のか",
      items: [
        {
          title: "専門スキル",
          description: "経験豊富なトップレベルのタレントにアクセスし、完璧な実行を保証します。",
          weakness: "未経験デザイナー",
          weaknessDesc: "経験不足により、デザインの不一致や細部の見落としが生じる可能性があります。",
        },
        {
          title: "未来対応のデザイン",
          description: "ビジネスの成長と共に進化し、トレンドを先取りするモダンでスケーラブルなデザインを構築します。",
          weakness: "古いコンセプト",
          weaknessDesc: "現在のトレンドやあなたの進化するブランドストーリーを反映しない、使い古されたデザイン。",
        },
        {
          title: "クライアント中心の協力",
          description: "お客様のビジョンが最優先。Precisionと創造性でアイデアを形にするために密に連携します。",
          weakness: "疎遠なコミュニケーション",
          weaknessDesc: "協力不足やフィードバックループの悪さは、認識のズレを生む原因になります。",
        },
        {
          title: "タイムリーな進捗管理",
          description: "定期的な進捗報告とタイムリーな成果物で、常に情報が届くようにします。",
          weakness: "非構造的・非信頼",
          weaknessDesc: "一貫性のないスケジュールとギリギリの変更は、品質に悪影響を及ぼします。",
        },
      ],
    },
    contact: {
      label: "お問い合わせ",
      headingBefore1: "一緒に",
      headingHighlight1: "素晴らしいもの",
      headingHighlight2: "を",
      headingAfter1: "作り上げましょう。",
      description: "プロジェクトをお考えですか？ぜひご連絡ください。構想からリリースまで、一緒にアイデアを形にする方法をお話ししましょう。",
      ctaPrimary: "お問い合わせ",
      ctaSecondary: "実績を見る",
      footer: "大阪から心を込めて",
    },
    footer: {
      name: "Sachindra Thakur",
      rights: "All rights reserved.",
      navAbout: "紹介",
      navProjects: "実績",
      navServices: "サービス",
      navContact: "お問い合わせ",
    },
  },
};
