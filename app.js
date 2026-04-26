const STORAGE_KEY = "aola-strategy-web-data-v2-public";

const seedData = {
  projects: [
    {
      id: "demo-food",
      name: "示例餐饮订阅项目",
      type: "餐饮连锁 / 区域形象店",
      stage: "定位验证期",
      owner: "女性IP + 男性IP",
      goal: "C端私域 30% / 加盟咨询 70%",
      product: "订阅套餐、会员制早餐服务",
      audience: "家庭早餐用户；想看小店生意机会的潜在投资者",
      voice: "女性IP讲体面生活和家庭场景；男性IP讲真实经营、产品迭代和系统判断。",
      caution: "不拆单价；不承诺回本；加盟表达保持软连接，优先说来店里看看、坐坐、聊聊。",
      kpis: [
        ["本周候选", "15"],
        ["本周必做", "5"],
        ["已通过稿", "3"],
        ["风险项", "软招商"]
      ],
      learnings: [
        {
          title: "一号双IP",
          body: "女性IP负责生活方式和信任，男性IP负责经营判断和系统感，两个IP不要重复讲同一个卖点。"
        },
        {
          title: "产品表达",
          body: "不要只讲好看，要落到稳定、入口、复购、用户愿意继续订。"
        },
        {
          title: "情景还原",
          body: "男IP适合用真实场景、物证和现场动作讲经营判断，结尾落到系统怎么改。"
        }
      ],
      topics: [
        {
          id: "df1",
          title: "我为什么想做一家早餐店？因为我觉得漂亮饭不该只属于年轻人",
          category: "人设幕后",
          source: "产品反推",
          destination: "本周必做",
          score: 86,
          status: "green",
          reason: "适合女性IP第一印象，把审美消费带入家庭早餐场景。",
          script: "我以前一直觉得，漂亮饭好像是属于年轻人的。后来我发现，最需要被照顾的可能不是中午那一顿，而是每天早上的那一顿。很多家长早上赶着做饭、收拾、送孩子，早餐这件事很小，但每天都发生。所以我做这家店，不是想再开一家普通早餐店。我想做的是，让一个家庭的早晨不用那么狼狈。提前订好一周或者一个月，每天早上有一份新鲜现做、干净好看的早餐，准时放在门口。孩子吃得好一点，家长也不用一睁眼就开始打仗。漂亮饭不应该只出现在商场和写字楼，它也可以出现在一个孩子上学前的餐桌上。"
        },
        {
          id: "df2",
          title: "订阅制早餐卖的不是一顿饭，是一周早晨的确定性",
          category: "方法论",
          source: "产品反推",
          destination: "本周必做",
          score: 88,
          status: "green",
          reason: "品类教育强，能同时服务C端理解和加盟端模型判断。"
        },
        {
          id: "df3",
          title: "有个家长说孩子没吃完，我反而松了一口气",
          category: "案例证明",
          source: "用户反馈",
          destination: "本周必做",
          score: 87,
          status: "green",
          reason: "用客诉讲产品迭代，不是普通售后，适合建立经营系统信任。"
        },
        {
          id: "df4",
          title: "一个早餐小店，为什么不应该只靠路过的人买单",
          category: "方法论",
          source: "竞品拆解",
          destination: "下周备选",
          score: 84,
          status: "green",
          reason: "偏加盟模型教育，适合男IP讲。"
        }
      ]
    },
    {
      id: "demo-opc",
      name: "示例OPC商业咨询项目",
      type: "OPC知识付费 / 商业咨询",
      stage: "定位验证期",
      owner: "商业冷酷派 / 实战操盘手",
      goal: "商业咨询前端入口，转化系统搭建服务",
      product: "认知重启、业务定位、盈利闭环设计、线下交付包",
      audience: "个体户、主理人、自由职业者、博主等微型盈利商业体",
      voice: "锋利、清醒、直指痛点；少抽象词，多用收钱、客户、交付、成本、利润。",
      caution: "不教灰产；不鼓励裸辞；不承诺变现；不卖愿景，只卖止痛药。",
      kpis: [
        ["本周候选", "3"],
        ["已通过稿", "1"],
        ["待打磨", "2"],
        ["核心入口", "商业咨询"]
      ],
      learnings: [
        {
          title: "语言风格",
          body: "强钩子可以保留，但不要为了骂人而骂人。每一刀都要割到收钱、交付、客户上。"
        },
        {
          title: "少用AI味词",
          body: "避免过度抽象表达，多用一单赚多少钱、卖给谁、怎么交付。"
        },
        {
          title: "弱收束",
          body: "一个人创业可以，但别一个人瞎撞。"
        }
      ],
      topics: [
        {
          id: "do1",
          title: "OPC创业没你想得那么简单：有人连AI账号都注册不明白，有人连利润都算不明白",
          category: "痛点诊断",
          source: "人工选题",
          destination: "本周必做",
          score: 86,
          status: "green",
          reason: "双人群反差成立，能承接团队帮客户理清业务、产品、成交路径和工具系统。",
          script: "想做 OPC 的人，我先泼一盆冷水：年纪大的，可能连 AI 账号都注册不明白；年轻的，可能连一单赚多少钱都算不清楚。现在很多人一听 OPC，就兴奋。一个人创业，用 AI 放大自己，听起来是不是很爽？但我劝你先冷静一点。这件事没你想得那么简单。年纪大一点的人想转型，第一步就可能卡住。大模型账号不会注册，VPN 不会用，工具怎么连起来不知道，连最基础的入口都打不开。但年轻人也别笑。很多人一毕业就说自己要做 OPC，问他三个问题，马上露馅。你卖什么？卖给谁？一单到底赚多少钱？答不上来，就别急着创业。一个人创业可以，但别一个人瞎撞。"
        },
        {
          id: "do2",
          title: "OPC创业者最怕成为写武功秘籍的人，千万别成为毫无实战经验的理论派",
          category: "反常识观点",
          source: "人工选题",
          destination: "本周必做",
          score: 89,
          status: "green",
          reason: "可用“我们”视角增强自省感，核心落在订单验证。"
        },
        {
          id: "do3",
          title: "OPC创业一定要有攻击性，商业是战场",
          category: "反常识观点",
          source: "人工选题",
          destination: "下周备选",
          score: 84,
          status: "amber",
          reason: "必须解释攻击性不是攻击人，而是攻击一个明确市场痛点。"
        }
      ]
    }
  ],
  qaChecks: [
    "来源于已通过选题",
    "口播 430-500 字，最高不超过 600 字",
    "没有硬套固定模板",
    "符合客户语言风格",
    "弱 CTA，不强引流",
    "无收益/变现/回本承诺",
    "标题、封面和内容一致",
    "已标记风险提醒",
    "可提交资深审核"
  ],
  reasons: [
    "选题问题",
    "开头/标题问题",
    "表达问题",
    "结构问题",
    "素材/制作问题",
    "平台适配问题",
    "转化承接问题",
    "外部因素"
  ]
};

