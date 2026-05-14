export type Lang = "en" | "zh";

type Dict = {
  nav: {
    products: string;
    about: string;
    mission: string;
    careers: string;
    github: string;
    contact: string;
  };
  hero: {
    chip: string;
    headline1: string;
    headline2: string;
    body: string;
    cta1: string;
    cta2: string;
    statVolume: string;
    statSlippage: string;
    statCountries: string;
    statSince: string;
  };
  products: {
    eyebrow: string;
    title: string;
    subtitle: string;
    byNumbers: string;
    statAnnualVolume: string;
    statPositiveSlippage: string;
    statCountries: string;
    statProtocols: string;
    statChains: string;
    statIntegrations: string;
    portus: { tagline: string; description: string };
    furucombo: { tagline: string; description: string };
    protocolink: { tagline: string; description: string };
    linkDocs: string;
    linkGithub: string;
  };
  about: {
    eyebrow: string;
    title: string;
    body: string;
    timeline: { year: string; body: string }[];
    factTeam: string;
    factBased: string;
    factFounded: string;
    factOpenSource: string;
    valueEngineering: string;
    valueTaipei: string;
  };
  mission: {
    eyebrow: string;
    title1: string;
    title2: string;
    body: string;
    beliefs: { title: string; body: string }[];
  };
  footer: {
    products: string;
    company: string;
    resources: string;
    about: string;
    mission: string;
    careers: string;
    contact: string;
    github: string;
    docs: string;
    tagline: string;
    rights: string;
    location: string;
  };
  careers: {
    chip: string;
    headline1: string;
    headline2: string;
    body: string;
    seeRoles: string;
    howWeWork: string;
    valuesTitles: string[];
    valuesDescriptions: string[];
    perksTitle: string;
    perks: { title: string; body: string }[];
    openRoles: string;
    positionsOpen: (n: number) => string;
    openings: { title: string; team: string; location: string; type: string }[];
    apply: string;
    noMatch: string;
    backHome: string;
  };
  themeToggle: { toLight: string; toDark: string };
  langToggle: { toEnglish: string; toChinese: string };
};

