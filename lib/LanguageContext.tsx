"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

type Language = "en" | "ja";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

// 翻訳データ
const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.skills": "Skills",
    "nav.experience": "Experience",
    "nav.work": "Work",
    "nav.contact": "Contact",

    // Banner
    "banner.greeting": "I am a",
    "banner.role1": "Software Engineer",
    "banner.role2": "Product Developer",
    "banner.description":
      "Hello, I'm Yuta Yoshinaga. I work as a software engineer at an IT company, specializing in backend development and excelling in scalable and robust system design.\n\nIn contract development, I have been involved in a wide range of projects from web and mobile app development to creating landing pages and corporate websites, consistently handling everything from technology selection to implementation and operation.\n\nI also founded Newr LLC and am working on developing EatPass, our own product. I have a strong interest in launching new businesses and creating products that solve problems, aiming to create valuable experiences through technology.",
    "banner.contactMe": "Contact me",
    "banner.myPortfolio": "Company Website",

    // Skills
    "skills.subtitle": "Technologies I've worked with",
    "skills.title": "Skills.",

    // Experience
    "experience.subtitle": "What I have done so far",
    "experience.title": "Work Experience.",

    // Work
    "work.subtitle": "Featured Projects & Applications",
    "work.title": "My Latest Work.",
    "work.description":
      "Here are some of the projects I've worked on recently. Each project represents a unique challenge and showcases different technologies and methodologies I've employed to create innovative solutions.",
    "work.viewAll": "View All Projects",
    "work.viewProject": "View Project",
    "work.ctaTitle": "Ready to collaborate?",
    "work.ctaDescription":
      "I'm always interested in new opportunities and exciting projects.\n\nLet's discuss how we can work together to bring your ideas to life.",
    "work.getInTouch": "Get In Touch",

    // Contact
    "contact.subtitle": "Get in touch",
    "contact.title": "Contact",
    "contact.description":
      "If you would like to contact me, please send an e-mail to the following e-mail address",
    "contact.button": "Go to Contact Form",

    // Projects
    "project.gopass.description":
      "A fast-pass ticket service for restaurants that lets you skip the line and enter popular restaurants without waiting.",
    "project.tumikin.description":
      "A fitness RPG app combining workout tracking and meal logging. Train your character to grow and enjoy on both mobile and web.",
    "project.procra.description":
      "An innovative mobile application for AI prompt management and optimization with intuitive user interface and cloud synchronization.",
    "project.portfolio.description":
      "A modern, responsive portfolio website showcasing professional experience and projects with smooth animations and clean design.",
    "project.aio.description":
      "A corporate website for AIO countermeasures, providing information and solutions.",
    "project.adventura.description":
      "An RPG-style task management application that gamifies productivity with engaging quests and character progression.",
    "project.newr.description":
      "The official website for Newr LLC, showcasing company services, philosophy, and products including EatPass.",
    "project.aioDiagnostic.description":
      "A tool that diagnoses your website's AIO optimization score and visualizes areas for improvement.",
    "project.yureate.description":
      "The official website for Yureate LLC, showcasing contract development, in-house products, and technical consulting services.",
    "project.category.webapp": "Web Application",
    "project.category.website": "Website",
    "project.category.mobile": "Mobile App",
    "project.category.portfolio": "Portfolio",

    // Experience Details
    "exp.kyutech.title": "University",
    "exp.kyutech.company": "Kyushu Institute of Technology",
    "exp.kyutech.date": "March 2020 - April 2024",
    "exp.kyutech.point1":
      "I became interested in programming in a university class and started teaching myself.",
    "exp.kyutech.point2": "I worked as an intern at several companies.",

    "exp.fusic.title": "PHP Developer",
    "exp.fusic.company": "Fusic",
    "exp.fusic.date": "June 2022 - September 2022",
    "exp.fusic.point1":
      "I was assigned to an actual project for the first time in my life.",
    "exp.fusic.point2":
      "I gained experience in everything from requirements definition and screen design to development.",
    "exp.fusic.point3": "I also have experience with Laravel, PHP framework.",

    "exp.mf.title": "Ruby Developer",
    "exp.mf.company": "Money Forward",
    "exp.mf.date": "December 2022 - August 2023",
    "exp.mf.point1": "Learned Ruby and Rails for the first time.",
    "exp.mf.point2": "Created a financial planner booking website using Rails.",
    "exp.mf.point3":
      "Experience in developing management screens for payment services using Rails.",

    "exp.dmm.title": "Go Developer",
    "exp.dmm.company": "DMM.com",
    "exp.dmm.date": "October 2023 - November 2026",
    "exp.dmm.point1":
      "Experience in developing video distribution sites using Go.",
    "exp.dmm.point2":
      "I built a server using GraphQL and gRPC for the first time and learned database operations using redis and cloudspanner, GCP in actual project.",
    "exp.dmm.point3": "Have experience leading projects",

    "exp.nook.title": "Python Developer",
    "exp.nook.company": "Nook",
    "exp.nook.date": "March 2025 - November 2025",
    "exp.nook.point1": "Participated as a side job",
    "exp.nook.point2":
      "Developing backend services for a secondary-distribution clothing platform using Python.",
    "exp.nook.point3":
      "Building and maintaining infrastructure pipelines on AWS and GCP.",

    "exp.newr.title": "CTO",
    "exp.newr.company": "Newr LLC",
    "exp.newr.date": "December 2025 - April 2026",
    "exp.newr.point1": "Founded Newr LLC",
    "exp.newr.point2": "Leading technology strategy and development as CTO",
    "exp.newr.point3":
      "Handling all development from in-house product implementation to contract development",

    "exp.yureate.title": "CEO",
    "exp.yureate.company": "Yureate LLC",
    "exp.yureate.date": "May 2026 - Present",
    "exp.yureate.point1": "Founded Yureate LLC",
    "exp.yureate.point2":
      "Primarily engaged in contract development, while also developing in-house products",
    "exp.yureate.point3": "Handling all development-related work",

    "exp.cyberagent.title": "Software Engineer",
    "exp.cyberagent.company": "CyberAgent",
    "exp.cyberagent.date": "December 2026 - Present",
    "exp.cyberagent.point1":
      "Developing features for a product that maximizes advertising effectiveness",
    "exp.cyberagent.point2": "Development using Python and AWS",
  },
  ja: {
    // Navigation
    "nav.home": "Home",
    "nav.skills": "Skills",
    "nav.experience": "Experience",
    "nav.work": "Work",
    "nav.contact": "Contact",

    // Banner
    "banner.greeting": "I am a",
    "banner.role1": "Software Engineer",
    "banner.role2": "Product Developer",
    "banner.description":
      "はじめまして、吉永湧太です。IT企業でソフトウェアエンジニアとして働いており、バックエンド開発を中心に、スケーラブルで堅牢なシステム設計を得意としています。\n\n受託開発では、Webアプリ・モバイルアプリの開発から、LP・企業サイトなどの制作まで、幅広い領域のプロジェクトに携わり、技術選定から実装、運用まで一貫して担当しています。\n\nまた、合同会社Newrを創立し、自社プロダクトである EatPass の開発にも取り組んでいます。新規事業の立ち上げや課題解決に向けたプロダクトの創造に強い関心があり、技術を通じて価値ある体験を生み出すことを目指しています。",
    "banner.contactMe": "お問い合わせ",
    "banner.myPortfolio": "会社HPへ",

    // Skills
    "skills.subtitle": "使用してきた技術",
    "skills.title": "スキル.",

    // Experience
    "experience.subtitle": "これまでの経歴",
    "experience.title": "職務経歴.",

    // Work
    "work.subtitle": "主なプロジェクト・アプリケーション",
    "work.title": "制作物.",
    "work.description":
      "最近取り組んだプロジェクトをご紹介します。それぞれのプロジェクトは独自の課題を持ち、革新的なソリューションを生み出すために様々な技術や手法を活用しています。",
    "work.viewAll": "全てのプロジェクトを見る",
    "work.viewProject": "プロジェクトを見る",
    "work.ctaTitle": "一緒に働きませんか？",
    "work.ctaDescription":
      "新しい機会やエキサイティングなプロジェクトに常に興味があります。\n\nあなたのアイデアを形にするために、一緒に働きましょう。",
    "work.getInTouch": "お問い合わせ",

    // Contact
    "contact.subtitle": "お問い合わせ",
    "contact.title": "連絡先",
    "contact.description":
      "ご連絡いただける場合は、以下のメールアドレスにお問い合わせください",
    "contact.button": "お問い合わせフォームへ",

    // Projects
    "project.gopass.description":
      "飲食店に特化した優先入店チケットサービス。行列をスキップして、人気店に待ち時間なく入店できる。",
    "project.tumikin.description":
      "筋トレ×食事記録×RPGのフィットネスアプリ。トレーニングでキャラが成長し、モバイル・Webの両方で利用できる。",
    "project.procra.description":
      "直感的なUIとクラウド同期機能を備えた、AIプロンプト管理・最適化のための革新的なモバイルアプリケーション。",
    "project.portfolio.description":
      "スムーズなアニメーションとクリーンなデザインで、職務経歴やプロジェクトを紹介するモダンでレスポンシブなポートフォリオサイト。",
    "project.aio.description":
      "AIO対策に関する情報とソリューションを提供する企業サイト。",
    "project.adventura.description":
      "RPG風のタスク管理アプリ。クエストやキャラクター成長要素を取り入れて、生産性をゲーミフィケーションする。",
    "project.newr.description":
      "合同会社Newrの公式サイト。会社のサービス、理念、EatPassを含むプロダクトを紹介。",
    "project.aioDiagnostic.description":
      "WebサイトのAIO対策スコアを診断し、改善点を可視化するツール",
    "project.yureate.description":
      "合同会社Yureateの公式サイト。受託開発・自社プロダクト・技術コンサルなどのサービスと実績を紹介。",
    "project.category.webapp": "Webアプリ",
    "project.category.website": "WEBサイト",
    "project.category.mobile": "モバイルアプリ",
    "project.category.portfolio": "ポートフォリオ",

    // Experience Details
    "exp.kyutech.title": "大学",
    "exp.kyutech.company": "九州工業大学",
    "exp.kyutech.date": "2020年3月 - 2024年4月",
    "exp.kyutech.point1": "大学の授業でプログラミングに興味を持ち、独学を開始",
    "exp.kyutech.point2": "複数の企業でインターンとして従事",

    "exp.fusic.title": "PHPエンジニア",
    "exp.fusic.company": "株式会社Fusic",
    "exp.fusic.date": "2022年6月 - 2022年9月",
    "exp.fusic.point1": "初めて実際のプロジェクトに配属",
    "exp.fusic.point2": "要件定義や画面設計から開発まで、一連の業務を担当",
    "exp.fusic.point3": "PHPフレームワークのLaravelの経験あり",

    "exp.mf.title": "Rubyエンジニア",
    "exp.mf.company": "株式会社マネーフォワード",
    "exp.mf.date": "2022年12月 - 2023年8月",
    "exp.mf.point1": "RubyとRailsを学習",
    "exp.mf.point2":
      "Railsを使用したファイナンシャルプランナー予約サイトの開発",
    "exp.mf.point3": "Railsを使用した決済サービスの管理画面開発を担当",

    "exp.dmm.title": "Goエンジニア",
    "exp.dmm.company": "合同会社DMM.com",
    "exp.dmm.date": "2023年10月 - 2026年11月",
    "exp.dmm.point1": "Goを使用した動画配信サイトの開発を担当",
    "exp.dmm.point2":
      "GraphQLとgRPCを使用したサーバー構築を担当し、実際のプロジェクトでRedis、Cloud Spanner、GCPを使用したデータベース操作を実装",
    "exp.dmm.point3": "案件のリード経験がある",

    "exp.nook.title": "Pythonエンジニア",
    "exp.nook.company": "株式会社Nook",
    "exp.nook.date": "2025年3月 - 2025年11月",
    "exp.nook.point1": "副業として参画",
    "exp.nook.point2":
      "Pythonを使用した二次流通アパレルプラットフォームのバックエンドサービスを開発",
    "exp.nook.point3": "AWSとGCPでのインフラパイプラインの構築・保守を担当",

    "exp.newr.title": "CTO",
    "exp.newr.company": "合同会社Newr",
    "exp.newr.date": "2025年12月 - 2026年4月",
    "exp.newr.point1": "合同会社Newrを創立",
    "exp.newr.point2": "CTOとして技術戦略と開発をリード",
    "exp.newr.point3": "自社プロダクトの実装から受託開発まで、開発を全て担当",

    "exp.yureate.title": "CEO",
    "exp.yureate.company": "合同会社Yureate",
    "exp.yureate.date": "2026年5月 - 現在",
    "exp.yureate.point1": "合同会社Yureateを創立",
    "exp.yureate.point2": "受託開発を主に、自社プロダクトの開発も行なっている",
    "exp.yureate.point3": "開発に関する業務は全て担当",

    "exp.cyberagent.title": "ソフトウェアエンジニア",
    "exp.cyberagent.company": "株式会社サイバーエージェント",
    "exp.cyberagent.date": "2026年12月 - 現在",
    "exp.cyberagent.point1": "広告効果を最大化するプロダクトの機能開発",
    "exp.cyberagent.point2": "PythonとAWSを用いた開発",
  },
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    // ローカルストレージから言語設定を読み込む
    const savedLanguage = localStorage.getItem("language") as Language;
    if (savedLanguage && (savedLanguage === "en" || savedLanguage === "ja")) {
      setLanguageState(savedLanguage);
    }
    // デフォルトは英語（"en"）のまま
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