let data = loadData();
let currentProjectId = data.projects[0].id;
let currentView = "overview";
let selectedTopicId = data.projects[0].topics[0].id;

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function loadData() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return structuredClone(seedData);
  try {
    return JSON.parse(stored);
  } catch {
    return structuredClone(seedData);
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data, null, 2));
}

function project() {
  return data.projects.find((item) => item.id === currentProjectId) || data.projects[0];
}

function selectedTopic() {
  const p = project();
  return p.topics.find((topic) => topic.id === selectedTopicId) || p.topics[0];
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
}

function copyText(text) {
  navigator.clipboard.writeText(text).then(() => showToast("已复制"));
}

function init() {
  renderProjectSelect();
  bindNavigation();
  bindActions();
  renderAll();
}

function renderProjectSelect() {
  const select = $("#projectSelect");
  select.innerHTML = data.projects
    .map((item) => `<option value="${item.id}">${item.name}</option>`)
    .join("");
  select.value = currentProjectId;
  select.addEventListener("change", (event) => {
    currentProjectId = event.target.value;
    selectedTopicId = project().topics[0]?.id;
    renderAll();
  });
}

function bindNavigation() {
  $$(".nav-item").forEach((button) => {
    button.addEventListener("click", () => {
      currentView = button.dataset.view;
      $$(".nav-item").forEach((item) => item.classList.toggle("active", item === button));
      $$(".view").forEach((view) => view.classList.toggle("active", view.id === currentView));
      renderAll();
    });
  });

  $("#topicFilter").addEventListener("click", (event) => {
    if (!event.target.matches("button")) return;
    $$("#topicFilter button").forEach((button) =>
      button.classList.toggle("active", button === event.target)
    );
    renderTopics(event.target.dataset.filter);
  });
}

