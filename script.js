/**
 * 潘柯宇 (Panky) 个人主页交互引擎
 * 移植并适配自 starc007/ui-components (beUI):
 * - SmoothScroll (Lenis 1.3 惯性平滑滚动)
 * - ScrollProgressBar & ScrollProgressCircle
 * - SharedLayoutBg (滑动胶囊指示器)
 * - 中/英双语即时切换 (ZH / EN)
 * - 生产级留言投递 (支持 Web3Forms / Formspree / 自定义 Webhook + 邮箱直发兜底)
 * - ClickBurst / ScrollReveal / NumberTicker / TiltCard / Magnetic / Timeline / ThemeToggle / CopyButton
 */

// ============================================================================
// 留言表单收信配置（部署上线后只需填下面任意一项，访客留言就会自动推到您的邮箱或飞书）
// 方式 A（推荐免费直达邮箱）：去 https://web3forms.com 输入邮箱免费获取 access_key 填在下方
// 方式 B（Formspree / Webhook）：去 https://formspree.io 建表单拿到 endpoint URL 填在下方
// 未填写时，页面会自动提供「一键唤起邮件发送」与「复制留言」兜底，绝不丢失访客消息
// ============================================================================
const FORM_CONFIG = {
  web3formsKey: "",          // 例: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
  formEndpoint: "",          // 例: "https://formspree.io/f/yourFormId" 或 Cloudflare Worker / 飞书代理接口
  fallbackEmail: "hi@panky.me",
};

