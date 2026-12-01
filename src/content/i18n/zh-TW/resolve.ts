import { SHOW_MCP_SECURITY } from "@/content/flags";
import type { ResolveOverlay } from "../types";

export const resolve: ResolveOverlay = {
  resolveCapabilities: [
    {
      title: "匯入第三方掃描工具",
      description: "串接 Snyk、Semgrep、Checkmarx 等 30 多種工具，無須汰換既有系統",
    },
    {
      title: "跨工具關聯",
      description: "將 Athena 代理程式的輸出與外部發現整合為單一關聯檢視",
    },
    {
      title: "資產權重確認",
      description: "Resolve 依曝險情境建議權重，由您的團隊確認是否正確或自行設定。",
    },
    {
      title: "情境感知的優先排序",
      description: "依可利用性、可達性、已確認的資產權重與業務影響進行排序",
    },
    {
      title: "人工審核核准",
      description: "修補上線至正式環境前，共享情境須先經過核准流程",
    },
  ],
  workflowSteps: [
    {
      title: "連接",
      description: "連接 Athena 代理式模組或您現有的掃描工具，將其發現匯入 Resolve，無須更換既有工具。",
    },
    {
      title: "代理程式同步",
      description: "SAST、DAST、WAF、API 與雲端代理程式針對同一項發現即時共享情境。",
    },
    {
      title: "核准與排序",
      description: "Resolve 關聯所有資料、確認資產權重，並建立單一排序佇列。",
    },
    {
      title: "修補",
      description: "帶著完整的跨模組情境分派修補，代理程式會持續重新測試直到風險消除。",
    },
  ],
  athenaModuleGroups: [
    {
      title: "執行階段與程式碼",
      description: "左移程式碼審查、應用程式與作業系統動態測試，以及即時 WAF 防護，並將情境共享至下游。",
    },
    {
      title: "曝險",
      description: SHOW_MCP_SECURITY
        ? "API、MCP 與雲端態勢可視性，與您的程式碼及執行階段代理程式共用同一個排序佇列。"
        : "API 與雲端態勢可視性，與您的程式碼及執行階段代理程式共用同一個排序佇列。",
    },
  ],
};
