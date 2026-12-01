import { SHOW_MCP_SECURITY } from "@/content/flags";
import type { ResolveOverlay } from "../types";

export const resolve: ResolveOverlay = {
  resolveCapabilities: [
    {
      title: "接入第三方扫描器",
      description: "无需推倒重来，即可连接 Snyk、Semgrep、Checkmarx 等 30 多种工具",
    },
    {
      title: "跨工具关联",
      description: "将 Athena 智能体的输出与外部安全发现合并为统一的关联视图",
    },
    {
      title: "资产权重核验",
      description: "Resolve 根据暴露面上下文建议资产权重，由您的团队确认其合理性或自行设定。",
    },
    {
      title: "上下文感知的优先级排序",
      description: "依据可利用性、可达性、已核验的资产权重和业务影响进行排序",
    },
    {
      title: "人工审批（Human-in-the-loop）",
      description: "修复上线生产环境前，共享上下文需先经过人工审批流程",
    },
  ],
  workflowSteps: [
    {
      title: "连接",
      description: "连接 Athena 智能体模块或您现有的扫描器，无需替换工具即可将其安全发现导入 Resolve。",
    },
    {
      title: "智能体同步",
      description: "SAST、DAST、WAF、API 和云安全智能体围绕同一安全发现实时共享上下文。",
    },
    {
      title: "审批与排序",
      description: "Resolve 关联所有信息、核验资产权重，并生成统一的排序队列。",
    },
    {
      title: "修复",
      description: "携带完整的跨模块上下文分派修复任务，智能体持续复测，直至风险消除。",
    },
  ],
  athenaModuleGroups: [
    {
      title: "运行时与代码",
      description: "左移代码审查、动态应用与操作系统测试，以及实时 WAF 防护，并向下游共享上下文。",
    },
    {
      title: "暴露面",
      description: SHOW_MCP_SECURITY
        ? "API、MCP 和云安全态势可视化，与您的代码和运行时智能体汇入同一个排序队列。"
        : "API 和云安全态势可视化，与您的代码和运行时智能体汇入同一个排序队列。",
    },
  ],
};
