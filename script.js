const slides = [
  { title: "赵家乐 Portfolio", chapter: "INTRO" },
  { title: "教育经历", chapter: "PROFILE" },
  { title: "实习经历", chapter: "PROFILE" },
  { title: "项目经历", chapter: "PROFILE" },
  { title: "过往经历精选内容", chapter: "SELECTED WORK" },
  { title: "第一章 营销内容实战", chapter: "MARKETING" },
  { title: "乐事 × FIFA：曝光", chapter: "MARKETING" },
  { title: "乐事 × FIFA：种草", chapter: "MARKETING" },
  { title: "乐事 × FIFA：体验", chapter: "MARKETING" },
  { title: "乐事 mini 薯粒：全民发现", chapter: "MARKETING" },
  { title: "第二章 市场洞察驱动", chapter: "INSIGHT" },
  { title: "2024 中国游戏行业年度回顾", chapter: "INSIGHT" },
  { title: "第三章 AI 产品创新", chapter: "AI PRODUCT" },
  { title: "AI Agent 工作流重塑", chapter: "AI PRODUCT" },
  { title: "AI Agent 产品原型", chapter: "AI PRODUCT" },
  { title: "感谢您的观看", chapter: "END" },
];

const pageWidth = 1024.5;
const pageHeight = 576;
const linkData = {
  1: [
    [548, 22, 690, 45, "tel:19891680568"],
    [795, 22, 980, 45, "mailto:jialezhao1221@163.com"],
  ],
  7: [
    [158.47, 88.03, 269.8, 97.36, "http://xhslink.cn/o/3Vj36Lh4ub0"],
    [579.07, 82.76, 695.13, 92.04, "http://xhslink.cn/o/6csAe4MmzLs"],
  ],
  8: [
    [16.66, 26.56, 131.33, 35.89, "http://xhslink.cn/o/PEDKhXpR98"],
    [178.35, 26.26, 293.69, 35.6, "http://xhslink.cn/o/6uQl9O7KA1u"],
    [367.89, 27.86, 485.89, 37.19, "http://xhslink.cn/o/5jDzUZBU4DG"],
    [528.93, 27.86, 642.93, 37.19, "http://xhslink.cn/o/8qD4yioRTKq"],
    [716.87, 27.86, 829.53, 37.19, "http://xhslink.cn/o/AYk1PskVufZ"],
    [878.16, 27.15, 1001.49, 36.49, "http://xhslink.cn/o/9kMS0CVUZOm"],
  ],
  9: [
    [21.54, 30.57, 133.62, 39.85, "http://xhslink.cn/o/4tO62qqrrmH"],
    [144.21, 29.59, 258.21, 38.92, "http://xhslink.cn/o/OU3pT3uA5H"],
    [315.82, 29.59, 433.15, 38.92, "http://xhslink.cn/o/85tg4PQxCW4"],
    [446.17, 29.59, 564.17, 38.92, "http://xhslink.cn/o/9vyVkMwXChy"],
    [608.52, 29.59, 723.86, 38.92, "http://xhslink.cn/o/7kuLS6Kk2ZC"],
    [751.25, 29.5, 872.58, 38.84, "http://xhslink.cn/o/A1qWsRFrNwm"],
    [885.36, 29.5, 1007.36, 38.84, "http://xhslink.cn/o/3cxUCwSPAWC"],
  ],
  10: [
    [118.6, 19.93, 259.27, 39.93, "https://v.douyin.com/uOU50jomFVw/"],
    [282.32, 19.93, 422.32, 39.93, "https://weixin.qq.com/sph/APbPTYg8yL"],
    [524.22, 14.2, 661.55, 34.2, "https://v.douyin.com/Ecb0DPtVhxE/"],
    [694.9, 14.95, 833.57, 34.95, "https://v.douyin.com/P4TrbEwPSZk/"],
    [851.41, 16.12, 1014.08, 36.12, "https://v.douyin.com/U-gIqmc4-mY/"],
  ],
  12: [[782.86, 49.26, 998.93, 65.04, "https://jasperz1221.github.io/ipsos/"]],
  15: [[608.22, 42.4, 1009.3, 58.71, "https://stitch.withgoogle.com/projects/11472266436063780057"]],
};

