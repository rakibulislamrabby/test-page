import type { SolutionsOverlay } from "../types";

export const solutions: SolutionsOverlay = {
  pages: {
    "agentic-waf": {
      category: "运行时与代码",
      tagline: "在攻击触及您的应用之前将其阻止。",
      title: "阻止攻击，",
      titleAccent: "赶在其触及您的应用之前。",
      sub: "Agentic WAF 监控实时流量、调查可疑请求，并与您一起编写新规则，让您的团队拦截真实攻击，而不被告警淹没。",
      pills: ["实时流量监控", "Virtual Patching", "AI 规则生成器"],
      without: [
        "静态规则漏掉新的攻击模式",
        "每个被拦截的请求都落到分析师头上",
        "零日漏洞只能等待下一次代码发布",
      ],
      with: [
        "智能体结合上下文分诊实时流量",
        "调查自带威胁情报富化",
        "虚拟补丁即时防护已知 CVE",
      ],
      challenges: [
        {
          title: "攻击变化快于规则",
          text: "基于特征签名的 WAF 只能拦截过时的载荷，新变种却能长驱直入。",
        },
        {
          title: "告警疲劳掩盖真实威胁",
          text: "每天数千条拦截请求，却看不清哪些才真正重要。",
        },
        {
          title: "补丁滞后于漏洞披露",
          text: "严重 CVE 早已公开，代码修复却迟迟未能上线生产环境。",
        },
      ],
      steps: [
        {
          title: "监控",
          text: "每个请求都会被检查并记录攻击类型、来源和目标。",
          tag: "实时流量",
        },
        {
          title: "调查",
          text: "可疑活动自动生成案例，并以 IP 信誉和主机情报进行富化。",
          tag: "威胁情报",
        },
        {
          title: "响应",
          text: "拦截、限速或部署虚拟补丁。用自然语言描述新规则，并在生效前先行审核。",
          tag: "规则生成器",
        },
        {
          title: "共享",
          text: "被拦截的攻击和绕过尝试作为共享上下文流向 SAST、DAST 和 Resolve。",
          tag: "共享上下文",
        },
      ],
      flow: {
        nodes: [
          { label: "流量" },
          null,
          { label: "应用" },
          { label: "已拦截" },
          { label: "共享上下文" },
        ],
      },
      capabilities: [
        {
          title: "OWASP Top 10 防护",
          text: "在边缘拦截常见及自定义攻击模式。",
        },
        {
          title: "DoS 防护与限速",
          text: "保护应用免受流量洪泛和滥用。",
        },
        {
          title: "机器人与爬虫管理",
          text: "区分良性机器人与恶意自动化流量。",
        },
        {
          title: "Virtual Patching",
          text: "无需等待发版即可缓解零日漏洞。",
        },
        {
          title: "威胁情报调查",
          text: "以 IP 信誉和主机数据富化的案例。",
        },
        {
          title: "AI 规则生成器",
          text: "与 WAF 对话，并直接从对话中部署规则。",
        },
      ],
      roles: [
        {
          title: "SOC 与事件响应",
          text: "为每个事件提供富化案例、实时日志以及 Jira 或 Slack 告警。",
        },
        {
          title: "AppSec 团队",
          text: "看清攻击者正在实际探测哪些代码层弱点。",
        },
        {
          title: "平台团队",
          text: "在一个控制台中管理多域名 WAF 与 SSL。",
        },
      ],
      product: { label: "探索 Agentic WAF" },
    },

    "agentic-code-analysis": {
      category: "运行时与代码",
      tagline: "抢在攻击者之前发现代码中的漏洞。",
      title: "发现代码中的漏洞，",
      titleAccent: "赶在发布之前。",
      sub: "Agentic Code Analysis 在代码进入生产环境之前审查源代码、依赖项、基础设施、Android 应用包和容器镜像。",
      pills: ["SAST", "SCA", "IaC", "APK", "容器镜像扫描"],
      without: [
        "安全审查在发布之后才进行",
        "泄露的令牌在被发现前一直有效",
        "发现缺少修复方案",
      ],
      with: [
        "每次变更都结合上下文审查",
        "暴露的密钥被标记并吊销",
        "修复 PR 随时可合并",
      ],
      challenges: [
        {
          title: "审查跟不上提交速度",
          text: "安全团队无法手动审查每个代码仓库中的每一次变更。",
        },
        {
          title: "密钥悄然混入代码仓库",
          text: "API 密钥和令牌被提交、在项目间复制，然后被遗忘。",
        },
        {
          title: "依赖项暗藏风险",
          text: "开源依赖包将已知 CVE 带入您的软件供应链。",
        },
      ],
      steps: [
        {
          title: "扫描",
          text: "每次变更时，通过 IDE 插件和 CI 流水线扫描代码。",
        },
        {
          title: "分析",
          text: "智能体在一次扫描中审查 SAST、SCA、IaC、APK 和容器镜像发现。",
          tag: "五种扫描",
        },
        {
          title: "修复",
          text: "自动生成修复建议，并以 Pull Request 形式提交审查。",
          tag: "创建 PR",
        },
        {
          title: "验证",
          text: "合并后的修复会被重新扫描，剩余风险流向 Resolve。",
          tag: "共享上下文",
        },
      ],
      flow: {
        nodes: [
          { label: "代码" },
          { label: "扫描" },
          { label: "审查修复" },
          null,
          { label: "可达路径" },
          null,
        ],
      },
      capabilities: [
        {
          title: "SAST",
          text: "在合并前审查源代码发现。",
        },
        {
          title: "SCA",
          text: "检查有漏洞的软件包和依赖项。",
        },
        {
          title: "IaC",
          text: "扫描基础设施即代码中的错误配置。",
        },
        {
          title: "APK",
          text: "扫描 Android 应用包。",
        },
        {
          title: "容器镜像扫描",
          text: "扫描容器镜像中的已知风险。",
        },
        {
          title: "合规映射",
          text: "将发现与监管及行业框架对齐。",
        },
      ],
      roles: [
        {
          title: "DevSecOps 与工程团队",
          text: "在 IDE 和 CI 中直接查看发现，并附带修复方案。",
        },
        {
          title: "AppSec 团队",
          text: "统一查看所有代码仓库的代码风险。",
        },
        {
          title: "CISO 与 GRC",
          text: "代码发现已映射到您需要遵循的合规框架。",
        },
      ],
      product: { label: "探索 Agentic Code Analysis" },
    },

    "agentic-dast": {
      category: "运行时与代码",
      tagline: "像攻击者一样测试应用和系统，安全且持续。",
      title: "像攻击者一样测试，",
      titleAccent: "安全且持续。",
      sub: "Agentic DAST 按您的计划扫描运行中的应用和主机，依据 CVSS 分诊问题并附带证据，引导团队完成每一次修复。",
      pills: ["按 CVSS 分诊问题", "漏洞报告", "AI 助手"],
      without: [
        "渗透测试一年只做一次",
        "报告只是静态 PDF",
        "发现缺乏可利用性证明",
      ],
      with: [
        "针对线上目标持续扫描",
        "按 CVSS 排序问题并附带证据",
        "AI 助手引导每一次修复",
      ],
      challenges: [
        {
          title: "单次测试很快过时",
          text: "年度渗透测试在两份报告之间留下数月的盲区。",
        },
        {
          title: "扫描器让团队淹没在噪音中",
          text: "未经验证的结果掩盖了真正可被利用的问题。",
        },
        {
          title: "主机补丁逐渐落后",
          text: "操作系统和服务漏洞在维护窗口之间不断累积。",
        },
      ],
      steps: [
        {
          title: "确定目标",
          text: "统一管理您所测试的每个环境中的主机和凭据。",
          tag: "主机",
        },
        {
          title: "扫描",
          text: "对运行中的应用执行实时扫描，并以流式输出结果。",
          tag: "实时终端",
        },
        {
          title: "分诊",
          text: "问题按 CVSS 排序，并附带请求与响应证据。",
          tag: "CVSS 分诊",
        },
        {
          title: "修复",
          text: "AI 助手给出修复建议，复测确认问题已关闭。",
          tag: "AXION 助手",
        },
      ],
      flow: {
        nodes: [
          { label: "应用 + OS" },
          { label: "DAST 扫描" },
          { label: "漏洞利用证明" },
          { label: "AXION（可选）" },
          { label: "修复与复测" },
        ],
      },
      capabilities: [
        {
          title: "动态应用测试",
          text: "对运行中的应用进行实时扫描。",
        },
        {
          title: "主机与凭据管理",
          text: "跨环境统一管理扫描目标。",
        },
        {
          title: "实时渗透工作流",
          text: "流式扫描终端，支持实时测试。",
        },
        {
          title: "AI 渗透测试助手",
          text: "基于 DAST 发现提供修复指导。",
        },
        {
          title: "漏洞报告",
          text: "按优先级排序的问题，附带严重程度与证据。",
        },
        {
          title: "OS 补丁管理",
          text: "针对主机层漏洞的补丁指导。",
        },
      ],
      roles: [
        {
          title: "安全测试团队",
          text: "在人工测试之间保持持续覆盖。",
        },
        {
          title: "AppSec 团队",
          text: "附带证据、按严重程度排序的可利用问题。",
        },
        {
          title: "IT 与基础设施",
          text: "主机与操作系统漏洞，并附补丁指导。",
        },
      ],
      product: { label: "探索 Agentic DAST" },
    },

    "api-security": {
      category: "暴露面",
      tagline: "发现每个 API。划分风险。向下游传递暴露面信息。",
      title: "发现每个 API，",
      titleAccent: "再按风险进行测试。",
      sub: "API Security 找出您已知和未知的端点，划分其风险等级，并分级测试，让暴露面信息直接汇入您的排序队列。",
      pills: ["API 发现", "分级 API 扫描", "影子与僵尸 API"],
      without: [
        "无文档、无人负责的端点",
        "所有 API 一样测试，或根本不测",
        "用电子表格跟踪 API 风险",
      ],
      with: [
        "发现影子与僵尸 API",
        "测试深度与风险等级匹配",
        "API 问题进入同一排序队列",
      ],
      challenges: [
        {
          title: "看不见的就无法保护",
          text: "影子端点和被遗忘的端点在无人记得之后仍长期在线。",
        },
        {
          title: "敏感数据就藏在眼皮底下",
          text: "端点暴露个人数据和薄弱认证，却无人察觉。",
        },
        {
          title: "测试跟不上发布节奏",
          text: "手动 API 测试跟不上每周的部署速度。",
        },
      ],
      steps: [
        {
          title: "发现",
          text: "从实时流量和接口规范中发现端点，包括影子 API。",
          tag: "API 发现",
        },
        {
          title: "分类",
          text: "依据敏感数据、认证缺陷和暴露程度为每个 API 评分。",
          tag: "风险等级",
        },
        {
          title: "测试",
          text: "按与各风险等级匹配的深度运行自动化测试。",
          tag: "分级扫描",
        },
        {
          title: "跟踪",
          text: "API 问题被跟踪直至关闭，并与 WAF 和 Resolve 共享。",
          tag: "共享上下文",
        },
      ],
      flow: {
        lanes: ["API 发现", "API 测试"],
        nodes: [
          { label: "实时流量" },
          { label: "发现" },
          { label: "影子 API" },
          { label: "API 清单" },
          { label: "分级测试" },
          { label: "安全发现" },
        ],
      },
      capabilities: [
        {
          title: "API 发现",
          text: "找出无文档和被遗忘的端点。",
        },
        {
          title: "影子与僵尸 API",
          text: "揭示本不应继续在线的端点。",
        },
        {
          title: "API 风险分类",
          text: "敏感数据、认证缺陷与暴露面评分。",
        },
        {
          title: "分级安全测试",
          text: "针对您的 API 目录运行自动化测试。",
        },
        {
          title: "API 问题管理",
          text: "跟踪并修复 API 特有的漏洞。",
        },
        {
          title: "共享暴露面上下文",
          text: "API 风险为 WAF 规则和 Resolve 排序提供依据。",
        },
      ],
      roles: [
        {
          title: "AppSec 团队",
          text: "按风险排序查看您暴露的每个 API。",
        },
        {
          title: "DevSecOps 与工程团队",
          text: "API 测试跟上每一次发布。",
        },
        {
          title: "平台团队",
          text: "实时的端点目录及其负责人。",
        },
      ],
      product: { label: "探索 API Security" },
    },

    "agentic-cloud-security": {
      category: "暴露面",
      tagline: "在错误配置酿成数据泄露之前，守住云安全态势。",
      title: "修复云端错误配置，",
      titleAccent: "赶在酿成泄露之前。",
      sub: "Agentic Cloud Security 跨账户跟踪安全态势，审查 IAM 中的高风险访问，发现公网暴露，并按每项资产的价值加权。",
      pills: ["态势仪表盘", "IAM 审查", "公网暴露"],
      without: [
        "两次审计之间的配置漂移无人察觉",
        "权限过大的身份不断累积",
        "每个错误配置看起来都同样紧急",
      ],
      with: [
        "跨账户跟踪安全态势",
        "审查 IAM 中的高风险访问",
        "按资产权重排序暴露面",
      ],
      challenges: [
        {
          title: "云环境每天都在变化",
          text: "新资源和策略修改产生暴露面的速度，远超人工审查的发现速度。",
        },
        {
          title: "身份是新的边界",
          text: "权限过大的角色会把小失误变成严重事件。",
        },
        {
          title: "发现缺乏业务上下文",
          text: "存放营销素材的公开存储桶，与存放客户数据的存储桶不可同日而语。",
        },
      ],
      steps: [
        {
          title: "连接",
          text: "将您的云账户接入同一个态势仪表盘。",
          tag: "安全态势",
        },
        {
          title: "评估",
          text: "智能体检查各项服务的错误配置和配置漂移。",
          tag: "错误配置",
        },
        {
          title: "审查",
          text: "审查 IAM 中的高风险访问，并标记公网暴露。",
          tag: "IAM 审查",
        },
        {
          title: "加权",
          text: "资产权重传入 Resolve，使云风险与代码和运行时风险一同排序。",
          tag: "Resolve 权重",
        },
      ],
      flow: {
        nodes: [
          null,
          { label: "CSPM 扫描" },
          { label: "安全发现" },
          { label: "暴露面权重" },
          null,
        ],
      },
      capabilities: [
        {
          title: "态势仪表盘",
          text: "在一个视图中查看所有账户的云安全态势。",
        },
        {
          title: "IAM 审查",
          text: "找出权限过大的身份和高风险访问。",
        },
        {
          title: "公网暴露",
          text: "标记可从互联网访问的资源。",
        },
        {
          title: "Resolve 权重",
          text: "资产价值汇入排序修复队列。",
        },
      ],
      roles: [
        {
          title: "平台与云团队",
          text: "安全态势、IAM 与暴露面集中呈现。",
        },
        {
          title: "AppSec 团队",
          text: "云上下文与代码及运行时发现并列呈现。",
        },
        {
          title: "CISO 与 GRC",
          text: "每次评审都能清晰掌握云风险。",
        },
      ],
      product: { label: "探索 Cloud Security" },
    },

    "axiler-resolve": {
      category: "分诊",
      tagline: "一个排序队列，覆盖 Athena 和您现有的扫描器。",
      title: "一个排序队列，",
      titleAccent: "覆盖所有扫描器。",
      sub: "Axiler Resolve 汇入来自 Athena 和您现有工具的发现，合并重复项，与您的团队核实资产权重，并排出优先修复的事项。",
      pills: ["第三方接入", "跨工具关联", "人工审批"],
      without: [
        "发现分散在各个独立工具中",
        "同一问题被反复报告",
        "仅凭严重程度确定优先级",
      ],
      with: [
        "Athena 与第三方发现集中一处",
        "重复项合并为一条发现",
        "按可利用性和资产权重排序",
      ],
      challenges: [
        {
          title: "工具太多，缺少统一视图",
          text: "每个扫描器都有自己的控制台、格式和待办积压。",
        },
        {
          title: "严重程度不等于优先级",
          text: "闲置服务上的严重 CVE，远不如支付 API 上的中危 CVE 重要。",
        },
        {
          title: "缺少审批的自动化",
          text: "未经人工审查就上线生产的修复，团队无法信任。",
        },
      ],
      steps: [
        {
          title: "汇入",
          text: "Athena 智能体和第三方扫描器将发现发送至 Resolve。",
          tag: "Snyk · Semgrep · 更多",
        },
        {
          title: "关联",
          text: "来自不同工具的匹配发现合并为一条记录。",
          tag: "关联分析",
        },
        {
          title: "加权与排序",
          text: "Resolve 建议资产权重，您的团队确认后，队列即完成排序。",
          tag: "资产权重",
        },
        {
          title: "审批",
          text: "修复携带完整上下文流转，仅在人工审批后上线。",
          tag: "人机协同",
        },
      ],
      flow: {
        nodes: [
          { label: "扫描器" },
          null,
          { label: "排序队列" },
          { label: "资产权重" },
          { label: "人工审批" },
        ],
      },
      capabilities: [
        {
          title: "第三方接入",
          text: "连接 Snyk、Semgrep 以及您现有的工具。",
        },
        {
          title: "跨工具关联",
          text: "将智能体输出与外部发现合并到同一视图。",
        },
        {
          title: "资产权重核实",
          text: "Resolve 建议权重，由您的团队确认。",
        },
        {
          title: "上下文感知的优先级排序",
          text: "按可利用性、可达性和影响进行排序。",
        },
        {
          title: "人机协同审批",
          text: "修复仅在您的团队批准后上线。",
        },
        {
          title: "排序修复队列",
          text: "整个团队共同使用的一个队列。",
        },
      ],
      roles: [
        {
          title: "AppSec 团队",
          text: "一个队列，取代每个扫描器各自的控制台。",
        },
        {
          title: "CISO 与 GRC",
          text: "按业务重要性对风险进行排序。",
        },
        {
          title: "工程负责人",
          text: "修复附带上下文和明确的负责人。",
        },
      ],
      product: { label: "探索 Axiler Resolve" },
    },
  },
};
