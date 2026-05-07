// Translation dictionaries for the eight supported locales.
// Keys are dot-namespaced. Missing keys fall back to English.
// Only customer-facing surface strings are translated; long-form prose
// (docs, blog) stays in English with a localized banner per common SaaS practice.

import type { LocaleCode } from './config';

export type Dict = Record<string, string>;

const en: Dict = {
  // nav
  'nav.platform': 'Platform',
  'nav.useCases': 'Use cases',
  'nav.scan': 'Free scan',
  'nav.docs': 'Docs',
  'nav.pricing': 'Pricing',
  'nav.compare': 'Compare',
  'nav.trust': 'Trust',
  'nav.enterprise': 'Enterprise',
  'nav.cta': 'Scan my site',
  'nav.beta': 'BETA',

  // hero
  'hero.badge': 'Public beta · standard {std} · supports MCP, AGENTS.md, x402, Stripe MPP',
  'hero.title.a': 'Control the agents',
  'hero.title.b': 'calling your business.',
  'hero.sub':
    'AI agents are no longer just reading pages. They are logging in, calling APIs, creating tickets, comparing prices, booking inventory, and initiating payments. AgentGateway gives your website and APIs the secure access layer agents need — with MCP hosting, scoped OAuth, audit logs, rate limits, and agent-native payments.',
  'hero.ctaPrimary': 'Scan your site free',
  'hero.ctaSecondary': 'Deploy a gateway',
  'hero.ctaTertiary': 'Talk to security',
  'hero.scan.placeholder': 'https://your-company.com',
  'hero.scan.button': 'Scan',

  // trust strip
  'trust.aligned': 'Aligned with',

  // problem
  'problem.kicker': 'Your next customer may not be human.',
  'problem.title.a': 'The web was built for browsers.',
  'problem.title.b': 'Agents need infrastructure.',
  'problem.body':
    'AI agents are becoming the interface between users and businesses. They compare vendors, query documentation, call APIs, create tickets, book inventory, request quotes, and initiate payments. But most websites still treat agents like broken browsers or hostile bots. The result: failed workflows, unsafe access, unmetered scraping, and lost revenue.',

  // failures
  'fail.discovery.t': 'Discovery failure',
  'fail.discovery.p': 'Agents cannot find your APIs, pricing, docs, or schemas. They guess, hallucinate, or skip you.',
  'fail.discovery.f': 'AgentRank scan + AgentFix PR ship llms.txt, AGENTS.md, OpenAPI catalog, and an MCP Server Card.',
  'fail.auth.t': 'Auth failure',
  'fail.auth.p': 'Agents stall at login, CAPTCHA, MFA, or browser-only OAuth. Workflows break before they start.',
  'fail.auth.f': 'AgentAuth ships OAuth 2.1 + PKCE + Dynamic Client Registration with scoped delegation.',
  'fail.trust.t': 'Trust failure',
  'fail.trust.p': 'CISO will not let an agent call production tools without scopes, approvals, and audit.',
  'fail.trust.f': 'Tool-level scopes, human-in-the-loop approvals, signed audit logs, and SIEM export.',
  'fail.revenue.t': 'Revenue failure',
  'fail.revenue.p': 'AI traffic consumes content and API resources but does not convert, pay, or attribute value.',
  'fail.revenue.f': 'AgentPay meters every call and supports x402, Stripe MPP, subscriptions, and human-fallback checkout.',

  // solution / architecture
  'arch.kicker': 'How it fits',
  'arch.title': 'AgentGateway sits between AI agents and your business systems.',
  'arch.body':
    'A single control plane for the seven layers every business will need: discover, authenticate, authorize, observe, meter, monetize, certify.',
  'arch.left': 'AI agents',
  'arch.left.list': 'ChatGPT · Claude · Perplexity · custom procurement bots · coding agents',
  'arch.right': 'Your business',
  'arch.right.list': 'APIs · SaaS · content · checkout · support · inventory',

  // products
  'products.kicker': 'Products',
  'products.title': 'Four product lines, one control plane.',

  // enterprise band
  'ent.kicker': 'Enterprise',
  'ent.title': 'Built for production agent access.',
  'ent.cta': 'View enterprise architecture',

  // dev band
  'dev.kicker': 'Developers',
  'dev.title': 'Ship your first agent gateway in one afternoon.',
  'dev.cta': 'Read the quickstart',

  // pricing teaser
  'price.kicker': 'Pricing',
  'price.title': 'Free scan. Production-priced gateway. Usage-based payments.',
  'price.cta': 'See full pricing',

  // final cta
  'final.title': 'The next ranking layer of the web is being written now.',
  'final.body':
    'PageRank still matters. AgentRank is the layer that comes next. Be the vendor that agents can find, log into, call, and pay — before procurement does the comparison for you.',
  'final.ctaA': 'Scan your site',
  'final.ctaB': 'Talk to a solutions engineer',

  // footer
  'footer.product': 'Product',
  'footer.developers': 'Developers',
  'footer.company': 'Company',
  'footer.legal': 'Legal',
  'footer.subscribe': 'Get the AgentRank monthly benchmark.',
  'footer.subscribe.placeholder': 'you@company.com',
  'footer.subscribe.button': 'Subscribe',
  'footer.copyright': '© 2026 AgentGateway. All rights reserved.'
};

