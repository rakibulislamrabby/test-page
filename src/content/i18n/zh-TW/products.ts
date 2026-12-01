import type { ProductsOverlay } from "../types";

export const products: ProductsOverlay = {
  products: {
    "agentic-waf": {
      tagline: "在攻擊觸及您的應用程式之前就加以阻擋。",
      description:
        "Agentic WAF 是專為現代應用程式、API 與多網域環境打造的智慧型 Web 應用程式防火牆。監控流量、即時阻擋威脅、與其他代理程式共享探測情境，並且無須離開平台即可調查資安事件。",
      capabilities: [
        "具備網域層級可視性的 WAF 儀表板",
        "即時日誌與流量報表",
        "結合威脅情資的事件調查（VirusTotal、Shodan、AbuseIPDB、AlienVault、HoneyDB）",
        "AI rule generator：以自然語言與 WAF 對話，直接從對話中部署自訂規則",
        "Virtual Patching，快速回應零時差漏洞",
        "繞過日誌分析與自動化程式碼修補",
        "進階存取控制（依 IP、路徑、地理位置、user-agent 封鎖與加入白名單）",
        "DoS 防護與速率限制",
        "爬蟲與機器人偵測",
        "網域管理與 SSL 更新",
        "ML 引擎靈敏度調整",
        "Jira 與 Slack 工作流程整合",
      ],
      cta: "保護您的 Web 應用程式",
    },
    "agentic-code-analysis": {
      tagline: "搶在攻擊者之前，找出程式碼中的漏洞。",
      description:
        "Agentic Code Analysis 掃描原始碼、相依套件、基礎設施即程式碼、Android 應用套件與容器映像，並與其他代理程式共享可達路徑。",
      capabilities: [
        "SAST",
        "SCA",
        "IaC",
        "APK",
        "容器映像掃描",
        "SBOM 產生與供應鏈可視性",
        "Compliance mapper（框架對應）",
        "儲存庫連線／中斷連線與掃描排程",
        "可直接產生 PR 的修補工作流程",
        "透過開發工具擴充功能進行掃描",
      ],
      cta: "保護您的程式碼庫",
    },
    "agentic-dast": {
      tagline: "以攻擊者的角度測試應用程式與系統，安全且持續。",
      description:
        "Agentic DAST 提供應用程式與作業系統的動態資安測試，內建即時掃描終端機、主機管理與 AXION AI 助理。依 CVSS 分級處理發現、匯出符合稽核需求的報告，並與 SAST 和 WAF 代理程式同步重新測試。",
      capabilities: [
        "DAST 儀表板與漏洞總覽",
        "主機與憑證管理",
        "即時串流的掃描執行",
        "應用程式與作業系統動態資安測試",
        "掃描終止與工作階段控制",
        "含 CVSS 評分與 PDF 匯出的問題與發現報告",
        "提供修補建議的 AI DAST 助理（AXION）",
        "滲透測試工作流程的對話紀錄",
      ],
      cta: "執行即時資安測試",
    },
    "api-security": {
      tagline: "找出每支 API，分類風險，將曝險資訊傳遞至下游。",
      description:
        "API Security 盤點影子與殭屍端點，執行從被動探測到 BOLA 的分級 API 測試，並與 SAST、DAST 和 WAF 共享曝險情境，讓影子路由進入同一個排序佇列。",
      capabilities: [
        "API 探索與主機集合",
        "影子、殭屍與敏感端點分類",
        "分級資安測試（被動、驗證、BOLA）",
        "自動化 API 掃描執行與問題追蹤",
      ],
      cta: "強化您的 API",
    },
    "agentic-cloud-security": {
      tagline: "在錯誤設定演變成資安事件之前，鞏固雲端態勢。",
      description:
        "Agentic Cloud Security 掃描雲端環境、IAM 政策與基礎架構態勢。發現會與 SAST、WAF 和 Resolve 共享曝險情境，讓公開的 bucket 或權限過大的角色，與程式碼缺陷獲得同等的優先排序。",
      capabilities: [
        "多雲資產清冊與態勢儀表板",
        "IAM 錯誤設定與過度權限偵測",
        "公開曝險與儲存體錯誤設定警示",
        "涵蓋 AWS、Azure 與 GCP 的 CSPM 式政策檢查",
        "與 SAST、DAST 和 WAF 代理程式共享雲端情境",
        "建議的資產權重於 Resolve 中確認，必要時可手動調整",
        "安全群組與網路政策的偏移偵測",
        "雲端資安框架的合規對應",
      ],
      cta: "保護您的雲端資產",
    },
  },

  landing: {
    "agentic-waf": {
      heroEyebrow: "執行階段防護 · 代理式模組",
      heroHighlight: "為真實流量而生",
      heroDescription:
        "監控正式環境流量、即時阻擋攻擊、從對話產生 WAF 規則，並自動與 SAST、DAST 和 Resolve 共享即時探測情境。",
      heroImageAlt:
        "Axiler Agentic WAF 儀表板，顯示流量掃描、攻擊比例、ML 與規則引擎偵測，以及隨時間變化的封鎖流量",
      pills: [
        { label: "即時流量監控" },
        { label: "AI rule generator" },
        { label: "Virtual Patching" },
        { label: "多網域 WAF" },
      ],
      stats: [
        { value: "ML + 規則", label: "雙偵測引擎" },
        { label: "威脅情資來源" },
        { value: "即時", label: "日誌與調查" },
        { value: "代理程式同步", label: "共享探測情境" },
      ],
      features: [
        {
          eyebrow: "日誌報表",
          title: "每一筆請求，都能深入檢視到探測層級",
          description:
            "依類型、國家與狀態篩選攻擊流量。點開任一列即可檢視 HTTP 細節、ML 信心度、用戶端來源與比對到的攻擊分類，無須離開 WAF 主控台。",
          bullets: [
            "依攻擊類型與國家細分",
            "包含攻擊、狀態與路徑的請求日誌",
            "附 ML 信心度與用戶端情境的請求檢視",
          ],
          imageAlt:
            "WAF 日誌報表，包含攻擊類型細分、請求日誌，以及顯示 LFI 偵測與 ML 信心度的請求檢視面板",
        },
        {
          eyebrow: "事件調查",
          title: "以團隊可立即採取行動的情境分級處理事件",
          description:
            "從依嚴重性、狀態與事件數量排序的佇列著手。指派負責人、檢視攻擊時間軸、調閱威脅情資，並在同一個調查畫面推送至 Jira 或 Slack。",
          bullets: [
            "具嚴重性與狀態篩選的分級處理佇列",
            "事件細節、指派與攻擊時間軸",
            "Jira 工單、Slack 警示與可下載的報告",
          ],
          imageAlt:
            "WAF 事件調查畫面，包含分級處理佇列、事件細節、Jira 與 Slack 動作，以及攻擊時間軸",
        },
        {
          eyebrow: "AI rule generator",
          title: "與您的 WAF 對話，直接從對話部署規則。",
          description:
            "以自然語言描述想要封鎖的內容。AI rule generator 會將意圖轉換為可部署的 WAF 政策，無須手寫規則或猜測語法。",
          bullets: [
            "以自然語言建立規則",
            "在同一工作流程中審查與部署",
            "路由遭探測時更快速回應",
          ],
        },
        {
          eyebrow: "Virtual Patching",
          title: "在工程團隊推出修補前，先於邊緣阻擋零時差攻擊",
          description:
            "當新的漏洞利用衝擊正式環境時，數分鐘內即可在 WAF 上部署虛擬修補。在團隊驗證並合併永久程式碼修補期間，流量持續在邊緣受到保護。",
          bullets: [
            "無須等待部署週期即可在邊緣快速緩解",
            "範圍限定於有漏洞路由或參數的規則",
            "與事件調查及 AI rule generator 協同運作",
          ],
        },
        {
          eyebrow: "代理情境",
          title: "即時探測成為所有代理程式的共享情境",
          description:
            "當 WAF 發現某條路由遭受攻擊，DAST 就知道該在哪裡重新測試，Resolve 知道該如何排序，整個套件都依據同一個訊號行動，而不是各自為政的封鎖清單。",
          bullets: [
            "探測情境在 AppSec Suite 中共享",
            "Axiler Resolve 中的關聯發現",
            "排序修補前須經人工核准",
          ],
        },
      ],
      sastCorrelation: {
        eyebrow: "WAF + SAST 關聯",
        title: "將即時探測關聯至程式碼修補，兩端同步修補",
        description:
          "將 Agentic WAF 與 Agentic Code Analysis 連接後，執行階段的探測就會成為程式碼層級的調查。在邊緣阻擋攻擊、追溯至關鍵檔案、審查 AI 產生的修補，並開啟 PR，全程保留觸發這項工作的正式環境情境。",
        requirement: "僅在 Agentic Code Analysis 已連接至您的 WAF 工作區時提供。",
        wafEnd: {
          title: "執行階段修補",
          description:
            "在工程團隊審查修補期間，虛擬修補與產生的 WAF 規則會保護有漏洞的路由。從探測確認的那一刻起，流量便在邊緣遭到封鎖。",
        },
        sastEnd: {
          title: "程式碼修補",
          description:
            "Agentic Code Analysis 將攻擊參數對應至相關原始碼檔案，呈現有漏洞與已修補的程式碼，並讓您在同一個關聯工作流程中建立 PR。",
        },
        steps: [
          {
            title: "將探測對應至原始碼檔案",
            description:
              "針對 /vulnerabilities/sqli 的 SQL injection 攻擊會在您的儲存庫中被追蹤。關聯圖標示出 sqli、dao、services 與 utils，也就是 Agentic Code Analysis 應優先處理的路徑。",
            image: {
              title: "程式碼分析",
              alt: "程式碼分析結果，顯示有漏洞與已修補的 SQL injection 程式碼，以及 Create PR 動作",
            },
          },
          {
            title: "審查修補並部署至程式碼",
            description:
              "並排比對有漏洞與已修補的程式碼、驗證業務影響，接著建立 pull request。觸發這項工作的 WAF 探測在整個審查過程中都保持連結。",
            image: {
              title: "關聯圖",
              alt: "產生規則的關聯圖，將 SQL injection WAF 探測連結至程式碼庫中的相關原始碼檔案",
            },
          },
        ],
        ctaLabel: "探索 Agentic Code Analysis",
      },
      crawlerProtection: {
        eyebrow: "爬蟲與機器人偵測",
        title: "阻擋 AI 爬蟲擷取您的內容",
        description:
          "阻止 GPTBot、ClaudeBot 及其他 AI 訓練爬蟲擷取您的網頁，同時仍允許您信任的搜尋引擎與監控機器人。Agentic WAF 在邊緣辨識自動化流量，讓內容始終屬於您。",
        bullets: [
          "封鎖已知的 AI 擷取 user-agent 與可疑的爬取模式",
          "以精細規則允許合法的搜尋與運作時間監控機器人",
          "將遭封鎖的爬蟲流量與其他 WAF 事件一併記錄",
        ],
        allowed: [null, null, "運作時間監控"],
      },
      threatsEyebrow: "執行階段涵蓋範圍",
      threatsTitle: "自動阻擋 OWASP 類型攻擊",
      threats: [
        {
          title: "注入與濫用",
          description: "在 SQL injection、XSS 與指令類酬載觸及您的應用程式與 API 之前加以阻擋。",
        },
        {
          title: "DoS 與速率限制",
          description: "以可設定的限制，保護端點免受洪泛、暴力破解與濫用流量模式的攻擊。",
        },
        {
          title: "機器人與爬蟲",
          description: "透過機器人管理控制，區分惡意自動化流量與合法爬蟲。",
        },
        {
          title: "存取控制",
          description: "透過進階存取政策，依 IP、路徑、地理位置、user-agent 與目錄封鎖或允許。",
        },
        {
          title: "Virtual Patching",
          description: "在工程團隊推出程式碼修補前，先於邊緣緩解零時差風險。",
        },
        {
          title: "網域與 SSL 維運",
          description: "從同一個 WAF 主控台管理多個網域、憑證與 SSL 更新。",
        },
      ],
      suiteTitle: "WAF 是互聯架構中的一個代理程式",
      suiteDescription:
        "Agentic WAF 與 Agentic Code Analysis、DAST、API Security 和 Cloud Security 共享即時攻擊訊號。Axiler Resolve 排序真正重要的項目。您的團隊只需核准一次，即可帶著完整情境進行修補。",
    },

    "agentic-code-analysis": {
      heroEyebrow: "左移資安 · 代理式模組",
      heroHighlight: "從掃描到合併修補",
      heroDescription:
        "掃描儲存庫中的程式碼缺陷、外洩的機敏資訊、相依套件 CVE 與 IaC 錯誤設定。審查 AI 建議的修補、一鍵建立 PR，並自動與 WAF、DAST 和 Resolve 共享可達路徑。",
      heroImageAlt:
        "Agentic Code Analysis 程式碼審查畫面，顯示 open redirect 發現的 CWE 對應、有漏洞與已修補程式碼的比對，以及 Create PR 動作",
      heroNote: "SAST · SCA · IaC · APK · 容器映像掃描",
      featuresIntroTitle: "將可達路徑共享至下游的左移資安",
      ctaSubtext:
        "在針對您儲存庫量身打造的展示中，了解 SAST、SCA、IaC、APK 與容器映像掃描。",
      pills: [
        { label: "SAST" },
        { label: "SCA" },
        { label: "IaC" },
        { label: "APK" },
        { label: "容器映像掃描" },
      ],
      stats: [
        { label: "從程式碼審查推出修補" },
        { value: "CWE 對應", label: "符合合規需求的發現情境" },
        { value: "機敏資訊", label: "偵測並撤銷外洩權杖" },
        { value: "代理程式同步", label: "可達路徑共享至下游" },
      ],
      features: [
        {
          eyebrow: "SAST",
          title: "以 CWE 情境審查發現，再以 PR 推出修補",
          description:
            "每項發現都會列出嚴重性、CWE 與 OWASP 對應、信心度、影響與可能性。並排比對有漏洞的程式碼與 AI 建議的修補，接著無須離開 SAST 主控台即可建立 pull request。",
          bullets: [
            "每項發現皆附 CWE、OWASP 與風險指標",
            "在同一面板比對有漏洞與建議的程式碼",
            "在同一審查流程中建立 PR",
          ],
          imageAlt:
            "程式碼審查發現細節，包含 CWE-601 open redirect、風險指標，以及附有目前與建議程式碼的 Create PR 按鈕",
        },
        {
          eyebrow: "SCA",
          title: "在整個相依套件樹中優先排序 CVE",
          description:
            "掃描摘要一眼呈現重大、高、中、低風險的發現。依套件、CVE 或嚴重性篩選，再深入檢視每個有漏洞相依套件的已安裝與已修補版本。",
          bullets: [
            "含嚴重性細分的掃描摘要",
            "依套件、CVE、標題或檔案搜尋",
            "每一列皆顯示已安裝與已修補版本",
          ],
          imageAlt:
            "套件漏洞掃描摘要，共 76 項發現，並列出 bson、fsevents、minimist 等相依套件的 CVE 表格",
        },
        {
          eyebrow: "SBOM",
          title: "以互動式相依關係圖描繪您的供應鏈",
          description:
            "為每次掃描產生軟體物料清單。探索元件、授權與漏洞，再切換至力導向圖，查看哪些套件位於相依套件樹中的高風險路徑上。",
          bullets: [
            "每次掃描編錄 420 個以上元件",
            "依嚴重性以顏色區分節點",
            "拖曳、縮放並點選以查看元件細節",
          ],
          imageAlt:
            "SBOM 相依關係力導向圖，顯示 420 個元件、1,069 條連線，並依嚴重性標示有漏洞的節點",
        },
        {
          eyebrow: "Compliance mapper",
          title: "將 AppSec 掃描結果對應至稽核人員要求的框架",
          description:
            "Compliance Mapper 依 CIS、ISO 27001、OWASP Top 10、PCI DSS 與 SOC 2 控制項彙整您的 SAST 發現。在稽核季來臨前，掌握通過率、未通過的控制項，以及哪些修補最能帶來改善。",
          bullets: [
            "CIS v8、ISO 27001、OWASP、PCI DSS v4 與 SOC 2 檢視",
            "各框架的通過、未通過與總數",
            "未通過次數最多的控制項連回掃描發現",
          ],
          imageAlt:
            "Compliance Mapper 儀表板，顯示 CIS v8、ISO 27001、OWASP Top 10、PCI DSS v4 與 SOC 2 的通過率，以及未通過次數最多的控制項",
        },
      ],
      highlightSection: {
        eyebrow: "機敏資訊偵測",
        title: "撤銷外洩權杖，無須再串接其他工具",
        description:
          "當 Axiler 在您的儲存庫中發現外洩的憑證時，您可以直接從 Secrets 工作流程撤銷仍有效的權杖。不需整合 AWS 主控台、不需 vault 連接器，也不需額外設定。",
        badge: "無須整合",
        bullets: [
          "偵測私密金鑰、雲端憑證、資料庫 URI 與 API 權杖",
          "直接在平台上撤銷遭入侵的權杖，不必另用工具",
          "依偵測器類型、嚴重性與驗證狀態篩選",
        ],
        imageAlt:
          "機敏資訊發現表格，顯示 PrivateKey、MongoDB、AWS 與 URI 偵測器，嚴重性為重大且狀態為未驗證",
        tags: [{ label: "內建偵測器" }],
      },
      sastCorrelation: {
        eyebrow: "SAST + WAF 關聯",
        title: "將即時探測轉化為程式碼層級的調查",
        description:
          "將 Agentic Code Analysis 與 Agentic WAF 連接後，執行階段的攻擊就會成為已排序的程式碼審查。將探測追溯至關鍵檔案、審查 AI 產生的修補並開啟 PR，同時由虛擬修補持續保護正式環境。",
        requirement: "僅在 Agentic WAF 已連接至您的 SAST 工作區時提供。",
        wafEnd: {
          title: "執行階段修補",
          description:
            "在工程團隊審查修補期間，虛擬修補與產生的 WAF 規則會保護有漏洞的路由。從探測確認的那一刻起，流量便在邊緣遭到封鎖。",
        },
        sastEnd: {
          title: "程式碼修補",
          description:
            "Agentic Code Analysis 將攻擊參數對應至相關原始碼檔案，呈現有漏洞與已修補的程式碼，並讓您在同一個關聯工作流程中建立 PR。",
        },
        steps: [
          {
            title: "將探測對應至原始碼檔案",
            description:
              "針對正式路由的 SQL injection 攻擊會在您的儲存庫中被追蹤。關聯圖標示出 Agentic Code Analysis 應優先審查的 services、DAO 與公用程式。",
            image: {
              title: "關聯圖",
              alt: "產生規則的關聯圖，將 SQL injection WAF 探測連結至程式碼庫中的相關原始碼檔案",
            },
          },
          {
            title: "審查修補並部署至程式碼",
            description:
              "並排比對有漏洞與已修補的程式碼、驗證業務影響，接著建立 pull request。觸發這項工作的 WAF 探測在整個審查過程中都保持連結。",
            image: {
              title: "程式碼分析",
              alt: "程式碼分析結果，顯示有漏洞與已修補的 SQL injection 程式碼，以及 Create PR 動作",
            },
          },
        ],
        ctaLabel: "探索 Agentic WAF",
      },
      threatsEyebrow: "左移涵蓋範圍",
      threatsTitle: "掃描程式碼、相依套件、基礎架構、應用套件與映像",
      threats: [
        { title: "SAST", description: "在合併前審查原始碼發現。" },
        { title: "SCA", description: "檢查有漏洞的套件與相依項目。" },
        { title: "IaC", description: "掃描基礎設施即程式碼中的錯誤設定。" },
        { title: "APK", description: "掃描 Android 應用套件。" },
        { title: "容器映像掃描", description: "掃描容器映像中的已知風險。" },
      ],
      suiteTitle: "程式碼分析是互聯架構中的一個代理程式",
      suiteDescription:
        "Agentic Code Analysis 與 Agentic WAF、DAST、API Security 和 Cloud Security 共享可達路徑。Axiler Resolve 排序真正重要的項目。您的團隊只需核准一次，即可帶著完整情境進行修補。",
    },

    "agentic-dast": {
      heroEyebrow: "動態測試 · 代理式模組",
      heroHighlight: "在預備環境證明可利用性",
      heroDescription:
        "以即時掃描探測執行中的應用程式、依 CVSS 分級處理每項發現、匯出符合稽核需求的報告，並向 AXION 助理詢問修補建議。重新測試循環讓 SAST、WAF 與 Resolve 在每次修補後保持一致。",
      heroImageAlt:
        "Agentic DAST 問題儀表板，顯示 33 個漏洞，並依重大、高、中、低與資訊等嚴重性細分各目標與端點",
      heroNote: "最高 95% 漏洞涵蓋率 · 94% 驗證成功率 · AXION 助理",
      featuresIntroTitle: "將漏洞利用證據共享至下游的動態測試",
      ctaSubtext:
        "在針對您預備環境量身打造的展示中，親眼看看即時問題分級處理、可匯出的漏洞報告，以及 AI 引導的滲透測試工作流程。",
      pills: [
        { label: "依 CVSS 排序問題" },
        { label: "可匯出報告" },
        { label: "AXION AI 助理" },
        { label: "代理程式重新測試同步" },
      ],
      stats: [
        { value: "最高 95%", label: "應用程式與作業系統漏洞涵蓋率" },
        { label: "驗證成功率" },
      ],
      features: [
        {
          eyebrow: "問題",
          title: "跨掃描與目標，分級處理每一個漏洞",
          description:
            "Issues 畫面彙整每台主機與每次掃描工作階段的發現。依 CVSS 排序、依嚴重性篩選，並從佇列直接跳至端點、方法與目標情境，不會失去脈絡。",
          bullets: [
            "涵蓋重大、高、中、低與資訊的嚴重性摘要",
            "依 CVSS 排序，優先處理最重要的項目",
            "每一列皆顯示問題 ID、目標、方法與端點",
          ],
          imageAlt:
            "DAST 問題清單，共 33 個漏洞，包括 acme.com 與 axiler.com 目標上的不安全檔案上傳、SQL injection 與 blind SQLi",
        },
        {
          eyebrow: "漏洞報告",
          title: "附概念驗證、可匯出的稽核就緒報告",
          description:
            "點開任一項發現即可掌握完整來龍去脈：說明、業務影響、技術分析與逐步概念驗證。CVSS 向量、信心度與掃描中繼資料都會一併保留，供審查人員與稽核人員參考。",
          bullets: [
            "每份報告皆附信心度、CVSS 分數與向量",
            "影響、技術分析與可重現的 PoC 步驟",
            "匯出 PDF，供利害關係人與合規流程使用",
          ],
          imageAlt:
            "DAST 漏洞報告，針對不安全檔案上傳導致的 RCE，CVSS 9.8，附技術分析與概念驗證步驟",
        },
        {
          eyebrow: "AXION 助理",
          title: "向 AI 滲透測試助理詢問掃描、主機與修補",
          description:
            "DAST AI Assistant 以自然語言回答關於最新掃描結果、哪些主機有最多重大發現，以及如何修補特定漏洞報告的問題。",
          bullets: [
            "摘要掃描結果與重大主機曝險",
            "依情境解說漏洞報告",
            "滲透測試工作流程的對話紀錄",
          ],
          imageAlt:
            "DAST AI Assistant 對話畫面，提供掃描摘要、重大主機與漏洞解說的建議提示",
        },
      ],
      threatsEyebrow: "動態涵蓋範圍",
      threatsTitle: "測試執行中的應用程式，找出攻擊者真正會利用的缺陷",
      threats: [
        {
          title: "注入攻擊",
          description: "找出 SQL injection、command injection 等類似缺陷，並在預備環境提供漏洞利用證據。",
        },
        {
          title: "存取控制失效",
          description: "在正式路由上揪出 IDOR、權限提升與不安全的直接物件參照。",
        },
        {
          title: "檔案上傳濫用",
          description: "偵測可能導致遠端程式碼執行或植入 web shell 的無限制上傳。",
        },
        {
          title: "身分驗證缺陷",
          description: "在真實端點上找出薄弱的登入流程、工作階段問題與憑證處理錯誤。",
        },
        {
          title: "API 與 Web 涵蓋",
          description: "從單一 DAST 主控台，以受管理的憑證掃描各環境的主機。",
        },
        {
          title: "即時掃描控制",
          description: "即時串流掃描、終止工作階段，並在每次部署後重新測試。",
        },
      ],
      suiteTitle: "DAST 是互聯架構中的一個代理程式",
      suiteDescription:
        "Agentic DAST 與 Agentic Code Analysis、WAF、API Security 和 Cloud Security 共享漏洞利用證據。Axiler Resolve 排序真正重要的項目。您的團隊只需核准一次，即可帶著完整情境進行修補。",
    },

    "api-security": {
      heroEyebrow: "API 曝險 · 代理式模組",
      heroHighlight: "盤點、測試與治理",
      heroDescription:
        "找出影子與殭屍 API，執行從被動探測到 BOLA 的分級資安測試，並在錯誤設定進入正式環境前，與 SAST、DAST 和 WAF 共享曝險情境。",
      heroImageAlt:
        "API Security 探索儀表板，包含已盤點主機的集合、敏感端點、影子 API 與殭屍 API 分頁",
      heroNote: "API 探索 · 分級掃描 · 影子與殭屍 API",
      featuresIntroTitle: "將曝險資訊共享至下游的 API 可視性",
      ctaSubtext: "在針對您 API 攻擊面與工程流程量身打造的展示中，親眼看看 API 探索與自動化資安測試。",
      pills: [{ label: "影子與殭屍 API" }, { label: "分級 API 掃描" }],
      features: [
        {
          eyebrow: "API 探索",
          title: "盤點每個端點，包括影子與殭屍 API",
          description:
            "探索功能依主機將路由分組、分類敏感參數，並找出您早已遺忘卻仍在運作的 API。在集合、敏感、影子與殭屍檢視之間切換，無須匯出成試算表。",
          bullets: [
            "依主機分組的集合，附風險分數與流量",
            "影子 API：未記錄或非預期的路由",
            "殭屍 API：已淘汰但仍有呼叫的端點",
          ],
          imageAlt: "API 探索畫面，包含集合、敏感、影子 API 與殭屍 API 分頁，以及主機清冊表格",
        },
        {
          eyebrow: "資安測試",
          title: "執行從被動探測到 BOLA 的分級 API 掃描",
          description:
            "Security Testing 執行一系列檢查，涵蓋 Tier 0 被動探測、Tier 1 需驗證的路由，以及 Tier 2 BOLA 與 mass-assignment 測試。檢視各目標的執行紀錄、即時結果與問題數量。",
          bullets: [
            "Tier 0 被動探測標頭、方法與路徑",
            "Tier 1 透過登入流程以驗證權杖測試",
            "Tier 2 以雙重身分進行 BOLA 與 mass-assignment 測試",
          ],
          imageAlt: "API 資安測試儀表板，包含 Tier 0、Tier 1 與 Tier 2 BOLA 掃描層級、執行紀錄與即時結果",
        },
      ],
      threatsEyebrow: "API 涵蓋範圍",
      threatsTitle: "在曝險擴散之前保護 API",
      threats: [
        {
          title: "影子 API",
          description: "搶在攻擊者之前找出未記錄的路由。",
        },
        {
          title: "物件存取控制失效",
          description: "以不同的使用者身分執行 BOLA 與 mass-assignment 測試。",
        },
        {
          title: "敏感資料曝險",
          description: "標示出帶有憑證或個人資料（PII）的端點與參數。",
        },
        {
          title: "驗證與分級測試",
          description: "從被動探測逐步推進到需驗證的 API 濫用情境。",
        },
      ],
      suiteTitle: "API Security 是互聯架構中的一個代理程式",
      suiteDescription:
        "API Security 與 Agentic Code Analysis、WAF、DAST 和 Cloud Security 共享曝險情境。Axiler Resolve 排序真正重要的項目。您的團隊只需核准一次，即可帶著完整情境進行修補。",
    },

    "agentic-cloud-security": {
      heroEyebrow: "雲端態勢 · 代理式模組",
      heroHighlight: "共享情境的 CSPM",
      heroDescription:
        "掃描 AWS、Azure 與 GCP 中的 IAM 錯誤設定、公開儲存體與網路曝險。雲端發現會與 SAST、WAF、DAST 和 Resolve 共享情境，讓公開的 bucket 與程式碼缺陷或即時探測獲得同等的優先排序。",
      heroNote: "多雲 CSPM · IAM 審查 · 公開曝險 · Resolve 權重",
      featuresIntroTitle: "將曝險情境共享至下游的雲端態勢",
      ctaSubtext:
        "在針對您雲端環境量身打造的展示中，親眼看看多雲態勢評分、IAM 審查佇列與 Resolve 資產權重確認。",
      pills: [
        null,
        { label: "IAM 錯誤設定" },
        { label: "公開曝險" },
        { label: "確認資產權重" },
      ],
      stats: [
        { value: "多雲", label: "AWS、Azure 與 GCP 態勢" },
        { label: "跨帳戶政策檢查" },
        { label: "偵測權限過大的角色" },
        { value: "代理程式同步", label: "共享曝險情境" },
      ],
      features: [
        {
          eyebrow: "態勢儀表板",
          title: "在單一畫面為每個雲端帳戶的態勢評分",
          description:
            "態勢儀表板彙整 AWS、Azure 與 GCP 的通過率、未結發現與供應商層級風險。從摘要分數深入檢視最關鍵的錯誤設定。",
          bullets: [
            "整體通過率與嚴重性細分",
            "各供應商的態勢分數與未結發現",
            "依曝險程度排序的主要錯誤設定",
          ],
        },
        {
          eyebrow: "IAM 審查",
          title: "在權限過大的角色擴大衝擊範圍之前加以攔截",
          description:
            "IAM 審查找出權限過大的角色與使用者、閒置的存取金鑰，以及有風險的跨帳戶信任關係。每項發現都會顯示政策範圍與該身分最近一次的使用時間。",
          bullets: [
            "權限過大的角色與使用者集中在同一佇列",
            "閒置金鑰與有風險的信任關係",
            "每一列皆顯示政策範圍",
          ],
        },
        {
          eyebrow: "公開曝險",
          title: "找出與執行階段訊號連結的對外資產",
          description:
            "公開曝險功能標示出對外開放的儲存體、安全群組與負載平衡器。發現會與 WAF 探測、DAST 命中結果及 Resolve 權重建議相互關聯。",
          bullets: [
            "公開的 bucket、安全群組與邊緣資產",
            "同一資源上關聯的 WAF 與 DAST 訊號",
            "網路政策的偏移偵測",
          ],
        },
        {
          eyebrow: "Resolve 權重",
          title: "在進入佇列前確認建議的資產權重",
          description:
            "Resolve 根據雲端曝險、即時探測與漏洞利用證據建議資產權重。在發現被排入修補順序之前，您的團隊可確認權重是否正確，或自行設定。",
          bullets: [
            "依曝險與執行階段情境建議權重",
            "附上關聯的 WAF、DAST 與 SAST 訊號",
            "業務情境不同時可手動調整",
          ],
        },
      ],
      threatsEyebrow: "雲端涵蓋範圍",
      threatsTitle: "在錯誤設定演變成資安事件之前，鞏固雲端態勢",
      threats: [
        {
          title: "公開儲存體",
          description: "在資料外洩之前，偵測可公開讀取的 bucket 與 blob。",
        },
        {
          title: "IAM 權限過大",
          description: "標示出擁有管理員權限的角色與範圍過寬的政策。",
        },
        {
          title: "網路曝險",
          description: "揪出開放的安全群組與對外服務。",
        },
        {
          title: "多雲偏移",
          description: "追蹤 AWS、Azure 與 GCP 帳戶的態勢變化。",
        },
        {
          title: "合規對應",
          description: "將雲端發現對應至 CIS、SOC 2 與各框架控制項。",
        },
        {
          title: "代理程式關聯",
          description: "與 WAF、SAST、DAST 和 Resolve 代理程式共享雲端曝險。",
        },
      ],
      suiteTitle: "Cloud Security 是互聯架構中的一個代理程式",
      suiteDescription:
        "Agentic Cloud Security 與 Agentic Code Analysis、WAF、DAST 和 API Security 共享曝險情境。Axiler Resolve 排序真正重要的項目。您的團隊只需核准一次，即可帶著完整情境進行修補。",
    },
  },

  flows: {
    "agentic-waf": {
      hero: {
        nodes: [{ label: "流量" }, null, { label: "應用程式" }, { label: "已封鎖" }, { label: "共享情境" }],
      },
      features: {
        "log-report": {
          nodes: [
            { label: "即時請求" },
            { label: "日誌報表" },
            { label: "請求細節" },
            { label: "攻擊類型" },
            { label: "國家" },
          ],
        },
        investigations: {
          nodes: [
            { label: "警示" },
            { label: "分級處理佇列" },
            { label: "指派負責人" },
            null,
            { label: "威脅情資" },
            { label: "報告" },
          ],
        },
        "ai-rule-generator": {
          nodes: [
            { label: "提示" },
            { label: "AI 規則" },
            { label: "審查" },
            { label: "部署" },
            { label: "範圍" },
            { label: "流量預覽" },
          ],
        },
        "virtual-patching": {
          nodes: [
            { label: "漏洞利用" },
            { label: "虛擬修補" },
            { label: "邊緣封鎖" },
            { label: "程式碼修補 PR" },
            { label: "修補退場" },
          ],
        },
        "agentic-context": {
          nodes: [{ label: "即時探測" }, null, null, null, null],
        },
      },
    },
    "agentic-code-analysis": {
      hero: {
        nodes: [
          { label: "程式碼" },
          { label: "掃描" },
          { label: "審查修補" },
          null,
          { label: "可達路徑" },
          null,
        ],
      },
      features: {
        "sast": {
          nodes: [
            { label: "發現" },
            { label: "CWE 對應" },
            { label: "建議修補" },
            null,
            { label: "風險指標" },
            null,
          ],
        },
        "sca": {
          nodes: [
            { label: "清單檔" },
            { label: "CVE 掃描" },
            { label: "嚴重性" },
            { label: "已修補版本" },
            { label: "升級 PR" },
          ],
        },
        "sbom-graph": {
          nodes: [
            { label: "儲存庫" },
            null,
            { label: "元件" },
            { label: "授權" },
            { label: "高風險路徑" },
          ],
        },
        "compliance-mapper": {
          nodes: [
            { label: "掃描發現" },
            { label: "合規對應" },
            { label: "框架" },
            { label: "未通過控制項" },
            { label: "稽核報告" },
          ],
        },
      },
    },
    "agentic-dast": {
      hero: {
        nodes: [
          { label: "應用程式 + OS" },
          { label: "DAST 掃描" },
          { label: "漏洞利用證據" },
          { label: "AXION（選用）" },
          { label: "修補與重測" },
        ],
      },
      features: {
        issues: {
          nodes: [
            { label: "目標" },
            { label: "問題" },
            { label: "嚴重性" },
            { label: "證據" },
            { label: "負責人" },
          ],
        },
        "vulnerability-reports": {
          nodes: [
            { label: "掃描" },
            { label: "報告" },
            { label: "摘要" },
            { label: "匯出" },
            { label: "修補" },
            { label: "重新測試" },
          ],
        },
        "ai-assistant": {
          nodes: [
            { label: "提問" },
            null,
            { label: "解說發現" },
            { label: "修補建議" },
            { label: "重新測試" },
          ],
        },
      },
    },
    "api-security": {
      hero: {
        nodes: [
          { label: "即時流量" },
          { label: "探索" },
          { label: "影子 API" },
          { label: "API 清冊" },
          { label: "分級測試" },
          { label: "發現" },
        ],
        lanes: ["API 探索", "API 測試"],
      },
      features: {
        "api-discovery": {
          nodes: [
            { label: "即時流量" },
            { label: "探索" },
            { label: "清冊" },
            { label: "影子 API" },
            { label: "殭屍 API" },
          ],
        },
        "security-testing": {
          nodes: [
            { label: "端點" },
            null,
            { label: "Tier 1 驗證" },
            null,
            { label: "執行紀錄" },
            { label: "發現" },
          ],
        },
      },
    },
    "agentic-cloud-security": {
      hero: {
        nodes: [
          null,
          { label: "CSPM 掃描" },
          { label: "發現" },
          { label: "曝險權重" },
          null,
        ],
      },
      features: {
        "posture-dashboard": {
          nodes: [
            { label: "雲端帳戶" },
            { label: "態勢分數" },
            { label: "各供應商" },
            { label: "嚴重性" },
            { label: "主要錯誤設定" },
          ],
        },
        "iam-review": {
          nodes: [
            { label: "身分" },
            { label: "IAM 審查" },
            { label: "權限過大" },
            { label: "最小權限" },
            { label: "閒置金鑰" },
            { label: "輪替" },
          ],
        },
        "public-exposure": {
          nodes: [
            { label: "網際網路" },
            { label: "曝險掃描" },
            { label: "公開 bucket" },
            { label: "開放連接埠" },
            { label: "WAF · DAST 訊號" },
          ],
        },
        "resolve-weight": {
          nodes: [
            { label: "曝險" },
            { label: "建議權重" },
            { label: "訊號" },
            { label: "團隊確認" },
            { label: "排序佇列" },
          ],
        },
      },
    },
  },
};
