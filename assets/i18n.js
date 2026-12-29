(function () {
  var STORAGE_KEY = "nbl_lang";

  var LANGUAGES = [
    { code: "en", label: "English", shortLabel: "EN" },
    { code: "zh-CN", label: "简体中文", shortLabel: "简中" },
    { code: "zh-TW", label: "繁體中文", shortLabel: "繁中" },
    { code: "ja", label: "日本語", shortLabel: "日本語" },
    { code: "ko", label: "한국어", shortLabel: "한국어" },
    { code: "de", label: "Deutsch", shortLabel: "DE" },
    { code: "es", label: "Español", shortLabel: "ES" }
  ];

  var TRANSLATIONS = {
    en: {
      "meta.homeTitle": "NeatBoxLabs — Privacy-First Tools for Creators & Researchers",
      "meta.homeDesc": "NeatBoxLabs is an independent software studio building focused, privacy-first browser extensions and web tools: QuickBlur, CleanScript, and TermNote.",
      "meta.privacyTitle": "Privacy Overview — NeatBoxLabs",
      "meta.privacyDesc": "Privacy overview for NeatBoxLabs (neatboxlabs.com) and links to individual product privacy policies for QuickBlur, CleanScript, and TermNote.",

      "nav.products": "Products",
      "nav.principles": "Principles",
      "nav.support": "Support",
      "nav.privacy": "Privacy",
      "nav.langAria": "Select language",

      "hero.badge": "Independent Software Studio",
      "hero.title": "Focused, privacy-first tools for creators & researchers.",
      "hero.subtitle": "NeatBoxLabs builds lightweight browser extensions and web apps designed to solve one workflow cleanly — fast, local-first, and free from unnecessary bloat.",
      "hero.ctaPrimary": "Explore Products ↓",

      "products.kicker": "Products",
      "products.title": "Tools by NeatBoxLabs",
      "products.sub": "Every tool runs directly on its dedicated subdomain with transparent privacy policies and instant start.",

      "qb.badge": "Chrome & Edge Extension",
      "qb.tagline": "Real-time webpage privacy shield for screen sharing, live demos, and video recording.",
      "qb.f1": "Click to blur sensitive emails, names, charts, or draw custom blur boxes",
      "qb.f2": "Stays anchored inside scrollable apps like Gmail, Notion, Slack & YouTube Studio",
      "qb.f3": "100% local browser processing with zero account required",
      "qb.cta": "Visit QuickBlur",

      "cs.badge": "Chrome & Edge Extension",
      "cs.tagline": "Local YouTube transcript extractor, filtered comment exporter, and one-click AI Research Packs.",
      "cs.f1": "Extract clean manual & auto YouTube captions into fluent paragraphs or [mm:ss] text",
      "cs.f2": "Filter comments by likes, remove spam & duplicates, export CSV or Markdown",
      "cs.f3": "Build structured AI Research Packs for ChatGPT, Gemini, Claude & NotebookLM",
      "cs.cta": "Visit CleanScript",

      "tn.badge": "Web App · PWA",
      "tn.tagline": "Glossary-locked bilingual SRT/VTT subtitles and timestamped Markdown study notes.",
      "tn.f1": "Lock proper nouns, AI acronyms & product models with preset or 5-second AI glossaries",
      "tn.f2": "Upload SRT/VTT subtitles or podcast audio and preserve exact millisecond timecodes",
      "tn.f3": "Export bilingual SRT/VTT subtitles and structured Markdown study notes",
      "tn.cta": "Open TermNote",

      "links.chromeStore": "Chrome Web Store",
      "links.edgeStore": "Edge Add-ons",
      "links.privacy": "Privacy",
      "links.webApp": "termnote.neatboxlabs.com",

      "principles.kicker": "How We Build",
      "principles.title": "Our Studio Principles",
      "p1.title": "Privacy by Default",
      "p1.desc": "Our browser extensions run locally inside your browser with minimal permissions, no forced accounts, and no background tracking.",
      "p2.title": "Single-Purpose Craft",
      "p2.desc": "Each product focuses on one concrete pain point — privacy masking, YouTube research, or glossary-accurate bilingual notes — without bloated dashboards.",
      "p3.title": "Transparent Licensing",
      "p3.desc": "Generous free tiers so you can test every tool right away, paired with straightforward Pro upgrades handled via Creem and responsive email support.",

      "support.title": "Need help, license support, or refund assistance?",
      "support.desc": "Reach out anytime for Pro license activation help, refund requests, bug reports, feature feedback, or browser store verification inquiries.",
      "support.privacyBtn": "Privacy Overview",

      "footer.rights": "All rights reserved.",

      "privacy.back": "← Back to NeatBoxLabs",
      "privacy.title": "Privacy Overview",
      "privacy.updated": "Last updated: December 30, 2026",
      "privacy.s1Title": "1. This Website (neatboxlabs.com)",
      "privacy.s1Body": "The NeatBoxLabs homepage is a static informational site hosted on GitHub Pages. It does not set advertising cookies, does not run third-party behavioral analytics trackers, and does not require user accounts. Your language preference is stored solely in your browser's localStorage when you switch languages.",
      "privacy.s2Title": "2. Product-Specific Privacy Policies",
      "privacy.s2Intro": "Each NeatBoxLabs product has its own dedicated privacy documentation:",
      "privacy.s3Title": "3. Payments & Licensing",
      "privacy.s3Before": "Optional Pro upgrades and license activations are processed by ",
      "privacy.s3After": ". NeatBoxLabs does not store your credit card or payment details.",
      "privacy.s4Title": "4. Contact",
      "privacy.s4Before": "For privacy questions, data inquiries, or support requests, email us at ",
      "privacy.s4After": "."
    },

    "zh-CN": {
      "meta.homeTitle": "NeatBoxLabs — 面向创作者与研究者的轻量、隐私优先工具集",
      "meta.homeDesc": "NeatBoxLabs 是一家独立效率工具工作室，打造轻量、隐私优先的浏览器扩展与 Web 工具：QuickBlur、CleanScript 与 TermNote。",
      "meta.privacyTitle": "隐私总览 — NeatBoxLabs",
      "meta.privacyDesc": "NeatBoxLabs (neatboxlabs.com) 隐私说明及 QuickBlur、CleanScript、TermNote 各产品独立隐私政策入口。",

      "nav.products": "产品矩阵",
      "nav.principles": "产品理念",
      "nav.support": "支持与联系",
      "nav.privacy": "隐私说明",
      "nav.langAria": "选择语言",

      "hero.badge": "独立效率工具工作室",
      "hero.title": "面向创作者与研究者的轻量、隐私优先工具集。",
      "hero.subtitle": "NeatBoxLabs 专注于打造小而美的浏览器扩展与 Web 工具——本地优先、即开即用、不强迫注册，把每一个具体工作流做到干净利落。",
      "hero.ctaPrimary": "浏览全部产品 ↓",

      "products.kicker": "产品矩阵",
      "products.title": "NeatBoxLabs 旗下工具",
      "products.sub": "每款产品均托管在独立子域名，提供透明的隐私政策与免注册即时体验。",

      "qb.badge": "Chrome & Edge 扩展",
      "qb.tagline": "面向录屏、投屏与产品演示的网页实时隐私打码护盾。",
      "qb.f1": "一键模糊邮箱、姓名、数据图表，或自由框选局部区域打码",
      "qb.f2": "自动跟随 Gmail、Notion、Slack、YouTube Studio 等内部滚动容器",
      "qb.f3": "100% 浏览器本地实时处理，无需登录账号",
      "qb.cta": "访问 QuickBlur",

      "cs.badge": "Chrome & Edge 扩展",
      "cs.tagline": "YouTube 字幕清洗提取、高赞评论导出与一键 AI 研究资料包工具。",
      "cs.f1": "提取并合并手动/自动字幕为流畅段落，支持切换 [mm:ss] 时间戳",
      "cs.f2": "按点赞数筛选评论、自动去重与过滤广告链接，导出 CSV / Markdown",
      "cs.f3": "一键生成适配 ChatGPT、Gemini、Claude 与 NotebookLM 的结构化研究包",
      "cs.cta": "访问 CleanScript",

      "tn.badge": "Web 应用 · PWA",
      "tn.tagline": "专有名词锁定的双语 SRT/VTT 字幕与带时间戳 Markdown 讲义工具。",
      "tn.f1": "结合预置行业词包与 5 秒 AI 抽活词，强制锁定产品型号与专业术语",
      "tn.f2": "支持上传 SRT/VTT 字幕或播客音频，完整保留毫秒级原始时间轴",
      "tn.f3": "导出双语 SRT/VTT 字幕与附带术语表的结构化 Markdown 学习讲义",
      "tn.cta": "打开 TermNote",

      "links.chromeStore": "Chrome 商店",
      "links.edgeStore": "Edge 商店",
      "links.privacy": "隐私政策",
      "links.webApp": "termnote.neatboxlabs.com",

      "principles.kicker": "构建原则",
      "principles.title": "我们的产品理念",
      "p1.title": "默认保护隐私",
      "p1.desc": "浏览器扩展均采用最小权限与本地处理架构，不强制注册账号，不收集无关浏览数据。",
      "p2.title": "专注单一场景",
      "p2.desc": "每款工具只解决一个高频刚需——实时打码、YouTube 调研或锁词双语笔记，拒绝臃肿功能堆砌。",
      "p3.title": "透明定价与支持",
      "p3.desc": "提供充裕的免费版先体验再升级，Pro 授权由 Creem 安全处理，并由邮件直接响应售后与退款支持。",

      "support.title": "需要帮助、授权激活或退款支持？",
      "support.desc": "无论是 Pro 激活问题、退款申请、Bug 反馈、功能建议还是应用商店审核联系，欢迎随时发邮件联系我们。",
      "support.privacyBtn": "隐私总览",

      "footer.rights": "保留所有权利。",

      "privacy.back": "← 返回 NeatBoxLabs 首页",
      "privacy.title": "隐私总览",
      "privacy.updated": "最后更新：2026 年 12 月 30 日",
      "privacy.s1Title": "1. 本网站（neatboxlabs.com）",
      "privacy.s1Body": "NeatBoxLabs 官网是托管于 GitHub Pages 的纯静态信息页。本站不设置广告 Cookie，不接入第三方行为追踪分析脚本，也无需注册账号。仅在你手动切换语言时，会将语言偏好保存在浏览器的 localStorage 中。",
      "privacy.s2Title": "2. 各产品独立隐私政策",
      "privacy.s2Intro": "NeatBoxLabs 旗下每款产品均提供独立的隐私说明文档：",
      "privacy.s3Title": "3. 支付与授权许可",
      "privacy.s3Before": "可选的 Pro 升级与授权激活由 ",
      "privacy.s3After": " 安全处理。NeatBoxLabs 不会存储你的银行卡或支付详情。",
      "privacy.s4Title": "4. 联系我们",
      "privacy.s4Before": "如有隐私疑问、数据咨询或售后支持需求，请发送邮件至 ",
      "privacy.s4After": "。"
    },

    "zh-TW": {
      "meta.homeTitle": "NeatBoxLabs — 專為創作者與研究者打造的輕量、隱私優先工具集",
      "meta.homeDesc": "NeatBoxLabs 是獨立效率工具工作室，打造輕量且注重隱私的瀏覽器擴充功能與 Web 工具：QuickBlur、CleanScript 與 TermNote。",
      "meta.privacyTitle": "隱私總覽 — NeatBoxLabs",
      "meta.privacyDesc": "NeatBoxLabs (neatboxlabs.com) 隱私說明與 QuickBlur、CleanScript、TermNote 各產品獨立隱私政策連結。",

      "nav.products": "產品矩陣",
      "nav.principles": "產品理念",
      "nav.support": "支援與聯絡",
      "nav.privacy": "隱私說明",
      "nav.langAria": "選擇語言",

      "hero.badge": "獨立效率工具工作室",
      "hero.title": "專為創作者與研究者打造的輕量、隱私優先工具集。",
      "hero.subtitle": "NeatBoxLabs 專注開發輕巧好用的瀏覽器擴充功能與 Web 工具——本地優先、免註冊即開即用，俐落解決每一個核心工作流程。",
      "hero.ctaPrimary": "瀏覽所有產品 ↓",

      "products.kicker": "產品矩陣",
      "products.title": "NeatBoxLabs 旗下工具",
      "products.sub": "每款產品皆部署於獨立子網域，具備透明的隱私政策，打開即可使用。",

      "qb.badge": "Chrome & Edge 擴充功能",
      "qb.tagline": "專為螢幕錄影、分享畫面與產品展示設計的網頁即時隱私模糊護盾。",
      "qb.f1": "點擊即可模糊敏感信箱、姓名、圖表，或自由框選自訂模糊區域",
      "qb.f2": "自動貼合 Gmail、Notion、Slack、YouTube Studio 等內部捲動容器",
      "qb.f3": "100% 於瀏覽器本地即時處理，無須註冊登入帳號",
      "qb.cta": "前往 QuickBlur",

      "cs.badge": "Chrome & Edge 擴充功能",
      "cs.tagline": "本地 YouTube 字幕整理擷取、高讚留言匯出與一鍵 AI 研究資料包工具。",
      "cs.f1": "將手動與自動產生的 YouTube 字幕整理成流暢段落，可切換 [mm:ss] 時間戳",
      "cs.f2": "依按讚數篩選留言、去除重複與廣告連結，匯出為 CSV 或 Markdown",
      "cs.f3": "一鍵建立適用於 ChatGPT、Gemini、Claude 與 NotebookLM 的結構化研究包",
      "cs.cta": "前往 CleanScript",

      "tn.badge": "Web 應用 · PWA",
      "tn.tagline": "鎖定專有名詞的雙語 SRT/VTT 字幕與附時間戳 Markdown 學習講義工具。",
      "tn.f1": "結合預置產業詞庫與 5 秒 AI 活詞擷取，精準鎖定產品型號與專業術語",
      "tn.f2": "上傳 SRT/VTT 字幕或 Podcast 音訊，完整保留毫秒級原始時間軸",
      "tn.f3": "匯出雙語 SRT/VTT 字幕及附帶術語對照表的結構化 Markdown 講義",
      "tn.cta": "開啟 TermNote",

      "links.chromeStore": "Chrome 線上應用程式商店",
      "links.edgeStore": "Edge 附加元件",
      "links.privacy": "隱私權政策",
      "links.webApp": "termnote.neatboxlabs.com",

      "principles.kicker": "開發準則",
      "principles.title": "我們的工作室理念",
      "p1.title": "預設保護隱私",
      "p1.desc": "瀏覽器擴充功能皆以最小權限於本地執行，不強迫註冊帳號，也不在背景追蹤使用行為。",
      "p2.title": "專注單一場景",
      "p2.desc": "每款產品只專注解決一個具體痛點——即時打碼、YouTube 內容研究或鎖詞雙語筆記，拒絕臃腫介面。",
      "p3.title": "透明授權與支援",
      "p3.desc": "提供充裕免費額度先試用再決定，Pro 方案由 Creem 安全處理，並由電子郵件直接提供售後與退款支援。",

      "support.title": "需要協助、授權啟用或退款支援？",
      "support.desc": "無論是 Pro 授權啟用問題、退款申請、錯誤回報、功能建議或商店審核聯繫，歡迎隨時寄信與我們聯絡。",
      "support.privacyBtn": "隱私總覽",

      "footer.rights": "保留所有權利。",

      "privacy.back": "← 返回 NeatBoxLabs 首頁",
      "privacy.title": "隱私總覽",
      "privacy.updated": "最後更新：2026 年 12 月 30 日",
      "privacy.s1Title": "1. 本網站（neatboxlabs.com）",
      "privacy.s1Body": "NeatBoxLabs 官方首頁為託管於 GitHub Pages 的靜態資訊網站。本網站不設定廣告 Cookie、不載入第三方行為追蹤分析工具，也不要求建立帳號。僅在您手動切換語言時，會將語言偏好儲存在瀏覽器的 localStorage 中。",
      "privacy.s2Title": "2. 各產品獨立隱私權政策",
      "privacy.s2Intro": "NeatBoxLabs 旗下每款產品皆備有專屬的隱私權說明文件：",
      "privacy.s3Title": "3. 付款與授權處理",
      "privacy.s3Before": "選購的 Pro 升級與授權啟用皆交由 ",
      "privacy.s3After": " 安全處理。NeatBoxLabs 不會儲存您的信用卡或付款資訊。",
      "privacy.s4Title": "4. 聯絡我們",
      "privacy.s4Before": "如有任何隱私疑問、資料查詢或客服需求，歡迎來信至 ",
      "privacy.s4After": "。"
    },

    ja: {
      "meta.homeTitle": "NeatBoxLabs — クリエイターとリサーチャーのためのプライバシー重視ツール",
      "meta.homeDesc": "NeatBoxLabsは、QuickBlur・CleanScript・TermNoteなどの軽量でプライバシー重視のブラウザ拡張機能とWebツールを開発する独立系ソフトウェアスタジオです。",
      "meta.privacyTitle": "プライバシー概要 — NeatBoxLabs",
      "meta.privacyDesc": "NeatBoxLabs (neatboxlabs.com) のプライバシー概要と、QuickBlur・CleanScript・TermNote各製品のプライバシーポリシーへのリンク。",

      "nav.products": "製品一覧",
      "nav.principles": "開発方針",
      "nav.support": "サポート",
      "nav.privacy": "プライバシー",
      "nav.langAria": "言語を選択",

      "hero.badge": "独立系ソフトウェアスタジオ",
      "hero.title": "クリエイターと研究者のための、軽量・プライバシー重視ツール。",
      "hero.subtitle": "NeatBoxLabsは、ひとつのワークフローを美しく解決する軽量ブラウザ拡張機能とWebアプリを開発しています。高速・ローカル優先・余計な機能なし。",
      "hero.ctaPrimary": "製品を見る ↓",

      "products.kicker": "製品一覧",
      "products.title": "NeatBoxLabs のツール",
      "products.sub": "各ツールは専用サブドメインで提供され、透明性の高いプライバシーポリシーですぐに使い始められます。",

      "qb.badge": "Chrome & Edge 拡張機能",
      "qb.tagline": "画面共有・デモ・録画中に機密情報をリアルタイムで隠すプライバシーシールド。",
      "qb.f1": "メール・氏名・グラフをクリックで即ぼかし、カスタム範囲の指定にも対応",
      "qb.f2": "Gmail・Notion・Slack・YouTube Studio内のスクロールにも自動で追従",
      "qb.f3": "100%ブラウザ内ローカル処理、アカウント登録不要",
      "qb.cta": "QuickBlur を見る",

      "cs.badge": "Chrome & Edge 拡張機能",
      "cs.tagline": "YouTube字幕の整形抽出、コメントのフィルタ書き出し、AIリサーチパック生成ツール。",
      "cs.f1": "手動・自動字幕を読みやすい段落や [mm:ss] タイムスタンプ付きテキストに抽出",
      "cs.f2": "高評価数フィルタ・重複やスパム除去に対応し、CSV / Markdown で出力",
      "cs.f3": "ChatGPT・Gemini・Claude・NotebookLM向けの構造化リサーチパックをワンクリック作成",
      "cs.cta": "CleanScript を見る",

      "tn.badge": "Webアプリ · PWA",
      "tn.tagline": "専門用語を固定したバイリンガルSRT/VTT字幕＆タイムスタンプ付きMarkdownノート作成ツール。",
      "tn.f1": "業種別プリセット用語集と5秒AI用語抽出で、製品名や専門用語の訳ブレを防止",
      "tn.f2": "SRT/VTT字幕やポッドキャスト音声からミリ秒精度のタイムコードを維持して出力",
      "tn.f3": "対訳SRT/VTT字幕と用語一覧付きMarkdown学習ノートをまとめて書き出し",
      "tn.cta": "TermNote を開く",

      "links.chromeStore": "Chrome ウェブストア",
      "links.edgeStore": "Edge アドオン",
      "links.privacy": "プライバシー",
      "links.webApp": "termnote.neatboxlabs.com",

      "principles.kicker": "ものづくりの姿勢",
      "principles.title": "スタジオの開発原則",
      "p1.title": "プライバシー・バイ・デフォルト",
      "p1.desc": "ブラウザ拡張機能は最小権限かつローカル処理で動作し、強制ログインや不要なバックグラウンド追跡を行いません。",
      "p2.title": "単一目的への徹底",
      "p2.desc": "リアルタイムぼかし、YouTube調査、用語固定の対訳ノートなど、各ツールが1つの課題に集中し肥大化を防ぎます。",
      "p3.title": "明瞭なライセンスとサポート",
      "p3.desc": "十分に試せる無料枠とCreemによる明快なProアップグレード、そしてメールでの迅速なサポートを提供します。",

      "support.title": "サポート・ライセンス認証・返金のご相談はこちら",
      "support.desc": "Proライセンスの有効化、返金リクエスト、不具合報告、機能のご要望、ストア審査に関するお問い合わせはいつでもご連絡ください。",
      "support.privacyBtn": "プライバシー概要",

      "footer.rights": "All rights reserved.",

      "privacy.back": "← NeatBoxLabs ホームに戻る",
      "privacy.title": "プライバシー概要",
      "privacy.updated": "最終更新日：2026年12月30日",
      "privacy.s1Title": "1. 本ウェブサイト（neatboxlabs.com）",
      "privacy.s1Body": "NeatBoxLabs公式サイトはGitHub Pages上でホストされる静的情報サイトです。広告Cookieの設定、サードパーティの行動追跡トラッカーの実行、ユーザーアカウント登録の要求は一切行いません。言語を切り替えた場合のみ、選択内容がブラウザのlocalStorageに保存されます。",
      "privacy.s2Title": "2. 各製品のプライバシーポリシー",
      "privacy.s2Intro": "NeatBoxLabsの各製品には専用のプライバシーポリシーを用意しています。",
      "privacy.s3Title": "3. 決済およびライセンス管理",
      "privacy.s3Before": "任意のProアップグレードとライセンス認証は ",
      "privacy.s3After": " により安全に処理されます。NeatBoxLabsがクレジットカードや決済情報を保存することはありません。",
      "privacy.s4Title": "4. お問い合わせ",
      "privacy.s4Before": "プライバシーに関するご質問、データのお問い合わせ、サポートのご依頼は ",
      "privacy.s4After": " までメールでご連絡ください。"
    },

    ko: {
      "meta.homeTitle": "NeatBoxLabs — 크리에이터와 리서처를 위한 프라이버시 우선 도구",
      "meta.homeDesc": "NeatBoxLabs는 QuickBlur, CleanScript, TermNote 등 가볍고 프라이버시를 중시하는 브라우저 확장 프로그램과 웹 도구를 만드는 독립 소프트웨어 스튜디오입니다.",
      "meta.privacyTitle": "개인정보 보호 개요 — NeatBoxLabs",
      "meta.privacyDesc": "NeatBoxLabs (neatboxlabs.com) 개인정보 보호 개요 및 QuickBlur, CleanScript, TermNote 제품별 개인정보처리방침 안내.",

      "nav.products": "제품",
      "nav.principles": "개발 원칙",
      "nav.support": "지원",
      "nav.privacy": "개인정보 보호",
      "nav.langAria": "언어 선택",

      "hero.badge": "독립 소프트웨어 스튜디오",
      "hero.title": "크리에이터와 리서처를 위한 가볍고 프라이버시 중심의 도구.",
      "hero.subtitle": "NeatBoxLabs는 하나의 워크플로를 깔끔하게 해결하는 가벼운 브라우저 확장 프로그램과 웹 앱을 만듭니다. 빠르고 로컬 우선이며 불필요한 군더더기가 없습니다.",
      "hero.ctaPrimary": "제품 둘러보기 ↓",

      "products.kicker": "제품 라인업",
      "products.title": "NeatBoxLabs 도구 모음",
      "products.sub": "모든 도구는 전용 서브도메인에서 운영되며 투명한 개인정보 보호 정책으로 즉시 사용할 수 있습니다.",

      "qb.badge": "Chrome & Edge 확장",
      "qb.tagline": "화면 공유, 라이브 데모, 영상 녹화를 위한 실시간 웹페이지 프라이버시 블러 쉴드.",
      "qb.f1": "이메일, 이름, 차트를 클릭 한 번으로 가리거나 원하는 영역을 직접 블러 지정",
      "qb.f2": "Gmail, Notion, Slack, YouTube Studio 등 내부 스크롤 컨테이너에도 안정적으로 고정",
      "qb.f3": "계정 가입 없이 100% 브라우저 로컬에서 실시간 처리",
      "qb.cta": "QuickBlur 방문하기",

      "cs.badge": "Chrome & Edge 확장",
      "cs.tagline": "로컬 YouTube 자막 추출, 필터링 댓글 내보내기 및 원클릭 AI 리서치 팩 도구.",
      "cs.f1": "수동·자동 YouTube 자막을 매끄러운 문단 또는 [mm:ss] 타임스탬프 텍스트로 추출",
      "cs.f2": "좋아요 수 필터링, 중복·스팸 제거 후 CSV 또는 Markdown으로 내보내기",
      "cs.f3": "ChatGPT, Gemini, Claude, NotebookLM용 구조화 AI 리서치 팩을 원클릭 생성",
      "cs.cta": "CleanScript 방문하기",

      "tn.badge": "웹 앱 · PWA",
      "tn.tagline": "전문 용어 고정 이중언어 SRT/VTT 자막 및 타임스탬프 Markdown 학습 노트 웹 앱.",
      "tn.f1": "프리셋 업종 용어집과 5초 AI 용어 추출로 고유명사·제품명·약어를 정확히 고정",
      "tn.f2": "SRT/VTT 자막이나 팟캐스트 오디오에서 밀리초 단위 원본 타임코드를 그대로 유지",
      "tn.f3": "이중언어 SRT/VTT 자막과 용어표가 포함된 구조화 Markdown 노트 내보내기",
      "tn.cta": "TermNote 열기",

      "links.chromeStore": "Chrome 웹 스토어",
      "links.edgeStore": "Edge 추가 기능",
      "links.privacy": "개인정보 보호",
      "links.webApp": "termnote.neatboxlabs.com",

      "principles.kicker": "제작 철학",
      "principles.title": "스튜디오 원칙",
      "p1.title": "기본값으로서의 프라이버시",
      "p1.desc": "브라우저 확장 프로그램은 최소 권한으로 로컬에서 실행되며, 강제 회원가입이나 백그라운드 추적을 하지 않습니다.",
      "p2.title": "단일 목적의 완성도",
      "p2.desc": "실시간 블러, YouTube 리서치, 용어 고정 이중언어 노트 등 각 제품이 하나의 핵심 문제에만 집중합니다.",
      "p3.title": "투명한 라이선스와 지원",
      "p3.desc": "충분한 무료 기능으로 먼저 체험할 수 있으며, Creem을 통한 간편한 Pro 업그레이드와 신속한 이메일 지원을 제공합니다.",

      "support.title": "도움, 라이선스 활성화 또는 환불 지원이 필요하신가요?",
      "support.desc": "Pro 라이선스 활성화, 환불 요청, 버그 제보, 기능 제안 또는 스토어 심사 관련 문의는 언제든지 이메일로 연락해 주세요.",
      "support.privacyBtn": "개인정보 보호 개요",

      "footer.rights": "All rights reserved.",

      "privacy.back": "← NeatBoxLabs 홈으로 돌아가기",
      "privacy.title": "개인정보 보호 개요",
      "privacy.updated": "최종 업데이트: 2026년 12월 30일",
      "privacy.s1Title": "1. 본 웹사이트 (neatboxlabs.com)",
      "privacy.s1Body": "NeatBoxLabs 홈페이지는 GitHub Pages에서 호스팅되는 정적 안내 사이트입니다. 광고 쿠키를 설정하거나 서드파티 행동 추적 스크립트를 실행하지 않으며 계정도 요구하지 않습니다. 언어 설정만 사용자가 언어를 전환할 때 브라우저 localStorage에 저장됩니다.",
      "privacy.s2Title": "2. 제품별 개인정보처리방침",
      "privacy.s2Intro": "NeatBoxLabs의 각 제품은 별도의 개인정보 보호 문서를 제공합니다.",
      "privacy.s3Title": "3. 결제 및 라이선스",
      "privacy.s3Before": "선택적 Pro 업그레이드와 라이선스 활성화는 ",
      "privacy.s3After": "에서 안전하게 처리됩니다. NeatBoxLabs는 사용자의 신용카드나 결제 정보를 저장하지 않습니다.",
      "privacy.s4Title": "4. 문의하기",
      "privacy.s4Before": "개인정보 보호 질문, 데이터 문의 또는 지원 요청은 ",
      "privacy.s4After": "으로 이메일을 보내 주세요."
    },

    de: {
      "meta.homeTitle": "NeatBoxLabs — Datenschutzfreundliche Tools für Creator & Forschende",
      "meta.homeDesc": "NeatBoxLabs ist ein unabhängiges Software-Studio für schlanke, datenschutzfreundliche Browser-Erweiterungen und Web-Tools: QuickBlur, CleanScript und TermNote.",
      "meta.privacyTitle": "Datenschutzübersicht — NeatBoxLabs",
      "meta.privacyDesc": "Datenschutzübersicht für NeatBoxLabs (neatboxlabs.com) sowie Links zu den Datenschutzerklärungen von QuickBlur, CleanScript und TermNote.",

      "nav.products": "Produkte",
      "nav.principles": "Prinzipien",
      "nav.support": "Support",
      "nav.privacy": "Datenschutz",
      "nav.langAria": "Sprache wählen",

      "hero.badge": "Unabhängiges Software-Studio",
      "hero.title": "Fokussierte, datenschutzfreundliche Tools für Creator & Forschende.",
      "hero.subtitle": "NeatBoxLabs entwickelt schlanke Browser-Erweiterungen und Web-Apps, die genau einen Workflow sauber lösen — schnell, lokal-first und ohne unnötigen Ballast.",
      "hero.ctaPrimary": "Produkte entdecken ↓",

      "products.kicker": "Produkte",
      "products.title": "Tools von NeatBoxLabs",
      "products.sub": "Jedes Tool läuft auf seiner eigenen Subdomain mit transparenter Datenschutzerklärung und sofortigem Start.",

      "qb.badge": "Chrome- & Edge-Erweiterung",
      "qb.tagline": "Echtzeit-Datenschutzfilter für Bildschirmfreigaben, Live-Demos und Videoaufnahmen.",
      "qb.f1": "Sensible E-Mails, Namen oder Diagramme per Klick unkenntlich machen oder eigene Bereiche aufziehen",
      "qb.f2": "Bleibt in scrollbaren Web-Apps wie Gmail, Notion, Slack & YouTube Studio sauber verankert",
      "qb.f3": "100 % lokale Verarbeitung im Browser — kein Konto erforderlich",
      "qb.cta": "Zu QuickBlur",

      "cs.badge": "Chrome- & Edge-Erweiterung",
      "cs.tagline": "Lokaler YouTube-Transkript-Extraktor, gefilterter Kommentar-Export und Ein-Klick-AI-Research-Packs.",
      "cs.f1": "Manuelle & automatische YouTube-Untertitel als saubere Absätze oder mit [mm:ss]-Zeitstempeln extrahieren",
      "cs.f2": "Kommentare nach Likes filtern, Duplikate & Spam entfernen und als CSV oder Markdown exportieren",
      "cs.f3": "Strukturierte AI Research Packs für ChatGPT, Gemini, Claude & NotebookLM erstellen",
      "cs.cta": "Zu CleanScript",

      "tn.badge": "Web-App · PWA",
      "tn.tagline": "Glossar-gesicherte zweisprachige SRT/VTT-Untertitel und zeitgestempelte Markdown-Lernnotizen.",
      "tn.f1": "Eigennamen, KI-Abkürzungen & Produktmodelle per Branchen-Glossar oder 5-Sekunden-KI-Extraktion fixieren",
      "tn.f2": "SRT/VTT-Untertitel oder Podcast-Audio hochladen und millisekundengenaue Timecodes behalten",
      "tn.f3": "Zweisprachige SRT/VTT-Untertitel sowie strukturierte Markdown-Notizen exportieren",
      "tn.cta": "TermNote öffnen",

      "links.chromeStore": "Chrome Web Store",
      "links.edgeStore": "Edge-Add-ons",
      "links.privacy": "Datenschutz",
      "links.webApp": "termnote.neatboxlabs.com",

      "principles.kicker": "Unsere Arbeitsweise",
      "principles.title": "Unsere Studio-Prinzipien",
      "p1.title": "Datenschutz ab Werk",
      "p1.desc": "Unsere Browser-Erweiterungen laufen lokal mit minimalen Berechtigungen, ohne Kontozwang und ohne Tracking im Hintergrund.",
      "p2.title": "Präzision statt Funktionsflut",
      "p2.desc": "Jedes Produkt löst ein konkretes Problem — Echtzeit-Maskierung, YouTube-Recherche oder glossartreue Notizen — ohne überladene Dashboards.",
      "p3.title": "Transparente Lizenzierung",
      "p3.desc": "Großzügige kostenlose Nutzung zum sofortigen Testen, klare Pro-Upgrades über Creem und direkter E-Mail-Support.",

      "support.title": "Hilfe, Lizenz-Support oder Rückerstattung benötigt?",
      "support.desc": "Schreiben Sie uns jederzeit bei Fragen zur Pro-Aktivierung, Rückerstattungen, Fehlerberichten, Feature-Wünschen oder Store-Prüfungen.",
      "support.privacyBtn": "Datenschutzübersicht",

      "footer.rights": "Alle Rechte vorbehalten.",

      "privacy.back": "← Zurück zu NeatBoxLabs",
      "privacy.title": "Datenschutzübersicht",
      "privacy.updated": "Zuletzt aktualisiert: 30. Dezember 2026",
      "privacy.s1Title": "1. Diese Website (neatboxlabs.com)",
      "privacy.s1Body": "Die NeatBoxLabs-Startseite ist eine statische Informationsseite auf GitHub Pages. Sie setzt keine Werbe-Cookies, bindet keine Drittanbieter-Analyse-Tracker ein und erfordert kein Benutzerkonto. Ihre Sprachauswahl wird ausschließlich beim manuellen Umschalten im localStorage Ihres Browsers gespeichert.",
      "privacy.s2Title": "2. Produktspezifische Datenschutzerklärungen",
      "privacy.s2Intro": "Jedes Produkt von NeatBoxLabs verfügt über eine eigene Datenschutzerklärung:",
      "privacy.s3Title": "3. Zahlungen & Lizenzierung",
      "privacy.s3Before": "Optionale Pro-Upgrades und Lizenzaktivierungen werden sicher über ",
      "privacy.s3After": " abgewickelt. NeatBoxLabs speichert keine Kreditkarten- oder Zahlungsdaten.",
      "privacy.s4Title": "4. Kontakt",
      "privacy.s4Before": "Bei Datenschutzfragen, Datenauskünften oder Support-Anfragen erreichen Sie uns per E-Mail unter ",
      "privacy.s4After": "."
    },

    es: {
      "meta.homeTitle": "NeatBoxLabs — Herramientas ligeras y privadas para creadores e investigadores",
      "meta.homeDesc": "NeatBoxLabs es un estudio independiente de software que crea extensiones de navegador y apps web enfocadas en la privacidad: QuickBlur, CleanScript y TermNote.",
      "meta.privacyTitle": "Resumen de privacidad — NeatBoxLabs",
      "meta.privacyDesc": "Resumen de privacidad de NeatBoxLabs (neatboxlabs.com) y enlaces a las políticas de privacidad de QuickBlur, CleanScript y TermNote.",

      "nav.products": "Productos",
      "nav.principles": "Principios",
      "nav.support": "Soporte",
      "nav.privacy": "Privacidad",
      "nav.langAria": "Seleccionar idioma",

      "hero.badge": "Estudio independiente de software",
      "hero.title": "Herramientas enfocadas y privadas para creadores e investigadores.",
      "hero.subtitle": "NeatBoxLabs crea extensiones de navegador y aplicaciones web ligeras diseñadas para resolver un flujo de trabajo con limpieza: rápidas, locales por defecto y sin relleno innecesario.",
      "hero.ctaPrimary": "Explorar productos ↓",

      "products.kicker": "Productos",
      "products.title": "Herramientas de NeatBoxLabs",
      "products.sub": "Cada herramienta funciona en su propio subdominio con políticas de privacidad transparentes e inicio inmediato.",

      "qb.badge": "Extensión Chrome y Edge",
      "qb.tagline": "Escudo de privacidad web en tiempo real para compartir pantalla, demos en vivo y grabaciones.",
      "qb.f1": "Haz clic para difuminar correos, nombres o gráficos sensibles, o dibuja áreas personalizadas",
      "qb.f2": "Se mantiene alineado al desplazarte en Gmail, Notion, Slack y YouTube Studio",
      "qb.f3": "Procesamiento 100 % local en el navegador, sin crear cuenta",
      "qb.cta": "Visitar QuickBlur",

      "cs.badge": "Extensión Chrome y Edge",
      "cs.tagline": "Extractor local de transcripciones de YouTube, exportador de comentarios y paquetes de investigación para IA.",
      "cs.f1": "Extrae subtítulos manuales y automáticos de YouTube en párrafos limpios o con marcas [mm:ss]",
      "cs.f2": "Filtra comentarios por «me gusta», elimina spam y duplicados, y exporta a CSV o Markdown",
      "cs.f3": "Crea paquetes de investigación estructurados en un clic para ChatGPT, Gemini, Claude y NotebookLM",
      "cs.cta": "Visitar CleanScript",

      "tn.badge": "App Web · PWA",
      "tn.tagline": "Subtítulos bilingües SRT/VTT con glosario bloqueado y apuntes Markdown con marcas de tiempo.",
      "tn.f1": "Bloquea nombres propios, siglas de IA y modelos con glosarios predefinidos o extracción IA en 5 segundos",
      "tn.f2": "Sube subtítulos SRT/VTT o audio de pódcast conservando códigos de tiempo al milisegundo",
      "tn.f3": "Exporta subtítulos bilingües SRT/VTT y apuntes Markdown estructurados",
      "tn.cta": "Abrir TermNote",

      "links.chromeStore": "Chrome Web Store",
      "links.edgeStore": "Complementos de Edge",
      "links.privacy": "Privacidad",
      "links.webApp": "termnote.neatboxlabs.com",

      "principles.kicker": "Cómo construimos",
      "principles.title": "Principios del estudio",
      "p1.title": "Privacidad por defecto",
      "p1.desc": "Nuestras extensiones funcionan localmente en tu navegador con permisos mínimos, sin cuentas obligatorias ni rastreo en segundo plano.",
      "p2.title": "Enfoque en un solo propósito",
      "p2.desc": "Cada producto resuelve una necesidad concreta —ocultar datos, investigar en YouTube o traducir con glosario— sin paneles recargados.",
      "p3.title": "Licencias transparentes",
      "p3.desc": "Planes gratuitos generosos para probar al instante, mejoras Pro claras gestionadas con Creem y soporte directo por correo.",

      "support.title": "¿Necesitas ayuda, soporte de licencia o un reembolso?",
      "support.desc": "Escríbenos en cualquier momento para activación de licencias Pro, solicitudes de reembolso, reportes de errores, sugerencias o verificación de tiendas.",
      "support.privacyBtn": "Resumen de privacidad",

      "footer.rights": "Todos los derechos reservados.",

      "privacy.back": "← Volver a NeatBoxLabs",
      "privacy.title": "Resumen de privacidad",
      "privacy.updated": "Última actualización: 30 de diciembre de 2026",
      "privacy.s1Title": "1. Este sitio web (neatboxlabs.com)",
      "privacy.s1Body": "La página principal de NeatBoxLabs es un sitio informativo estático alojado en GitHub Pages. No establece cookies publicitarias, no ejecuta rastreadores analíticos de terceros ni requiere cuentas de usuario. Tu preferencia de idioma solo se guarda en el localStorage del navegador cuando cambias de idioma.",
      "privacy.s2Title": "2. Políticas de privacidad por producto",
      "privacy.s2Intro": "Cada producto de NeatBoxLabs cuenta con su propia documentación de privacidad:",
      "privacy.s3Title": "3. Pagos y licencias",
      "privacy.s3Before": "Las mejoras Pro opcionales y la activación de licencias son procesadas de forma segura por ",
      "privacy.s3After": ". NeatBoxLabs no almacena los datos de tu tarjeta ni tu información de pago.",
      "privacy.s4Title": "4. Contacto",
      "privacy.s4Before": "Para preguntas sobre privacidad, consultas de datos o solicitudes de soporte, escríbenos a ",
      "privacy.s4After": "."
    }
  };

  function normalizeLang(raw) {
    if (!raw) return null;
    var val = String(raw).trim().toLowerCase().replace(/_/g, "-");
    if (val === "en" || val.indexOf("en-") === 0) return "en";
    if (
      val === "zh-tw" ||
      val === "zh-hk" ||
      val === "zh-mo" ||
      val.indexOf("zh-hant") === 0
    ) {
      return "zh-TW";
    }
    if (val === "zh" || val === "zh-cn" || val === "zh-sg" || val.indexOf("zh-hans") === 0 || val.indexOf("zh-") === 0) {
      return "zh-CN";
    }
    if (val === "ja" || val.indexOf("ja-") === 0) return "ja";
    if (val === "ko" || val.indexOf("ko-") === 0) return "ko";
    if (val === "de" || val.indexOf("de-") === 0) return "de";
    if (val === "es" || val.indexOf("es-") === 0) return "es";
    return null;
  }

  function detectBrowserLang() {
    var list = [];
    if (Array.isArray(navigator.languages) && navigator.languages.length) {
      list = navigator.languages;
    } else if (navigator.language) {
      list = [navigator.language];
    }
    for (var i = 0; i < list.length; i++) {
      var matched = normalizeLang(list[i]);
      if (matched) return matched;
    }
    return "en";
  }

  function getSavedLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      return normalizeLang(saved);
    } catch (_) {
      return null;
    }
  }

  function saveLang(code) {
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch (_) {}
  }

  function getLangMeta(code) {
    for (var i = 0; i < LANGUAGES.length; i++) {
      if (LANGUAGES[i].code === code) return LANGUAGES[i];
    }
    return LANGUAGES[0];
  }

  function applyLang(code) {
    var lang = TRANSLATIONS[code] ? code : "en";
    var dict = TRANSLATIONS[lang];
    var pageType = document.body.getAttribute("data-page") || "home";

    document.documentElement.lang = lang;

    if (pageType === "privacy") {
      if (dict["meta.privacyTitle"]) document.title = dict["meta.privacyTitle"];
      var pDesc = document.querySelector('meta[name="description"]');
      if (pDesc && dict["meta.privacyDesc"]) pDesc.setAttribute("content", dict["meta.privacyDesc"]);
    } else {
      if (dict["meta.homeTitle"]) document.title = dict["meta.homeTitle"];
      var hDesc = document.querySelector('meta[name="description"]');
      if (hDesc && dict["meta.homeDesc"]) hDesc.setAttribute("content", dict["meta.homeDesc"]);
    }

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        nodes[i].textContent = dict[key];
      }
    }

    var meta = getLangMeta(lang);
    var labelEl = document.getElementById("langCurrentLabel");
    if (labelEl) labelEl.textContent = meta.shortLabel;

    var triggerEl = document.getElementById("langTrigger");
    if (triggerEl && dict["nav.langAria"]) {
      triggerEl.setAttribute("aria-label", dict["nav.langAria"] + ": " + meta.label);
    }

    var options = document.querySelectorAll(".lang-option");
    for (var j = 0; j < options.length; j++) {
      var isActive = options[j].getAttribute("data-lang") === lang;
      options[j].classList.toggle("active", isActive);
      options[j].setAttribute("aria-selected", isActive ? "true" : "false");
    }
  }

  function initDropdown() {
    var switcher = document.getElementById("langSwitcher");
    var trigger = document.getElementById("langTrigger");
    var menu = document.getElementById("langMenu");
    if (!switcher || !trigger || !menu) return;

    function setOpen(open) {
      switcher.classList.toggle("open", open);
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
    }

    trigger.addEventListener("click", function (e) {
      e.stopPropagation();
      setOpen(!switcher.classList.contains("open"));
    });

    menu.addEventListener("click", function (e) {
      var btn = e.target.closest(".lang-option");
      if (!btn) return;
      var code = btn.getAttribute("data-lang");
      if (code) {
        applyLang(code);
        saveLang(code);
      }
      setOpen(false);
      trigger.focus();
    });

    document.addEventListener("click", function (e) {
      if (!switcher.contains(e.target)) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && switcher.classList.contains("open")) {
        setOpen(false);
        trigger.focus();
      }
    });
  }

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initDropdown();
  var initialLang = getSavedLang() || detectBrowserLang();
  applyLang(initialLang);
})();
