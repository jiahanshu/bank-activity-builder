const state = {
  bankName: "工商银行成都分行",
  activityTitle: "首绑储蓄卡立减6元",
  heroSubtitle: "工商银行成都分行专享",
  activityDate: "5月16日-7月31日",
  themeColor: "red",
  visualStyle: "red-left",
  benefits: [
    "首绑储蓄卡立减6元",
    "储蓄卡满1000立减8元",
    "储蓄卡满3000立减20元",
    "储蓄卡满20随机减0.8-8.8元",
  ],
  needFlow: true,
  needRules: true,
  rulesText: `活动时间：5月16日-7月31日 每日09:00:00-23:59:59
活动对象：在京东支付已绑定工商银行成都分行储蓄卡的用户。
活动内容：满足对应门槛并选择该银行卡完成在线支付，即有机会享受优惠。
参与次数：活动期间，同一用户按活动规则享受优惠，名额有限，先到先得。`,
  hasGenerated: false,
};

const visualStyles = [
  {
    id: "red-left",
    name: "左右结构-红色",
    desc: "适合首绑、红包、强促销氛围",
    theme: "red",
    bg: "assets/hero-bg/red-left.jpg",
    logoMode: "dark",
  },
  {
    id: "red-grass",
    name: "草地礼盒-红色",
    desc: "适合轻快福利、春夏活动氛围",
    theme: "red",
    bg: "assets/hero-bg/red-grass.jpg",
    logoMode: "dark",
  },
  {
    id: "red-card-tray",
    name: "卡片礼盒-红色",
    desc: "适合银行卡权益、支付满减氛围",
    theme: "red",
    bg: "assets/hero-bg/red-card-tray.jpg",
    logoMode: "dark",
  },
  {
    id: "blue-left",
    name: "左右结构-蓝色",
    desc: "适合满减、银行权益、清爽氛围",
    theme: "blue",
    bg: "assets/hero-bg/blue-left.jpg",
    logoMode: "dark",
  },
  {
    id: "green-left",
    name: "左右结构-绿色",
    desc: "适合农业银行、轻福利、自然氛围",
    theme: "green",
    bg: "assets/hero-bg/green-left.jpg",
    logoMode: "dark",
  },
];

const bankLogoLibrary = [
  {
    keywords: ["工商银行", "工行", "ICBC"],
    shortName: "ICBC",
    cnName: "中国工商银行",
  },
  {
    keywords: ["中国银行", "中行", "BOC"],
    shortName: "BOC",
    cnName: "中国银行",
  },
  {
    keywords: ["农业银行", "农行", "ABC"],
    shortName: "ABC",
    cnName: "中国农业银行",
  },
  {
    keywords: ["交通银行", "交行", "BOCOM"],
    shortName: "BOCOM",
    cnName: "交通银行",
  },
  {
    keywords: ["邮储银行", "邮储", "中国邮政储蓄银行", "PSBC"],
    shortName: "PSBC",
    cnName: "中国邮政储蓄银行",
  },
  {
    keywords: ["平安银行", "平安", "PINGAN"],
    shortName: "PINGAN",
    cnName: "平安银行",
  },
  {
    keywords: ["招商银行", "招行", "CMB"],
    shortName: "CMB",
    cnName: "招商银行",
  },
  {
    keywords: ["中信银行", "中信", "CITIC"],
    shortName: "CITIC",
    cnName: "中信银行",
  },
  {
    keywords: ["浦发银行", "浦发", "SPDB"],
    shortName: "SPDB",
    cnName: "浦发银行",
  },
  {
    keywords: ["光大银行", "光大", "CEB", "Eank"],
    shortName: "CEB",
    cnName: "中国光大银行",
  },
  {
    keywords: ["华夏银行", "华夏", "HXB"],
    shortName: "HXB",
    cnName: "华夏银行",
  },
  {
    keywords: ["建设银行", "建行", "中国建设银行", "CCB"],
    shortName: "CCB",
    cnName: "中国建设银行",
  },
  {
    keywords: ["广发银行", "广发", "GDB", "CGB"],
    shortName: "CGB",
    cnName: "广发银行",
  },
  {
    keywords: ["兴业银行", "兴业", "CIB"],
    shortName: "CIB",
    cnName: "兴业银行",
  },
  {
    keywords: ["民生银行", "民生", "CMBC"],
    shortName: "CMBC",
    cnName: "中国民生银行",
  },
  {
    keywords: ["渤海银行", "渤海", "CBHB"],
    shortName: "CBHB",
    cnName: "渤海银行",
  },
];