const zh: Dict = {
  'nav.platform': '产品',
  'nav.useCases': '场景',
  'nav.scan': '免费扫描',
  'nav.docs': '文档',
  'nav.pricing': '定价',
  'nav.compare': '对比',
  'nav.trust': '信任中心',
  'nav.enterprise': '企业版',
  'nav.cta': '扫描我的网站',
  'nav.beta': '公测',

  'hero.badge': '公测版 · 标准 {std} · 支持 MCP、AGENTS.md、x402、Stripe MPP',
  'hero.title.a': '掌控正在调用你业务的',
  'hero.title.b': 'AI 智能体。',
  'hero.sub':
    'AI 智能体不再只是阅读网页。它们正在登录、调用 API、创建工单、比价、下单、发起支付。AgentGateway 为你的网站和 API 提供智能体所需的安全接入层 —— 包含 MCP 托管、作用域化 OAuth、审计日志、限流以及智能体原生支付。',
  'hero.ctaPrimary': '免费扫描你的网站',
  'hero.ctaSecondary': '部署一个网关',
  'hero.ctaTertiary': '联系安全团队',
  'hero.scan.placeholder': 'https://your-company.com',
  'hero.scan.button': '扫描',

  'trust.aligned': '兼容',

  'problem.kicker': '你的下一个客户可能不是人。',
  'problem.title.a': '网站为浏览器而建。',
  'problem.title.b': '但智能体需要的是基础设施。',
  'problem.body':
    'AI 智能体正在成为用户与企业之间的新界面。它们比较供应商、查询文档、调用 API、创建工单、预订库存、申请报价、发起支付。但大多数网站仍把智能体当作有缺陷的浏览器或恶意爬虫。结果是：工作流失败、访问失控、抓取失计、收入流失。',

  'fail.discovery.t': '发现失败',
  'fail.discovery.p': '智能体找不到你的 API、定价、文档或 schema —— 它们会猜、会幻觉、或者直接跳过你。',
  'fail.discovery.f': 'AgentRank 扫描 + AgentFix PR 自动部署 llms.txt、AGENTS.md、OpenAPI 目录和 MCP Server Card。',
  'fail.auth.t': '认证失败',
  'fail.auth.p': '智能体卡在登录、CAPTCHA、MFA 或仅支持浏览器的 OAuth —— 工作流还没开始就断了。',
  'fail.auth.f': 'AgentAuth 提供 OAuth 2.1 + PKCE + 动态客户端注册，带作用域委派。',
  'fail.trust.t': '信任失败',
  'fail.trust.p': '没有作用域、审批和审计，CISO 不会允许智能体调用生产工具。',
  'fail.trust.f': '工具级 scope、人工审批闭环、签名审计日志、SIEM 导出。',
  'fail.revenue.t': '收入失败',
  'fail.revenue.p': 'AI 流量消耗你的内容与 API，却不转化、不付费、不归因。',
  'fail.revenue.f': 'AgentPay 计量每一次调用，支持 x402、Stripe MPP、订阅以及人工兜底结账。',

  'arch.kicker': '架构定位',
  'arch.title': 'AgentGateway 位于 AI 智能体与你的业务系统之间。',
  'arch.body': '七个层面的统一控制平面：发现、认证、授权、可观测、计量、变现、合规。',
  'arch.left': 'AI 智能体',
  'arch.left.list': 'ChatGPT · Claude · Perplexity · 企业采购机器人 · 编码智能体',
  'arch.right': '你的业务',
  'arch.right.list': 'API · SaaS · 内容 · 结账 · 客服 · 库存',

  'products.kicker': '产品',
  'products.title': '四条产品线，一个控制平面。',

  'ent.kicker': '企业',
  'ent.title': '为生产级智能体访问而生。',
  'ent.cta': '查看企业架构',

  'dev.kicker': '开发者',
  'dev.title': '一个下午部署你的第一个智能体网关。',
  'dev.cta': '阅读 Quickstart',

  'price.kicker': '定价',
  'price.title': '扫描免费，网关按生产规模定价，支付按用量收费。',
  'price.cta': '查看完整定价',

  'final.title': '互联网的下一层排名规则正在被书写。',
  'final.body':
    'PageRank 仍然重要，但 AgentRank 是即将到来的下一层。在采购流程替你做决定之前，先成为智能体可发现、可登录、可调用、可付费的供应商。',
  'final.ctaA': '扫描你的网站',
  'final.ctaB': '联系解决方案工程师',

  'footer.product': '产品',
  'footer.developers': '开发者',
  'footer.company': '公司',
  'footer.legal': '法务',
  'footer.subscribe': '订阅 AgentRank 月度基准报告。',
  'footer.subscribe.placeholder': 'you@company.com',
  'footer.subscribe.button': '订阅',
  'footer.copyright': '© 2026 AgentGateway. 保留所有权利。'
};

