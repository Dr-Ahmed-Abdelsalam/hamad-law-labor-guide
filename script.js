const totalPages = 134;
let currentPage = 1;

const topics = [
  { title: "الغلاف وبيانات النسخة", page: 1, tag: "بداية الملف", desc: "الوصول السريع إلى صفحة الغلاف وبيانات التحديث." },
  { title: "مقدمة الإصدار", page: 5, tag: "تمهيد", desc: "مقدمة النسخة وبيان طريقة الفهرسة والروابط." },
  { title: "سجل إصدار وتعديلات النظام", page: 6, tag: "تحديثات", desc: "جدول وثائق الإصدار والتعديل والقرارات المرتبطة." },
  { title: "التعريفات والأحكام العامة", page: 9, tag: "الباب الأول", desc: "مدخل النظام والتعريفات الأساسية ونطاق التطبيق." },
  { title: "عقد العمل", page: 24, tag: "العلاقات التعاقدية", desc: "القواعد المرتبطة بعقد العمل والالتزامات الأساسية." },
  { title: "التدريب والتأهيل", page: 36, tag: "تنمية العامل", desc: "أحكام التدريب والتأهيل وتنظيم العلاقة أثناءه." },
  { title: "توظيف غير السعوديين", page: 42, tag: "العمالة الوافدة", desc: "الأحكام العامة لاستقدام وتشغيل غير السعوديين." },
  { title: "الأجور وساعات العمل", page: 58, tag: "حقوق مالية", desc: "الأجر، ساعات العمل، الراحة الأسبوعية والعمل الإضافي." },
  { title: "الإجازات", page: 73, tag: "حقوق العامل", desc: "الإجازات السنوية والمرضية والمناسبات وما يتصل بها." },
  { title: "الوقاية والسلامة المهنية", page: 83, tag: "بيئة العمل", desc: "السلامة والصحة المهنية وإصابات العمل." },
  { title: "انتهاء عقد العمل", page: 98, tag: "المنازعات", desc: "أحكام انتهاء العلاقة العمالية والآثار المترتبة عليها." },
  { title: "العقوبات والهيئات العمالية", page: 113, tag: "إجراءات", desc: "الأحكام الجزائية والاختصاصات الإجرائية." }
];

const pageImage = document.getElementById("pageImage");
const pageTitle = document.getElementById("pageTitle");
const pageNumber = document.getElementById("pageNumber");
const topicList = document.getElementById("topicList");
const quickCards = document.getElementById("quickCards");
const thumbGrid = document.getElementById("thumbGrid");
const searchInput = document.getElementById("topicSearch");

function pad(number) {
  return String(number).padStart(3, "0");
}

function clampPage(page) {
  return Math.max(1, Math.min(totalPages, Number(page) || 1));
}

function setPage(page, shouldScroll = true) {
  const nextPage = clampPage(page);
  if (nextPage === currentPage && pageImage.complete) return;

  currentPage = nextPage;
  pageImage.classList.add("is-changing");

  window.setTimeout(() => {
    pageImage.src = `assets/pages/page-${pad(currentPage)}.png`;
    pageImage.alt = `صفحة ${currentPage} من نظام العمل`;
    pageTitle.textContent = `صفحة ${currentPage} من ${totalPages}`;
    pageNumber.value = currentPage;
    highlightActive();
    preloadAround(currentPage);
    pageImage.classList.remove("is-changing");
  }, 120);

  if (shouldScroll) {
    document.getElementById("viewer").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function preloadAround(page) {
  [page - 1, page + 1].filter((item) => item >= 1 && item <= totalPages).forEach((item) => {
    const img = new Image();
    img.src = `assets/pages/page-${pad(item)}.png`;
  });
}

function renderTopics(items = topics) {
  topicList.innerHTML = "";
  items.forEach((topic) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "topic-button";
    button.dataset.page = topic.page;
    button.innerHTML = `<strong>${topic.title}</strong><span>${topic.tag} - صفحة ${topic.page}</span>`;
    button.addEventListener("click", () => {
      setPage(topic.page);
      document.body.classList.remove("menu-open");
    });
    topicList.appendChild(button);
  });
}

function renderCards() {
  quickCards.innerHTML = "";
  topics.slice(1, 9).forEach((topic) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "quick-card";
    card.innerHTML = `<span>${topic.tag}</span><h3>${topic.title}</h3><p>${topic.desc}</p>`;
    card.addEventListener("click", () => setPage(topic.page));
    quickCards.appendChild(card);
  });
}

function renderThumbs() {
  const fragment = document.createDocumentFragment();
  for (let page = 1; page <= totalPages; page += 1) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "thumb-button";
    button.dataset.page = page;
    button.innerHTML = `<img loading="lazy" src="assets/thumbs/thumb-${pad(page)}.png" alt="معاينة صفحة ${page}"><span>${page}</span>`;
    button.addEventListener("click", () => setPage(page, false));
    fragment.appendChild(button);
  }
  thumbGrid.appendChild(fragment);
}

function highlightActive() {
  document.querySelectorAll("[data-page]").forEach((item) => {
    item.classList.toggle("active", Number(item.dataset.page) === currentPage);
  });
}

function searchTopics(value) {
  const query = value.trim();
  if (!query) {
    renderTopics(topics);
    highlightActive();
    return;
  }

  const byPage = Number(query);
  if (Number.isInteger(byPage) && byPage >= 1 && byPage <= totalPages) {
    setPage(byPage);
  }

  const filtered = topics.filter((topic) => {
    const haystack = `${topic.title} ${topic.tag} ${topic.desc} ${topic.page}`;
    return haystack.includes(query);
  });
  renderTopics(filtered.length ? filtered : topics);
  highlightActive();
}

document.getElementById("nextPage").addEventListener("click", () => setPage(currentPage + 1, false));
document.getElementById("prevPage").addEventListener("click", () => setPage(currentPage - 1, false));
document.getElementById("pageForward").addEventListener("click", () => setPage(currentPage + 1, false));
document.getElementById("pageBackward").addEventListener("click", () => setPage(currentPage - 1, false));
document.getElementById("readingMode").addEventListener("click", (event) => {
  document.body.classList.toggle("reader");
  event.currentTarget.textContent = document.body.classList.contains("reader") ? "عرض كامل" : "وضع القراءة";
});
document.getElementById("menuToggle").addEventListener("click", () => document.body.classList.toggle("menu-open"));

pageNumber.addEventListener("change", (event) => setPage(event.target.value, false));
searchInput.addEventListener("input", (event) => searchTopics(event.target.value));

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") setPage(currentPage + 1, false);
  if (event.key === "ArrowLeft") setPage(currentPage - 1, false);
  if (event.key === "Escape") document.body.classList.remove("menu-open");
});

renderTopics();
renderCards();
renderThumbs();
setPage(1, false);