const floorMeta = {
  hero: {
    title: "活动头图",
    desc: "展示合作银行、活动主标题、联合品牌和基础视觉氛围。",
    tag: "固定",
  },
  benefits: {
    title: "专享福利楼层",
    desc: "利益点数量决定卡片行数，1个利益点生成1行，4个利益点生成4行。",
    tag: "核心",
  },
  flow: {
    title: "支付流程楼层",
    desc: "复用固定流程：选择商品、京东支付、储蓄卡支付、订单优惠。",
    tag: "固定",
  },
  rules: {
    title: "活动规则楼层",
    desc: "根据每条利益点自动生成对应活动说明，减少运营重复整理。",
    tag: "自动",
  },
};

const els = {
  bankName: document.querySelector("#bankName"),
  heroTitle: document.querySelector("#heroTitle"),
  heroSubtitle: document.querySelector("#heroSubtitle"),
  benefitCount: document.querySelector("#benefitCount"),
  activityDate: document.querySelector("#activityDate"),
  themeColor: document.querySelector("#themeColor"),
  benefitList: document.querySelector("#benefitList"),
  addBenefit: document.querySelector("#addBenefit"),
  visualList: document.querySelector("#visualList"),
  needFlow: document.querySelector("#needFlow"),
  needRules: document.querySelector("#needRules"),
  rulesInputSection: document.querySelector("#rulesInputSection"),
  rulesText: document.querySelector("#rulesText"),
  generatePage: document.querySelector("#generatePage"),
  previewStage: document.querySelector("#previewStage"),
  phonePreview: document.querySelector("#phonePreview"),
  exportImage: document.querySelector("#exportImage"),
};

function syncForm() {
  els.bankName.value = state.bankName;
  els.heroTitle.value = state.activityTitle;
  els.heroSubtitle.value = state.heroSubtitle;
  els.benefitCount.value = String(state.benefits.length);
  els.activityDate.value = state.activityDate;
  els.themeColor.value = state.themeColor;
  els.needFlow.checked = state.needFlow;
  els.needRules.checked = state.needRules;
  els.rulesText.value = state.rulesText;
  syncRulesInputVisibility();
  renderBenefitInputs();
  renderVisualOptions();
}

function getTemplate() {
  const count = getBenefits().length || 1;
  const floors = ["hero", "benefits"];
  if (state.needFlow) floors.push("flow");
  if (state.needRules) floors.push("rules");

  return {
    name: `${count}利益点标准活动模板`,
    reason: `当前共${count}个利益点，“专享福利”楼层自动生成${count}行权益卡片；支付流程和活动规则按固定模板跟随生成。`,
    floors,
  };
}

function renderBenefitInputs() {
  els.benefitList.innerHTML = "";
  state.benefits.forEach((benefit, index) => {
    const row = document.createElement("div");
    row.className = "benefit-item";
    row.innerHTML = `
      <span class="benefit-index">${index + 1}</span>
      <input value="${escapeAttr(benefit)}" aria-label="利益点${index + 1}" />
      <button class="icon-button" type="button" title="删除">x</button>
    `;
    const input = row.querySelector("input");
    const remove = row.querySelector("button");

    input.addEventListener("input", () => {
      state.benefits[index] = input.value;
      state.activityTitle = state.benefits[0] || state.activityTitle;
      if (state.hasGenerated) renderAll(false);
    });

    remove.addEventListener("click", () => {
      if (state.benefits.length <= 1) return;
      state.benefits.splice(index, 1);
      state.activityTitle = state.benefits[0] || "银行卡专享优惠";
      syncForm();
      if (state.hasGenerated) renderAll(false);
    });

    els.benefitList.appendChild(row);
  });
}