function bindActions() {
  $("#copyPacketBtn").addEventListener("click", () => copyText(buildDailyPacket()));
  $("#copyWeeklyPromptBtn").addEventListener("click", () => copyText(buildWeeklyPrompt()));
  $("#exportBtn").addEventListener("click", () => copyText(JSON.stringify(data, null, 2)));
  $("#downloadBtn").addEventListener("click", downloadJson);
  $("#resetBtn").addEventListener("click", () => {
    data = structuredClone(seedData);
    saveData();
    currentProjectId = data.projects[0].id;
    selectedTopicId = data.projects[0].topics[0].id;
    renderProjectSelect();
    renderAll();
    showToast("已恢复示例数据");
  });
  $("#importBtn").addEventListener("click", () => {
    try {
      data = JSON.parse($("#importBox").value);
      saveData();
      currentProjectId = data.projects[0].id;
      selectedTopicId = data.projects[0].topics[0].id;
      renderProjectSelect();
      renderAll();
      showToast("导入成功");
    } catch {
      showToast("JSON 格式不对");
    }
  });
  $("#addLearningBtn").addEventListener("click", addLearning);
  $("#generateDraftBtn").addEventListener("click", generateDraft);
  $("#copyScriptBtn").addEventListener("click", () => copyText($("#draftOutput").value));
  $("#copyQaBtn").addEventListener("click", () => copyText(buildQaResult()));
  $$("[data-weekly-status]").forEach((button) => {
    button.addEventListener("click", () => {
      project().weeklyStatus = button.dataset.weeklyStatus;
      saveData();
      renderWeekly();
      showToast(`已标记：${button.dataset.weeklyStatus}`);
    });
  });
}

function renderAll() {
  const p = project();
  $("#projectTitle").textContent = p.name;
  $("#projectType").textContent = p.type;
  $("#stagePill").textContent = p.stage;
  renderKpis();
  renderProfile();
  renderLearnings();
  renderTopics("all");
  renderWeekly();
  renderTopicSelect();
  renderScoreForm();
  renderQa();
  renderReview();
  $("#dailyPacket").value = buildDailyPacket();
}

function renderWeekly() {
  const p = project();
  const status = p.weeklyStatus || "待生成";
  const statusPill = $("#weeklyStatusPill");
  statusPill.textContent = status;
  statusPill.className =
    status === "已生成文案"
      ? "status-pill"
      : status === "已确认"
        ? "status-pill amber"
        : "status-pill red";

  $("#weeklyProjectList").innerHTML = data.projects
    .map((item) => {
      const projectStatus = item.weeklyStatus || "待生成";
      const tone =
        projectStatus === "已生成文案" ? "" : projectStatus === "已确认" ? "amber" : "red";
      return `<article class="weekly-project">
        <div class="weekly-project-head">
          <div>
            <h4>${item.name}</h4>
            <p>${item.type} · ${item.stage}</p>
          </div>
          <span class="status-pill ${tone}">${projectStatus}</span>
        </div>
        <p><strong>本周目标：</strong>${item.goal}</p>
        <p><strong>写作提醒：</strong>${item.voice}</p>
      </article>`;
    })
    .join("");

  $("#weeklyPromptOutput").value = buildWeeklyPrompt();
}

