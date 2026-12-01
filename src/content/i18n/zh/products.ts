import type { ProductsOverlay } from "../types";

export const products: ProductsOverlay = {
  products: {
    "agentic-waf": {
      tagline: "在攻击触及您的应用之前将其阻断。",
      description:
        "Agentic WAF 是面向现代应用、API 和多域名环境打造的智能 Web 应用防火墙。它可监控流量、实时阻断威胁、与其他智能体共享探测上下文，并让您无需离开平台即可调查安全事件。",
      capabilities: [
        "提供域名级可视化的 WAF 仪表盘",
        "实时日志与流量报告",
        "结合威胁情报的事件调查（VirusTotal、Shodan、AbuseIPDB、AlienVault、HoneyDB）",
        "AI 规则生成器：用自然语言与 WAF 对话，直接从对话中部署自定义规则",
        "Virtual Patching，快速响应零日漏洞",
        "绕过日志分析与自动代码修补",
        "高级访问控制（按 IP、路径、地域、user-agent 阻断与加白）",
        "DoS 防护与速率限制",
        "爬虫与机器人检测",
        "域名管理与 SSL 刷新",
        "ML 引擎灵敏度调节",
        "Jira 与 Slack 工作流集成",
      ],
      cta: "保护您的 Web 应用",
    },
    "agentic-code-analysis": {
      tagline: "抢在攻击者之前发现代码中的漏洞。",
      description:
        "Agentic Code Analysis 扫描源代码、依赖项、基础设施即代码、Android 应用包和容器镜像，并与其他智能体共享可达路径。",
      capabilities: [
        "SAST",
        "SCA",
        "IaC",
        "APK",
        "容器镜像扫描",
        "SBOM 生成与供应链可视化",
        "合规映射器（框架对齐）",
        "代码仓库连接/断开与扫描调度",
        "可直接提交 PR 的修复工作流",
        "基于扩展的开发者工具扫描",
      ],
      cta: "保护您的代码库",
    },
    "agentic-dast": {
      tagline: "像攻击者一样测试应用和系统，安全且持续。",
      description:
        "Agentic DAST 提供应用与操作系统的动态安全测试，配备实时扫描终端、主机管理和 AXION AI 助手。按 CVSS 对安全发现进行分诊，导出可用于审计的报告，并与 SAST 和 WAF 智能体同步复测。",
      capabilities: [
        "DAST 仪表盘与漏洞概览",
        "主机与凭据管理",
        "实时执行扫描并流式输出结果",
        "应用与操作系统动态安全测试",
        "扫描终止与会话控制",
        "含 CVSS 评分与 PDF 导出的问题和发现报告",
        "AI DAST 助手（AXION）提供修复指导",
        "渗透测试工作流的对话历史",
      ],
      cta: "运行实时安全测试",
    },
    "api-security": {
      tagline: "发现每一个 API，划分风险等级，向下游输送暴露面信息。",
      description:
        "API Security 盘点影子 API 和僵尸端点，执行从被动探测到 BOLA 的分级 API 测试，并与 SAST、DAST 和 WAF 共享暴露面上下文，让影子路由进入同一个排序队列。",
      capabilities: [
        "API 发现与主机集合",
        "影子、僵尸及敏感端点分类",
        "分级安全测试（被动、认证、BOLA）",
        "自动化 API 扫描与问题跟踪",
      ],
      cta: "加固您的 API",
    },
    "agentic-cloud-security": {
      tagline: "在错误配置演变为数据泄露之前，保障云安全态势。",
      description:
        "Agentic Cloud Security 扫描云环境、IAM 策略和基础设施安全态势。安全发现与 SAST、WAF 和 Resolve 共享暴露面上下文，让公开存储桶或权限过宽的角色与代码缺陷获得同等紧急的排序。",
      capabilities: [
        "多云资产清单与安全态势仪表盘",
        "IAM 错误配置与过度权限检测",
        "公网暴露与存储错误配置告警",
        "覆盖 AWS、Azure 和 GCP 的 CSPM 式策略检查",
        "与 SAST、DAST 和 WAF 智能体共享云上下文",
        "建议的资产权重在 Resolve 中核验，必要时可手动调整",
        "安全组与网络策略的漂移检测",
        "面向云安全框架的合规映射",
      ],
      cta: "保护您的云资产",
    },
  },

  landing: {
    "agentic-waf": {
      heroEyebrow: "运行时防护 · 智能体模块",
      heroHighlight: "为真实流量而生",
      heroDescription:
        "监控生产流量，实时阻断攻击，通过对话生成 WAF 规则，并自动与 SAST、DAST 和 Resolve 共享实时探测上下文。",
      heroImageAlt:
        "Axiler Agentic WAF 仪表盘，展示流量扫描、攻击占比、ML 与规则引擎检测，以及随时间变化的拦截流量",
      pills: [
        { label: "实时流量监控" },
        { label: "AI 规则生成器" },
        { label: "Virtual Patching" },
        { label: "多域名 WAF" },
      ],
      stats: [
        { value: "ML + 规则", label: "双检测引擎" },
        { label: "威胁情报来源" },
        { value: "实时", label: "日志与调查" },
        { value: "智能体同步", label: "共享探测上下文" },
      ],
      features: [
        {
          eyebrow: "日志报告",
          title: "每一个请求，都可深入检查到探测细节",
          description:
            "按类型、国家和状态筛选攻击流量。打开任意一行即可查看 HTTP 详情、ML 置信度、客户端来源和匹配的攻击分类，无需离开 WAF 控制台。",
          bullets: [
            "按攻击类型和国家细分",
            "包含攻击、状态和路径的请求日志",
            "结合 ML 置信度和客户端上下文的请求检查",
          ],
          imageAlt:
            "WAF 日志报告，包含攻击类型细分、请求日志，以及显示 LFI 检测和 ML 置信度的请求检查面板",
        },
        {
          eyebrow: "事件调查",
          title: "以团队可直接行动的上下文分诊安全事件",
          description:
            "基于按严重性、状态和事件数量排序的优先级队列开展工作。在同一调查视图中分配负责人、查看攻击时间线、调取威胁情报，并推送到 Jira 或 Slack。",
          bullets: [
            "支持严重性和状态筛选的分诊队列",
            "事件详情、分配与攻击时间线",
            "Jira 工单、Slack 告警和可下载报告",
          ],
          imageAlt:
            "WAF 事件调查视图，包含分诊队列、事件详情、Jira 与 Slack 操作，以及攻击时间线",
        },
        {
          eyebrow: "AI 规则生成器",
          title: "与您的 WAF 对话，直接从对话中部署规则。",
          description:
            "用自然语言描述您想阻断的内容。AI 规则生成器会将意图转化为可部署的 WAF 策略，无需手写规则或揣摩语法。",
          bullets: [
            "用自然语言创建规则",
            "在一个工作流中完成审查与部署",
            "路由遭受探测时更快响应",
          ],
        },
        {
          eyebrow: "Virtual Patching",
          title: "在工程团队发布修复期间，于边缘阻断零日攻击",
          description:
            "当新的漏洞利用冲击生产环境时，几分钟内即可在 WAF 上部署虚拟补丁。在团队验证并合并永久代码修复期间，流量始终在边缘受到保护。",
          bullets: [
            "无需等待部署周期即可在边缘快速缓解",
            "规则精确限定于存在漏洞的路由或参数",
            "与事件调查和 AI 规则生成器协同工作",
          ],
        },
        {
          eyebrow: "智能体上下文",
          title: "实时探测成为每个智能体的共享上下文",
          description:
            "当 WAF 发现某个路由遭受攻击时，DAST 知道该在哪里复测，Resolve 知道该如何排序，整个套件都基于同一信号行动，而不是一份孤立的阻断列表。",
          bullets: [
            "探测上下文在整个 AppSec Suite 中共享",
            "Axiler Resolve 中的关联安全发现",
            "排序修复前经过人工审批",
          ],
        },
      ],
      sastCorrelation: {
        eyebrow: "WAF + SAST 关联",
        title: "将实时探测关联到代码修复，两端同时修复",
        description:
          "将 Agentic WAF 与 Agentic Code Analysis 连接后，一次运行时探测即可转化为代码级调查。在边缘阻断攻击，追踪到关键文件，审查 AI 生成的修复，并提交 PR，全程不丢失触发这项工作的生产环境上下文。",
        requirement: "仅在 Agentic Code Analysis 已连接到您的 WAF 工作区时可用。",
        wafEnd: {
          title: "运行时修复",
          description:
            "在工程团队审查修复期间，虚拟补丁和生成的 WAF 规则会保护存在漏洞的路由。从探测被确认的那一刻起，相关流量就在边缘被持续阻断。",
        },
        sastEnd: {
          title: "代码修复",
          description:
            "Agentic Code Analysis 将攻击参数映射到相关源文件，展示漏洞代码与修复后代码的对比，并让您在同一关联工作流中创建 PR。",
        },
        steps: [
          {
            title: "将探测映射到源文件",
            description:
              "针对 /vulnerabilities/sqli 的一次 SQL 注入攻击会在您的代码仓库中被追踪。关系图高亮显示 sqli、dao、services 和 utils，即 Agentic Code Analysis 应优先处理的路径。",
            image: {
              title: "代码分析",
              alt: "代码分析结果，展示存在漏洞与已修复的 SQL 注入代码，以及 Create PR 操作",
            },
          },
          {
            title: "审查修复并部署到代码",
            description:
              "并排查看漏洞代码与修补后的代码，验证业务影响，然后创建 pull request。触发这项工作的 WAF 探测在整个审查过程中始终保持关联。",
            image: {
              title: "关系图",
              alt: "生成规则的关系图，将一次 SQL 注入 WAF 探测关联到代码库中的相关源文件",
            },
          },
        ],
        ctaLabel: "了解 Agentic Code Analysis",
      },
      crawlerProtection: {
        eyebrow: "爬虫与机器人检测",
        title: "阻止 AI 爬虫抓取您的内容",
        description:
          "阻止 GPTBot、ClaudeBot 等 AI 训练爬虫采集您的页面，同时放行您信任的搜索引擎和监控机器人。Agentic WAF 在边缘对自动化流量进行分类，让内容始终归您所有。",
        bullets: [
          "阻断已知 AI 抓取工具的 user-agent 及可疑爬取模式",
          "通过细粒度规则放行合法的搜索和可用性监控机器人",
          "将被阻断的爬虫流量与其他 WAF 事件一并记录",
        ],
        allowed: [null, null, "可用性监控"],
      },
      threatsEyebrow: "运行时覆盖",
      threatsTitle: "自动阻断 OWASP 类攻击",
      threats: [
        {
          title: "注入与滥用",
          description: "在 SQL 注入、XSS 和命令类载荷触及您的应用和 API 之前将其拦截。",
        },
        {
          title: "DoS 与速率限制",
          description: "通过可配置的限制，保护端点免受洪水攻击、暴力破解和滥用流量的影响。",
        },
        {
          title: "机器人与爬虫",
          description: "借助机器人管理控制，将恶意自动化流量与合法爬虫区分开来。",
        },
        {
          title: "访问控制",
          description: "通过高级访问策略，按 IP、路径、地域、user-agent 和目录进行阻断或放行。",
        },
        {
          title: "Virtual Patching",
          description: "在工程团队发布代码修复期间，于边缘缓解零日漏洞风险。",
        },
        {
          title: "域名与 SSL 运维",
          description: "在同一个 WAF 控制台中管理多个域名、证书和 SSL 刷新。",
        },
      ],
      suiteTitle: "WAF 是互联体系中的一个智能体",
      suiteDescription:
        "Agentic WAF 与 Agentic Code Analysis、DAST、API Security 和 Cloud Security 共享实时攻击信号。Axiler Resolve 对关键问题进行排序。您的团队只需审批一次，即可携带完整上下文进行修复。",
    },

    "agentic-code-analysis": {
      heroEyebrow: "左移安全 · 智能体模块",
      heroHighlight: "从扫描到修复合并",
      heroDescription:
        "扫描代码仓库中的代码缺陷、泄露的密钥、依赖项 CVE 和 IaC 错误配置。审查 AI 建议的修复，一键创建 PR，并自动与 WAF、DAST 和 Resolve 共享可达路径。",
      heroImageAlt:
        "Agentic Code Analysis 代码审查，展示一个开放重定向发现的 CWE 映射、漏洞代码与修复代码对比，以及 Create PR 操作",
      heroNote: "SAST · SCA · IaC · APK · 容器镜像扫描",
      featuresIntroTitle: "向下游共享可达性的左移安全",
      ctaSubtext:
        "在为您的代码仓库量身定制的演示中，了解 SAST、SCA、IaC、APK 和容器镜像扫描。",
      pills: [
        { label: "SAST" },
        { label: "SCA" },
        { label: "IaC" },
        { label: "APK" },
        { label: "容器镜像扫描" },
      ],
      stats: [
        { label: "从代码审查直接发布修复" },
        { value: "CWE 映射", label: "满足合规要求的发现上下文" },
        { value: "密钥", label: "检测并吊销泄露的令牌" },
        { value: "智能体同步", label: "向下游共享可达性" },
      ],
      features: [
        {
          eyebrow: "SAST",
          title: "结合 CWE 上下文审查安全发现，再以 PR 形式发布修复",
          description:
            "每条安全发现都会展示严重性、CWE 与 OWASP 映射、置信度、影响和可能性。并排对比漏洞代码与 AI 建议的修复，无需离开 SAST 控制台即可创建 pull request。",
          bullets: [
            "每条发现都附带 CWE、OWASP 和风险指标",
            "在一个面板中对比漏洞代码与建议代码",
            "在同一审查工作流中创建 PR",
          ],
          imageAlt:
            "代码审查发现详情，包含 CWE-601 开放重定向、风险指标，以及带有当前代码与建议代码对比的 Create PR 按钮",
        },
        {
          eyebrow: "SCA",
          title: "在整个依赖树中对 CVE 进行优先级排序",
          description:
            "扫描摘要一目了然地细分严重、高、中、低各级发现。按软件包、CVE 或严重性筛选，然后深入查看每个存在漏洞的依赖项的已安装版本与修复版本。",
          bullets: [
            "附带严重性细分的扫描摘要",
            "按软件包、CVE、标题或文件搜索",
            "每一行都显示已安装版本和修复版本",
          ],
          imageAlt:
            "软件包漏洞扫描摘要，共 76 条发现，并列出 bson、fsevents、minimist 等依赖项的 CVE 表格",
        },
        {
          eyebrow: "SBOM",
          title: "用交互式依赖图描绘您的供应链",
          description:
            "为每次扫描生成软件物料清单。浏览组件、许可证和漏洞，再切换到力导向图，查看依赖树中哪些软件包位于高风险路径上。",
          bullets: [
            "每次扫描编录 420 多个组件",
            "节点按严重性以颜色区分",
            "拖动、缩放并点击查看组件详情",
          ],
          imageAlt:
            "SBOM 依赖力导向图，显示 420 个组件、1,069 条边，并按严重性高亮存在漏洞的节点",
        },
        {
          eyebrow: "合规映射器",
          title: "将 AppSec 扫描结果映射到审计方要求的框架",
          description:
            "Compliance Mapper 将您的 SAST 发现汇总到 CIS、ISO 27001、OWASP Top 10、PCI DSS 和 SOC 2 控制项。在审计季到来之前，查看通过率、未通过的控制项，以及修复能带来最大改善的地方。",
          bullets: [
            "CIS v8、ISO 27001、OWASP、PCI DSS v4 和 SOC 2 视图",
            "各框架的通过、未通过和总数统计",
            "未通过最多的控制项可回溯到扫描发现",
          ],
          imageAlt:
            "Compliance Mapper 仪表盘，显示 CIS v8、ISO 27001、OWASP Top 10、PCI DSS v4 和 SOC 2 通过率，以及未通过最多的控制项",
        },
      ],
      highlightSection: {
        eyebrow: "密钥检测",
        title: "无需接入其他工具即可吊销泄露的令牌",
        description:
          "当 Axiler 在您的代码仓库中发现暴露的凭据时，您可以直接在 Secrets 工作流中吊销仍有效的令牌。无需集成 AWS 控制台，无需 vault 连接器，也无需额外配置。",
        badge: "无需集成",
        bullets: [
          "检测私钥、云凭据、数据库 URI 和 API 令牌",
          "直接在平台中吊销已泄露的令牌，无需单独的工具",
          "按检测器类型、严重性和验证状态筛选",
        ],
        imageAlt:
          "密钥发现表格，显示严重级别为严重且状态为未验证的 PrivateKey、MongoDB、AWS 和 URI 检测器",
        tags: [{ label: "内置检测器" }],
      },
      sastCorrelation: {
        eyebrow: "SAST + WAF 关联",
        title: "将实时探测转化为代码级调查",
        description:
          "将 Agentic Code Analysis 与 Agentic WAF 连接后，一次运行时攻击即可转化为经过优先级排序的代码审查。将探测追踪到关键文件，审查 AI 生成的修复，并在虚拟补丁持续保护生产环境的同时提交 PR。",
        requirement: "仅在 Agentic WAF 已连接到您的 SAST 工作区时可用。",
        wafEnd: {
          title: "运行时修复",
          description:
            "在工程团队审查修复期间，虚拟补丁和生成的 WAF 规则会保护存在漏洞的路由。从探测被确认的那一刻起，相关流量就在边缘被持续阻断。",
        },
        sastEnd: {
          title: "代码修复",
          description:
            "Agentic Code Analysis 将攻击参数映射到相关源文件，展示漏洞代码与修复后代码的对比，并让您在同一关联工作流中创建 PR。",
        },
        steps: [
          {
            title: "将探测映射到源文件",
            description:
              "针对线上路由的一次 SQL 注入攻击会在您的代码仓库中被追踪。关系图高亮显示 Agentic Code Analysis 应优先审查的 services、DAO 和工具类代码。",
            image: {
              title: "关系图",
              alt: "生成规则的关系图，将一次 SQL 注入 WAF 探测关联到代码库中的相关源文件",
            },
          },
          {
            title: "审查修复并部署到代码",
            description:
              "并排查看漏洞代码与修补后的代码，验证业务影响，然后创建 pull request。触发这项工作的 WAF 探测在整个审查过程中始终保持关联。",
            image: {
              title: "代码分析",
              alt: "代码分析结果，展示存在漏洞与已修复的 SQL 注入代码，以及 Create PR 操作",
            },
          },
        ],
        ctaLabel: "了解 Agentic WAF",
      },
      threatsEyebrow: "左移覆盖",
      threatsTitle: "扫描代码、依赖项、基础设施、应用包和镜像",
      threats: [
        { title: "SAST", description: "在合并前审查源代码发现。" },
        { title: "SCA", description: "检查有漏洞的软件包和依赖项。" },
        { title: "IaC", description: "扫描基础设施即代码中的错误配置。" },
        { title: "APK", description: "扫描 Android 应用包。" },
        { title: "容器镜像扫描", description: "扫描容器镜像中的已知风险。" },
      ],
      suiteTitle: "代码分析是互联体系中的一个智能体",
      suiteDescription:
        "Agentic Code Analysis 与 Agentic WAF、DAST、API Security 和 Cloud Security 共享可达路径。Axiler Resolve 对关键问题进行排序。您的团队只需审批一次，即可携带完整上下文进行修复。",
    },

    "agentic-dast": {
      heroEyebrow: "动态测试 · 智能体模块",
      heroHighlight: "在预发布环境中证明可利用性",
      heroDescription:
        "通过实时扫描探测运行中的应用，按 CVSS 对每条发现进行分诊，导出可用于审计的报告，并向 AXION 助手寻求修复指导。复测闭环让 SAST、WAF 和 Resolve 在每次修复后保持一致。",
      heroImageAlt:
        "Agentic DAST 问题仪表盘，显示 33 个漏洞，并按严重、高、中、低和信息级别细分，覆盖各目标与端点",
      heroNote: "最高 95% 漏洞覆盖率 · 94% 验证成功率 · AXION 助手",
      featuresIntroTitle: "向下游共享漏洞利用证据的动态测试",
      ctaSubtext:
        "在为您的预发布环境量身定制的演示中，了解实时问题分诊、可导出的漏洞报告，以及 AI 引导的渗透测试工作流。",
      pills: [
        { label: "按 CVSS 排列问题" },
        { label: "可导出报告" },
        { label: "AXION AI 助手" },
        { label: "智能体复测同步" },
      ],
      stats: [
        { value: "最高 95%", label: "应用与操作系统漏洞覆盖率" },
        { label: "验证成功率" },
      ],
      features: [
        {
          eyebrow: "问题",
          title: "跨扫描和目标分诊每一个漏洞",
          description:
            "Issues 视图汇总来自每台主机和每次扫描会话的发现。按 CVSS 排序、按严重性筛选，并可从队列直接跳转到端点、方法和目标上下文，思路不中断。",
          bullets: [
            "覆盖严重、高、中、低和信息级别的严重性摘要",
            "按 CVSS 排序，优先处理最关键的问题",
            "每一行都显示问题 ID、目标、方法和端点",
          ],
          imageAlt:
            "DAST 问题列表，包含 33 个漏洞，例如不安全的文件上传、SQL 注入和 SQL 盲注，涉及 acme.com 和 axiler.com 目标",
        },
        {
          eyebrow: "漏洞报告",
          title: "附带概念验证、可导出的审计级报告",
          description:
            "打开任意发现即可了解完整情况：描述、业务影响、技术分析和分步概念验证。CVSS 向量、置信度和扫描元数据始终附带，便于审阅者和审计人员查看。",
          bullets: [
            "每份报告都包含置信度、CVSS 评分和向量",
            "影响、技术分析和可复现的 PoC 步骤",
            "导出 PDF，供相关方和合规工作流使用",
          ],
          imageAlt:
            "关于不安全文件上传导致 RCE 的 DAST 漏洞报告，CVSS 9.8，附技术分析和概念验证步骤",
        },
        {
          eyebrow: "AXION 助手",
          title: "向 AI 渗透测试助手询问扫描、主机和修复相关问题",
          description:
            "DAST AI Assistant 用通俗语言回答您的问题：最新扫描结果如何、哪些主机的严重发现最多，以及如何修复某份具体的漏洞报告。",
          bullets: [
            "汇总扫描结果和高危主机暴露情况",
            "结合上下文解读漏洞报告",
            "渗透测试工作流的对话历史",
          ],
          imageAlt:
            "DAST AI Assistant 对话界面，提供扫描摘要、高危主机和漏洞解读等推荐提示词",
        },
      ],
      threatsEyebrow: "动态覆盖",
      threatsTitle: "测试运行中的应用，找出攻击者真正会利用的缺陷",
      threats: [
        {
          title: "注入攻击",
          description: "发现 SQL 注入、命令注入及类似缺陷，并在预发布环境中提供漏洞利用证据。",
        },
        {
          title: "访问控制失效",
          description: "在线上路由中捕获 IDOR、权限提升和不安全的直接对象引用。",
        },
        {
          title: "文件上传滥用",
          description: "检测可导致远程代码执行或植入 web shell 的无限制上传。",
        },
        {
          title: "身份认证缺陷",
          description: "在真实端点上发现薄弱的登录流程、会话问题和凭据处理错误。",
        },
        {
          title: "API 与 Web 覆盖",
          description: "在一个 DAST 控制台中，使用托管凭据扫描各环境中的主机。",
        },
        {
          title: "实时扫描控制",
          description: "实时流式查看扫描、终止会话，并在每次部署后复测。",
        },
      ],
      suiteTitle: "DAST 是互联体系中的一个智能体",
      suiteDescription:
        "Agentic DAST 与 Agentic Code Analysis、WAF、API Security 和 Cloud Security 共享漏洞利用证据。Axiler Resolve 对关键问题进行排序。您的团队只需审批一次，即可携带完整上下文进行修复。",
    },

    "api-security": {
      heroEyebrow: "API 暴露面 · 智能体模块",
      heroHighlight: "盘点、测试与治理",
      heroDescription:
        "发现影子 API 和僵尸 API，执行从被动探测到 BOLA 的分级安全测试，并在错误配置进入生产环境之前，与 SAST、DAST 和 WAF 共享暴露面上下文。",
      heroImageAlt:
        "API Security 发现仪表盘，包含已盘点主机的集合、敏感端点、影子 API 和僵尸 API 标签页",
      heroNote: "API 发现 · 分级扫描 · 影子与僵尸 API",
      featuresIntroTitle: "向下游共享暴露面的 API 可视化",
      ctaSubtext: "在为您的 API 资产和工程工作流量身定制的演示中，了解 API 发现与自动化安全测试。",
      pills: [{ label: "影子与僵尸 API" }, { label: "分级 API 扫描" }],
      features: [
        {
          eyebrow: "API 发现",
          title: "盘点每一个端点，包括影子 API 和僵尸 API",
          description:
            "发现功能按主机对路由分组，对敏感参数进行分类，并找出那些您以为早已下线、实际仍在运行的 API。在集合、敏感、影子和僵尸视图之间自由切换，无需导出到电子表格。",
          bullets: [
            "按主机分组的集合，附风险评分和流量",
            "影子 API：未记录或意料之外的路由",
            "僵尸 API：已弃用但仍在接收调用的端点",
          ],
          imageAlt: "API 发现视图，包含集合、敏感、影子 API 和僵尸 API 标签页，以及主机清单表格",
        },
        {
          eyebrow: "安全测试",
          title: "执行从被动探测到 BOLA 的分级 API 扫描",
          description:
            "Security Testing 运行一整套检查，涵盖 Tier 0 被动探测、Tier 1 认证路由，以及 Tier 2 BOLA 和批量赋值测试。查看每个目标的运行历史、实时结果和问题数量。",
          bullets: [
            "Tier 0：被动探测请求头、方法和路径",
            "Tier 1：通过登录流程进行认证令牌测试",
            "Tier 2：使用双身份进行 BOLA 和批量赋值测试",
          ],
          imageAlt: "API 安全测试仪表盘，包含 Tier 0、Tier 1 和 Tier 2 BOLA 扫描层级、运行历史和实时结果",
        },
      ],
      threatsEyebrow: "API 覆盖",
      threatsTitle: "在暴露面扩散之前保护 API",
      threats: [
        {
          title: "影子 API",
          description: "抢在攻击者之前找出未记录的路由。",
        },
        {
          title: "对象访问失效",
          description: "使用相互独立的用户身份运行 BOLA 和批量赋值测试。",
        },
        {
          title: "敏感数据暴露",
          description: "标记携带凭据或 PII 的端点和参数。",
        },
        {
          title: "认证与分级测试",
          description: "从被动探测逐步推进到需认证的 API 滥用场景。",
        },
      ],
      suiteTitle: "API Security 是互联体系中的一个智能体",
      suiteDescription:
        "API Security 与 Agentic Code Analysis、WAF、DAST 和 Cloud Security 共享暴露面上下文。Axiler Resolve 对关键问题进行排序。您的团队只需审批一次，即可携带完整上下文进行修复。",
    },

    "agentic-cloud-security": {
      heroEyebrow: "云安全态势 · 智能体模块",
      heroHighlight: "共享上下文的 CSPM",
      heroDescription:
        "扫描 AWS、Azure 和 GCP 中的 IAM 错误配置、公开存储和网络暴露。云端发现与 SAST、WAF、DAST 和 Resolve 共享上下文，让公开存储桶与代码缺陷或实时探测获得同等紧急的排序。",
      heroNote: "多云 CSPM · IAM 审查 · 公网暴露 · Resolve 权重",
      featuresIntroTitle: "向下游共享暴露面上下文的云安全态势",
      ctaSubtext:
        "在为您的云资产量身定制的演示中，了解多云安全态势评分、IAM 审查队列和 Resolve 资产权重核验。",
      pills: [
        null,
        { label: "IAM 错误配置" },
        { label: "公网暴露" },
        { label: "核验资产权重" },
      ],
      stats: [
        { value: "多云", label: "AWS、Azure 和 GCP 安全态势" },
        { label: "跨账号策略检查" },
        { label: "过度授权角色检测" },
        { value: "智能体同步", label: "共享暴露面上下文" },
      ],
      features: [
        {
          eyebrow: "安全态势仪表盘",
          title: "在一个视图中为每个云账号的安全态势评分",
          description:
            "安全态势仪表盘汇总 AWS、Azure 和 GCP 的通过率、未处理发现和云厂商级风险。可从汇总评分深入查看最关键的错误配置。",
          bullets: [
            "整体通过率与严重性细分",
            "各云厂商的态势评分与未处理发现",
            "按暴露程度排序的主要错误配置",
          ],
        },
        {
          eyebrow: "IAM 审查",
          title: "在过度授权角色扩大影响范围之前将其揪出",
          description:
            "IAM 审查找出权限过大的角色和用户、长期未用的访问密钥，以及存在风险的跨账号信任关系。每条发现都会显示策略范围和该身份的最后使用时间。",
          bullets: [
            "过度授权的角色和用户集中在一个队列中",
            "陈旧密钥与高风险信任关系",
            "每一行都显示策略范围",
          ],
        },
        {
          eyebrow: "公网暴露",
          title: "找出与运行时信号关联的面向互联网的资产",
          description:
            "公网暴露功能高亮显示面向互联网的开放存储、安全组和负载均衡器。这些发现会与 WAF 探测、DAST 命中以及 Resolve 的权重建议相关联。",
          bullets: [
            "公开存储桶、安全组和边缘资产",
            "同一资源上关联的 WAF 和 DAST 信号",
            "网络策略的漂移检测",
          ],
        },
        {
          eyebrow: "Resolve 权重",
          title: "在进入队列之前核验建议的资产权重",
          description:
            "Resolve 根据云端暴露、实时探测和漏洞利用证据建议资产权重。在发现被排入修复队列之前，您的团队可确认该权重是否合理，或自行设定。",
          bullets: [
            "基于暴露面和运行时上下文的建议权重",
            "附带关联的 WAF、DAST 和 SAST 信号",
            "业务上下文不同时可手动调整",
          ],
        },
      ],
      threatsEyebrow: "云端覆盖",
      threatsTitle: "在错误配置演变为数据泄露之前，保障云安全态势",
      threats: [
        {
          title: "公开存储",
          description: "在数据泄露之前，检测可被公开读取的存储桶和 blob。",
        },
        {
          title: "IAM 权限过大",
          description: "标记拥有管理员权限的角色和范围过宽的策略。",
        },
        {
          title: "网络暴露",
          description: "捕获开放的安全组和面向互联网的服务。",
        },
        {
          title: "多云漂移",
          description: "跟踪 AWS、Azure 和 GCP 账号中的安全态势变化。",
        },
        {
          title: "合规映射",
          description: "将云端发现对齐到 CIS、SOC 2 及各框架控制项。",
        },
        {
          title: "智能体关联",
          description: "与 WAF、SAST、DAST 和 Resolve 智能体共享云端暴露面。",
        },
      ],
      suiteTitle: "Cloud Security 是互联体系中的一个智能体",
      suiteDescription:
        "Agentic Cloud Security 与 Agentic Code Analysis、WAF、DAST 和 API Security 共享暴露面上下文。Axiler Resolve 对关键问题进行排序。您的团队只需审批一次，即可携带完整上下文进行修复。",
    },
  },

  flows: {
    "agentic-waf": {
      hero: {
        nodes: [{ label: "流量" }, null, { label: "应用" }, { label: "已阻断" }, { label: "共享上下文" }],
      },
      features: {
        "log-report": {
          nodes: [
            { label: "实时请求" },
            { label: "日志报告" },
            { label: "请求详情" },
            { label: "攻击类型" },
            { label: "国家" },
          ],
        },
        investigations: {
          nodes: [
            { label: "告警" },
            { label: "分诊队列" },
            { label: "分配负责人" },
            null,
            { label: "威胁情报" },
            { label: "报告" },
          ],
        },
        "ai-rule-generator": {
          nodes: [
            { label: "提示词" },
            { label: "AI 规则" },
            { label: "审查" },
            { label: "部署" },
            { label: "范围" },
            { label: "流量预览" },
          ],
        },
        "virtual-patching": {
          nodes: [
            { label: "漏洞利用" },
            { label: "虚拟补丁" },
            { label: "边缘阻断" },
            { label: "代码修复 PR" },
            { label: "补丁下线" },
          ],
        },
        "agentic-context": {
          nodes: [{ label: "实时探测" }, null, null, null, null],
        },
      },
    },
    "agentic-code-analysis": {
      hero: {
        nodes: [
          { label: "代码" },
          { label: "扫描" },
          { label: "审查修复" },
          null,
          { label: "可达路径" },
          null,
        ],
      },
      features: {
        "sast": {
          nodes: [
            { label: "安全发现" },
            { label: "CWE 映射" },
            { label: "建议修复" },
            null,
            { label: "风险指标" },
            null,
          ],
        },
        "sca": {
          nodes: [
            { label: "清单文件" },
            { label: "CVE 扫描" },
            { label: "严重性" },
            { label: "修复版本" },
            { label: "升级 PR" },
          ],
        },
        "sbom-graph": {
          nodes: [
            { label: "代码仓库" },
            null,
            { label: "组件" },
            { label: "许可证" },
            { label: "风险路径" },
          ],
        },
        "compliance-mapper": {
          nodes: [
            { label: "扫描发现" },
            { label: "合规映射器" },
            { label: "框架" },
            { label: "未通过控制项" },
            { label: "审计报告" },
          ],
        },
      },
    },
    "agentic-dast": {
      hero: {
        nodes: [
          { label: "应用 + 操作系统" },
          { label: "DAST 扫描" },
          { label: "利用证据" },
          { label: "AXION（可选）" },
          { label: "修复与复测" },
        ],
      },
      features: {
        issues: {
          nodes: [
            { label: "目标" },
            { label: "问题" },
            { label: "严重性" },
            { label: "证据" },
            { label: "负责人" },
          ],
        },
        "vulnerability-reports": {
          nodes: [
            { label: "扫描" },
            { label: "报告" },
            { label: "摘要" },
            { label: "导出" },
            { label: "修复" },
            { label: "复测" },
          ],
        },
        "ai-assistant": {
          nodes: [
            { label: "提问" },
            null,
            { label: "解读发现" },
            { label: "修复指导" },
            { label: "复测" },
          ],
        },
      },
    },
    "api-security": {
      hero: {
        nodes: [
          { label: "实时流量" },
          { label: "发现" },
          { label: "影子 API" },
          { label: "API 清单" },
          { label: "分级测试" },
          { label: "安全发现" },
        ],
        lanes: ["API 发现", "API 测试"],
      },
      features: {
        "api-discovery": {
          nodes: [
            { label: "实时流量" },
            { label: "发现" },
            { label: "清单" },
            { label: "影子 API" },
            { label: "僵尸 API" },
          ],
        },
        "security-testing": {
          nodes: [
            { label: "端点" },
            null,
            { label: "Tier 1 认证" },
            null,
            { label: "运行历史" },
            { label: "安全发现" },
          ],
        },
      },
    },
    "agentic-cloud-security": {
      hero: {
        nodes: [
          null,
          { label: "CSPM 扫描" },
          { label: "安全发现" },
          { label: "暴露权重" },
          null,
        ],
      },
      features: {
        "posture-dashboard": {
          nodes: [
            { label: "云账号" },
            { label: "态势评分" },
            { label: "按云厂商" },
            { label: "严重性" },
            { label: "主要错误配置" },
          ],
        },
        "iam-review": {
          nodes: [
            { label: "身份" },
            { label: "IAM 审查" },
            { label: "过度授权" },
            { label: "最小权限" },
            { label: "陈旧密钥" },
            { label: "轮换" },
          ],
        },
        "public-exposure": {
          nodes: [
            { label: "互联网" },
            { label: "暴露扫描" },
            { label: "公开存储桶" },
            { label: "开放端口" },
            { label: "WAF · DAST 信号" },
          ],
        },
        "resolve-weight": {
          nodes: [
            { label: "暴露面" },
            { label: "建议权重" },
            { label: "信号" },
            { label: "团队确认" },
            { label: "排序队列" },
          ],
        },
      },
    },
  },
};