function renderVisualOptions() {
  els.visualList.innerHTML = "";
  const visuals = getVisualsForCurrentTheme();
  if (!visuals.length) {
    els.visualList.innerHTML = `<div class="empty-visual">当前颜色暂无头图素材</div>`;
    return;
  }

  if (!visuals.some((visual) => visual.id === state.visualStyle)) {
    state.visualStyle = visuals[0].id;
  }

  visuals.forEach((visual) => {
    const button = document.createElement("button");
    button.className = `visual-option ${state.visualStyle === visual.id ? "active" : ""}`;
    button.type = "button";
    button.innerHTML = `
      <span class="visual-thumb visual-${visual.id}"></span>
      <strong>${visual.name}</strong>
      <small>${visual.desc}</small>
    `;
    button.addEventListener("click", () => {
      state.visualStyle = visual.id;
      renderVisualOptions();
      if (state.hasGenerated) renderAll();
    });
    els.visualList.appendChild(button);
  });
}

function getVisualsForCurrentTheme() {
  return visualStyles.filter((visual) => visual.theme === state.themeColor);
}

function renderPreview(template) {
  const benefits = getBenefits();
  const visual = getCurrentVisual();
  const logoMode = getLogoMode();
  const bankLogo = getBankLogo();
  els.phonePreview.className = `phone-preview theme-${state.themeColor} visual-${state.visualStyle}`;
  els.phonePreview.innerHTML = `
    <div class="mock-status">9:41 <span>•••</span></div>
    <div class="mock-nav">
      <span>‹</span>
      <strong>${state.bankName}储蓄卡</strong>
      <span>···</span>
    </div>
    <section class="campaign-hero" style="background-image: url('${visual.bg}')">
      <div class="brand-strip ${logoMode}">
        <span class="jd-logo">京东支付<br><small>JDPAY.COM</small></span>
        <span class="brand-cross">×</span>
        <span class="bank-logo">
          <b>${bankLogo.shortName}</b>
          <small>${bankLogo.cnName}</small>
        </span>
        <button type="button">规则</button>
      </div>
      <h2>${state.activityTitle}</h2>
      <p>${state.heroSubtitle}</p>
    </section>
    <div class="campaign-body">
      ${template.floors.map((floor) => renderPreviewFloor(floor, benefits)).join("")}
    </div>
  `;
}

function getCurrentVisual() {
  return visualStyles.find((visual) => visual.id === state.visualStyle) || visualStyles[0];
}

function getBankLogo() {
  return bankLogoLibrary.find((item) => item.keywords.some((keyword) => state.bankName.includes(keyword))) || {
    shortName: "BANK",
    cnName: state.bankName.replace(/分行/g, "") || "合作银行",
  };
}

function getLogoMode() {
  return getCurrentVisual().logoMode === "dark" ? "logo-dark" : "logo-light";
}

function renderPreviewFloor(floor, benefits) {
  if (floor === "hero") return "";
  if (floor === "benefits") {
    return `
      <section class="benefit-shell">
        <h3>专享福利</h3>
        <div class="benefit-card-list">
          ${benefits.map((item, index) => `
            <article class="benefit-row">
              <div>
                <strong>${item}</strong>
                <span>${state.activityDate}</span>
                <small>${getUsageText(index)}</small>
              </div>
              <button type="button">${index === 0 ? "立即绑卡" : "立即参与"}</button>
            </article>
          `).join("")}
        </div>
      </section>
    `;
  }

  if (floor === "flow") {
    return `
      <section class="preview-floor clean-floor">
        <h3>支付流程</h3>
        <div class="flow-steps">
          ${["选择商品", "选择在线支付/京东支付", "绑定上方工行储蓄卡支付", "订单金额满减支付成功"].map((step, index) => `
            <div class="flow-step">
              <span>${getFlowIcon(index)}</span>
              <p>${step}</p>
            </div>
          `).join("")}
        </div>
      </section>
    `;
  }

  if (floor === "rules") {
    const ruleLines = state.rulesText
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean);
    return `
      <section class="preview-floor rules-floor">
        <h3>活动规则</h3>
        <div class="rule-block">
          ${ruleLines.map((line) => `<p>${escapeHtml(line)}</p>`).join("")}
        </div>
      </section>
    `;
  }
  return "";
}

function renderAll(shouldRenderBenefitInputs = true) {
  state.bankName = state.bankName || "合作银行";
  state.activityTitle = state.activityTitle || getBenefits()[0] || "银行卡专享优惠";
  state.heroSubtitle = state.heroSubtitle || `${state.bankName}专享`;
  if (shouldRenderBenefitInputs) renderBenefitInputs();
  const template = getTemplate();
  renderPreview(template);
}