const magnifyData = {
  7: [
    [147, 156.8, 295.8, 457.9, 1.28],
    [566.5, 159.5, 715.7, 461.4, 1.28],
    [733.1, 170.1, 874.1, 458.1, 1.28],
  ],
  8: [
    [7.9, 229, 152.5, 521.8, 1.25],
    [170.1, 229, 314.8, 521.8, 1.25],
    [357.4, 229, 502, 521.8, 1.25],
    [518.8, 229, 663.5, 521.8, 1.25],
    [706, 224.3, 850.6, 517, 1.25],
    [867.7, 224.3, 1012.3, 517, 1.25],
  ],
  9: [
    [15.8, 217.9, 163, 515.7, 1.24],
    [133.4, 219.8, 279.6, 515.7, 1.24],
    [312.7, 224.4, 456.6, 515.7, 1.24],
    [433.1, 224.4, 577.1, 515.7, 1.24],
    [601.5, 224, 745.4, 515.3, 1.24],
    [740, 224.4, 883.9, 515.7, 1.24],
    [879.7, 223.4, 1023.6, 514.8, 1.24],
  ],
  10: [
    [110.7, 224.7, 255.4, 517.5, 1.25],
    [272.9, 224.7, 417.6, 517.5, 1.25],
    [519.1, 223.8, 663.8, 516.5, 1.25],
    [680.8, 223.8, 825.4, 516.5, 1.25],
    [842.5, 223.8, 987.1, 516.5, 1.25],
  ],
  12: [
    [3.9, 77.1, 333.9, 262.3, 1.12],
    [346.8, 77.1, 677.5, 262.3, 1.12],
    [690.6, 78.6, 1019.1, 260.8, 1.12],
    [3.9, 280.1, 333.9, 465.3, 1.12],
    [346.8, 280.1, 676.8, 465.4, 1.12],
    [690.6, 280.1, 1020.6, 464.6, 1.12],
  ],
  14: [[134.9, 153.8, 883.4, 574.6, 1.08]],
  15: [
    [1.5, 118.4, 261.7, 439.4, 1.14],
    [270.6, 118.4, 626.9, 439.4, 1.14],
    [630.3, 122.5, 1014.3, 436, 1.14],
  ],
};

const portfolio = document.querySelector("#portfolio");
const indexList = document.querySelector("#index-list");
const currentPage = document.querySelector("#current-page");
const currentSection = document.querySelector("#current-section");
const pageTotal = document.querySelector("#page-total");
const progressBar = document.querySelector("#progress-bar");
const nextButton = document.querySelector("#next-slide");
const previousButton = document.querySelector("#previous-slide");
const indexDialog = document.querySelector("#index-dialog");

let activeIndex = 0;
let activeView = "slide";

function pad(value) {
  return String(value).padStart(2, "0");
}

function buildHotspots(pageNumber, frame) {
  (linkData[pageNumber] || []).forEach(([x1, y1, x2, y2, url], index) => {
    const link = document.createElement("a");
    link.className = "hotspot";
    link.href = url;
    if (!url.startsWith("tel:") && !url.startsWith("mailto:")) {
      link.target = "_blank";
      link.rel = "noreferrer";
    }
    const label = url.startsWith("tel:")
      ? "拨打联系电话"
      : url.startsWith("mailto:")
        ? "发送邮件"
        : `打开第 ${pageNumber} 页作品链接 ${index + 1}`;
    link.setAttribute("aria-label", label);
    link.style.left = `${(x1 / pageWidth) * 100}%`;
    link.style.top = `${((pageHeight - y2) / pageHeight) * 100}%`;
    link.style.width = `${((x2 - x1) / pageWidth) * 100}%`;
    link.style.height = `${((y2 - y1) / pageHeight) * 100}%`;
    frame.append(link);
  });
}

function buildMagnifyRegions(pageNumber, frame) {
  (magnifyData[pageNumber] || []).forEach(([x1, top, x2, bottom, scale], index) => {
    const width = x2 - x1;
    const height = bottom - top;
    const region = document.createElement("span");
    region.className = "magnify-region";
    region.setAttribute("aria-hidden", "true");
    region.dataset.region = `${pageNumber}-${index + 1}`;
    region.style.left = `${(x1 / pageWidth) * 100}%`;
    region.style.top = `${(top / pageHeight) * 100}%`;
    region.style.width = `${(width / pageWidth) * 100}%`;
    region.style.height = `${(height / pageHeight) * 100}%`;
    region.style.backgroundImage = `url("assets/pages/page-${pad(pageNumber)}.webp")`;
    region.style.backgroundSize = `${(pageWidth / width) * 100}% ${(pageHeight / height) * 100}%`;
    region.style.backgroundPosition = `${(x1 / (pageWidth - width)) * 100}% ${(top / (pageHeight - height)) * 100}%`;
    region.style.setProperty("--region-scale", scale);
    frame.append(region);
  });
}

const navigationItems = [
  { number: "01", title: "教育经历", meta: "EDUCATION", page: 2 },
  { number: "02", title: "实习经历", meta: "INTERNSHIP", page: 3 },
  { number: "03", title: "营销", meta: "MARKETING", page: 6 },
  { number: "04", title: "洞察", meta: "INSIGHT", page: 11 },
  { number: "05", title: "AI 产品", meta: "AI PRODUCT", page: 13 },
];