const ja: Dict = {
  'nav.platform': 'プラットフォーム',
  'nav.useCases': 'ユースケース',
  'nav.scan': '無料スキャン',
  'nav.docs': 'ドキュメント',
  'nav.pricing': '料金',
  'nav.compare': '比較',
  'nav.trust': 'トラスト',
  'nav.enterprise': 'エンタープライズ',
  'nav.cta': 'サイトをスキャン',
  'nav.beta': 'BETA',

  'hero.badge': 'パブリックベータ · 標準 {std} · MCP / AGENTS.md / x402 / Stripe MPP 対応',
  'hero.title.a': 'ビジネスを呼び出す',
  'hero.title.b': 'AIエージェントを制御。',
  'hero.sub':
    'AIエージェントはもはやページを読むだけではありません。ログインし、APIを呼び出し、チケットを起票し、見積を比較し、在庫を予約し、決済を開始しています。AgentGatewayは、MCPホスティング、スコープ付きOAuth、監査ログ、レート制限、エージェントネイティブ決済を備えた安全なアクセス層を提供します。',
  'hero.ctaPrimary': 'サイトを無料でスキャン',
  'hero.ctaSecondary': 'ゲートウェイをデプロイ',
  'hero.ctaTertiary': 'セキュリティに相談',
  'hero.scan.placeholder': 'https://your-company.com',
  'hero.scan.button': 'スキャン',

  'trust.aligned': '対応規格',

  'problem.kicker': '次の顧客は人間ではないかもしれません。',
  'problem.title.a': 'Webはブラウザのために作られた。',
  'problem.title.b': 'エージェントにはインフラが必要だ。',
  'problem.body':
    'AIエージェントはユーザーと企業の新しいインターフェースになりつつあります。ベンダー比較、ドキュメント検索、API呼び出し、チケット起票、在庫予約、見積依頼、決済の開始までを行います。多くのサイトはエージェントを壊れたブラウザや敵対的なボットとして扱い、ワークフロー失敗、安全でないアクセス、未計測のスクレイピング、収益機会の損失を生んでいます。',

  'fail.discovery.t': 'ディスカバリ失敗',
  'fail.discovery.p': 'エージェントがAPI、価格、ドキュメント、スキーマを見つけられず、推測・幻覚・スキップが発生します。',
  'fail.discovery.f': 'AgentRankとAgentFix PRが llms.txt、AGENTS.md、OpenAPIカタログ、MCP Server Cardを自動配備。',
  'fail.auth.t': '認証失敗',
  'fail.auth.p': 'ログイン・CAPTCHA・MFA・ブラウザ専用OAuthでワークフローが開始前に止まります。',
  'fail.auth.f': 'AgentAuthがOAuth 2.1 + PKCE + DCRとスコープ委譲を提供します。',
  'fail.trust.t': '信頼失敗',
  'fail.trust.p': 'スコープ・承認・監査がなければ、CISOは本番ツールへのエージェント呼び出しを許可しません。',
  'fail.trust.f': 'ツール単位のスコープ、人手承認、署名付き監査ログ、SIEMエクスポート。',
  'fail.revenue.t': '収益失敗',
  'fail.revenue.p': 'AIトラフィックはコンテンツやAPIを消費しますが、転換せず、課金できず、属性も取れません。',
  'fail.revenue.f': 'AgentPayが全呼び出しを計測し、x402・Stripe MPP・サブスク・人手フォールバック決済をサポート。',

  'arch.kicker': 'アーキテクチャ',
  'arch.title': 'AgentGatewayはAIエージェントと業務システムの間に立ちます。',
  'arch.body': '発見・認証・認可・観測・計量・収益化・認証の7つのレイヤを単一のコントロールプレーンに。',
  'arch.left': 'AIエージェント',
  'arch.left.list': 'ChatGPT · Claude · Perplexity · 調達ボット · コーディングエージェント',
  'arch.right': '業務システム',
  'arch.right.list': 'API · SaaS · コンテンツ · 決済 · サポート · 在庫',

  'products.kicker': 'プロダクト',
  'products.title': '4つのプロダクトライン、ひとつのコントロールプレーン。',

  'ent.kicker': 'エンタープライズ',
  'ent.title': '本番運用のエージェントアクセスのために設計。',
  'ent.cta': 'エンタープライズアーキテクチャを見る',

  'dev.kicker': '開発者',
  'dev.title': '半日で最初のエージェントゲートウェイを稼働。',
  'dev.cta': 'クイックスタートを読む',

  'price.kicker': '料金',
  'price.title': 'スキャンは無料、ゲートウェイは本番規模、決済は使用量課金。',
  'price.cta': '料金を見る',

  'final.title': 'Webの次のランキングレイヤーが今書かれています。',
  'final.body':
    'PageRankはまだ重要です。しかしAgentRankは次に来るレイヤーです。調達があなたの代わりに比較を始める前に、エージェントが見つけ、ログインし、呼び出し、支払えるベンダーになりましょう。',
  'final.ctaA': 'サイトをスキャン',
  'final.ctaB': 'ソリューションエンジニアに相談',

  'footer.product': 'プロダクト',
  'footer.developers': '開発者',
  'footer.company': '会社情報',
  'footer.legal': '法務',
  'footer.subscribe': 'AgentRank月次ベンチマークを購読',
  'footer.subscribe.placeholder': 'you@company.com',
  'footer.subscribe.button': '購読',
  'footer.copyright': '© 2026 AgentGateway. All rights reserved.'
};