function renderKpis() {
  $("#kpiGrid").innerHTML = project()
    .kpis.map(([label, value]) => `<div class="kpi"><span>${label}</span><strong>${value}</strong></div>`)
    .join("");
}

function renderProfile() {
  const p = project();
  const rows = [
    ["IP定位", p.owner],
    ["转化目标", p.goal],
    ["主推产品", p.product],
    ["目标人群", p.audience],
    ["表达规则", p.voice],
    ["风险禁区", p.caution]
  ];
  $("#profileTable").innerHTML = rows
    .map(([key, value]) => `<div class="info-row"><span>${key}</span><strong>${value}</strong></div>`)
    .join("");
}

function renderLearnings() {
  $("#learningList").innerHTML = project()
    .learnings.map(
      (item) => `<div class="learning-item"><strong>${item.title}</strong><p>${item.body}</p></div>`
    )
    .join("");
}

function renderTopics(filter = "all") {
  const p = project();
  const topics = filter === "all" ? p.topics : p.topics.filter((topic) => topic.destination === filter);
  $("#topicList").innerHTML = topics
    .map((topic) => {
      const statusClass = topic.status === "green" ? "" : topic.status === "amber" ? "amber" : "red";
      return `<article class="topic-card ${topic.id === selectedTopicId ? "active" : ""}" data-topic="${topic.id}">
        <div class="topic-title-row">
          <h4>${topic.title}</h4>
          <span class="score-badge ${statusClass}">${topic.score}</span>
        </div>
        <div class="topic-meta">
          <span class="tag">${topic.category}</span>
          <span class="tag amber">${topic.destination}</span>
          <span class="tag">${topic.source}</span>
        </div>
        <p>${topic.reason}</p>
      </article>`;
    })
    .join("");

  $$(".topic-card").forEach((card) => {
    card.addEventListener("click", () => {
      selectedTopicId = card.dataset.topic;
      renderTopics($$("#topicFilter button").find((button) => button.classList.contains("active")).dataset.filter);
      renderTopicSelect();
      renderScoreForm();
    });
  });
}

function renderTopicSelect() {
  const select = $("#topicSelect");
  select.innerHTML = project()
    .topics.map((topic) => `<option value="${topic.id}">${topic.title}</option>`)
    .join("");
  select.value = selectedTopicId;
  select.onchange = (event) => {
    selectedTopicId = event.target.value;
    renderTopics($$("#topicFilter button").find((button) => button.classList.contains("active")).dataset.filter);
  };
}

function renderScoreForm() {
  const topic = selectedTopic();
  const values = inferScores(topic.score);
  const fields = [
    ["traffic", "流量潜力", 15, values[0]],
    ["conversion", "转化价值", 20, values[1]],
    ["fit", "客户适配", 25, values[2]],
    ["stage", "阶段匹配", 20, values[3]],
    ["risk", "风险控制", 20, values[4]]
  ];
  $("#scoreForm").innerHTML = fields
    .map(
      ([id, label, max, value]) => `<div class="score-row">
        <label for="${id}">${label}<output id="${id}Out">${value}/${max}</output></label>
        <input type="range" id="${id}" min="0" max="${max}" value="${value}" />
      </div>`
    )
    .join("");
  fields.forEach(([id]) => {
    $(`#${id}`).addEventListener("input", updateScore);
  });
  updateScore();
}

function inferScores(total) {
  const ratios = [0.15, 0.2, 0.25, 0.2, 0.2];
  const max = [15, 20, 25, 20, 20];
  return ratios.map((ratio, index) => Math.min(max[index], Math.round(total * ratio)));
}