function updateFromForm() {
  const previousTheme = state.themeColor;
  state.bankName = els.bankName.value.trim() || "合作银行";
  state.activityTitle = els.heroTitle.value.trim() || getBenefits()[0] || "银行卡专享优惠";
  state.heroSubtitle = els.heroSubtitle.value.trim() || `${state.bankName}专享`;
  state.activityDate = els.activityDate.value.trim() || "活动时间待填写";
  state.themeColor = els.themeColor.value;
  if (previousTheme !== state.themeColor) {
    const matchedVisual = getVisualsForCurrentTheme()[0];
    if (matchedVisual) state.visualStyle = matchedVisual.id;
    renderVisualOptions();
  }
  state.needFlow = els.needFlow.checked;
  state.needRules = els.needRules.checked;
  state.rulesText = els.rulesText.value.trim();
  syncRulesInputVisibility();
  syncBenefitsToCount(Number(els.benefitCount.value));
  if (state.hasGenerated) renderAll();
}

function generatePage() {
  updateFromForm();
  state.hasGenerated = true;
  renderAll();
  els.previewStage.classList.remove("is-hidden");
  els.previewStage.scrollIntoView({ behavior: "smooth", block: "start" });
}

function syncRulesInputVisibility() {
  els.rulesInputSection.classList.toggle("is-hidden", !els.needRules.checked);
}

function syncBenefitsToCount(count) {
  const target = Math.max(1, Math.min(6, count || 1));
  while (state.benefits.length < target) {
    state.benefits.push("");
  }
  if (state.benefits.length > target) {
    state.benefits = state.benefits.slice(0, target);
  }
}

function getBenefits() {
  return state.benefits.map((item) => item.trim()).filter(Boolean);
}

function getUsageText(index) {
  if (index === 0) return "同一用户仅限参与一次";
  if (index === 1) return "同一用户仅限参与一次";
  if (index === 2) return "同一用户仅限参与一次";
  return "同一用户每月限参与一次";
}

function getFlowIcon(index) {
  return ["购", "京", "卡", "成"][index];
}

function toChineseNumber(number) {
  return ["一", "二", "三", "四", "五", "六"][number - 1] || number;
}

function escapeAttr(value) {
  return String(value).replace(/"/g, "&quot;");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function exportPreviewImage() {
  const width = els.phonePreview.scrollWidth;
  const height = els.phonePreview.scrollHeight;
  const clonedHtml = buildExportHtml(width, height);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <foreignObject width="100%" height="100%">
        ${clonedHtml}
      </foreignObject>
    </svg>
  `;
  const image = new Image();
  const svgBlob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(svgBlob);
  image.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = width * 2;
    canvas.height = height * 2;
    const ctx = canvas.getContext("2d");
    ctx.scale(2, 2);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(image, 0, 0);
    URL.revokeObjectURL(url);
    canvas.toBlob((blob) => {
      if (!blob) return;
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `${state.bankName}-活动页预览.png`;
      link.click();
      URL.revokeObjectURL(link.href);
    }, "image/png");
  };
  image.src = url;
}

function buildExportHtml(width, height) {
  const styles = Array.from(document.styleSheets)
    .map((sheet) => {
      try {
        return Array.from(sheet.cssRules).map((rule) => rule.cssText).join("\n");
      } catch {
        return "";
      }
    })
    .join("\n");
  return `
    <div xmlns="http://www.w3.org/1999/xhtml">
      <style>${styles}</style>
      <div style="width:${width}px;height:${height}px;overflow:visible;">
        ${els.phonePreview.outerHTML}
      </div>
    </div>
  `;
}

["bankName", "heroTitle", "heroSubtitle", "benefitCount", "activityDate", "themeColor", "needFlow", "needRules", "rulesText"].forEach((key) => {
  els[key].addEventListener("input", updateFromForm);
  els[key].addEventListener("change", updateFromForm);
});

els.addBenefit.addEventListener("click", () => {
  if (state.benefits.length >= 6) return;
  state.benefits.push("");
  syncForm();
  if (state.hasGenerated) renderAll(false);
});

els.generatePage.addEventListener("click", generatePage);
els.exportImage.addEventListener("click", exportPreviewImage);

syncForm();