const ko: Dict = {
  'nav.platform': '플랫폼',
  'nav.useCases': '사용 사례',
  'nav.scan': '무료 스캔',
  'nav.docs': '문서',
  'nav.pricing': '요금제',
  'nav.compare': '비교',
  'nav.trust': '트러스트',
  'nav.enterprise': '엔터프라이즈',
  'nav.cta': '내 사이트 스캔',
  'nav.beta': '베타',

  'hero.badge': '퍼블릭 베타 · 표준 {std} · MCP / AGENTS.md / x402 / Stripe MPP 호환',
  'hero.title.a': '비즈니스를 호출하는',
  'hero.title.b': 'AI 에이전트를 통제하세요.',
  'hero.sub':
    'AI 에이전트는 더 이상 페이지만 읽지 않습니다. 로그인하고, API를 호출하고, 티켓을 생성하고, 가격을 비교하고, 재고를 예약하고, 결제를 개시합니다. AgentGateway는 MCP 호스팅, 스코프 OAuth, 감사 로그, 레이트 리밋, 에이전트 네이티브 결제를 갖춘 안전한 접근 계층을 제공합니다.',
  'hero.ctaPrimary': '무료로 사이트 스캔',
  'hero.ctaSecondary': '게이트웨이 배포',
  'hero.ctaTertiary': '보안 팀과 상담',
  'hero.scan.placeholder': 'https://your-company.com',
  'hero.scan.button': '스캔',

  'trust.aligned': '호환',

  'problem.kicker': '다음 고객은 사람이 아닐 수 있습니다.',
  'problem.title.a': '웹은 브라우저를 위해 만들어졌습니다.',
  'problem.title.b': '에이전트에게는 인프라가 필요합니다.',
  'problem.body':
    'AI 에이전트는 사용자와 기업 사이의 새로운 인터페이스가 되고 있습니다. 벤더 비교, 문서 조회, API 호출, 티켓 생성, 재고 예약, 견적 요청, 결제 개시까지 수행합니다. 그러나 대부분의 사이트는 에이전트를 망가진 브라우저나 적대적 봇처럼 취급해 워크플로 실패, 안전하지 않은 접근, 계측되지 않은 스크래핑, 매출 손실을 만들고 있습니다.',

  'fail.discovery.t': '디스커버리 실패',
  'fail.discovery.p': '에이전트가 API, 가격, 문서, 스키마를 찾지 못해 추측·환각·이탈이 발생합니다.',
  'fail.discovery.f': 'AgentRank와 AgentFix PR이 llms.txt, AGENTS.md, OpenAPI 카탈로그, MCP Server Card를 자동 배포.',
  'fail.auth.t': '인증 실패',
  'fail.auth.p': '에이전트가 로그인·CAPTCHA·MFA·브라우저 전용 OAuth에서 멈춥니다.',
  'fail.auth.f': 'AgentAuth는 OAuth 2.1 + PKCE + DCR과 스코프 위임을 제공합니다.',
  'fail.trust.t': '신뢰 실패',
  'fail.trust.p': '스코프·승인·감사 없이는 CISO가 프로덕션 도구 호출을 허용하지 않습니다.',
  'fail.trust.f': '도구 단위 스코프, 사람 승인 워크플로, 서명된 감사 로그, SIEM 내보내기.',
  'fail.revenue.t': '매출 실패',
  'fail.revenue.p': 'AI 트래픽은 콘텐츠와 API를 소모하지만 전환·결제·기여가 되지 않습니다.',
  'fail.revenue.f': 'AgentPay가 모든 호출을 계측하고 x402·Stripe MPP·구독·사람 결제 폴백을 지원합니다.',

  'arch.kicker': '아키텍처',
  'arch.title': 'AgentGateway는 AI 에이전트와 비즈니스 시스템 사이에 위치합니다.',
  'arch.body': '발견·인증·권한·관찰·계측·수익화·인증 7개 계층을 하나의 컨트롤 플레인으로.',
  'arch.left': 'AI 에이전트',
  'arch.left.list': 'ChatGPT · Claude · Perplexity · 조달 봇 · 코딩 에이전트',
  'arch.right': '비즈니스 시스템',
  'arch.right.list': 'API · SaaS · 콘텐츠 · 결제 · 지원 · 재고',

  'products.kicker': '제품',
  'products.title': '제품 라인 4개, 컨트롤 플레인 1개.',

  'ent.kicker': '엔터프라이즈',
  'ent.title': '프로덕션 에이전트 접근을 위해 설계.',
  'ent.cta': '엔터프라이즈 아키텍처 보기',

  'dev.kicker': '개발자',
  'dev.title': '오후 한나절이면 첫 에이전트 게이트웨이가 가동.',
  'dev.cta': '퀵스타트 읽기',

  'price.kicker': '요금제',
  'price.title': '스캔은 무료, 게이트웨이는 프로덕션 가격, 결제는 사용량 기반.',
  'price.cta': '전체 요금 보기',

  'final.title': '웹의 다음 랭킹 레이어가 지금 쓰여지고 있습니다.',
  'final.body':
    'PageRank는 여전히 중요하지만, AgentRank는 그다음 레이어입니다. 조달이 당신을 대신해 비교를 시작하기 전에 에이전트가 발견하고 로그인하고 호출하고 결제할 수 있는 벤더가 되세요.',
  'final.ctaA': '사이트 스캔',
  'final.ctaB': '솔루션 엔지니어와 상담',

  'footer.product': '제품',
  'footer.developers': '개발자',
  'footer.company': '회사',
  'footer.legal': '법률',
  'footer.subscribe': 'AgentRank 월간 벤치마크 구독.',
  'footer.subscribe.placeholder': 'you@company.com',
  'footer.subscribe.button': '구독',
  'footer.copyright': '© 2026 AgentGateway. All rights reserved.'
};