function buildOverview() {
  const overview = document.createElement("section");
  overview.className = "overview";
  overview.id = "overview";
  overview.setAttribute("aria-label", "作品集导航");
  overview.innerHTML = `
    <div class="overview-inner">
      <header class="overview-heading">
        <div>
          <p class="overview-kicker">PORTFOLIO / INDEX</p>
          <h2>Explore<br />the work.</h2>
        </div>
        <p class="overview-aside">选择一个章节</p>
      </header>
      <div class="overview-layout">
        <nav class="work-navigation" aria-label="作品快速导航">
          <p class="work-group-label">经历</p>
          ${navigationItems
            .map(
              (item, index) => `${index === 2 ? '<p class="work-group-label">作品精选</p>' : ""}
                <a class="work-link${index === 0 ? " is-active" : ""}" href="#slide-${item.page}" data-preview="${item.page}">
                  <span class="work-link-number">${item.number}</span>
                  <strong>${item.title}</strong>
                  <span class="work-link-meta"><span>${item.meta}</span><span class="work-link-arrow">↗</span></span>
                </a>`,
            )
            .join("")}
        </nav>
        <figure class="overview-preview" id="overview-preview">
          <img src="assets/pages/page-02.webp" alt="教育经历预览" width="4098" height="2304" />
          <figcaption class="preview-caption"><span id="preview-title">教育经历</span><span id="preview-page">02 / 16</span></figcaption>
        </figure>
      </div>
    </div>`;
  portfolio.append(overview);

  const preview = overview.querySelector("#overview-preview");
  const previewImage = preview.querySelector("img");
  const previewTitle = overview.querySelector("#preview-title");
  const previewPage = overview.querySelector("#preview-page");
  const links = [...overview.querySelectorAll(".work-link")];

  navigationItems.forEach((item) => {
    const preload = new Image();
    preload.src = `assets/pages/page-${pad(item.page)}.webp`;
  });

  links.forEach((link) => {
    const activate = () => {
      const page = Number(link.dataset.preview);
      const item = navigationItems.find((entry) => entry.page === page);
      links.forEach((entry) => entry.classList.toggle("is-active", entry === link));
      preview.classList.add("is-switching");
      window.setTimeout(() => {
        previewImage.src = `assets/pages/page-${pad(page)}.webp`;
        previewImage.alt = `${item.title}预览`;
        previewTitle.textContent = item.title;
        previewPage.textContent = `${pad(page)} / 16`;
        preview.classList.remove("is-switching");
      }, 130);
    };
    link.addEventListener("pointerenter", activate);
    link.addEventListener("focus", activate);
  });

  preview.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    const bounds = preview.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    preview.style.setProperty("--preview-rx", `${y * -1.6}deg`);
    preview.style.setProperty("--preview-ry", `${x * 1.6}deg`);
  });
  preview.addEventListener("pointerleave", () => {
    preview.style.setProperty("--preview-rx", "0deg");
    preview.style.setProperty("--preview-ry", "0deg");
  });
  return overview;
}

slides.forEach((slide, index) => {
  const number = index + 1;
  const section = document.createElement("section");
  section.className = "slide";
  section.id = `slide-${number}`;
  section.dataset.index = index;
  section.setAttribute("aria-label", `第 ${number} 页：${slide.title}`);

  const frame = document.createElement("figure");
  frame.className = "slide-frame";

  const image = document.createElement("img");
  image.src = `assets/pages/page-${pad(number)}.webp`;
  image.alt = slide.title;
  image.width = 4098;
  image.height = 2304;
  image.loading = number <= 2 ? "eager" : "lazy";
  image.decoding = "async";
  if (number === 1) image.fetchPriority = "high";
  frame.append(image);
  buildMagnifyRegions(number, frame);
  buildHotspots(number, frame);

  const label = document.createElement("span");
  label.className = "slide-label";
  label.textContent = `${pad(number)} / ${slide.chapter}`;
  section.append(frame, label);
  portfolio.append(section);

  if (number === 1) {
    const coverJump = document.createElement("a");
    coverJump.className = "cover-jump";
    coverJump.href = "#overview";
    coverJump.innerHTML = `浏览作品 <span aria-hidden="true">↓</span>`;
    section.append(coverJump);
    buildOverview();
  }

  const indexLink = document.createElement("a");
  indexLink.className = "index-item";
  indexLink.href = `#slide-${number}`;
  indexLink.dataset.index = index;
  indexLink.innerHTML = `
    <span class="index-number">${pad(number)}</span>
    <img src="assets/thumbs/page-${pad(number)}.webp" alt="" width="640" height="360" loading="lazy" />
    <span class="index-title">${slide.title}<span class="index-chapter">${slide.chapter}</span></span>
  `;
  indexLink.addEventListener("click", () => closeIndex());
  indexList.append(indexLink);
});