export const translations: Record<Lang, Dict> = {
  en: {
    nav: {
      products: "Products",
      about: "About",
      mission: "Mission",
      careers: "Careers",
      github: "GitHub",
      contact: "Contact",
    },
    hero: {
      chip: "DeFi Infrastructure · Since 2014",
      headline1: "Better technology,",
      headline2: "simpler finance.",
      body: "Dinngo Labs builds the rails that move money faster — from composable strategies to intent-based execution, our products power the next generation of financial infrastructure.",
      cta1: "Explore products",
      cta2: "We're hiring",
      statVolume: "Annual volume",
      statSlippage: "Positive slippage",
      statCountries: "Countries",
      statSince: "Since",
    },
    products: {
      eyebrow: "Products",
      title: "Infrastructure for the next era of DeFi.",
      subtitle:
        "Three products covering trade execution, composability, and developer integrations — used by builders and traders across 30+ countries.",
      byNumbers: "By the numbers",
      statAnnualVolume: "Annual volume",
      statPositiveSlippage: "Positive slippage",
      statCountries: "Countries",
      statProtocols: "Protocols",
      statChains: "Chains",
      statIntegrations: "Integrations",
      portus: {
        tagline: "Intent-based trade solver.",
        description:
          "Active on major intent protocols like CoW Protocol and UniswapX, Portus finds the optimal execution path and price for users on-chain. Processing over $11 billion in annual trade volume, serving users from 30+ countries with Europe and the US as primary markets.",
      },
      furucombo: {
        tagline: "DeFi aggregation platform.",
        description:
          "A drag-and-drop DeFi aggregation platform that lets users combine multiple protocol operations into a single transaction — no code required. Pioneered the “DeFi Lego” concept, with annual transaction volume exceeding NT$120 billion by 2021.",
      },
      protocolink: {
        tagline: "DeFi developer SDK & API.",
        description:
          "Developer-facing infrastructure offering highly composable APIs and SDKs. Integrate multiple DeFi protocol functionalities without writing smart contracts. Supports Ethereum, Arbitrum, Base, Polygon, Optimism and more.",
      },
      linkDocs: "Docs",
      linkGithub: "GitHub",
    },
    about: {
      eyebrow: "About",
      title: "A simple question, answered for a decade.",
      body: "Why can't exchanging assets between two people be faster and more intuitive? Every transformation since has revolved around one belief: better technology makes financial services simpler.",
      timeline: [
        {
          year: "2014",
          body: "Founder Hsuan-Ting Chu enters the internet industry, building a social payment app in San Francisco.",
        },
        {
          year: "2015",
          body: "Team expands to the US and begins thinking about a more fundamental problem — how to make asset exchange faster and more efficient.",
        },
        {
          year: "2017",
          body: "Dinngo Labs brings blockchain into its products, building a hybrid DEX and obtaining a FinCEN MSB license — the world's first DEX to hold one.",
        },
        {
          year: "2020",
          body: "Launch Furucombo, pioneering the “DeFi Lego” concept. Annual transaction volume exceeds NT$120 billion by 2021.",
        },
        {
          year: "Now",
          body: "Building Protocolink developer SDK and Portus trade solver — evolving from frontend products to the foundational layer of DeFi infrastructure.",
        },
      ],
      factTeam: "Team",
      factBased: "Based",
      factFounded: "Founded",
      factOpenSource: "Open source",
      valueEngineering: "Engineering-led",
      valueTaipei: "Taipei, Taiwan",
    },
    mission: {
      eyebrow: "Mission",
      title1: "Complex financial mechanisms,",
      title2: "hidden behind simple products.",
      body: "DeFi has the potential to reshape global financial infrastructure, but for most people it's still too complex. We hide blockchain's technical barriers behind the product, so users can focus on what they actually want to do.",
      beliefs: [
        {
          title: "What we're building",
          body: "DeFi is moving from “single protocols” to “intent-driven” execution. Users simply express their trading intent, and Solvers handle the rest. Dinngo Labs sits at the heart of this transformation — exploring proprietary liquidity products, agent-native interfaces, and next-generation DeFi infrastructure.",
        },
        {
          title: "Beyond solving",
          body: "We're not just a Solver company. We're moving from “executing trades for other protocols” to “owning our own liquidity and trading infrastructure,” building next-generation DeFi products that only a team with Solver capabilities could create.",
        },
        {
          title: "Engineering-driven",
          body: "Every team member is expected to understand the full product picture, participate in strategy discussions, and stay sharp on market dynamics. We value open and transparent communication — good decisions come from thorough information sharing and candid dialogue.",
        },
      ],
    },
    footer: {
      products: "Products",
      company: "Company",
      resources: "Resources",
      about: "About",
      mission: "Mission",
      careers: "Careers",
      contact: "Contact",
      github: "GitHub",
      docs: "Docs",
      tagline: "Better technology, simpler finance. Building DeFi infrastructure since 2014.",
      rights: "All rights reserved.",
      location: "Taipei · Worldwide",
    },
    careers: {
      chip: "We're hiring",
      headline1: "Build the future of DeFi",
      headline2: "with us.",
      body: "We're an engineering-driven team building DeFi infrastructure from Taipei. Our technical depth spans smart contract development, MEV research, on-chain trade routing, and intent-based architecture design.",
      seeRoles: "See open roles",
      howWeWork: "How we work",
      valuesTitles: ["Engineering driven", "Open & transparent", "Deep ownership", "DeFi native"],
      valuesDescriptions: [
        "We're an engineering-led team. Everyone is expected to understand the full product picture, participate in strategy discussions, and stay sharp on market dynamics.",
        "We value open and transparent communication. Good decisions come from thorough information sharing and candid dialogue.",
        "Every team member is more than just an executor. You own your domain end to end, from architecture to deployment.",
        "We use what we build. Deep technical expertise in smart contracts, MEV research, and intent-based systems.",
      ],
      perksTitle: "Perks",
      perks: [
        { title: "Remote friendly", body: "Work from anywhere — Taipei HQ for those who want it." },
        { title: "Token comp", body: "Aligned incentives across products and the team." },
        { title: "Conferences", body: "Ethereum and DeFi events worldwide, fully covered." },
        { title: "Open source", body: "Your work ships publicly under github.com/dinngo." },
      ],
      openRoles: "Open roles",
      positionsOpen: (n) => `${n} positions open`,
      openings: [
        { title: "Senior Solidity Engineer", team: "Portus", location: "Taipei / Remote", type: "Full-time" },
        { title: "Backend Engineer (Go)", team: "Portus", location: "Taipei / Remote", type: "Full-time" },
        { title: "Senior Frontend Engineer", team: "Furucombo", location: "Taipei / Remote", type: "Full-time" },
        { title: "DeFi Research Analyst", team: "Dinngo", location: "Taipei / Remote", type: "Full-time" },
      ],
      apply: "Apply",
      noMatch: "Don't see a match? Email",
      backHome: "Back home",
    },
    themeToggle: { toLight: "Switch to light mode", toDark: "Switch to dark mode" },
    langToggle: { toEnglish: "Switch to English", toChinese: "切換成中文" },
  },

  zh: {
    nav: {
      products: "產品",
      about: "關於",
      mission: "使命",
      careers: "招募",
      github: "GitHub",
      contact: "聯絡我們",
    },
    hero: {
      chip: "DeFi 基礎建設 · 自 2014 年",
      headline1: "更好的技術，",
      headline2: "更簡單的金融。",
      body: "Dinngo Labs 打造讓資金流動更快速的基礎建設 — 從可組合的策略到 intent-based 執行，我們的產品驅動下一代金融基礎建設。",
      cta1: "查看產品",
      cta2: "招募中",
      statVolume: "年成交量",
      statSlippage: "正向滑價",
      statCountries: "服務國家",
      statSince: "成立",
    },
    products: {
      eyebrow: "產品",
      title: "下一個世代 DeFi 的基礎建設。",
      subtitle:
        "三個產品涵蓋交易執行、可組合性與開發者整合 — 服務全球 30+ 國家的建構者與交易者。",
      byNumbers: "數據一覽",
      statAnnualVolume: "年成交量",
      statPositiveSlippage: "正向滑價",
      statCountries: "服務國家",
      statProtocols: "整合協議",
      statChains: "支援鏈",
      statIntegrations: "整合服務",
      portus: {
        tagline: "Intent-based 交易求解器。",
        description:
          "活躍於 CoW Protocol 與 UniswapX 等主流 intent 協議，Portus 在鏈上為使用者尋找最佳執行路徑與價格。年成交量超過 110 億美元，服務 30+ 國家，主要市場為歐洲與美國。",
      },
      furucombo: {
        tagline: "DeFi 聚合平台。",
        description:
          "拖放式 DeFi 聚合平台，讓使用者把多個協議操作組合為單筆交易 — 不需寫程式碼。開創「DeFi 樂高」概念，2021 年年交易量超過 1200 億新台幣。",
      },
      protocolink: {
        tagline: "DeFi 開發者 SDK 與 API。",
        description:
          "面向開發者的基礎建設，提供高度可組合的 API 與 SDK。不寫智慧合約即可整合多個 DeFi 協議功能。支援 Ethereum、Arbitrum、Base、Polygon、Optimism 等鏈。",
      },
      linkDocs: "文件",
      linkGithub: "GitHub",
    },
    about: {
      eyebrow: "關於",
      title: "一個簡單的問題，回答了十年。",
      body: "為什麼兩個人之間交換資產不能更快、更直覺？十年來的每一次轉型都圍繞著同一個信念：更好的技術讓金融服務更簡單。",
      timeline: [
        { year: "2014", body: "創辦人朱軒廷進入網路產業，在舊金山打造社交支付 App。" },
        { year: "2015", body: "團隊拓展到美國，開始思考更根本的問題 — 如何讓資產交換更快、更有效率。" },
        { year: "2017", body: "Dinngo Labs 將區塊鏈導入產品，打造混合式 DEX 並取得 FinCEN MSB 牌照 — 全球第一家持有 MSB 的 DEX。" },
        { year: "2020", body: "推出 Furucombo，開創「DeFi 樂高」概念。2021 年年交易量超過 1200 億新台幣。" },
        { year: "現在", body: "打造 Protocolink 開發者 SDK 與 Portus 交易求解器 — 從前端產品演進到 DeFi 基礎建設的底層。" },
      ],
      factTeam: "團隊",
      factBased: "據點",
      factFounded: "創立",
      factOpenSource: "開放原始碼",
      valueEngineering: "工程主導",
      valueTaipei: "台北，台灣",
    },
    mission: {
      eyebrow: "使命",
      title1: "複雜的金融機制，",
      title2: "隱藏在簡單的產品背後。",
      body: "DeFi 有重塑全球金融基礎建設的潛力，但對多數人而言仍然太複雜、太難用。我們把區塊鏈的技術門檻藏在產品背後，讓使用者專注在他們真正想做的事。",
      beliefs: [
        {
          title: "我們在打造什麼",
          body: "DeFi 正從「單一協議」走向「intent 驅動」的執行。使用者只需表達交易意圖，Solver 處理其餘的事。Dinngo Labs 處於這個轉型的核心 — 探索自有流動性產品、agent-native 介面與下一代 DeFi 基礎建設。",
        },
        {
          title: "超越 Solver",
          body: "我們不只是一家 Solver 公司。我們從「為其他協議執行交易」走向「擁有自己的流動性與交易基礎建設」，打造只有具備 Solver 能力的團隊才能創造的下一代 DeFi 產品。",
        },
        {
          title: "工程驅動",
          body: "每位團隊成員都被期待理解完整的產品輪廓、參與策略討論、保持對市場動態的敏銳。我們重視開放透明的溝通 — 好的決策來自充分的資訊分享與坦誠對話。",
        },
      ],
    },
    footer: {
      products: "產品",
      company: "公司",
      resources: "資源",
      about: "關於",
      mission: "使命",
      careers: "招募",
      contact: "聯絡",
      github: "GitHub",
      docs: "文件",
      tagline: "更好的技術，更簡單的金融。自 2014 年打造 DeFi 基礎建設。",
      rights: "保留所有權利。",
      location: "台北 · 全球",
    },
    careers: {
      chip: "招募中",
      headline1: "與我們一起打造",
      headline2: "DeFi 的未來。",
      body: "我們是一個工程驅動的團隊，在台北打造 DeFi 基礎建設。技術深度涵蓋智慧合約開發、MEV 研究、鏈上交易路由與 intent-based 架構設計。",
      seeRoles: "查看職缺",
      howWeWork: "我們如何工作",
      valuesTitles: ["工程驅動", "開放透明", "深度自主", "DeFi 原生"],
      valuesDescriptions: [
        "我們是工程主導的團隊。每個人都被期待理解完整的產品輪廓、參與策略討論、保持對市場動態的敏銳。",
        "我們重視開放透明的溝通。好的決策來自充分的資訊分享與坦誠對話。",
        "每位成員都不只是執行者。你擁有自己領域的完整主導權，從架構設計到部署上線。",
        "我們使用自己打造的東西。深度技術專業橫跨智慧合約、MEV 研究、intent-based 系統。",
      ],
      perksTitle: "福利",
      perks: [
        { title: "遠端友善", body: "在任何地方工作 — 想進辦公室的話台北總部歡迎你。" },
        { title: "代幣分紅", body: "產品與團隊的激勵對齊。" },
        { title: "出國研討會", body: "全球 Ethereum 與 DeFi 活動全額補助。" },
        { title: "開放原始碼", body: "你的工作會公開發佈在 github.com/dinngo。" },
      ],
      openRoles: "公開職缺",
      positionsOpen: (n) => `${n} 個職缺開放中`,
      openings: [
        { title: "資深 Solidity 工程師", team: "Portus", location: "台北 / 遠端", type: "全職" },
        { title: "後端工程師 (Go)", team: "Portus", location: "台北 / 遠端", type: "全職" },
        { title: "資深前端工程師", team: "Furucombo", location: "台北 / 遠端", type: "全職" },
        { title: "DeFi 研究分析師", team: "Dinngo", location: "台北 / 遠端", type: "全職" },
      ],
      apply: "應徵",
      noMatch: "沒有適合的職缺？寄信給",
      backHome: "返回首頁",
    },
    themeToggle: { toLight: "切換成淺色", toDark: "切換成深色" },
    langToggle: { toEnglish: "Switch to English", toChinese: "切換成中文" },
  },
};