const es: Dict = {
  'nav.platform': 'Plataforma',
  'nav.useCases': 'Casos de uso',
  'nav.scan': 'Escaneo gratis',
  'nav.docs': 'Documentos',
  'nav.pricing': 'Precios',
  'nav.compare': 'Comparar',
  'nav.trust': 'Confianza',
  'nav.enterprise': 'Empresa',
  'nav.cta': 'Escanear mi sitio',
  'nav.beta': 'BETA',

  'hero.badge': 'Beta pública · estándar {std} · compatible con MCP, AGENTS.md, x402, Stripe MPP',
  'hero.title.a': 'Controla los agentes',
  'hero.title.b': 'que llaman a tu negocio.',
  'hero.sub':
    'Los agentes de IA ya no solo leen páginas. Inician sesión, llaman APIs, crean tickets, comparan precios, reservan inventario y inician pagos. AgentGateway aporta la capa de acceso segura que tu sitio y APIs necesitan: MCP gestionado, OAuth con alcances, registros de auditoría, límites de tasa y pagos nativos para agentes.',
  'hero.ctaPrimary': 'Escanea tu sitio gratis',
  'hero.ctaSecondary': 'Despliega un gateway',
  'hero.ctaTertiary': 'Hablar con seguridad',
  'hero.scan.placeholder': 'https://tu-empresa.com',
  'hero.scan.button': 'Escanear',

  'trust.aligned': 'Compatible con',

  'problem.kicker': 'Tu próximo cliente puede no ser humano.',
  'problem.title.a': 'La web se hizo para navegadores.',
  'problem.title.b': 'Los agentes necesitan infraestructura.',
  'problem.body':
    'Los agentes de IA se están convirtiendo en la interfaz entre usuarios y empresas. Comparan proveedores, consultan documentación, llaman APIs, crean tickets, reservan inventario, piden cotizaciones e inician pagos. La mayoría de los sitios los tratan como navegadores rotos o bots hostiles: flujos rotos, accesos inseguros, scraping no medido, ingresos perdidos.',

  'fail.discovery.t': 'Fallo de descubrimiento',
  'fail.discovery.p': 'Los agentes no encuentran tus APIs, precios, docs o esquemas. Adivinan, alucinan o te omiten.',
  'fail.discovery.f': 'AgentRank + AgentFix despliegan llms.txt, AGENTS.md, catálogo OpenAPI y MCP Server Card.',
  'fail.auth.t': 'Fallo de autenticación',
  'fail.auth.p': 'Los agentes se atascan en login, CAPTCHA, MFA u OAuth solo navegador.',
  'fail.auth.f': 'AgentAuth ofrece OAuth 2.1 + PKCE + DCR con delegación por alcances.',
  'fail.trust.t': 'Fallo de confianza',
  'fail.trust.p': 'Sin alcances, aprobaciones y auditoría, ningún CISO autorizará un agente en producción.',
  'fail.trust.f': 'Alcances por herramienta, aprobaciones humanas, logs firmados, exportación a SIEM.',
  'fail.revenue.t': 'Fallo de ingresos',
  'fail.revenue.p': 'El tráfico de IA consume recursos pero no convierte, no paga y no atribuye.',
  'fail.revenue.f': 'AgentPay mide cada llamada y soporta x402, Stripe MPP, suscripciones y checkout humano.',

  'arch.kicker': 'Arquitectura',
  'arch.title': 'AgentGateway se sitúa entre los agentes y tus sistemas.',
  'arch.body': 'Las siete capas que toda empresa necesitará: descubrir, autenticar, autorizar, observar, medir, monetizar, certificar.',
  'arch.left': 'Agentes IA',
  'arch.left.list': 'ChatGPT · Claude · Perplexity · bots de compras · agentes de código',
  'arch.right': 'Tu negocio',
  'arch.right.list': 'APIs · SaaS · contenido · checkout · soporte · inventario',

  'products.kicker': 'Productos',
  'products.title': 'Cuatro líneas de producto, un control plane.',

  'ent.kicker': 'Empresa',
  'ent.title': 'Diseñado para acceso de agentes en producción.',
  'ent.cta': 'Ver arquitectura empresarial',

  'dev.kicker': 'Desarrolladores',
  'dev.title': 'Lanza tu primer gateway en una tarde.',
  'dev.cta': 'Leer la guía rápida',

  'price.kicker': 'Precios',
  'price.title': 'Escaneo gratis. Gateway con precio de producción. Pagos por uso.',
  'price.cta': 'Ver precios completos',

  'final.title': 'La próxima capa de ranking de la web se está escribiendo ahora.',
  'final.body':
    'PageRank sigue importando. AgentRank es la capa que viene. Sé el proveedor que los agentes encuentran, autentican, llaman y pagan, antes de que las compras decidan por ti.',
  'final.ctaA': 'Escanea tu sitio',
  'final.ctaB': 'Hablar con un ingeniero',

  'footer.product': 'Producto',
  'footer.developers': 'Desarrolladores',
  'footer.company': 'Empresa',
  'footer.legal': 'Legal',
  'footer.subscribe': 'Suscríbete al benchmark mensual AgentRank.',
  'footer.subscribe.placeholder': 'tu@empresa.com',
  'footer.subscribe.button': 'Suscribir',
  'footer.copyright': '© 2026 AgentGateway. Todos los derechos reservados.'
};