function updateScore() {
  const ids = ["traffic", "conversion", "fit", "stage", "risk"];
  const total = ids.reduce((sum, id) => {
    const input = $(`#${id}`);
    const output = $(`#${id}Out`);
    output.textContent = `${input.value}/${input.max}`;
    return sum + Number(input.value);
  }, 0);
  const destination =
    total >= 80 ? "优先排期" : total >= 70 ? "备选修改" : total >= 60 ? "灵感保留" : "淘汰";
  const tone = total >= 80 ? "" : total >= 70 ? "amber" : "red";
  $("#scoreResult").innerHTML = `<span class="status-pill ${tone}">${total} 分 · ${destination}</span>
    <p class="muted">当前选题：${selectedTopic().title}</p>`;
}

function generateDraft() {
  const topic = selectedTopic();
  const type = $("#scriptType").value;
  const p = project();
  let content = "";
  if (type === "talking") {
    content = topic.script || buildTalkingDraft(p, topic);
    $("#draftTitle").textContent = "口播稿";
    $("#draftMeta").textContent = "1:00-1:30";
  } else if (type === "xhs1") {
    content = buildXhsDraft(topic, 1);
    $("#draftTitle").textContent = "小红书图文 1";
    $("#draftMeta").textContent = "搜索收藏";
  } else if (type === "xhs2") {
    content = buildXhsDraft(topic, 2);
    $("#draftTitle").textContent = "小红书图文 2";
    $("#draftMeta").textContent = "共鸣故事";
  } else {
    content = buildRemixDraft(p, topic);
    $("#draftTitle").textContent = "营销混剪 brief";
    $("#draftMeta").textContent = "60-90秒";
  }
  $("#draftOutput").value = content;
  $("#promptBox").textContent = `规则提醒：先判断本条选题要讲清什么，再生成专属结构；弱 CTA 优先；不要承诺收益、回本或变现。`;
}

function buildTalkingDraft(p, topic) {
  return `核心主题：${topic.title}

核心判断：
${topic.reason}

口播稿：
先用一句直接判断开场，把目标用户的真实卡点说破。

然后解释：这不是一个表面问题，而是 ${p.type} 里会影响成交和信任的关键问题。

接着落到具体动作：客户为什么会在这里卡住，我们应该先检查什么，再改什么，最后怎么进入下一步。

收束：
不要急着做更多内容，先把这个问题讲清楚、做扎实。

评论区弱 CTA：
你现在更卡在这个问题的哪一步？`;
}

function buildXhsDraft(topic, variant) {
  const goal = variant === 1 ? "搜索/收藏" : "共鸣/故事";
  const visual = variant === 1 ? "PPT信息图，清晰分点，少装饰" : "手绘笔记或真实素材拼贴";
  return `标题：${topic.title}

封面文案：
${variant === 1 ? "这件事别想简单了" : "很多人卡住，不是因为不努力"}

结构：
1. 先抛出核心判断
2. 拆 3 个具体表现
3. 给出一个可执行检查问题
4. 评论区弱 CTA

分页文案：
第1页：${topic.title}
第2页：为什么这个问题会发生
第3页：大多数人误判在哪里
第4页：真正应该先检查什么
第5页：留一个自查问题

关键词：
${topic.category}、${topic.source}、短视频运营、商业闭环

AI 制图提示词：
${visual}，中文信息图，3-5页，留白充足，重点词加粗，风格克制。`;
}

function buildRemixDraft(p, topic) {
  return `混剪类型：产品/服务介绍型 或 竞品分析型

关联主题：
${topic.title}

核心判断：
${topic.reason}

配音稿方向：
用一个真实案例或画面进入，不要硬广。先讲用户看到的表面问题，再讲背后的商业判断，最后回到 ${p.product}。

画面段落：
1. 问题画面或竞品案例
2. 关键细节放大
3. 客户判断字幕
4. 产品/服务解决哪一段
5. 评论区弱 CTA

素材需求：
客户真实素材、截图打码、门店/工作现场、产品/交付过程。

风险：
网络素材同一画面不超过 2 秒；不贬低竞品；不承诺收益。`;
}

function renderQa() {
  $("#qaChecklist").innerHTML = data.qaChecks
    .map((item, index) => `<label class="check-item">
      <input type="checkbox" data-check="${index}" />
      <span>${item}</span>
    </label>`)
    .join("");
  $$("#qaChecklist input").forEach((input) => input.addEventListener("change", updateQaStatus));
  updateQaStatus();
}