const sections = [...document.querySelectorAll(".slide")];
const overviewSection = document.querySelector("#overview");
const indexItems = [...document.querySelectorAll(".index-item")];
const globalLinks = [...document.querySelectorAll(".global-links a")];
const workNavGroup = document.querySelector("#work-nav-group");
const workNavToggle = document.querySelector("#work-nav-toggle");

function closeWorkNav() {
  workNavGroup.classList.remove("is-open");
  workNavToggle.setAttribute("aria-expanded", "false");
}

workNavToggle.addEventListener("click", (event) => {
  event.stopPropagation();
  const open = !workNavGroup.classList.contains("is-open");
  workNavGroup.classList.toggle("is-open", open);
  workNavToggle.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll("#work-nav-submenu a").forEach((link) => {
  link.addEventListener("click", closeWorkNav);
});

document.addEventListener("click", (event) => {
  if (!workNavGroup.contains(event.target)) closeWorkNav();
});

function setActive(index) {
  activeView = "slide";
  document.body.classList.remove("overview-active");
  activeIndex = Math.max(0, Math.min(slides.length - 1, index));
  currentPage.textContent = pad(activeIndex + 1);
  currentSection.textContent = slides[activeIndex].chapter;
  pageTotal.textContent = " / 16";
  progressBar.style.width = `${((activeIndex + 1) / slides.length) * 100}%`;
  previousButton.disabled = activeIndex === 0;
  nextButton.disabled = activeIndex === slides.length - 1;
  indexItems.forEach((item, itemIndex) => item.classList.toggle("is-current", itemIndex === activeIndex));
  globalLinks.forEach((link) => {
    const type = link.dataset.nav;
    const current =
      (type === "education" && activeIndex === 1) ||
      (type === "internship" && activeIndex === 2) ||
      (type === "marketing" && activeIndex >= 5 && activeIndex <= 9) ||
      (type === "insight" && activeIndex >= 10 && activeIndex <= 11) ||
      (type === "ai" && activeIndex >= 12 && activeIndex <= 14);
    link.classList.toggle("is-current", current);
  });
  workNavToggle.classList.toggle("is-current", activeIndex >= 5 && activeIndex <= 14);
}

function setOverviewActive() {
  activeView = "overview";
  document.body.classList.add("overview-active");
  currentPage.textContent = "INDEX";
  currentSection.textContent = "PORTFOLIO";
  pageTotal.textContent = "";
  progressBar.style.width = "9.375%";
  previousButton.disabled = false;
  nextButton.disabled = false;
  globalLinks.forEach((link) => link.classList.remove("is-current"));
  workNavToggle.classList.remove("is-current");
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("is-visible", entry.isIntersecting);
      if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
        setActive(Number(entry.target.dataset.index));
      }
    });
  },
  { threshold: [0.16, 0.5, 0.72] },
);

sections.forEach((section) => observer.observe(section));

const overviewObserver = new IntersectionObserver(
  ([entry]) => {
    if (entry.isIntersecting && entry.intersectionRatio >= 0.5) setOverviewActive();
  },
  { threshold: [0.5] },
);
overviewObserver.observe(overviewSection);

function goTo(index) {
  sections[Math.max(0, Math.min(slides.length - 1, index))].scrollIntoView({ behavior: "smooth" });
}

function goForward() {
  if (activeView === "overview") goTo(1);
  else if (activeIndex === 0) overviewSection.scrollIntoView({ behavior: "smooth" });
  else goTo(activeIndex + 1);
}

function goBack() {
  if (activeView === "overview") goTo(0);
  else if (activeIndex === 1) overviewSection.scrollIntoView({ behavior: "smooth" });
  else goTo(activeIndex - 1);
}

nextButton.addEventListener("click", goForward);
previousButton.addEventListener("click", goBack);

document.addEventListener("keydown", (event) => {
  if (indexDialog.open) return;
  if (["ArrowDown", "PageDown", " "].includes(event.key)) {
    event.preventDefault();
    goForward();
  }
  if (["ArrowUp", "PageUp"].includes(event.key)) {
    event.preventDefault();
    goBack();
  }
  if (event.key === "Home") goTo(0);
  if (event.key === "End") goTo(slides.length - 1);
});

function openIndex() {
  indexDialog.showModal();
  requestAnimationFrame(() => indexDialog.classList.add("is-open"));
  indexItems[activeIndex].scrollIntoView({ block: "center" });
}

function closeIndex() {
  indexDialog.classList.remove("is-open");
  window.setTimeout(() => {
    if (indexDialog.open) indexDialog.close();
  }, 480);
}

document.querySelector("#index-open").addEventListener("click", openIndex);
document.querySelector("#index-close").addEventListener("click", closeIndex);
document.querySelector("#index-scrim").addEventListener("click", closeIndex);

setActive(0);