const de: Dict = {
  'nav.platform': 'Plattform',
  'nav.useCases': 'Anwendungsfälle',
  'nav.scan': 'Kostenloser Scan',
  'nav.docs': 'Doku',
  'nav.pricing': 'Preise',
  'nav.compare': 'Vergleich',
  'nav.trust': 'Trust',
  'nav.enterprise': 'Enterprise',
  'nav.cta': 'Meine Site scannen',
  'nav.beta': 'BETA',

  'hero.badge': 'Public Beta · Standard {std} · kompatibel mit MCP, AGENTS.md, x402, Stripe MPP',
  'hero.title.a': 'Kontrolliere die Agenten,',
  'hero.title.b': 'die dein Geschäft aufrufen.',
  'hero.sub':
    'KI-Agenten lesen nicht nur Seiten. Sie loggen sich ein, rufen APIs, erstellen Tickets, vergleichen Preise, buchen Bestände und starten Zahlungen. AgentGateway liefert die sichere Zugriffsschicht für deine Website und APIs: MCP-Hosting, scoped OAuth, Audit-Logs, Rate Limits und agent-native Payments.',
  'hero.ctaPrimary': 'Site kostenlos scannen',
  'hero.ctaSecondary': 'Gateway deployen',
  'hero.ctaTertiary': 'Mit Security sprechen',
  'hero.scan.placeholder': 'https://dein-unternehmen.com',
  'hero.scan.button': 'Scannen',

  'trust.aligned': 'Kompatibel mit',

  'problem.kicker': 'Dein nächster Kunde ist vielleicht kein Mensch.',
  'problem.title.a': 'Das Web wurde für Browser gebaut.',
  'problem.title.b': 'Agenten brauchen Infrastruktur.',
  'problem.body':
    'KI-Agenten werden zur Schnittstelle zwischen Nutzern und Unternehmen. Sie vergleichen Anbieter, durchsuchen Doku, rufen APIs, erstellen Tickets, buchen Bestände, fordern Angebote an und initiieren Zahlungen. Die meisten Sites behandeln sie wie kaputte Browser oder feindliche Bots — mit den Folgen: gebrochene Workflows, unsichere Zugriffe, ungemessenes Scraping, verlorene Umsätze.',

  'fail.discovery.t': 'Discovery-Fehler',
  'fail.discovery.p': 'Agenten finden APIs, Preise, Docs oder Schemas nicht. Sie raten, halluzinieren oder springen ab.',
  'fail.discovery.f': 'AgentRank + AgentFix-PR liefern llms.txt, AGENTS.md, OpenAPI-Katalog und MCP Server Card.',
  'fail.auth.t': 'Auth-Fehler',
  'fail.auth.p': 'Agenten bleiben bei Login, CAPTCHA, MFA oder Browser-OAuth hängen.',
  'fail.auth.f': 'AgentAuth bietet OAuth 2.1 + PKCE + DCR mit scoped delegation.',
  'fail.trust.t': 'Vertrauensfehler',
  'fail.trust.p': 'Ohne Scopes, Approvals und Audit lässt kein CISO Agenten an Produktionstools.',
  'fail.trust.f': 'Tool-Scopes, Human-in-the-Loop-Approvals, signierte Audit-Logs, SIEM-Export.',
  'fail.revenue.t': 'Umsatzfehler',
  'fail.revenue.p': 'KI-Traffic konsumiert Inhalte und APIs ohne Conversion, Bezahlung oder Attribution.',
  'fail.revenue.f': 'AgentPay misst jede Anfrage und unterstützt x402, Stripe MPP, Subscriptions und Human-Fallback.',

  'arch.kicker': 'Architektur',
  'arch.title': 'AgentGateway sitzt zwischen KI-Agenten und deinen Systemen.',
  'arch.body': 'Sieben Schichten in einer Control Plane: discover, authenticate, authorize, observe, meter, monetize, certify.',
  'arch.left': 'KI-Agenten',
  'arch.left.list': 'ChatGPT · Claude · Perplexity · Procurement-Bots · Coding-Agents',
  'arch.right': 'Dein Geschäft',
  'arch.right.list': 'APIs · SaaS · Content · Checkout · Support · Inventory',

  'products.kicker': 'Produkte',
  'products.title': 'Vier Produktlinien, eine Control Plane.',

  'ent.kicker': 'Enterprise',
  'ent.title': 'Gebaut für produktiven Agent-Zugriff.',
  'ent.cta': 'Enterprise-Architektur ansehen',

  'dev.kicker': 'Developer',
  'dev.title': 'Erstes Agent-Gateway in einem Nachmittag live.',
  'dev.cta': 'Quickstart lesen',

  'price.kicker': 'Preise',
  'price.title': 'Scan gratis. Gateway zu Produktionspreisen. Payments nach Nutzung.',
  'price.cta': 'Volle Preise ansehen',

  'final.title': 'Die nächste Ranking-Schicht des Webs wird gerade geschrieben.',
  'final.body':
    'PageRank zählt weiter. AgentRank ist die nächste Schicht. Werde der Anbieter, den Agenten finden, einloggen, aufrufen und bezahlen können — bevor die Beschaffung dich vergleicht.',
  'final.ctaA': 'Site scannen',
  'final.ctaB': 'Solutions Engineer sprechen',

  'footer.product': 'Produkt',
  'footer.developers': 'Developer',
  'footer.company': 'Unternehmen',
  'footer.legal': 'Recht',
  'footer.subscribe': 'AgentRank Monatsbenchmark abonnieren.',
  'footer.subscribe.placeholder': 'du@firma.com',
  'footer.subscribe.button': 'Abonnieren',
  'footer.copyright': '© 2026 AgentGateway. Alle Rechte vorbehalten.'
};