function updateQaStatus() {
  const checks = $$("#qaChecklist input");
  const done = checks.filter((item) => item.checked).length;
  const status = $("#qaStatus");
  if (done === checks.length) {
    status.textContent = "绿色";
    status.className = "status-pill";
  } else if (done >= Math.ceil(checks.length * 0.7)) {
    status.textContent = "黄色";
    status.className = "status-pill amber";
  } else {
    status.textContent = "红色";
    status.className = "status-pill red";
  }
  $("#dailyPacket").value = buildDailyPacket();
}

function buildDailyPacket() {
  const p = project();
  const must = p.topics.filter((topic) => topic.destination === "本周必做");
  const amber = p.topics.filter((topic) => topic.status === "amber");
  return `【${p.name}｜项目日报包】

账号阶段：${p.stage}
今日待审：选题 ${p.topics.length} 条 / 本周必做 ${must.length} 条

绿色内容：
${must.map((topic) => `- ${topic.title}（${topic.score}分）`).join("\n")}

黄色/需裁决：
${amber.length ? amber.map((topic) => `- ${topic.title}：${topic.reason}`).join("\n") : "- 暂无"}

客户级提醒：
${p.caution}

资深需看：
1. 选题是否符合当前阶段矩阵
2. 口播是否符合客户风格
3. 是否有强引流或收益承诺风险

明日动作：
新人按通过主题生成口播/图文，提交前完成红黄绿质检。`;
}

function buildQaResult() {
  const checked = $$("#qaChecklist input")
    .map((input, index) => `${input.checked ? "✓" : "□"} ${data.qaChecks[index]}`)
    .join("\n");
  return `【质检结果｜${project().name}】\n\n${checked}\n\n状态：${$("#qaStatus").textContent}`;
}

function renderReview() {
  $("#reasonTags").innerHTML = data.reasons.map((item) => `<span class="tag">${item}</span>`).join("");
}

function buildWeeklyPrompt() {
  const projectSummaries = data.projects
    .map((item) => {
      const proven = item.topics
        .filter((topic) => topic.destination === "本周必做")
        .slice(0, 3)
        .map((topic) => `- ${topic.title}（${topic.category}，${topic.score}分）`)
        .join("\n");
      const learnings = item.learnings.map((learning) => `- ${learning.title}：${learning.body}`).join("\n");
      return `【客户】${item.name}
行业/类型：${item.type}
当前阶段：${item.stage}
转化目标：${item.goal}
主推产品：${item.product}
目标人群：${item.audience}
表达规则：${item.voice}
禁区提醒：${item.caution}
已验证/重点选题：
${proven || "- 暂无"}
项目学习记录：
${learnings}`;
    })
    .join("\n\n---\n\n");

  return `请使用“奥拉AI短视频策略系统”的规则，为以下客户生成本周选题更新。

任务要求：
1. 每个客户输出 15 个候选核心主题。
2. 分组为：5 个本周必做、5 个下周备选、3 个风险预案、2 个实验主题。
3. 每条主题必须包含：主题、分类、来源、推荐 IP/平台、目标动作、五维评分、总分、推荐理由、风险提醒。
4. 不直接生成完整口播/图文文案，先等我确认选题。
5. 选题必须基于客户已验证风格和项目学习记录，不要回到泛泛行业选题。
6. CTA 默认弱引导，不要强引流，不要承诺收益、回本、变现。

客户资料：

${projectSummaries}

输出格式：
先给每个客户一个“本周策略判断”，再给分组选题表。`;
}

function addLearning() {
  const title = prompt("学习记录标题");
  if (!title) return;
  const body = prompt("记录内容");
  if (!body) return;
  project().learnings.unshift({ title, body });
  saveData();
  renderLearnings();
}

function downloadJson() {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "aola-strategy-data.json";
  a.click();
  URL.revokeObjectURL(url);
}

init();