document.addEventListener("DOMContentLoaded", () => {
  const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const hoverCapableQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
  const prefersReducedMotion = () => reduceMotionQuery.matches;
  const isHoverCapable = () => hoverCapableQuery.matches;

  const HEADER_OFFSET = -92;

  // ==========================================================================
  // 0. 全站双语词典 (ZH / EN) — 严格保留英文名仅 Panky
  // ==========================================================================
  const I18N = {
    zh: {
      metaTitle: "潘柯宇 Panky | 前 web3.pro COO · AI 商业探索者",
      metaDesc: "潘柯宇（Panky）个人主页。前 web3.pro 首席运营官（COO）、前币小白市场部主管，操盘过 30,000+ 真实用户增长活动，现专注 AI 商业化与超级个体实践。",
      "brand.name": "潘柯宇",
      "nav.home": "首页",
      "nav.about": "关于我",
      "nav.capabilities": "在做什么",
      "nav.ventures": "代表战绩",
      "nav.experience": "人生轨迹",
      "nav.contact": "聊一聊",
      "header.status": "正在折腾 AI · 欢迎约聊",
      "header.statusTitle": "正在探索 AI 商业化，随时欢迎交流",
      "header.themeAria": "切换浅色或深色模式",
      "header.themeTitle": "切换主题",
      "hero.title": '你好，我是潘柯宇 <span class="hero-en-name">Panky</span>',
      "hero.lead": '前 <span class="text-emphasis">web3.pro COO</span>、前币小白市场主管。打过几场漂亮的增长硬仗，如今卸下头衔，在 AI 世界里轻装造浪。',
      "hero.summary": "从城乡规划跨界闯进 Web3，一路从一线运营做到市场负责人再到机构 COO——独立策划过 30,000+ 真实用户参与的空投活动，也给数不清的项目写过全案、跑遍过各大线下峰会。经历过结婚成家的温暖，也交过投资市场的真金白银学费，现在正专注用 AI 把过往的增长与操盘经验变成好玩、有用的数字产品与生意。",
      "hero.ctaPrimary": "找我聊聊",
      "hero.ctaSecondary": "看看过往战绩",
      "hero.cred1": "web3.pro 首席运营官 (COO)",
      "hero.cred2": "单场活动 30,000+ 真实用户",
      "hero.cred3": "AI 超级个体与自动化商业",
      "card.name": "潘柯宇 · Panky",
      "card.role": "增长操盘手 · 独立探索者 · 长期主义玩家",
      "card.k1": "常驻坐标",
      "card.v1": "成都 · 全球远程随时连线",
      "card.k2": "成名一役",
      "card.v2": "30,000+ 真实用户空投破圈",
      "card.k3": "职场高点",
      "card.v3": "币小白市场主管 → web3.pro COO",
      "card.k4": "当前状态",
      "card.v4": "Gap 充电中 · All-in AI 搞钱与创造",
      "card.t1": "活动与增长老炮",
      "card.t2": "全案运营顾问",
      "card.t3": "AI 玩家",
      "about.title": "一个不按常理出牌的跨界实干派",
      "about.subtitle": "既有带团队打大仗、管全盘的底气，也保持随时归零重新出发的松弛感。",
      "about.quote": "“规划专业教会我看全局结构，Web3 教会我怎么在喧嚣里拿到真实增长，而交完市场周期的学费后，AI 让我找到了更踏实也更自由的活法。”",
      "about.p1": "我叫潘柯宇（Panky）。早年学的是<strong>人文地理与城乡规划</strong>，毕业画过半年规划图，也认真备战过一年考研。虽然考研没上岸，但那次转弯反而把我推向了节奏更快的加密与互联网世界。",
      "about.p2": "2022 年加入<strong>币小白</strong>后，我在运营岗策划的一场项目空投直接吸引了 <strong>30,000+ 真实用户</strong>参与，也因此被市场部老大看中调去搞线上线下大活动，第二年顺理成章带起了整个市场部；2024 年去到 <strong>web3.pro 担任 COO</strong>，给数不清的代运营项目操刀增长方案，飞遍各地参加线下峰会，把一线执行和全局统筹都摸了个透。",
      "about.p3": "2025 年我给自己放了个长假，完成了<strong>结婚成家</strong>的人生大事，也在这一年的二级市场投资里把攒下的积蓄狠狠交了一笔学费。亏钱虽然肉疼，但让人无比清醒——比起赌行情起伏，我更擅长也更享受<strong>用 AI 踏踏实实做出有价值的工具、内容和现金流生意</strong>。",
      "about.m1": "单场空投真实参与用户",
      "about.m2": "跨行业实战与折腾阅历",
      "about.m3": "规划师 → Web3 COO → AI 玩家",
      "about.s1t": "懂人性、拿真结果的增长策划",
      "about.s1d": "不喜欢自嗨式刷数据。不管是早期拉新裂变、激励任务设计，还是几百上千人的线下峰会沙龙，核心都是算清楚转化漏斗，让真实用户愿意来、留得住。",
      "about.s2t": "前 COO 视角的全盘统筹力",
      "about.s2d": "给几十上百个不同底子的项目开过运营药方。一眼能看穿项目卡在产品定位、内容节奏还是渠道资源，帮你少踩坑、把好钢花在刀刃上。",
      "about.s3t": "用 AI 把一个人活成一支队伍",
      "about.s3d": "正在深度研究 AI Agent 工作流、自动化内容生产与轻量化工具开发——把以前需要一整个市场运营部门干的活，浓缩成高效可复用的智能系统。",
      "cap.title": "现在能一起玩点什么？",
      "cap.tabAll": "全部方向",
      "cap.tabAi": "AI 提效与变现",
      "cap.tabGrowth": "增长与活动",
      "cap.tabOps": "运营顾问陪跑",
      "cap.c1t": "AI 自动化工作流搭建",
      "cap.c1d": "帮你把重复枯燥的选题调研、多平台内容改写排版、信息抓取整理做成顺手的 AI 自动流水线，省下人力去干更重要的事。",
      "cap.c1p1": "Agent 工作流",
      "cap.c1p2": "内容自动化",
      "cap.c1p3": "团队降本增效",
      "cap.c2t": "AI 小产品共创与商业化探索",
      "cap.c2d": "如果你有好玩的行业痛点或变现点子，我们可以一起用 AI 快速搓出原型（Vibe Coding）并跑通从流量获取到付费转化的闭环。",
      "cap.c2p1": "MVP 快速验证",
      "cap.c2p2": "AI 商业变现",
      "cap.c2p3": "超级个体共创",
      "cap.c3t": "冷启动破局与裂变活动策划",
      "cap.c3d": "复用“单场吸引 3w+ 真实用户”的实战经验，为早期产品设计有传播欲、防羊毛党掏空的增长任务、激励机制与推广节奏。",
      "cap.c3p1": "0 到 1 冷启动",
      "cap.c3p2": "空投/激励设计",
      "cap.c3p3": "真实用户增长",
      "cap.c4t": "线上造势与线下活动全案",
      "cap.c4d": "从线上话题联名、KOL 传播矩阵，到线下行业沙龙、周边酒会（Side Event）与大型展台策划执行，把品牌场子热热闹闹搭起来。",
      "cap.c4p1": "整合营销战役",
      "cap.c4p2": "线下峰会沙龙",
      "cap.c4p3": "品牌声量破圈",
      "cap.c5t": "项目全案运营方案与外部陪跑",
      "cap.c5d": "不招全职高管也能拥有一位随叫随到的外部 COO 参谋：帮你梳理业务主线、制定季度运营排期、带教初创运营与市场小伙伴。",
      "cap.c5p1": "全案运营诊断",
      "cap.c5p2": "GTM 路线图",
      "cap.c5p3": "市场团队带教",
      "cap.c6t": "圈层资源建联与商业避坑交流",
      "cap.c6d": "沉淀了多年行业峰会与代运营攒下的靠谱人脉网，也很乐意用自己真金白银踩过的坑，陪你在做重大投入前做一次冷静推演。",
      "cap.c6p1": "生态资源撮合",
      "cap.c6p2": "预算 ROI 把关",
      "cap.c6p3": "真诚避坑对谈",
      "ventures.title": "几段拿得出手的实战经历",
      "ventures.subtitle": "从单点打穿的数据爆发，到多盘并行的机构管理，再到如今的独立出发。",
      "ventures.v1era": "2024 · COO 统盘期",
      "ventures.v1k": "机构级代运营与峰会外交",
      "ventures.v1t": "统筹众多项目全案运营方案，高频活跃于一线峰会",
      "ventures.v1d": "担任 web3.pro 首席运营官期间，为涵盖不同赛道的大量代运营项目量身定制冷启动与日常增长方案；同时密集参与国内外各类线下大会与圆桌交流，积累了丰富的跨文化项目操盘手感与一手行业视野。",
      "ventures.v1o1n": "多盘并行",
      "ventures.v1o1t": "全案代运营体系打磨",
      "ventures.v1o2n": "线下峰会",
      "ventures.v1o2t": "一线圈层深度连接",
      "ventures.v2era": "2022 – 2023 · 快速晋升",
      "ventures.v2k": "币小白 · 早期成员晋升市场部主管",
      "ventures.v2t": "单场空投引爆 3w+ 真实用户，一年内接棒执掌市场部",
      "ventures.v2d": "早期进入币小白运营部门，独立策划的项目空投活动一举吸引超 3 万真实用户参与；凭借这场硬仗被市场部老大相中转入市场体系，全面操刀线上线下活动策划执行，并在次年正式晋升为市场部主管。",
      "ventures.v2o1n": "3w+ 真人",
      "ventures.v2o1t": "高转化现象级活动",
      "ventures.v2o2n": "次年升主管",
      "ventures.v2o2t": "运营到市场全面打通",
      "ventures.v3era": "2026 – 至今 · 重新出发",
      "ventures.v3k": "Gap 探索与 AI 商业化实践",
      "ventures.v3t": "告别盲目博弈，用 AI 探索小而美的可持续生意",
      "ventures.v3d": "在完成人生大事与沉淀市场风控教训后，选择不急着回到传统职场格子间，而是全身心投入 AI 工具链、内容工作流与独立商业变现——把过去练出来的市场嗅觉，嫁接到新一代 AI 生产力之上。",
      "ventures.v3o1n": "AI 赋能",
      "ventures.v3o1t": "自动化工作流与产品",
      "ventures.v3o2n": "自由主理",
      "ventures.v3o2t": "重现金流与真实价值",
      "exp.title": "这几年的折腾与成长",
      "exp.subtitle": "左右拖动卡片、滑动触控板或点选年份胶囊，看看我一路走来的真实脚印。",
      "exp.p0": "2026 · 拥抱 AI",
      "exp.p1": "2025 · 结婚与学费",
      "exp.p2": "2024 · web3.pro COO",
      "exp.p3": "2022–23 · 币小白主管",
      "exp.p4": "2020–21 · 毕业与转弯",
      "contact.title": "随时找我聊聊",
      "contact.subtitle": "不管是聊 AI 搞钱新点子、项目增长顾问，还是单纯觉得经历投缘想交个朋友，都欢迎随时滴滴。",
      "contact.avail": "目前在成都 · 线上随时在，线下可约咖啡",
      "contact.heading": "和潘柯宇（Panky）打个招呼",
      "contact.subtext": "没有繁琐的商务套话，直接说事或者随便聊聊都很欢迎。一键复制下方微信或邮箱，加好友时简单备注一下来意就好。",
      "contact.copy": "复制",
      "contact.copied": "已复制",
      "contact.wechatLabel": "WECHAT / 微信（加好友备注来意即可）",
      "contact.base": "中国 · 成都 / 支持远程协作与出差碰面",
      "form.nameLabel": "怎么称呼你 *",
      "form.namePh": "比如：阿杰 / 小林",
      "form.contactLabel": "你的微信或邮箱 *",
      "form.contactPh": "方便我加你或回信",
      "form.topicLabel": "想聊点什么",
      "form.t1": "AI 搞钱与共创",
      "form.t2": "增长与运营顾问",
      "form.t3": "资源对接",
      "form.t4": "交个朋友闲聊",
      "form.msgLabel": "随便写几句 *",
      "form.msgPh": "说说你在做的事、遇到的卡点，或者想一起折腾的方向...",
      "form.submit": "发送消息",
      "form.sending": "发送中...",
      "form.sla": "看到都会回，加微信更快",
      "footer.title": "潘柯宇 · Panky",
      "footer.top": "回到顶部",
      toastSent: (name, topic) => `发送成功！谢谢 ${name}，你关于「${topic}」的留言已直达 Panky 的收件箱，我会尽快回复你。`,
      toastFallback: (name, topic) => `已帮你整理好「${topic}」留言（${name}）。当前站点尚未绑定云端收信密钥，可直接点击下方按钮用邮箱发给我，或复制内容发到微信：`,
      toastEmailBtn: "一键打开邮箱发送",
      toastCopyBtn: "复制留言全文",
      toastCopiedBtn: "已复制留言",
      toastError: "网络投递暂时失败了，别担心，可以直接点击下方用邮箱发送或复制给我的微信：",
    },
    en: {
      metaTitle: "Panky | Ex-web3.pro COO · AI Venture Builder",
      metaDesc: "Personal site of Panky — Former COO at web3.pro & Ex-Head of Marketing at BiXiaoBai. Shipped 30,000+ real-user growth campaigns, now building AI workflows & indie products.",
      "brand.name": "",
      "nav.home": "Home",
      "nav.about": "About",
      "nav.capabilities": "What I Do",
      "nav.ventures": "Track Record",
      "nav.experience": "Journey",
      "nav.contact": "Say Hi",
      "header.status": "Building in AI · Open to chat",
      "header.statusTitle": "Exploring AI commercialization — always happy to connect",
      "header.themeAria": "Toggle light or dark mode",
      "header.themeTitle": "Toggle theme",
      "hero.title": 'Hey, I’m <span class="hero-en-name">Panky</span>',
      "hero.lead": 'Former <span class="text-emphasis">COO at web3.pro</span> & Ex-Head of Marketing at BiXiaoBai. Shipped breakout growth campaigns—now building in AI with a lighter, sharper lens.',
      "hero.summary": "Started in urban planning, jumped headfirst into Web3, and grew from hands-on ops to Head of Marketing and institutional COO—leading a 30,000+ real-user airdrop campaign, architecting playbooks for dozens of client projects, and connecting across major global summits. Got married in 2025, paid real tuition to market cycles, and now channeling years of growth instincts into practical, cash-flowing AI tools and workflows.",
      "hero.ctaPrimary": "Let’s Talk",
      "hero.ctaSecondary": "View Track Record",
      "hero.cred1": "Former COO @ web3.pro",
      "hero.cred2": "30,000+ Real Users in One Campaign",
      "hero.cred3": "AI Workflows & Indie Commercialization",
      "card.name": "Panky",
      "card.role": "Growth Operator · Indie Builder · Long-Term Player",
      "card.k1": "Base",
      "card.v1": "Chengdu · Global Remote",
      "card.k2": "Breakout Win",
      "card.v2": "30,000+ Real-User Airdrop",
      "card.k3": "Leadership",
      "card.v3": "Head of Marketing → web3.pro COO",
      "card.k4": "Right Now",
      "card.v4": "Intentional Gap · All-in on AI Building",
      "card.t1": "Growth & Campaigns",
      "card.t2": "Fractional COO",
      "card.t3": "AI Builder",
      "about.title": "A Cross-Disciplinary Builder Who Doesn’t Play by the Textbook",
      "about.subtitle": "Experienced enough to run the whole board, relaxed enough to start fresh whenever the wave shifts.",
      "about.quote": "“Urban planning taught me to see systems from 30,000 feet. Web3 taught me how to win real attention in noisy markets. After paying honest tuition to market cycles, AI gave me a steadier, freer way to create real value.”",
      "about.p1": "I’m <strong>Panky</strong>. I studied Human Geography & Urban Planning, spent six months drafting real planning blueprints, and took a shot at grad school in 2021. Missing that exam turned out to be the best detour—it pushed me straight into the high-velocity world of Web3.",
      "about.p2": "Joining <strong>BiXiaoBai</strong> early in 2022, I designed an airdrop campaign that drew <strong>30,000+ real users</strong>. That win caught the Head of Marketing’s eye; I moved into marketing to run online & offline events and took over as <strong>Head of Marketing</strong> the very next year. In 2024, I stepped into the <strong>COO</strong> seat at <strong>web3.pro</strong>, crafting operational playbooks for dozens of agency clients and representing the team across major industry summits.",
      "about.p3": "In 2025 I took a deliberate gap year—got <strong>married</strong> and started a new chapter in life, while also taking a painful, sobering loss in secondary-market investing. Paying that tuition cured any appetite for gambling on volatility; today I’m focused on <strong>building tangible AI workflows, products, and durable cash-flow businesses</strong>.",
      "about.m1": "Real Users in Single Airdrop",
      "about.m2": "Cross-Industry Execution",
      "about.m3": "Planner → Web3 COO → AI Builder",
      "about.s1t": "Human-Centric Growth That Actually Converts",
      "about.s1d": "Zero tolerance for vanity metrics. Whether designing early incentive loops or running packed offline summits, it comes down to clear funnels and real people sticking around.",
      "about.s2t": "COO-Level Clarity Across the Whole Funnel",
      "about.s2d": "Having built operational playbooks for dozens of diverse projects, I quickly spot whether a bottleneck is positioning, cadence, or distribution—saving teams months of guesswork.",
      "about.s3t": "Turning One Builder Into a Full Growth Team with AI",
      "about.s3d": "Deep in agentic workflows, automated content pipelines, and fast AI prototyping—compressing what used to require a full marketing department into clean, reusable systems.",
      "cap.title": "What We Can Build Together",
      "cap.tabAll": "All",
      "cap.tabAi": "AI & Automation",
      "cap.tabGrowth": "Growth & Events",
      "cap.tabOps": "COO Advisory",
      "cap.c1t": "AI Agent & Workflow Automation",
      "cap.c1d": "Turn repetitive research, multi-channel content pipelines, and lead triage into dependable AI workflows so your team spends energy where leverage actually lives.",
      "cap.c1p1": "Agentic Workflows",
      "cap.c1p2": "Content Pipelines",
      "cap.c1p3": "Lean Ops Leverage",
      "cap.c2t": "AI Micro-Products & Monetization",
      "cap.c2d": "Got a sharp niche pain point? Let’s vibe-code a working MVP fast, validate with real traffic, and close the loop from distribution to paying users.",
      "cap.c2p1": "Rapid MVP",
      "cap.c2p2": "AI Monetization",
      "cap.c2p3": "Indie Co-Building",
      "cap.c3t": "0-to-1 Launch & Incentive Campaigns",
      "cap.c3d": "Applying lessons from a 30,000+ real-user campaign to craft viral onboarding, sybil-resistant incentive loops, and launch momentum that sticks.",
      "cap.c3p1": "0-to-1 GTM",
      "cap.c3p2": "Incentive Design",
      "cap.c3p3": "Real User Growth",
      "cap.c4t": "Integrated Campaigns & Offline Summits",
      "cap.c4d": "From online narrative pushes and KOL coordination to offline salons, side events, and summit presence—making your brand impossible to ignore in the room.",
      "cap.c4p1": "Brand Campaigns",
      "cap.c4p2": "Summits & Side Events",
      "cap.c4p3": "Community Buzz",
      "cap.c5t": "Full-Stack Playbooks & Fractional COO",
      "cap.c5d": "Get an on-call operational sparring partner without full-time executive overhead: sharpen GTM priorities, set quarterly cadence, and mentor lean ops/marketing teams.",
      "cap.c5p1": "Ops Diagnosis",
      "cap.c5p2": "GTM Roadmaps",
      "cap.c5p3": "Team Coaching",
      "cap.c6t": "Ecosystem Intros & Honest Sanity Checks",
      "cap.c6d": "Tap into years of summit connections and agency networks—plus candid, scar-tested feedback before you commit heavy budget or capital.",
      "cap.c6p1": "Warm Intros",
      "cap.c6p2": "ROI Discipline",
      "cap.c6p3": "Candid Sparring",
      "ventures.title": "Selected Track Record",
      "ventures.subtitle": "From breakout campaign numbers to multi-project C-suite orchestration, and now a fresh chapter in AI.",
      "ventures.v1era": "2024 · COO CHAPTER",
      "ventures.v1k": "Agency Ops & Global Summit Network",
      "ventures.v1t": "Architected Ops Playbooks for Dozens of Projects & Global Conferences",
      "ventures.v1d": "As Chief Operating Officer at web3.pro, led operational strategy and growth playbooks across a broad portfolio of client projects while actively representing the organization at major offline summits and closed-door roundtables.",
      "ventures.v1o1n": "Multi-Project",
      "ventures.v1o1t": "Full-cycle ops playbooks",
      "ventures.v1o2n": "Global Summits",
      "ventures.v1o2t": "Founder & ecosystem BD",
      "ventures.v2era": "2022 – 2023 · FAST TRACK",
      "ventures.v2k": "BiXiaoBai · Early Team → Head of Marketing",
      "ventures.v2t": "Sparked 30,000+ Real Users in One Airdrop, Promoted to Lead Marketing",
      "ventures.v2d": "Joined early in operations and designed a breakout airdrop attracting 30,000+ genuine participants. Recruited by the marketing lead to drive online/offline campaigns and promoted to Head of Marketing the following year.",
      "ventures.v2o1n": "30k+ Real Users",
      "ventures.v2o1t": "High-conversion campaign",
      "ventures.v2o2n": "Promoted Yr 2",
      "ventures.v2o2t": "Ops to Head of Marketing",
      "ventures.v3era": "2026 – PRESENT · NEW WAVE",
      "ventures.v3k": "Independent AI Venture Exploration",
      "ventures.v3t": "Trading Market Speculation for Durable, AI-Powered Businesses",
      "ventures.v3d": "After getting married and taking hard-won lessons from market drawdowns, chose an intentional path over returning to a standard desk—building AI workflows, automated content engines, and lean indie products.",
      "ventures.v3o1n": "AI Leverage",
      "ventures.v3o1t": "Agentic ops & tools",
      "ventures.v3o2n": "Cash-Flow First",
      "ventures.v3o2t": "Small, resilient bets",
      "exp.title": "The Journey So Far",
      "exp.subtitle": "Drag the cards, swipe horizontally, or click any year pill to walk through every turn.",
      "exp.p0": "2026 · All-in on AI",
      "exp.p1": "2025 · Marriage & Lessons",
      "exp.p2": "2024 · web3.pro COO",
      "exp.p3": "2022–23 · BiXiaoBai",
      "exp.p4": "2020–21 · Roots & Pivot",
      "contact.title": "Say Hello Anytime",
      "contact.subtitle": "Whether it’s an AI product idea, growth advisory, ecosystem intros, or simply grabbing coffee if our paths resonate—my door is open.",
      "contact.avail": "Based in Chengdu · Online globally, coffee locally",
      "contact.heading": "Drop Panky a Quick Note",
      "contact.subtext": "No stiff corporate scripts needed—just tell me what you’re working on. Copy my email or WeChat below with a quick intro note.",
      "contact.copy": "Copy",
      "contact.copied": "Copied",
      "contact.wechatLabel": "WECHAT (add a quick intro note)",
      "contact.base": "Chengdu, China · Remote-friendly & travel-ready",
      "form.nameLabel": "Your Name *",
      "form.namePh": "e.g. Alex / Sam",
      "form.contactLabel": "Your Email or WeChat *",
      "form.contactPh": "So I can reply back",
      "form.topicLabel": "What’s on your mind?",
      "form.t1": "AI Products & Co-Building",
      "form.t2": "Growth & Ops Advisory",
      "form.t3": "Ecosystem & Intros",
      "form.t4": "Just Saying Hi",
      "form.msgLabel": "Quick Note *",
      "form.msgPh": "Tell me what you’re building, where you’re stuck, or what you’d love to explore together...",
      "form.submit": "Send Message",
      "form.sending": "Sending...",
      "form.sla": "I read every note — WeChat is fastest",
      "footer.title": "Panky",
      "footer.top": "Back to Top",
      toastSent: (name, topic) => `Message delivered! Thanks ${name} — your note on “${topic}” is straight in Panky’s inbox.`,
      toastFallback: (name, topic) => `Your note on “${topic}” is ready, ${name}. Cloud form forwarding isn’t connected yet—click below to send via your email app or copy it for WeChat:`,
      toastEmailBtn: "Open Email App to Send",
      toastCopyBtn: "Copy Message",
      toastCopiedBtn: "Copied!",
      toastError: "Network delivery hit a snag—no worries, you can send it right via email or copy it for WeChat below:",
    },
  };

  const TIMELINE_DATA = {
    zh: [
      {
        id: "2026",
        yearShort: "’26",
        period: "2026 – 至今",
        tag: "AI EXPLORATION",
        title: "自由探索期 · 专注用 AI 开启新事业",
        org: "Independent Builder · 独立商业探索",
        metric: "All-in AI 创造与变现",
        desc: "延续松弛但专注的步调，把全部精力投入 AI 工具链与商业变现探索中。把过去几年做市场主管与 COO 攒下的内容、活动、增长方法论用 AI 重新组装，追求可持续、高自由度的一人商业闭环。",
        highlights: [
          "深度打磨 AI 工作流、内容自动化与独立开发能力",
          "开放项目增长顾问与 AI 商业化共创合作",
          "不焦虑、不盲从，专注做有长期复利的事",
        ],
      },
      {
        id: "2025",
        yearShort: "’25",
        tag: "LIFE & LESSON",
        period: "2025 全年",
        title: "结婚成家 & Gap 休整 · 交完周期的学费",
        org: "人生大事圆满达成 · 投资认知彻底重塑",
        metric: "成家立心 · 祛魅归真",
        desc: "这一年按下职场暂停键，幸福地迈入婚姻殿堂；同时也在二级市场投资里把积蓄亏了个干净，交了一笔刻骨铭心的真金白银学费。但也正因摔过这一跤，彻底治好了赚快钱的浮躁，想明白踏实创造价值才是正道。",
        highlights: [
          "完成人生重要里程碑，步入婚姻开启新生活",
          "直面投资回撤教训，重构对风险与现金流的敬畏",
          "清空包袱，笃定转向确定性更高的 AI 生产力赛道",
        ],
      },
      {
        id: "2024",
        yearShort: "’24",
        tag: "CHIEF OPERATING OFFICER",
        period: "2024 全年",
        title: "出任 web3.pro 首席运营官（COO）",
        org: "web3.pro · 全案代运营统盘与峰会社交",
        metric: "操盘众多代运营项目",
        desc: "加入 web3.pro 担任 COO，挑起业务运营大梁。为大量不同阶段的代运营项目把脉开方、制定增长与内容运营方案；同时频繁亮相各大线下行业会议与活动现场，在密集实战中打开了全局商业视野。",
        highlights: [
          "主导众多代运营项目的全套运营策略与执行督导",
          "高频参与行业线下峰会，链接全球项目方与生态伙伴",
          "完成从部门管理者到公司级运营负责人的进阶",
        ],
      },
      {
        id: "2022",
        yearShort: "’22",
        tag: "HEAD OF MARKETING",
        period: "2022.04 – 2023",
        title: "早期加入币小白 · 从运营一路升任市场部主管",
        org: "币小白 · 爆款空投策划与线上线下活动统帅",
        metric: "单场吸引 30,000+ 真人",
        desc: "2022 年 4 月早期进入币小白，在运营部策划的一场项目空投直接吸引了 3w+ 真实用户参与；亮眼战果被市场部老大看中，转入市场部操刀各类线上线下活动，并在第二年正式晋升为市场部主管。",
        highlights: [
          "策划现象级空投活动，单场斩获 30,000+ 真实参与用户",
          "获市场老大赏识跨部门转岗，挑起线上线下大型活动大梁",
          "次年晋升市场部主管，带队打赢多场品牌增长仗",
        ],
      },
      {
        id: "2020",
        yearShort: "’20",
        tag: "WHERE IT BEGAN",
        period: "2020.06 – 2021",
        title: "成理毕业、半年规划工作与一次勇敢转弯",
        org: "成都理工大学 · 人文地理与城乡规划专业",
        metric: "跳出传统路径的起点",
        desc: "2020 年 6 月从成都理工大学人文地理与城乡规划专业毕业，先干了半年本行规划工作；2021 年闭关准备考研遗憾落榜，但没有停在原地内耗，而是顺势推开了新行业的大门，开启了后面的精彩逆袭。",
        highlights: [
          "成都理工大学四年训练：养成看大局、理结构的思维习惯",
          "半年城乡规划一线历练，打磨方案功底与落地执行力",
          "坦然面对考研失利，果断转向更具活力的数字新经济",
        ],
      },
    ],
    en: [
      {
        id: "2026",
        yearShort: "’26",
        period: "2026 – Present",
        tag: "AI EXPLORATION",
        title: "Intentional Gap · Building a New Living with AI",
        org: "Independent Builder · AI Workflows & Indie Products",
        metric: "All-in on AI Leverage",
        desc: "Keeping a calm, focused rhythm while going deep on AI tooling and commercialization—repackaging years of marketing leadership and COO playbooks into lean, repeatable AI workflows and cash-flowing indie products.",
        highlights: [
          "Shipping agentic workflows, content automation, and lightweight tools",
          "Open for fractional growth advisory and AI co-building",
          "Focused on durable value and freedom over short-term hype",
        ],
      },
      {
        id: "2025",
        yearShort: "’25",
        tag: "LIFE & LESSON",
        period: "2025",
        title: "Got Married & Sabbatical · Hard-Won Market Tuition",
        org: "Life Milestone & Complete Reset on Risk Discipline",
        metric: "Grounded & Clear-Eyed",
        desc: "Stepped back for a full gap year, married my partner, and built a happy home—while also losing my savings in secondary-market investing. Paying that honest tuition killed every illusion about easy money and pointed me toward building real value.",
        highlights: [
          "Celebrated marriage and anchored the next decade of life",
          "Took a real capital drawdown head-on and rebuilt risk boundaries",
          "Pivoted decisively from market speculation to AI creation",
        ],
      },
      {
        id: "2024",
        yearShort: "’24",
        tag: "CHIEF OPERATING OFFICER",
        period: "2024",
        title: "Chief Operating Officer (COO) at web3.pro",
        org: "web3.pro · Agency Operations & Global Conferences",
        metric: "Multi-Project Playbooks",
        desc: "Joined web3.pro as COO to oversee agency operations across numerous client projects—designing tailored launch, community, and growth playbooks while frequently attending offline conferences and roundtables to expand ecosystem partnerships.",
        highlights: [
          "Architected end-to-end operational plans for dozens of client projects",
          "Represented the team across major offline summits and BD roundtables",
          "Leveled up from department lead to full-company operational ownership",
        ],
      },
      {
        id: "2022",
        yearShort: "’22",
        tag: "HEAD OF MARKETING",
        period: "Apr 2022 – 2023",
        title: "Early Member at BiXiaoBai → Head of Marketing",
        org: "BiXiaoBai · Breakout Airdrop & Omnichannel Events",
        metric: "30,000+ Real Users",
        desc: "Joined BiXiaoBai early in operations and planned a breakout airdrop campaign that brought in 30,000+ genuine users. Spotted by the marketing lead, I transitioned to lead online/offline events and was promoted to Head of Marketing the next year.",
        highlights: [
          "Designed a flagship airdrop attracting 30,000+ real participants",
          "Transferred into marketing to lead both online and offline campaigns",
          "Promoted to Head of Marketing within a year of joining",
        ],
      },
      {
        id: "2020",
        yearShort: "’20",
        tag: "WHERE IT BEGAN",
        period: "Jun 2020 – 2021",
        title: "Graduation, Urban Planning & a Bold Detour",
        org: "Chengdu University of Technology · Human Geography & Urban Planning",
        metric: "Systems Thinking Roots",
        desc: "Graduated in June 2020 in Human Geography & Urban Planning and worked six months in urban planning. After an unsuccessful grad-school attempt in 2021, I let go of the conventional track and stepped boldly into the digital frontier.",
        highlights: [
          "Trained in macro spatial systems and structured planning at CDUT",
          "Six months of real urban planning practice sharpening execution",
          "Turned a setback into a decisive leap into high-growth tech",
        ],
      },
    ],
  };

  let currentLang = localStorage.getItem("panky_studio_lang") === "en" ? "en" : "zh";

  // ==========================================================================
  // 1. beUI SmoothScroll (Lenis 1.3 + Expo-Out Easing + Spring ScrollProgress)
  // ==========================================================================
  const EASE_SCROLL = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t));
  let lenis = null;

  if (typeof window.Lenis === "function" && !prefersReducedMotion()) {
    lenis = new window.Lenis({
      lerp: 0.1,
      duration: 1.2,
      orientation: "vertical",
      wheelMultiplier: 1,
      smoothWheel: true,
      syncTouch: false,
      easing: EASE_SCROLL,
    });
  }

  function smoothScrollTo(target, duration = 1.15) {
    if (lenis && !prefersReducedMotion()) {
      lenis.scrollTo(target, {
        offset: target === 0 || target === "#hero" ? 0 : HEADER_OFFSET,
        duration,
        easing: EASE_SCROLL,
      });
      return;
    }

    let top = 0;
    if (typeof target === "string") {
      const el = document.querySelector(target);
      if (el) {
        top = target === "#hero" ? 0 : el.getBoundingClientRect().top + window.scrollY + HEADER_OFFSET;
      }
    }
    window.scrollTo({
      top,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }

  const progressBar = document.getElementById("scrollProgressBar");
  const ringCircle = document.getElementById("scrollRingCircle");
  const backToTopBtn = document.getElementById("backToTop");
  const navMenu = document.getElementById("navMenu");
  const menuToggle = document.getElementById("menuToggle");
  const navItems = Array.from(document.querySelectorAll(".nav-pill-group .nav-item"));
  const navSharedPill = document.getElementById("navSharedPill");
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const RING_CIRCUMFERENCE = 2 * Math.PI * 20;

  let hoveredNavItem = null;
  let activeSectionId = "hero";
  let targetProgress = 0;
  let smoothProgress = 0;

  function movePillTo(pillEl, itemEl) {
    if (!pillEl || !itemEl) return;
    pillEl.style.width = `${itemEl.offsetWidth}px`;
    pillEl.style.transform = `translate3d(${itemEl.offsetLeft}px, 0, 0)`;
    pillEl.style.opacity = "1";
  }

  function syncNavPill() {
    const activeItem = hoveredNavItem || document.querySelector(".nav-pill-group .nav-item.active") || navItems[0];
    movePillTo(navSharedPill, activeItem);
  }

  function updateScrollSpy(scrollY) {
    let current = "hero";
    const probe = scrollY + 180;
    for (const sec of sections) {
      if (probe >= sec.offsetTop) {
        current = sec.id;
      }
    }
    if (current !== activeSectionId) {
      activeSectionId = current;
      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("data-scroll-to") === `#${current}`);
      });
      if (!hoveredNavItem) syncNavPill();
    }
  }

  function updateRawScrollMetrics() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const y = window.scrollY || window.pageYOffset || 0;
    targetProgress = Math.min(1, Math.max(0, y / maxScroll));

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", y > 320);
    }
    updateScrollSpy(y);
  }

  if (lenis) {
    lenis.on("scroll", ({ scroll, progress }) => {
      targetProgress = progress;
      if (backToTopBtn) {
        backToTopBtn.classList.toggle("visible", scroll > 320);
      }
      updateScrollSpy(scroll);
    });
  } else {
    window.addEventListener("scroll", updateRawScrollMetrics, { passive: true });
  }

  function rafLoop(time) {
    if (lenis) {
      lenis.raf(time);
    }
    const factor = prefersReducedMotion() ? 1 : 0.16;
    smoothProgress += (targetProgress - smoothProgress) * factor;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${smoothProgress.toFixed(4)})`;
    }
    if (ringCircle) {
      const offset = RING_CIRCUMFERENCE * (1 - smoothProgress);
      ringCircle.style.strokeDashoffset = offset.toFixed(2);
    }
    requestAnimationFrame(rafLoop);
  }
  updateRawScrollMetrics();
  requestAnimationFrame(rafLoop);

  // ==========================================================================
  // 2. 锚点平滑跳转 & 移动端菜单
  // ==========================================================================
  function closeMobileMenu() {
    if (!navMenu || !menuToggle) return;
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (e) => {
      if (navMenu.classList.contains("open") && !e.target.closest("#siteHeader")) {
        closeMobileMenu();
      }
    });
  }

  document.querySelectorAll("[data-scroll-to]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      const target = trigger.getAttribute("data-scroll-to");
      if (!target) return;
      e.preventDefault();
      closeMobileMenu();
      smoothScrollTo(target);
    });
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => smoothScrollTo(0));
  }

  navItems.forEach((item) => {
    item.addEventListener("mouseenter", () => {
      hoveredNavItem = item;
      syncNavPill();
    });
    item.addEventListener("focus", () => {
      hoveredNavItem = item;
      syncNavPill();
    });
  });

  if (navMenu) {
    navMenu.addEventListener("mouseleave", () => {
      hoveredNavItem = null;
      syncNavPill();
    });
  }

  // ==========================================================================
  // 3. beUI ThemeToggle
  // ==========================================================================
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("panky_studio_theme");

  function setThemeClass(mode) {
    document.documentElement.classList.toggle("dark", mode === "dark");
    localStorage.setItem("panky_studio_theme", mode);
  }

  setThemeClass(savedTheme === "dark" ? "dark" : "light");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = document.documentElement.classList.contains("dark");
      const nextMode = isDark ? "light" : "dark";

      if (prefersReducedMotion() || typeof document.startViewTransition !== "function") {
        setThemeClass(nextMode);
        return;
      }

      const rect = themeToggle.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const root = document.documentElement;
      root.style.setProperty("--vt-x", `${x}px`);
      root.style.setProperty("--vt-y", `${y}px`);
      root.dataset.beuiVt = "circle-blur";

      const vt = document.startViewTransition(() => {
        setThemeClass(nextMode);
      });
      vt.finished.finally(() => {
        delete root.dataset.beuiVt;
      });
    });
  }

  // ==========================================================================
  // 4. beUI ClickBurst
  // ==========================================================================
  const BURST_COLORS = ["#0d9488", "#10b981", "#f59e0b", "#0284c7"];
  const STAR_PATH = "M12 0C12.6 7.4 16.6 11.4 24 12C16.6 12.6 12.6 16.6 12 24C11.4 16.6 7.4 12.6 0 12C7.4 11.4 11.4 7.4 12 0Z";

  document.querySelectorAll(".click-burst").forEach((wrap) => {
    const layer = document.createElement("span");
    layer.className = "burst-layer";
    layer.setAttribute("aria-hidden", "true");
    wrap.appendChild(layer);

    wrap.addEventListener("click", (e) => {
      if (prefersReducedMotion()) return;
      const box = wrap.getBoundingClientRect();
      const originX = e.detail > 0 ? e.clientX - box.left : box.width / 2;
      const originY = e.detail > 0 ? e.clientY - box.top : box.height / 2;

      const group = document.createElement("span");
      group.style.position = "absolute";
      group.style.left = `${originX}px`;
      group.style.top = `${originY}px`;

      const count = 11;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.45;
        const dist = 32 * (0.55 + Math.random() * 0.55);
        const isStar = i % 3 !== 2;
        const size = isStar ? 8 + Math.random() * 3.5 : 3.5 + Math.random() * 1.5;
        const piece = document.createElement("span");
        piece.className = "burst-piece";
        piece.style.width = `${size}px`;
        piece.style.height = `${size}px`;
        piece.style.left = `${-size / 2}px`;
        piece.style.top = `${-size / 2}px`;
        piece.style.color = BURST_COLORS[i % BURST_COLORS.length];
        piece.style.setProperty("--bx", `${(Math.cos(angle) * dist).toFixed(1)}px`);
        piece.style.setProperty("--by", `${(Math.sin(angle) * dist).toFixed(1)}px`);
        piece.style.setProperty("--bspin", `${((Math.random() - 0.5) * 150).toFixed(0)}deg`);
        piece.style.animationDelay = `${(Math.random() * 50).toFixed(0)}ms`;

        if (isStar) {
          piece.innerHTML = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor"><path d="${STAR_PATH}"/></svg>`;
        } else {
          piece.style.borderRadius = "9999px";
          piece.style.background = "currentColor";
        }
        group.appendChild(piece);
      }

      layer.appendChild(group);
      setTimeout(() => group.remove(), 750);
    });
  });

  // ==========================================================================
  // 5. beUI ScrollReveal
  // ==========================================================================
  const revealEls = document.querySelectorAll(".scroll-reveal");
  if (prefersReducedMotion()) {
    revealEls.forEach((el) => el.classList.add("in-view"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Number(entry.target.getAttribute("data-delay") || 0);
          if (delay > 0) {
            entry.target.style.transitionDelay = `${delay}s`;
          }
          entry.target.classList.add("in-view");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -28px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  // ==========================================================================
  // 6. beUI NumberTicker
  // ==========================================================================
  const tickerEls = document.querySelectorAll(".number-ticker");
  const tickerMap = new Map();
  const tickerTriggered = new WeakSet();

  function buildTickerDOM(el) {
    const rawVal = Number(el.getAttribute("data-value") || 0);
    const suffix = el.getAttribute(`data-suffix-${currentLang}`) || el.getAttribute("data-suffix") || "";
    const formatted = rawVal.toLocaleString("en-US");
    const readable = `${formatted}${suffix}`;

    el.textContent = "";
    const root = document.createElement("span");
    root.className = "ticker-root";

    const sr = document.createElement("span");
    sr.className = "sr-only";
    sr.textContent = readable;
    root.appendChild(sr);

    const visual = document.createElement("span");
    visual.setAttribute("aria-hidden", "true");
    visual.className = "ticker-root";

    const cols = [];
    formatted.split("").forEach((ch, idx) => {
      if (!/\d/.test(ch)) {
        const sep = document.createElement("span");
        sep.textContent = ch;
        visual.appendChild(sep);
        return;
      }
      const digit = Number(ch);
      const slot = document.createElement("span");
      slot.className = "ticker-digit-slot";

      const ghost = document.createElement("span");
      ghost.className = "ticker-digit-ghost";
      ghost.textContent = ch;

      const col = document.createElement("span");
      col.className = "ticker-digit-col";
      col.style.transitionDelay = `${idx * 45}ms`;

      for (let n = 0; n <= 9; n++) {
        const cell = document.createElement("span");
        cell.className = "ticker-digit-cell";
        cell.textContent = String(n);
        col.appendChild(cell);
      }

      if (tickerTriggered.has(el)) {
        col.style.transition = "none";
        col.style.transform = `translateY(-${digit * 1.12}em)`;
      }

      slot.appendChild(ghost);
      slot.appendChild(col);
      visual.appendChild(slot);
      cols.push({ col, digit });
    });

    if (suffix) {
      const suf = document.createElement("span");
      suf.className = "ticker-suffix";
      suf.textContent = suffix;
      visual.appendChild(suf);
    }

    root.appendChild(visual);
    el.appendChild(root);
    return cols;
  }

  tickerEls.forEach((el) => {
    tickerMap.set(el, buildTickerDOM(el));
  });

  const tickerObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        tickerTriggered.add(entry.target);
        const cols = tickerMap.get(entry.target) || [];
        requestAnimationFrame(() => {
          cols.forEach(({ col, digit }) => {
            col.style.transform = `translateY(-${digit * 1.12}em)`;
          });
        });
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.5 }
  );
  tickerEls.forEach((el) => tickerObserver.observe(el));

  // ==========================================================================
  // 7. beUI Morphing Tabs: 方向分类切换
  // ==========================================================================
  const capTabs = Array.from(document.querySelectorAll("#capabilityTabs .tab-pill"));
  const tabSharedPill = document.getElementById("tabSharedPill");
  const capItems = Array.from(document.querySelectorAll("#capabilityGrid .cap-item"));

  function syncCapabilityTabPill() {
    const activeTab = document.querySelector("#capabilityTabs .tab-pill.active") || capTabs[0];
    if (!tabSharedPill || !activeTab) return;
    tabSharedPill.style.width = `${activeTab.offsetWidth}px`;
    tabSharedPill.style.transform = `translate3d(${activeTab.offsetLeft}px, 0, 0)`;
  }

  capTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-filter") || "all";
      capTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      syncCapabilityTabPill();

      capItems.forEach((card) => {
        const cat = card.getAttribute("data-category");
        const match = filter === "all" || cat === filter;
        card.classList.toggle("is-hidden", !match);
      });

      if (lenis) lenis.resize();
    });
  });

  // ==========================================================================
  // 8. beUI TiltCard & Magnetic
  // ==========================================================================
  document.querySelectorAll(".tilt-card").forEach((card) => {
    const maxDeg = Number(card.getAttribute("data-tilt-max") || 10);
    let rx = 0, ry = 0, targetRx = 0, targetRy = 0;
    let frameId = null;

    function tickTilt() {
      rx += (targetRx - rx) * 0.16;
      ry += (targetRy - ry) * 0.16;
      card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      if (Math.abs(targetRx - rx) > 0.02 || Math.abs(targetRy - ry) > 0.02) {
        frameId = requestAnimationFrame(tickTilt);
      } else {
        if (targetRx === 0 && targetRy === 0) card.style.transform = "";
        frameId = null;
      }
    }

    card.addEventListener("mousemove", (e) => {
      if (!isHoverCapable() || prefersReducedMotion()) return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      targetRy = (px - 0.5) * maxDeg;
      targetRx = (0.5 - py) * maxDeg;
      card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
      if (!frameId) frameId = requestAnimationFrame(tickTilt);
    });

    card.addEventListener("mouseleave", () => {
      targetRx = 0;
      targetRy = 0;
      if (!frameId) frameId = requestAnimationFrame(tickTilt);
    });
  });

  document.querySelectorAll(".magnetic-wrap").forEach((wrap) => {
    const strength = Number(wrap.getAttribute("data-strength") || 0.25);
    let x = 0, y = 0, tx = 0, ty = 0;
    let raf = null;

    function stepMag() {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      wrap.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      if (Math.abs(tx - x) > 0.05 || Math.abs(ty - y) > 0.05) {
        raf = requestAnimationFrame(stepMag);
      } else {
        if (tx === 0 && ty === 0) wrap.style.transform = "";
        raf = null;
      }
    }

    wrap.addEventListener("mousemove", (e) => {
      if (!isHoverCapable() || prefersReducedMotion()) return;
      const rect = wrap.getBoundingClientRect();
      tx = (e.clientX - rect.left - rect.width / 2) * strength;
      ty = (e.clientY - rect.top - rect.height / 2) * strength;
      if (!raf) raf = requestAnimationFrame(stepMag);
    });

    wrap.addEventListener("mouseleave", () => {
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(stepMag);
    });
  });

  // ==========================================================================
  // 9. beUI Interactive Timeline (支持双语即时同步)
  // ==========================================================================
  const tlStage = document.getElementById("beuiTimeline");
  const tlYearsLayer = document.getElementById("tlYearsLayer");
  const tlCablesSvg = document.getElementById("tlCablesSvg");
  const tlTicksLayer = document.getElementById("tlTicksLayer");
  const tlCardsTrack = document.getElementById("tlCardsTrack");
  const yearPills = Array.from(document.querySelectorAll("#timelinePills .year-pill"));

  const SIDE_SCALE = 0.78;
  const SIDE_DIM = 0.52;
  const YEAR_PARALLAX = 0.72;
  const CABLE_REACH = 0.78;
  const CABLE_HOLD = 1;
  const CABLE_FADE = 1.65;
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

  let refreshTimelineLanguage = () => {};

  if (tlStage && tlCardsTrack && tlYearsLayer && tlCablesSvg && tlTicksLayer) {
    const getItems = () => TIMELINE_DATA[currentLang] || TIMELINE_DATA.zh;
    const count = TIMELINE_DATA.zh.length;
    const lastIdx = count - 1;
    let activeIdx = 0;
    let scrollPos = 0;
    let targetPos = 0;
    let velocityPos = 0;
    let animFrame = null;

    const yearNodes = getItems().map((item) => {
      const div = document.createElement("div");
      div.className = "tl-year-mark";
      div.textContent = item.yearShort;
      tlYearsLayer.appendChild(div);
      return div;
    });

    const NS = "http://www.w3.org/2000/svg";
    const cableGroups = getItems().map(() => {
      const g = document.createElementNS(NS, "g");
      const lines = Array.from({ length: 4 }, () => {
        const line = document.createElementNS(NS, "line");
        g.appendChild(line);
        return line;
      });
      tlCablesSvg.appendChild(g);
      return { g, lines };
    });

    const tickGroups = getItems().slice(0, -1).map(() => {
      const wrap = document.createElement("div");
      wrap.className = "tl-gap-ticks";
      const bars = Array.from({ length: 5 }, (_, k) => {
        const span = document.createElement("span");
        span.className = k === 2 ? "tl-tick-line mid" : "tl-tick-line";
        wrap.appendChild(span);
        return span;
      });
      tlTicksLayer.appendChild(wrap);
      return { wrap, bars };
    });

    const cardNodes = getItems().map((item, idx) => {
      const li = document.createElement("li");
      li.className = "tl-card-item";
      li.innerHTML = `
        <div class="tl-card-surface" role="button" tabindex="-1">
          <div class="tl-card-box">
            <span class="tl-card-period"></span>
            <h3 class="tl-card-title"></h3>
            <p class="tl-card-org"></p>
            <span class="tl-card-metric"></span>
          </div>
          <div class="tl-card-veil" aria-hidden="true"></div>
        </div>
      `;
      li.querySelector(".tl-card-surface").addEventListener("click", () => {
        if (!dragState.moved) selectTimelineIndex(idx);
      });
      tlCardsTrack.appendChild(li);
      return {
        li,
        surface: li.querySelector(".tl-card-surface"),
        periodEl: li.querySelector(".tl-card-period"),
        titleEl: li.querySelector(".tl-card-title"),
        orgEl: li.querySelector(".tl-card-org"),
        metricEl: li.querySelector(".tl-card-metric"),
        veil: li.querySelector(".tl-card-veil"),
      };
    });

    function hydrateCardTexts() {
      const items = getItems();
      cardNodes.forEach((node, idx) => {
        const item = items[idx];
        node.surface.setAttribute("aria-label", `${item.period} ${item.title}`);
        node.periodEl.textContent = item.period;
        node.titleEl.textContent = item.title;
        node.orgEl.textContent = item.org;
        node.metricEl.textContent = item.metric;
      });
    }

    function getGeometry() {
      const stageW = tlStage.clientWidth || 900;
      const stageH = tlStage.clientHeight || 360;
      const cardWidth = Math.min(340, stageW * (stageW < 640 ? 0.74 : 0.36));
      const gap = clamp(cardWidth * 0.22, 42, 68);
      const step = cardWidth * SIDE_SCALE + gap;
      const near = (cardWidth * (1 + SIDE_SCALE)) / 2 + gap;
      return { stageW, stageH, halfW: stageW / 2, cardWidth, gap, step, near };
    }

    function cardX(o, geo) {
      const a = Math.abs(o);
      return Math.sign(o) * (a <= 1 ? a * geo.near : geo.near + (a - 1) * geo.step);
    }

    function cardScale(o) {
      return 1 - (1 - SIDE_SCALE) * Math.min(Math.abs(o), 1);
    }

    function renderTimelineFrame() {
      const geo = getGeometry();
      const centerY = geo.stageH * 0.52;

      yearNodes.forEach((node, i) => {
        const x = (i - scrollPos) * geo.step * YEAR_PARALLAX;
        node.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), 0, 0)`;
      });

      cableGroups.forEach(({ g, lines }, i) => {
        const o = i - scrollPos;
        const opacity = clamp((CABLE_FADE - Math.abs(o)) / (CABLE_FADE - CABLE_HOLD), 0, 1);
        g.style.opacity = opacity.toFixed(3);
        if (opacity <= 0.005) return;

        const reach = (geo.cardWidth / 2) * cardScale(o) * CABLE_REACH;
        const cx = geo.halfW + cardX(o, geo);
        const left = cx - reach;
        const right = cx + reach;

        const coords = [
          [geo.halfW, 0, left, centerY],
          [geo.halfW, 0, right, centerY],
          [geo.halfW, geo.stageH, left, centerY],
          [geo.halfW, geo.stageH, right, centerY],
        ];
        coords.forEach(([x1, y1, x2, y2], liIdx) => {
          const ln = lines[liIdx];
          ln.setAttribute("x1", x1.toFixed(1));
          ln.setAttribute("y1", y1.toFixed(1));
          ln.setAttribute("x2", x2.toFixed(1));
          ln.setAttribute("y2", y2.toFixed(1));
        });
      });

      tickGroups.forEach(({ wrap, bars }, i) => {
        const o = i - scrollPos;
        const rightEdge = cardX(o, geo) + (geo.cardWidth * cardScale(o)) / 2;
        const leftEdge = cardX(o + 1, geo) - (geo.cardWidth * cardScale(o + 1)) / 2;
        const midX = (rightEdge + leftEdge) / 2;
        const spacing = (geo.gap * 0.68) / 4;
        wrap.style.gap = `${Math.max(4, spacing - 1).toFixed(1)}px`;
        wrap.style.transform = `translate3d(calc(-50% + ${midX.toFixed(1)}px), -50%, 0)`;
        bars.forEach((bar, bi) => {
          bar.style.height = `${(geo.cardWidth * (bi === 2 ? 0.17 : 0.11)).toFixed(1)}px`;
        });
      });

      cardNodes.forEach(({ li, veil }, i) => {
        const o = i - scrollPos;
        const x = cardX(o, geo);
        const sc = cardScale(o);
        const z = 100 - Math.round(Math.abs(o) * 10);
        const veilAlpha = SIDE_DIM * Math.min(Math.abs(o), 1);

        li.style.width = `${geo.cardWidth.toFixed(1)}px`;
        li.style.marginLeft = `${(-geo.cardWidth / 2).toFixed(1)}px`;
        li.style.zIndex = String(z);
        li.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0) scale(${sc.toFixed(4)})`;
        li.dataset.active = String(i === activeIdx);
        veil.style.opacity = veilAlpha.toFixed(3);
      });
    }

    function updateDetailPanel(idx) {
      const data = getItems()[idx];
      if (!data) return;
      document.getElementById("tlDetailPeriod").textContent = data.period;
      document.getElementById("tlDetailTag").textContent = data.tag;
      document.getElementById("tlDetailTitle").textContent = data.title;
      document.getElementById("tlDetailOrg").textContent = data.org;
      document.getElementById("tlDetailDesc").textContent = data.desc;
      document.getElementById("tlCounter").textContent = `0${idx + 1} / 0${count}`;

      const ul = document.getElementById("tlDetailHighlights");
      ul.innerHTML = data.highlights.map((h) => `<li>${h}</li>`).join("");

      yearPills.forEach((pill, pi) => {
        const isAct = pi === idx;
        pill.classList.toggle("active", isAct);
        pill.setAttribute("aria-selected", String(isAct));
      });
    }

    refreshTimelineLanguage = () => {
      hydrateCardTexts();
      updateDetailPanel(activeIdx);
      renderTimelineFrame();
    };

    function animateSpring() {
      if (prefersReducedMotion()) {
        scrollPos = targetPos;
        velocityPos = 0;
        renderTimelineFrame();
        animFrame = null;
        return;
      }
      const dt = 1 / 60;
      const force = 120 * (targetPos - scrollPos) - 24 * velocityPos;
      velocityPos += force * dt;
      scrollPos += velocityPos * dt;
      renderTimelineFrame();

      if (Math.abs(targetPos - scrollPos) > 0.0015 || Math.abs(velocityPos) > 0.005) {
        animFrame = requestAnimationFrame(animateSpring);
      } else {
        scrollPos = targetPos;
        velocityPos = 0;
        renderTimelineFrame();
        animFrame = null;
      }
    }

    function selectTimelineIndex(nextIdx, initialVelocity = 0) {
      const clamped = clamp(nextIdx, 0, lastIdx);
      activeIdx = clamped;
      targetPos = clamped;
      velocityPos = initialVelocity;
      updateDetailPanel(clamped);
      if (!animFrame) animFrame = requestAnimationFrame(animateSpring);
    }

    const dragState = {
      down: false,
      id: -1,
      startX: 0,
      startScroll: 0,
      moved: false,
      lastX: 0,
      lastT: 0,
      prevX: 0,
      prevT: 0,
    };

    tlStage.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      if (animFrame) {
        cancelAnimationFrame(animFrame);
        animFrame = null;
      }
      const now = performance.now();
      Object.assign(dragState, {
        down: true,
        id: e.pointerId,
        startX: e.clientX,
        startScroll: scrollPos,
        moved: false,
        lastX: e.clientX,
        lastT: now,
        prevX: e.clientX,
        prevT: now,
      });
    });

    tlStage.addEventListener("pointermove", (e) => {
      if (!dragState.down || e.pointerId !== dragState.id) return;
      const dx = e.clientX - dragState.startX;
      if (!dragState.moved) {
        if (Math.abs(dx) < 4) return;
        dragState.moved = true;
        tlStage.setPointerCapture(e.pointerId);
      }
      const geo = getGeometry();
      const raw = dragState.startScroll - dx / geo.step;
      scrollPos = raw < 0 ? raw * 0.3 : raw > lastIdx ? lastIdx + (raw - lastIdx) * 0.3 : raw;

      const nearest = clamp(Math.round(scrollPos), 0, lastIdx);
      if (nearest !== activeIdx) {
        activeIdx = nearest;
        updateDetailPanel(nearest);
      }
      renderTimelineFrame();

      dragState.prevX = dragState.lastX;
      dragState.prevT = dragState.lastT;
      dragState.lastX = e.clientX;
      dragState.lastT = performance.now();
    });

    function finishDrag(e) {
      if (!dragState.down || e.pointerId !== dragState.id) return;
      dragState.down = false;
      if (!dragState.moved) return;
      try { tlStage.releasePointerCapture(e.pointerId); } catch {}
      const geo = getGeometry();
      const dt = dragState.lastT - dragState.prevT;
      const vpx = dt > 0 ? (dragState.lastX - dragState.prevX) / dt : 0;
      const vEvents = (-vpx * 1000) / geo.step;
      const projected = scrollPos + clamp(vEvents * 0.28, -3, 3);
      selectTimelineIndex(Math.round(projected), clamp(vEvents * 0.35, -6, 6));
      setTimeout(() => { dragState.moved = false; }, 40);
    }

    tlStage.addEventListener("pointerup", finishDrag);
    tlStage.addEventListener("pointercancel", finishDrag);

    let wheelTimer = null;
    tlStage.addEventListener(
      "wheel",
      (e) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
        e.preventDefault();
        if (animFrame) {
          cancelAnimationFrame(animFrame);
          animFrame = null;
        }
        const geo = getGeometry();
        scrollPos = clamp(scrollPos + e.deltaX / geo.step, -0.3, lastIdx + 0.3);
        const nearest = clamp(Math.round(scrollPos), 0, lastIdx);
        if (nearest !== activeIdx) {
          activeIdx = nearest;
          updateDetailPanel(nearest);
        }
        renderTimelineFrame();
        clearTimeout(wheelTimer);
        wheelTimer = setTimeout(() => selectTimelineIndex(Math.round(scrollPos)), 140);
      },
      { passive: false }
    );

    tlStage.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        selectTimelineIndex(activeIdx + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        selectTimelineIndex(activeIdx - 1);
      } else if (e.key === "Home") {
        e.preventDefault();
        selectTimelineIndex(0);
      } else if (e.key === "End") {
        e.preventDefault();
        selectTimelineIndex(lastIdx);
      }
    });

    yearPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        selectTimelineIndex(Number(pill.getAttribute("data-index") || 0));
      });
    });

    document.getElementById("tlPrevBtn")?.addEventListener("click", () => selectTimelineIndex(activeIdx - 1));
    document.getElementById("tlNextBtn")?.addEventListener("click", () => selectTimelineIndex(activeIdx + 1));

    window.addEventListener("resize", renderTimelineFrame);
    hydrateCardTexts();
    updateDetailPanel(0);
    renderTimelineFrame();
  }

  // ==========================================================================
  // 10. 语言切换引擎 (中 / EN)
  // ==========================================================================
  const langSwitch = document.getElementById("langSwitch");
  const langButtons = Array.from(document.querySelectorAll("#langSwitch .lang-opt"));
  const topicChips = Array.from(document.querySelectorAll("#topicSelector .topic-chip"));
  const selectedTopicInput = document.getElementById("selectedTopic");

  function syncSelectedTopicValue() {
    const activeChip = topicChips.find((c) => c.classList.contains("active")) || topicChips[0];
    if (activeChip && selectedTopicInput) {
      selectedTopicInput.value = activeChip.textContent.trim();
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "zh";
    const dict = I18N[currentLang];
    localStorage.setItem("panky_studio_lang", currentLang);

    document.documentElement.lang = currentLang === "en" ? "en" : "zh-CN";
    document.title = dict.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.metaDesc);

    if (langSwitch) {
      langSwitch.setAttribute("data-current", currentLang);
    }
    langButtons.forEach((btn) => {
      const isAct = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-pressed", String(isAct));
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key && dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key && dict[key] !== undefined) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.getAttribute("data-i18n-title");
      if (key && dict[key] !== undefined) {
        el.setAttribute("title", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key && dict[key] !== undefined) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    // 品牌名在英文模式下只保留 PANKY
    const brandNameEl = document.querySelector(".brand-name");
    if (brandNameEl) {
      brandNameEl.style.display = currentLang === "en" ? "none" : "";
    }

    // 重建 NumberTicker 后缀（年 / yrs）
    tickerEls.forEach((el) => {
      tickerMap.set(el, buildTickerDOM(el));
    });

    refreshTimelineLanguage();
    syncSelectedTopicValue();

    // 重新测量滑动胶囊宽度与 Lenis 页面高度
    requestAnimationFrame(() => {
      syncNavPill();
      syncCapabilityTabPill();
      if (lenis) lenis.resize();
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-lang");
      if (next && next !== currentLang) {
        applyLanguage(next);
      }
    });
  });

  window.addEventListener("resize", () => {
    syncNavPill();
    syncCapabilityTabPill();
  });

  // 初始化当前语言与胶囊定位
  applyLanguage(currentLang);

  // ==========================================================================
  // 11. beUI CopyButton & 真实可部署的联系表单投递
  // ==========================================================================
  const srAnnouncer = document.getElementById("srAnnouncer");

  async function copyTextSafe(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const temp = document.createElement("textarea");
      temp.value = text;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
    }
  }

  document.querySelectorAll(".beui-copy-btn").forEach((btn) => {
    let timer = null;
    const labelEl = btn.querySelector(".copy-btn-text");

    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy") || "";
      if (!value) return;

      await copyTextSafe(value);
      const dict = I18N[currentLang];

      btn.classList.add("copied");
      if (labelEl) labelEl.textContent = dict["contact.copied"];
      if (srAnnouncer) srAnnouncer.textContent = `${dict["contact.copied"]} ${value}`;

      clearTimeout(timer);
      timer = setTimeout(() => {
        btn.classList.remove("copied");
        if (labelEl) labelEl.textContent = I18N[currentLang]["contact.copy"];
      }, 1700);
    });
  });

  topicChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      topicChips.forEach((c) => {
        const isCurrent = c === chip;
        c.classList.toggle("active", isCurrent);
        c.setAttribute("aria-checked", String(isCurrent));
      });
      syncSelectedTopicValue();
    });
  });

  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");
  const submitBtn = document.getElementById("submitInquiryBtn");

  function buildFallbackToast(text, payload) {
    const dict = I18N[currentLang];
    const subject = encodeURIComponent(`[Panky Site] ${payload.topic} - ${payload.name}`);
    const bodyText = `Name / 称呼: ${payload.name}\nContact / 联系方式: ${payload.contact}\nTopic / 话题: ${payload.topic}\n\nMessage / 留言:\n${payload.message}`;
    const mailtoUrl = `mailto:${FORM_CONFIG.fallbackEmail}?subject=${subject}&body=${encodeURIComponent(bodyText)}`;

    formFeedback.innerHTML = "";
    const p = document.createElement("p");
    p.textContent = text;
    formFeedback.appendChild(p);

    const actions = document.createElement("div");
    actions.className = "toast-actions";

    const mailLink = document.createElement("a");
    mailLink.className = "toast-action-btn press";
    mailLink.href = mailtoUrl;
    mailLink.textContent = dict.toastEmailBtn;

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "toast-action-btn press";
    copyBtn.textContent = dict.toastCopyBtn;
    copyBtn.addEventListener("click", async () => {
      await copyTextSafe(bodyText);
      copyBtn.textContent = dict.toastCopiedBtn;
      setTimeout(() => {
        copyBtn.textContent = I18N[currentLang].toastCopyBtn;
      }, 1800);
    });

    actions.appendChild(mailLink);
    actions.appendChild(copyBtn);
    formFeedback.appendChild(actions);
    formFeedback.classList.add("visible");
  }

  if (contactForm && formFeedback && submitBtn) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const gotcha = contactForm.querySelector('input[name="_gotcha"]');
      if (gotcha && gotcha.value) return; // 静默拦截垃圾机器人

      const dict = I18N[currentLang];
      const payload = {
        name: document.getElementById("visitorName").value.trim(),
        contact: document.getElementById("visitorContact").value.trim(),
        topic: selectedTopicInput ? selectedTopicInput.value.trim() : "",
        message: document.getElementById("visitorMessage").value.trim(),
      };

      const hasCloudTarget = Boolean(FORM_CONFIG.web3formsKey || FORM_CONFIG.formEndpoint);

      // 情况 1：尚未填写 Web3Forms / Formspree 密钥 -> 直接展示零丢失邮箱/微信快捷投递面板
      if (!hasCloudTarget) {
        buildFallbackToast(dict.toastFallback(payload.name, payload.topic), payload);
        return;
      }

      // 情况 2：已配置 Web3Forms 或 Formspree / 自定义 Webhook -> 真正异步发送至您的邮箱或机器人
      const submitLabel = submitBtn.querySelector("span");
      const prevText = submitLabel ? submitLabel.textContent : dict["form.submit"];
      submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = dict["form.sending"];

      try {
        let res;
        if (FORM_CONFIG.web3formsKey) {
          res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              access_key: FORM_CONFIG.web3formsKey,
              subject: `[Panky Site] ${payload.topic} - ${payload.name}`,
              from_name: payload.name,
              ...payload,
            }),
          });
        } else {
          res = await fetch(FORM_CONFIG.formEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload),
          });
        }

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        contactForm.reset();
        topicChips.forEach((c, idx) => {
          c.classList.toggle("active", idx === 0);
          c.setAttribute("aria-checked", String(idx === 0));
        });
        syncSelectedTopicValue();

        formFeedback.textContent = dict.toastSent(payload.name, payload.topic);
        formFeedback.classList.add("visible");
      } catch {
        buildFallbackToast(dict.toastError, payload);
      } finally {
        submitBtn.disabled = false;
        if (submitLabel) submitLabel.textContent = prevText;
      }
    });
  }
});