const fr: Dict = {
  'nav.platform': 'Plateforme',
  'nav.useCases': 'Cas d’usage',
  'nav.scan': 'Scan gratuit',
  'nav.docs': 'Docs',
  'nav.pricing': 'Tarifs',
  'nav.compare': 'Comparer',
  'nav.trust': 'Confiance',
  'nav.enterprise': 'Entreprise',
  'nav.cta': 'Scanner mon site',
  'nav.beta': 'BÊTA',

  'hero.badge': 'Bêta publique · standard {std} · compatible MCP, AGENTS.md, x402, Stripe MPP',
  'hero.title.a': 'Contrôlez les agents',
  'hero.title.b': 'qui appellent votre business.',
  'hero.sub':
    'Les agents IA ne se contentent plus de lire vos pages. Ils se connectent, appellent des APIs, créent des tickets, comparent les prix, réservent des stocks, déclenchent des paiements. AgentGateway apporte la couche d’accès sûre dont vos sites et APIs ont besoin : MCP managé, OAuth scoped, journaux d’audit, rate limits et paiements agent-native.',
  'hero.ctaPrimary': 'Scanner votre site',
  'hero.ctaSecondary': 'Déployer un gateway',
  'hero.ctaTertiary': 'Parler à la sécurité',
  'hero.scan.placeholder': 'https://votre-entreprise.com',
  'hero.scan.button': 'Scanner',

  'trust.aligned': 'Compatible avec',

  'problem.kicker': 'Votre prochain client n’est peut-être pas humain.',
  'problem.title.a': 'Le web a été conçu pour les navigateurs.',
  'problem.title.b': 'Les agents ont besoin d’infrastructure.',
  'problem.body':
    'Les agents IA deviennent l’interface entre utilisateurs et entreprises. Ils comparent, lisent la doc, appellent des APIs, créent des tickets, réservent des stocks, demandent des devis et déclenchent des paiements. La plupart des sites les traitent comme des navigateurs cassés ou des bots hostiles : workflows en échec, accès non sécurisés, scraping non mesuré, revenus perdus.',

  'fail.discovery.t': 'Échec de découverte',
  'fail.discovery.p': 'Les agents ne trouvent pas vos APIs, prix, docs ou schémas. Ils devinent, hallucinent, vous évitent.',
  'fail.discovery.f': 'AgentRank + AgentFix livrent llms.txt, AGENTS.md, catalogue OpenAPI et MCP Server Card.',
  'fail.auth.t': 'Échec d’authentification',
  'fail.auth.p': 'Les agents bloquent sur login, CAPTCHA, MFA ou OAuth navigateur uniquement.',
  'fail.auth.f': 'AgentAuth fournit OAuth 2.1 + PKCE + DCR avec délégation par scope.',
  'fail.trust.t': 'Échec de confiance',
  'fail.trust.p': 'Sans scopes, approbations et audit, aucun CISO n’autorise un agent en production.',
  'fail.trust.f': 'Scopes par outil, approbations humaines, journaux signés, export SIEM.',
  'fail.revenue.t': 'Échec de revenu',
  'fail.revenue.p': 'Le trafic IA consomme contenus et APIs sans convertir, payer ou s’attribuer.',
  'fail.revenue.f': 'AgentPay mesure chaque appel et gère x402, Stripe MPP, abonnements et fallback humain.',

  'arch.kicker': 'Architecture',
  'arch.title': 'AgentGateway se place entre les agents IA et vos systèmes.',
  'arch.body': 'Sept couches en une seule control plane : discover, authenticate, authorize, observe, meter, monetize, certify.',
  'arch.left': 'Agents IA',
  'arch.left.list': 'ChatGPT · Claude · Perplexity · bots procurement · agents de code',
  'arch.right': 'Votre business',
  'arch.right.list': 'APIs · SaaS · contenus · checkout · support · stock',

  'products.kicker': 'Produits',
  'products.title': 'Quatre lignes produit, une control plane.',

  'ent.kicker': 'Entreprise',
  'ent.title': 'Conçu pour l’accès agents en production.',
  'ent.cta': 'Voir l’architecture entreprise',

  'dev.kicker': 'Développeurs',
  'dev.title': 'Premier agent gateway en place en une après-midi.',
  'dev.cta': 'Lire le quickstart',

  'price.kicker': 'Tarifs',
  'price.title': 'Scan gratuit. Gateway au prix de la production. Paiements à l’usage.',
  'price.cta': 'Voir les tarifs complets',

  'final.title': 'La prochaine couche de ranking du web s’écrit maintenant.',
  'final.body':
    'PageRank compte toujours. AgentRank est la couche suivante. Soyez le fournisseur que les agents trouvent, authentifient, appellent et paient — avant que les achats ne tranchent.',
  'final.ctaA': 'Scanner votre site',
  'final.ctaB': 'Parler à un ingénieur',

  'footer.product': 'Produit',
  'footer.developers': 'Développeurs',
  'footer.company': 'Entreprise',
  'footer.legal': 'Légal',
  'footer.subscribe': 'S’abonner au benchmark mensuel AgentRank.',
  'footer.subscribe.placeholder': 'vous@entreprise.com',
  'footer.subscribe.button': 'S’abonner',
  'footer.copyright': '© 2026 AgentGateway. Tous droits réservés.'
};

