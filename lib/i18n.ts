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
      title: "Sachindra Thakur — Software Engineer | Mobile & Cloud | Osaka, Japan",
      description: "Building connected devices and mobile apps. Versatile Software Engineer with expertise in Kotlin, KMP, Flutter, and cloud integration.",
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
      badge: "Software Engineer | Mobile Developer",
      subtitle: "Mobile & Web App Developer",
      description: "Building connected devices and mobile apps with Kotlin, KMP, Flutter, and cloud integration. From concept to deployment.",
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
      role: "Software Engineer — MAGUCHI, Osaka",
      bio1: "I'm a versatile Software Engineer based in Osaka, Japan, with expertise in building modern, high-performance applications across mobile, web, and cross-platform environments. I work with Kotlin, Jetpack Compose, and Kotlin Multiplatform (KMP) to create scalable solutions that run seamlessly on Android, iOS, and beyond.",
      bio2: "Alongside Kotlin, I have experience with Flutter, Dart, Android Native, and integrating APIs, cloud services, and AI agents. With a strong focus on design, performance, and security, I'm passionate about crafting clean, responsive, and impactful software — from connected devices to intelligent applications.",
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
          title: "Mobile App Development",
          description: "Native Android (Kotlin/Jetpack Compose) and cross-platform (Flutter/KMP) apps built for performance and scale.",
        },
        {
          title: "UI/UX Design",
          description: "Crafting bold, engaging, and versatile UI/UX designs with Jetpack Compose, MVI architecture, and state management.",
        },
        {
          title: "Cloud & API Integration",
          description: "Integrating APIs, cloud services, and AI agents to deliver intelligent, user-centric applications.",
        },
        {
          title: "Full-Stack Development",
          description: "End-to-end solutions — React frontends, FastAPI backends, Dockerized deployment, and responsive interfaces.",
        },
      ],
    },
    projects: {
      label: "PROJECTS",
      headingBefore: "Recent",
      headingHighlight: "Work",
      headingAfter: "& Case Studies.",
      projects: [
        { title: "MAGUCHI Logistic", category: "Kotlin Multiplatform", description: "Multiplatform app showcasing logistics features with Jetpack Compose UI.", tag: "Kotlin" },
        { title: "Full-Stack Notes App", category: "Web App", description: "React frontend with FastAPI backend, user auth, offline support, and Dockerized deployment.", tag: "React" },
        { title: "IoT Android App", category: "Mobile App", description: "Jetpack Compose IoT app with MVI architecture, real-time data streams using StateFlow.", tag: "Jetpack Compose" },
        { title: "Enterprise Solutions", category: "Enterprise", description: "Built at Bitskraft — scalable Kotlin apps for enterprise clients with cloud integration.", tag: "Kotlin" },
        { title: "Firebase Mobile Apps", category: "Mobile App", description: "Developed at Miracle Interface — Firebase-powered applications with real-time features.", tag: "Firebase" },
        { title: "Cross-Platform Apps", category: "Mobile & Web", description: "Flutter and KMP applications delivering native-like experiences across platforms.", tag: "Flutter" },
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
      title: "Sachindra Thakur — ソフトウェアエンジニア | モバイル & クラウド | 大阪、日本",
      description: "コネクテッドデバイスとモバイルアプリを構築。Kotlin、KMP、Flutter、クラウドインテグレーションに精通した多才なソフトウェアエンジニア。",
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
      badge: "ソフトウェアエンジニア | モバイル開発者",
      subtitle: "モバイル & Web アプリ開発者",
      description: "Kotlin、KMP、Flutter、クラウドインテグレーションを使い、コネクテッドデバイスとモバイルアプリを構築。構想からデプロイまで。",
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
      role: "ソフトウェアエンジニア — MAGUCHI、大阪",
      bio1: "大阪を拠点とする多才なソフトウェアエンジニアです。Kotlin、Jetpack Compose、Kotlin Multiplatform（KMP）を専門とし、モバイル、Web、クロスプラットフォーム環境でモダンで高性能なアプリケーションを構築しています。Android、iOS、その他でシームレスに動作するスケーラブルなソリューションを作ります。",
      bio2: "Kotlinに加え、Flutter、Dart、Android Native、API、クラウドサービス、AIエージェントのインテグレーションにも経験を有しています。デザイン、パフォーマンス、セキュリティに重点を置き、クリーンでレスポンシブ、そしてインパクトのあるソフトウェアの構築に熱意を持っています。",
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
          title: "モバイルアプリ開発",
          description: "ネイティブAndroid（Kotlin/Jetpack Compose）とクロスプラットフォーム（Flutter/KMP）アプリ。パフォーマンスとスケーラビリティを重視。",
        },
        {
          title: "UI/UX デザイン",
          description: "Jetpack Compose、MVIアーキテクチャ、ステート管理を活用した大胆で魅力的なUI/UXデザイン。",
        },
        {
          title: "クラウド & APIインテグレーション",
          description: "API、クラウドサービス、AIエージェントを統合し、インテリジェントでユーザー中心のアプリを配信。",
        },
        {
          title: "フルスタック開発",
          description: "エンドツーエンドのソリューション。Reactフロントエンド、FastAPIバックエンド、Dockerデプロイメント、レスポンシブインターフェース。",
        },
      ],
    },
    projects: {
      label: "実績",
      headingBefore: "最近の",
      headingHighlight: "実績",
      headingAfter: "& ケーススタディ",
      projects: [
        { title: "MAGUCHI ロジスティクス", category: "Kotlin Multiplatform", description: "Jetpack Compose UIを使った物流機能を備えたマルチプラットフォームアプリ。", tag: "Kotlin" },
        { title: "フルスタックノートアプリ", category: "ウェブアプリ", description: "Reactフロントエンド + FastAPIバックエンド、ユーザー認証、オフライン対応、Dockerデプロイ。", tag: "React" },
        { title: "IoT Androidアプリ", category: "モバイルアプリ", description: "MVIアーキテクチャ、StateFlowによるリアルタイムデータストリーム、Jetpack ComposeのIoTアプリ。", tag: "Jetpack Compose" },
        { title: "エンタープライズ ソリューション", category: "エンタープライズ", description: "Bitskraftで構築 — クラウドインテグレーションを備えたエンタープライズクライアント向けスケーラブルなKotlinアプリ。", tag: "Kotlin" },
        { title: "Firebase モバイルアプリ", category: "モバイルアプリ", description: "Miracle Interfaceで開発 — リアルタイム機能を備えたFirebaseベースのモバイルアプリ。", tag: "Firebase" },
        { title: "クロスプラットフォームアプリ", category: "モバイル & ウェブ", description: "FlutterとKMPによる、プラットフォーム間でネイティブのような体験を届けるアプリ。", tag: "Flutter" },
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
