import type { SolutionsOverlay } from "../types";

export const solutions: SolutionsOverlay = {
  pages: {
    "agentic-waf": {
      category: "執行階段與程式碼",
      tagline: "在攻擊觸及您的應用程式之前就加以阻擋。",
      title: "阻擋攻擊，",
      titleAccent: "在觸及您的應用程式之前。",
      sub: "Agentic WAF 監看即時流量、調查可疑請求，並與您一起撰寫新規則，讓團隊能阻擋真正的攻擊，而不被警示淹沒。",
      pills: ["即時流量監控", "虛擬修補", "AI 規則產生器"],
      without: [
        "靜態規則漏接新的攻擊模式",
        "每個被阻擋的請求都落到分析師身上",
        "零時差漏洞只能等下一次程式碼發布",
      ],
      with: [
        "代理程式依情境分級處理即時流量",
        "調查案件附帶威脅情資",
        "虛擬修補立即防護已知 CVE",
      ],
      challenges: [
        {
          title: "攻擊變化比規則更快",
          text: "以特徵碼為基礎的 WAF 只擋得住舊的酬載，新的變種卻能直接穿透。",
        },
        {
          title: "警示疲勞掩蓋真正的威脅",
          text: "每天數千個被阻擋的請求，卻無法清楚看出哪些才真正重要。",
        },
        {
          title: "修補落後於漏洞揭露",
          text: "重大 CVE 公開許久後，程式碼修正才送達正式環境。",
        },
      ],
      steps: [
        {
          title: "監控",
          text: "每個請求都會經過檢查並記錄攻擊類型、來源與目標。",
          tag: "即時流量",
        },
        {
          title: "調查",
          text: "可疑活動會成為案件，並附上 IP 信譽與主機情資。",
          tag: "威脅情資",
        },
        {
          title: "回應",
          text: "阻擋、限速或部署虛擬修補。以白話描述新規則，並先行審查。",
          tag: "規則產生器",
        },
        {
          title: "共享",
          text: "被阻擋的攻擊與繞過嘗試會作為共享情境，傳送至 SAST、DAST 與 Resolve。",
          tag: "共享情境",
        },
      ],
      flow: {
        nodes: [
          { label: "流量" },
          null,
          { label: "應用程式" },
          { label: "已阻擋" },
          { label: "共享情境" },
        ],
      },
      capabilities: [
        {
          title: "OWASP Top 10 防護",
          text: "在邊緣阻擋常見與自訂的攻擊模式。",
        },
        {
          title: "DoS 防護與限速",
          text: "保護應用程式免受流量洪水與濫用攻擊。",
        },
        {
          title: "機器人與爬蟲管理",
          text: "區分良性機器人與惡意自動化程式。",
        },
        {
          title: "虛擬修補",
          text: "無需等待發布，即可緩解零時差漏洞。",
        },
        {
          title: "威脅情資調查",
          text: "附帶 IP 信譽與主機資料的調查案件。",
        },
        {
          title: "AI 規則產生器",
          text: "與 WAF 對話，直接從對話中部署規則。",
        },
      ],
      roles: [
        {
          title: "SOC 與事件應變",
          text: "每起事件都有豐富的案件資訊、即時日誌，以及 Jira 或 Slack 警示。",
        },
        {
          title: "AppSec 團隊",
          text: "掌握攻擊者實際正在探測哪些程式碼層級的弱點。",
        },
        {
          title: "平台團隊",
          text: "從單一主控台管理多網域 WAF 與 SSL。",
        },
      ],
      product: { label: "探索 Agentic WAF" },
    },

    "agentic-code-analysis": {
      category: "執行階段與程式碼",
      tagline: "搶在攻擊者之前找出程式碼中的漏洞。",
      title: "找出程式碼中的漏洞，",
      titleAccent: "在上線之前。",
      sub: "Agentic Code Analysis 在程式碼進入正式環境之前審查原始碼、相依套件、基礎設施、Android 應用套件與容器映像。",
      pills: ["SAST", "SCA", "IaC", "APK", "容器映像掃描"],
      without: [
        "資安審查在發布之後才進行",
        "外洩的權杖在被發現前一直有效",
        "發現送達時沒有附上修補方式",
      ],
      with: [
        "每次變更都依情境審查",
        "外洩的機密資訊會被標記並撤銷",
        "可直接合併的修補 Pull Request",
      ],
      challenges: [
        {
          title: "審查跟不上提交速度",
          text: "資安團隊無法人工審查每個儲存庫中的每一次變更。",
        },
        {
          title: "機密資訊混入儲存庫",
          text: "API 金鑰與權杖被提交、在專案間複製，然後被遺忘。",
        },
        {
          title: "相依套件暗藏風險",
          text: "開源套件將已知 CVE 帶入您的軟體供應鏈。",
        },
      ],
      steps: [
        {
          title: "掃描",
          text: "每次變更時，都會透過 IDE 擴充功能與 CI 管線掃描程式碼。",
          tag: "IDE + CI",
        },
        {
          title: "分析",
          text: "代理程式在一次掃描中審查 SAST、SCA、IaC、APK 與容器映像發現。",
          tag: "五種掃描",
        },
        {
          title: "修補",
          text: "自動撰寫建議修補，並開啟 Pull Request 供審查。",
          tag: "建立 PR",
        },
        {
          title: "驗證",
          text: "合併後的修補會重新掃描，剩餘風險則傳送至 Resolve。",
          tag: "共享情境",
        },
      ],
      flow: {
        nodes: [
          { label: "程式碼" },
          { label: "掃描" },
          { label: "審查修補" },
          null,
          { label: "可達路徑" },
          null,
        ],
      },
      capabilities: [
        {
          title: "SAST",
          text: "在合併前審查原始碼發現。",
        },
        {
          title: "SCA",
          text: "檢查有漏洞的套件與相依項目。",
        },
        {
          title: "IaC",
          text: "掃描基礎設施即程式碼中的錯誤設定。",
        },
        {
          title: "APK",
          text: "掃描 Android 應用套件。",
        },
        {
          title: "容器映像掃描",
          text: "掃描容器映像中的已知風險。",
        },
        {
          title: "合規對應",
          text: "將發現對應至法規與產業框架。",
        },
      ],
      roles: [
        {
          title: "DevSecOps 與工程",
          text: "在 IDE 與 CI 中直接看到發現，並附上修補。",
        },
        {
          title: "AppSec 團隊",
          text: "以單一視圖掌握所有儲存庫的程式碼風險。",
        },
        {
          title: "CISO 與 GRC",
          text: "程式碼發現已對應至您需要回報的框架。",
        },
      ],
      product: { label: "探索 Agentic Code Analysis" },
    },

    "agentic-dast": {
      category: "執行階段與程式碼",
      tagline: "像攻擊者一樣測試應用程式與系統，安全且持續。",
      title: "像攻擊者一樣測試，",
      titleAccent: "安全且持續。",
      sub: "Agentic DAST 依您的排程掃描執行中的應用程式與主機，依 CVSS 搭配證據分級處理問題，並引導團隊完成每一項修補。",
      pills: ["依 CVSS 分級處理", "漏洞報告", "AI 助理"],
      without: [
        "滲透測試一年只做一次",
        "報告以靜態 PDF 交付",
        "發現缺乏可利用性的證明",
      ],
      with: [
        "持續針對即時目標執行掃描",
        "問題依 CVSS 排序並附上證據",
        "AI 助理引導每一項修補",
      ],
      challenges: [
        {
          title: "單次測試很快就過時",
          text: "年度滲透測試在兩份報告之間留下長達數月的盲點。",
        },
        {
          title: "掃描器讓團隊淹沒在雜訊中",
          text: "未經驗證的結果掩蓋了真正可被利用的問題。",
        },
        {
          title: "主機逐漸偏離修補狀態",
          text: "作業系統與服務漏洞在維護時段之間不斷累積。",
        },
      ],
      steps: [
        {
          title: "目標",
          text: "整理您所測試各環境中的主機與憑證。",
          tag: "主機",
        },
        {
          title: "掃描",
          text: "針對執行中的應用程式進行即時掃描，並串流輸出結果。",
          tag: "即時終端機",
        },
        {
          title: "分級處理",
          text: "問題依 CVSS 排序，並附上請求與回應證據。",
          tag: "CVSS 分級",
        },
        {
          title: "修補",
          text: "AI 助理建議修補方式，並透過重新測試確認問題已關閉。",
          tag: "AXION 助理",
        },
      ],
      flow: {
        nodes: [
          { label: "應用程式 + OS" },
          { label: "DAST 掃描" },
          { label: "漏洞利用證明" },
          { label: "AXION（選用）" },
          { label: "修補與重新測試" },
        ],
      },
      capabilities: [
        {
          title: "動態應用程式測試",
          text: "針對執行中的應用程式進行即時掃描。",
        },
        {
          title: "主機與憑證管理",
          text: "跨環境整理掃描目標。",
        },
        {
          title: "即時滲透測試工作流程",
          text: "以串流掃描終端機進行即時測試。",
        },
        {
          title: "AI 滲透測試助理",
          text: "根據 DAST 發現提供修補指引。",
        },
        {
          title: "漏洞報告",
          text: "附嚴重程度與證據的優先排序問題。",
        },
        {
          title: "作業系統修補管理",
          text: "針對主機層級漏洞提供修補指引。",
        },
      ],
      roles: [
        {
          title: "資安測試團隊",
          text: "在人工測試之間保持持續涵蓋。",
        },
        {
          title: "AppSec 團隊",
          text: "附證據、依嚴重程度排序的可利用問題。",
        },
        {
          title: "IT 與基礎架構",
          text: "主機與作業系統漏洞，並附修補指引。",
        },
      ],
      product: { label: "探索 Agentic DAST" },
    },

    "api-security": {
      category: "暴露面",
      tagline: "探索每個 API、分類風險，並將暴露情境向下游傳遞。",
      title: "探索每個 API，",
      titleAccent: "再依風險進行測試。",
      sub: "API Security 找出您已知與未知的端點、分類其風險，並分層測試，讓暴露情境直接匯入您的優先排序佇列。",
      pills: ["API 探索", "分層 API 掃描", "影子與殭屍 API"],
      without: [
        "沒有人負責的未記錄端點",
        "每個 API 都用同樣方式測試，或完全不測",
        "用試算表追蹤 API 風險",
      ],
      with: [
        "找出影子與殭屍 API",
        "測試深度與各風險層級相符",
        "API 問題納入同一優先排序佇列",
      ],
      challenges: [
        {
          title: "看不見就無法保護",
          text: "影子與被遺忘的端點，在無人記得後仍持續上線運作。",
        },
        {
          title: "敏感資料就藏在眼前",
          text: "端點暴露個人資料與薄弱的驗證機制，卻無人察覺。",
        },
        {
          title: "測試跟不上發布節奏",
          text: "人工 API 測試跟不上每週的部署速度。",
        },
      ],
      steps: [
        {
          title: "探索",
          text: "從即時流量與規格文件中找出端點，包括影子 API。",
          tag: "API 探索",
        },
        {
          title: "分類",
          text: "針對敏感資料、驗證缺口與暴露程度，為每個 API 評分。",
          tag: "風險層級",
        },
        {
          title: "測試",
          text: "自動化測試的深度與各風險層級相符。",
          tag: "分層掃描",
        },
        {
          title: "追蹤",
          text: "API 問題會被管理至結案，並與 WAF 及 Resolve 共享。",
          tag: "共享情境",
        },
      ],
      flow: {
        lanes: ["API 探索", "API 測試"],
        nodes: [
          { label: "即時流量" },
          { label: "探索" },
          { label: "影子 API" },
          { label: "API 清冊" },
          { label: "分層測試" },
          { label: "發現" },
        ],
      },
      capabilities: [
        {
          title: "API 探索",
          text: "找出未記錄與被遺忘的端點。",
        },
        {
          title: "影子與殭屍 API",
          text: "揭露不應再上線的端點。",
        },
        {
          title: "API 風險分類",
          text: "敏感資料、驗證缺口與暴露程度評分。",
        },
        {
          title: "分層資安測試",
          text: "針對您的 API 目錄執行自動化測試。",
        },
        {
          title: "API 問題管理",
          text: "追蹤並修補 API 特有的漏洞。",
        },
        {
          title: "共享暴露情境",
          text: "API 風險回饋至 WAF 規則與 Resolve 排序。",
        },
      ],
      roles: [
        {
          title: "AppSec 團隊",
          text: "依風險排序檢視您所暴露的每個 API。",
        },
        {
          title: "DevSecOps 與工程",
          text: "跟得上每次發布的 API 測試。",
        },
        {
          title: "平台團隊",
          text: "即時的端點目錄及其負責人。",
        },
      ],
      product: { label: "探索 API Security" },
    },

    "agentic-cloud-security": {
      category: "暴露面",
      tagline: "在錯誤設定演變成資安事件之前，確保雲端資安態勢。",
      title: "修正雲端錯誤設定，",
      titleAccent: "在演變成資安事件之前。",
      sub: "Agentic Cloud Security 追蹤所有帳戶的資安態勢、審查 IAM 中的高風險存取，並找出公開暴露，依各資產的價值加權。",
      pills: ["態勢儀表板", "IAM 審查", "公開暴露"],
      without: [
        "稽核之間的設定偏移無人察覺",
        "權限過高的身分不斷累積",
        "每個錯誤設定看起來都一樣緊急",
      ],
      with: [
        "跨帳戶追蹤資安態勢",
        "審查 IAM 中的高風險存取",
        "依資產權重排序暴露",
      ],
      challenges: [
        {
          title: "雲端每天都在變",
          text: "新資源與政策變更產生暴露的速度，比人工審查發現得更快。",
        },
        {
          title: "身分是新的邊界",
          text: "權限過高的角色會讓小失誤演變成嚴重事件。",
        },
        {
          title: "發現缺乏業務情境",
          text: "存放行銷素材的公開儲存貯體，與存放客戶資料的並不相同。",
        },
      ],
      steps: [
        {
          title: "連接",
          text: "將您的雲端帳戶整合至單一態勢儀表板。",
          tag: "態勢",
        },
        {
          title: "評估",
          text: "代理程式檢查服務的錯誤設定與設定偏移。",
          tag: "錯誤設定",
        },
        {
          title: "審查",
          text: "審查 IAM 中的高風險存取，並標記公開暴露。",
          tag: "IAM 審查",
        },
        {
          title: "加權",
          text: "資產權重傳送至 Resolve，讓雲端風險與程式碼及執行階段風險並列排序。",
          tag: "Resolve 權重",
        },
      ],
      flow: {
        nodes: [
          null,
          { label: "CSPM 掃描" },
          { label: "發現" },
          { label: "暴露權重" },
          null,
        ],
      },
      capabilities: [
        {
          title: "態勢儀表板",
          text: "以單一視圖掌握所有帳戶的雲端態勢。",
        },
        {
          title: "IAM 審查",
          text: "找出權限過高的身分與高風險存取。",
        },
        {
          title: "公開暴露",
          text: "標記可從網際網路存取的資源。",
        },
        {
          title: "Resolve 權重",
          text: "資產價值回饋至優先排序的修補佇列。",
        },
      ],
      roles: [
        {
          title: "平台與雲端團隊",
          text: "態勢、IAM 與暴露集中一處。",
        },
        {
          title: "AppSec 團隊",
          text: "雲端情境與程式碼及執行階段發現並列呈現。",
        },
        {
          title: "CISO 與 GRC",
          text: "每次審查都能清楚掌握雲端風險。",
        },
      ],
      product: { label: "探索 Cloud Security" },
    },

    "axiler-resolve": {
      category: "分級處理",
      tagline: "跨 Athena 與您既有掃描器的單一優先排序佇列。",
      title: "單一優先排序佇列，",
      titleAccent: "涵蓋所有掃描器。",
      sub: "Axiler Resolve 匯入來自 Athena 與您既有工具的發現、合併重複項目、與您的團隊確認資產權重，並排序出最該優先修補的項目。",
      pills: ["第三方匯入", "跨工具關聯", "人工審核"],
      without: [
        "發現分散在各個工具中",
        "同一問題一再被重複回報",
        "僅依嚴重程度決定優先順序",
      ],
      with: [
        "Athena 與第三方發現集中一處",
        "重複項目合併為單一發現",
        "依可利用性與資產權重排序",
      ],
      challenges: [
        {
          title: "工具太多，缺乏單一視圖",
          text: "每個掃描器都有自己的主控台、格式與待辦清單。",
        },
        {
          title: "嚴重程度不等於優先順序",
          text: "閒置服務上的重大 CVE，不如支付 API 上的中度 CVE 來得重要。",
        },
        {
          title: "缺乏核准的自動化",
          text: "未經人工審查就送進正式環境的修補，團隊不會信任。",
        },
      ],
      steps: [
        {
          title: "匯入",
          text: "Athena 代理程式與第三方掃描器將發現傳送至 Resolve。",
          tag: "Snyk · Semgrep · 更多",
        },
        {
          title: "關聯",
          text: "來自不同工具的相符發現會合併為單一紀錄。",
          tag: "關聯",
        },
        {
          title: "加權與排序",
          text: "Resolve 建議資產權重，由您的團隊確認後，佇列即完成排序。",
          tag: "資產權重",
        },
        {
          title: "核准",
          text: "修補附上完整情境進行派送，且僅在人工審核後上線。",
          tag: "人機協作",
        },
      ],
      flow: {
        nodes: [
          { label: "掃描器" },
          null,
          { label: "優先排序佇列" },
          { label: "資產權重" },
          { label: "人工審核" },
        ],
      },
      capabilities: [
        {
          title: "第三方匯入",
          text: "連接 Snyk、Semgrep 與您既有的工具。",
        },
        {
          title: "跨工具關聯",
          text: "將代理程式輸出與外部發現整合為單一視圖。",
        },
        {
          title: "資產權重驗證",
          text: "Resolve 建議權重，由您的團隊確認。",
        },
        {
          title: "情境感知的優先排序",
          text: "依可利用性、可達性與影響程度排序。",
        },
        {
          title: "人機協作審核",
          text: "修補僅在團隊核准後才會上線。",
        },
        {
          title: "優先排序的修補佇列",
          text: "整個團隊共用的單一佇列。",
        },
      ],
      roles: [
        {
          title: "AppSec 團隊",
          text: "單一佇列，取代每個掃描器各自的主控台。",
        },
        {
          title: "CISO 與 GRC",
          text: "依業務重要性排序的風險。",
        },
        {
          title: "工程主管",
          text: "修補附帶情境並有明確的負責人。",
        },
      ],
      product: { label: "探索 Axiler Resolve" },
    },
  },
};