const pt: Dict = {
  'nav.platform': 'Plataforma',
  'nav.useCases': 'Casos de uso',
  'nav.scan': 'Scan grátis',
  'nav.docs': 'Documentação',
  'nav.pricing': 'Preços',
  'nav.compare': 'Comparar',
  'nav.trust': 'Confiança',
  'nav.enterprise': 'Enterprise',
  'nav.cta': 'Escanear meu site',
  'nav.beta': 'BETA',

  'hero.badge': 'Beta pública · padrão {std} · compatível com MCP, AGENTS.md, x402, Stripe MPP',
  'hero.title.a': 'Controle os agentes',
  'hero.title.b': 'que chamam seu negócio.',
  'hero.sub':
    'Agentes de IA já não apenas leem páginas. Fazem login, chamam APIs, abrem tickets, comparam preços, reservam estoque e iniciam pagamentos. AgentGateway entrega a camada de acesso segura que seu site e APIs precisam: MCP gerenciado, OAuth com escopo, audit logs, rate limits e pagamentos agent-native.',
  'hero.ctaPrimary': 'Escaneie seu site',
  'hero.ctaSecondary': 'Implantar um gateway',
  'hero.ctaTertiary': 'Falar com segurança',
  'hero.scan.placeholder': 'https://sua-empresa.com',
  'hero.scan.button': 'Escanear',

  'trust.aligned': 'Compatível com',

  'problem.kicker': 'Seu próximo cliente pode não ser humano.',
  'problem.title.a': 'A web foi feita para navegadores.',
  'problem.title.b': 'Agentes precisam de infraestrutura.',
  'problem.body':
    'Os agentes de IA estão se tornando a interface entre usuários e empresas. Comparam fornecedores, leem docs, chamam APIs, abrem tickets, reservam estoque, pedem cotações e iniciam pagamentos. A maioria dos sites os trata como navegadores quebrados ou bots hostis — fluxos quebrados, acessos inseguros, scraping não medido e receita perdida.',

  'fail.discovery.t': 'Falha de descoberta',
  'fail.discovery.p': 'Agentes não encontram suas APIs, preços, docs ou schemas. Eles adivinham, alucinam ou pulam você.',
  'fail.discovery.f': 'AgentRank + AgentFix entregam llms.txt, AGENTS.md, catálogo OpenAPI e MCP Server Card.',
  'fail.auth.t': 'Falha de autenticação',
  'fail.auth.p': 'Agentes travam em login, CAPTCHA, MFA ou OAuth só de navegador.',
  'fail.auth.f': 'AgentAuth entrega OAuth 2.1 + PKCE + DCR com delegação por escopo.',
  'fail.trust.t': 'Falha de confiança',
  'fail.trust.p': 'Sem escopos, aprovações e auditoria, nenhum CISO autoriza agentes em produção.',
  'fail.trust.f': 'Escopos por ferramenta, aprovação humana, logs assinados, export SIEM.',
  'fail.revenue.t': 'Falha de receita',
  'fail.revenue.p': 'Tráfego de IA consome conteúdo e APIs sem converter, pagar ou atribuir.',
  'fail.revenue.f': 'AgentPay mede cada chamada e suporta x402, Stripe MPP, assinaturas e fallback humano.',

  'arch.kicker': 'Arquitetura',
  'arch.title': 'AgentGateway fica entre os agentes IA e seus sistemas.',
  'arch.body': 'Sete camadas em um único control plane: descobrir, autenticar, autorizar, observar, medir, monetizar, certificar.',
  'arch.left': 'Agentes IA',
  'arch.left.list': 'ChatGPT · Claude · Perplexity · bots de compras · agentes de código',
  'arch.right': 'Seu negócio',
  'arch.right.list': 'APIs · SaaS · conteúdo · checkout · suporte · estoque',

  'products.kicker': 'Produtos',
  'products.title': 'Quatro linhas de produto, um control plane.',

  'ent.kicker': 'Enterprise',
  'ent.title': 'Construído para acesso de agentes em produção.',
  'ent.cta': 'Ver arquitetura enterprise',

  'dev.kicker': 'Devs',
  'dev.title': 'Primeiro agent gateway no ar em uma tarde.',
  'dev.cta': 'Ler o quickstart',

  'price.kicker': 'Preços',
  'price.title': 'Scan grátis. Gateway com preço de produção. Pagamentos por uso.',
  'price.cta': 'Ver preços completos',

  'final.title': 'A próxima camada de ranking da web está sendo escrita agora.',
  'final.body':
    'PageRank ainda importa. AgentRank é a próxima camada. Seja o fornecedor que agentes encontram, autenticam, chamam e pagam — antes de procurement decidir por você.',
  'final.ctaA': 'Escaneie seu site',
  'final.ctaB': 'Falar com um engenheiro',

  'footer.product': 'Produto',
  'footer.developers': 'Devs',
  'footer.company': 'Empresa',
  'footer.legal': 'Legal',
  'footer.subscribe': 'Assine o benchmark mensal AgentRank.',
  'footer.subscribe.placeholder': 'voce@empresa.com',
  'footer.subscribe.button': 'Assinar',
  'footer.copyright': '© 2026 AgentGateway. Todos os direitos reservados.'
};

export const DICTIONARIES: Record<LocaleCode, Dict> = { en, zh, ja, ko, es, de, fr, pt };
