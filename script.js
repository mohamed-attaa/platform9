// ===== تم تحويله من Vite إلى JS عادي =====
// تم إزالة جميع الـ import statements

const A = "assets/";
const courses = [
  {
    id: 1,
    icon: "∑",
    tone: "violet",
    subject: "الرياضيات",
    title: "أساسيات الجبر للصف السادس",
    teacher: "أ. مريم عبدالله",
    lessons: 18,
    progress: 72,
    rating: 4.9,
  },
  {
    id: 2,
    icon: "⚗",
    tone: "mint",
    subject: "العلوم",
    title: "رحلة ممتعة داخل جسم الإنسان",
    teacher: "د. عمر فوزي",
    lessons: 14,
    progress: 45,
    rating: 4.8,
  },
  {
    id: 3,
    icon: "Aa",
    tone: "orange",
    subject: "اللغة الإنجليزية",
    title: "English Adventures A2",
    teacher: "Ms. Sarah",
    lessons: 24,
    progress: 28,
    rating: 4.9,
  },
  {
    id: 4,
    icon: "</>",
    tone: "blue",
    subject: "البرمجة",
    title: "اصنع لعبتك الأولى",
    teacher: "م. أحمد سعيد",
    lessons: 16,
    progress: 12,
    rating: 4.7,
  },
];
const icons = {
  home: "⌂",
  courses: "▤",
  lesson: "▶",
  quiz: "✓",
  errors: "!",
  games: "♟",
  store: "◇",
  rank: "♛",
  live: "●",
  rooms: "♧",
  custom: "✦",
  parent: "♧",
  teacher: "♟",
  placement: "◎",
  paths: "↗",
  controls: "◉",
  interventions: "!",
  assignments: "✎",
  calendar: "▦",
  questions: "?",
  authoring: "✦",
  institutions: "▥",
  support: "⌁",
  notifications: "♢",
  accessibility: "◐",
  quality: "★",
  versions: "↻",
  examsecurity: "🛡",
  analytics: "↗",
  approvalcenter: "✓",
  operations: "◉",
  safety: "⚑",
  finance: "$",
  certificates: "▣",
  security: "🛡",
  growth: "↗",
  policies: "§",
  audit: "☷",
  admin: "⚙",
};
const nav = [
  ["home", "الرئيسية"],
  ["courses", "كورساتي"],
  ["lesson", "غرفة التعلم"],
  ["quiz", "الاختبارات"],
  ["errors", "بنك الأخطاء"],
  ["placement", "تحديد المستوى"],
  ["paths", "مسارات التعلم"],
  ["assignments", "الواجبات"],
  ["calendar", "التقويم والحضور"],
  ["games", "التحديات"],
  ["store", "متجر النقاط"],
  ["rank", "لوحة المتصدرين"],
  ["live", "البث المباشر"],
  ["rooms", "غرف المذاكرة"],
  ["custom", "تخصيص منصتي"],
  ["parent", "ولي الأمر"],
  ["controls", "الرقابة الأبوية"],
  ["teacher", "بوابة المدرس"],
  ["interventions", "التدخل المبكر"],
  ["questions", "بنك الأسئلة"],
  ["authoring", "محرر الدروس"],
  ["institutions", "بوابة المدارس"],
  ["support", "الدعم والتذاكر"],
  ["notifications", "مركز الإشعارات"],
  ["accessibility", "إمكانية الوصول"],
  ["quality", "جودة المحتوى"],
  ["versions", "نسخ المحتوى"],
  ["examsecurity", "حماية الاختبارات"],
  ["analytics", "تحليلات الإدارة"],
  ["approvalcenter", "مركز الموافقات"],
  ["operations", "مراقبة التشغيل"],
  ["safety", "السلامة والبلاغات"],
  ["finance", "المحافظ والمدفوعات"],
  ["certificates", "الشهادات"],
  ["security", "الأمان والأجهزة"],
  ["growth", "الباقات والإحالات"],
  ["policies", "السياسات والاتفاقيات"],
  ["audit", "سجل العمليات"],
  ["admin", "الإدارة العامة"],
];
const savedGuide = localStorage.getItem("najeh-guide") || "adam";
let state = {
  page: "home",
  points: 2450,
  streak: 7,
  modal: null,
  selected: 1,
  q: 0,
  answers: [],
  sound: localStorage.getItem("najeh-sound") !== "off",
  guide: savedGuide,
  guideOpen: false,
  guideMood: "welcome",
  messages: [
    {
      from: "guide",
      text: "أهلًا يا يوسف! أنا هنا لأساعدك على الفهم خطوة بخطوة. ماذا نبدأ اليوم؟",
    },
  ],
  overlay: "",
  duelScore: [0, 0],
  theme: localStorage.getItem("najeh-theme") || "violet",
  teacherStatus: localStorage.getItem("najeh-teacher-status") || "pending",
  role: localStorage.getItem("najeh-role") || "student",
  viewingAs: "",
};
const el = (s) => document.querySelector(s);
const all = (s) => [...document.querySelectorAll(s)];
function guideImage() {
  return state.guide === "adam" ? `${A}adam-guide.png` : `${A}layan-guide.jpg`;
}
const guideNames = { adam: "آدم", layan: "ليان" };
const pageTips = {
  home: "لديك 8 دقائق فقط لإكمال هدف اليوم. أنصحك ببدء درس النسب المئوية.",
  courses: "بناءً على تقدمك، استكمل الرياضيات أولًا ثم جرّب اختبارًا قصيرًا.",
  lesson: "ركّز على المثال، ثم حاول إعادة الفكرة بكلماتك. يمكنني شرح أي نقطة.",
  quiz: "لن أعطيك الإجابة، لكن يمكنني تبسيط السؤال أو إعطاؤك تلميحًا.",
  errors: "ابدأ بالأخطاء المتكررة؛ إتقان خطأ واحد أفضل من حفظ عشر إجابات.",
  games: "اختر تحديًا مناسبًا لمستواك واجعل السرعة تأتي بعد الدقة.",
  store: "احتفظ بجزء من نقاطك لمضاعف النقاط قبل الاختبار القادم.",
  rank: "ترتيبك يتحسن بالاستمرار، وليس بالسرعة فقط.",
  live: "حصة الرياضيات المباشرة هي الأنسب لمستواك الحالي.",
  rooms: "غرفة المذاكرة الهادئة مناسبة لمراجعة الرياضيات لمدة 25 دقيقة.",
  custom:
    "اختر ألوانًا مريحة تساعدك على التركيز، ويمكنك تغيير مرشدك في أي وقت.",
  parent: "أداء يوسف جيد، وأفضل دعم له هذا الأسبوع هو مراجعة قصيرة بلا ضغط.",
  admin: "يمكنني تلخيص مؤشرات المنصة أو اقتراح إجراء إداري.",
};
function guideWidget() {
  return `<button class="guide-fab ${state.guideMood}" data-guide-toggle aria-label="فتح المرشد"><img src="${guideImage()}"><span>${state.guideOpen ? "×" : "💬"}</span></button><section class="guide-chat ${state.guideOpen ? "open" : ""}"><header><img src="${guideImage()}"><div><b>${guideNames[state.guide]}</b><span><i></i> مرشدك الذكي</span></div><button data-guide-switch>تغيير المرشد</button></header><div class="mood-line"><span>${state.guideMood === "success" ? "🎉 رائع!" : state.guideMood === "think" ? "🤔 لنفكر معًا" : state.guideMood === "encourage" ? "💪 حاول مرة أخرى" : "✨ جاهز للمساعدة"}</span><button data-speak-last title="استمع">🔊</button></div><div class="chat-messages">${state.messages
    .slice(-7)
    .map((m) => `<p class="${m.from}">${m.text}</p>`)
    .join(
      "",
    )}</div><div class="quick"><button data-quick="اشرح لي هذه الصفحة">اشرح الصفحة</button><button data-quick="اقترح لي الخطوة التالية">ماذا أفعل الآن؟</button><button data-quick="أعطني تلميحًا">أعطني تلميحًا</button></div><footer><button class="mic" data-listen title="تحدث">🎙</button><input id="guideInput" placeholder="اكتب سؤالك ل${guideNames[state.guide]}..."><button data-guide-send>➤</button></footer><small class="voice-note">يمكنك الكتابة أو التحدث بالعربية</small></section>`;
}
function shell(content) {
  return `<aside class="sidebar"><button class="brand" data-go="home"><span>ن</span><b>ناجح</b></button><div class="profile"><img src="${A}adam.png"><div><b>يوسف أحمد</b><small>الصف السادس</small></div><i>12</i></div><nav>${nav.map(([k, v]) => `<button data-go="${k}" class="${state.page === k ? "active" : ""}"><i>${icons[k]}</i>${v}${k === "errors" ? "<em>5</em>" : ""}</button>`).join("")}</nav><div class="help"><span>؟</span><b>تحتاج مساعدة؟</b><small>فريق ناجح معك دائمًا</small><button data-toast="تم فتح محادثة الدعم">تواصل معنا</button></div></aside><main><header><button class="mobile" id="menu">☰</button><div class="search">⌕ <input placeholder="ابحث عن درس أو كورس..."></div><div class="head-actions"><button class="chip">🔥 ${state.streak}</button><button class="chip">⭐ ${state.points.toLocaleString()}</button><button class="round" data-toast="ليس لديك إشعارات جديدة">♢<b></b></button><img src="${A}adam.png"></div></header><div class="content">${content}</div></main><div id="toast"></div>${guideWidget()}${state.modal || ""}`;
}
function heading(title, sub, action = "") {
  return `<div class="page-head"><div><p>مساحتك الذكية للتعلّم</p><h1>${title}</h1><span>${sub}</span></div>${action}</div>`;
}
function stat(icon, n, label, cls = "") {
  return `<div class="stat ${cls}"><i>${icon}</i><div><b>${n}</b><span>${label}</span></div><small>↗ 12%</small></div>`;
}
function course(c) {
  return `<article class="course"><div class="cover ${c.tone}"><span>${c.icon}</span><b>${c.subject}</b><em>⭐ ${c.rating}</em></div><div class="course-info"><small>${c.teacher}</small><h3>${c.title}</h3><p>${c.lessons} درسًا • شهادة إتمام</p><div class="progress"><i style="width:${c.progress}%"></i></div><footer><span>${c.progress}% مكتمل</span><button data-go="lesson" data-course="${c.id}">${c.progress ? "استكمل" : "ابدأ"}</button></footer></div></article>`;
}
function home() {
  return shell(
    `${heading("أهلًا يا يوسف! 👋", "كل خطوة صغيرة اليوم تصنع نجاحًا كبيرًا غدًا.")}<section class="hero"><div><span class="eyebrow">مهمة اليوم • +50 XP</span><h2>كمّل درس النسب المئوية<br>وحافظ على سلسلة إنجازك!</h2><p>تبقّى لك 8 دقائق فقط لإنهاء هدف اليوم.</p><button data-go="lesson">ابدأ المهمة الآن ←</button></div><img src="${A}mascots.png"><div class="hero-orb one"></div><div class="hero-orb two"></div></section><section class="stats">${stat("◉", "82%", "التقدم الأسبوعي", "purple")}${stat("🔥", "7 أيام", "سلسلة التعلّم", "orange")}${stat("⭐", "2,450", "إجمالي النقاط", "yellow")}${stat("✓", "26", "درسًا مكتملًا", "green")}</section><div class="grid two"><section class="panel"><div class="panel-head"><div><h2>تابع التعلّم</h2><p>استكمل من حيث توقفت</p></div><button data-go="courses">عرض الكل</button></div>${courses
      .slice(0, 2)
      .map(
        (c) =>
          `<div class="continue"><div class="mini ${c.tone}">${c.icon}</div><div><b>${c.title}</b><small>${c.subject} • ${c.teacher}</small><div class="progress"><i style="width:${c.progress}%"></i></div></div><strong>${c.progress}%</strong><button data-go="lesson">▶</button></div>`,
      )
      .join(
        "",
      )}</section><section class="panel"><div class="panel-head"><div><h2>تقدمك الأسبوعي</h2><p>45 دقيقة أكثر من الأسبوع الماضي</p></div><select><option>هذا الأسبوع</option></select></div><div class="chart">${[42, 67, 50, 82, 65, 91, 74].map((x, i) => `<div><i style="height:${x}%"></i><span>${["س", "ح", "ن", "ث", "ر", "خ", "ج"][i]}</span></div>`).join("")}</div></section></div><section class="panel"><div class="panel-head"><div><h2>مقترح لك</h2><p>اخترناها بناءً على مستواك واهتماماتك</p></div><button data-go="courses">كل الكورسات ←</button></div><div class="course-grid">${courses.slice(0, 3).map(course).join("")}</div></section>`,
  );
}
function coursesPage() {
  return shell(
    `${heading("كورساتي", "كل موادك ومساراتك التعليمية في مكان واحد.", '<button class="primary" data-toast="تم فتح كتالوج الكورسات">+ اكتشف كورسات جديدة</button>')}<div class="filter"><button class="active">الكل <b>4</b></button><button>قيد الدراسة <b>3</b></button><button>مكتملة <b>1</b></button><div class="search small">⌕ <input placeholder="ابحث في كورساتك"></div></div><div class="course-grid wide">${courses.map(course).join("")}</div>`,
  );
}
function lesson() {
  let c = courses.find((x) => x.id === state.selected) || courses[0];
  return shell(
    `<div class="lesson-top"><button data-go="courses">→ العودة للكورسات</button><span>${c.subject} / الوحدة الثالثة / النسب المئوية</span></div><div class="lesson-layout"><section class="video-panel"><div class="video"><div class="playbtn" data-action="play">▶</div><div class="video-bar"><span>🔊</span><i><b></b></i><time>08:24 / 12:10</time><span>⚙ ⛶</span></div></div><div class="lesson-title"><div><span>الدرس 7 من 18</span><h1>تطبيقات على النسب المئوية</h1><p>نتعلّم اليوم كيف نستخدم النسبة المئوية في مواقف الحياة اليومية.</p></div><button class="heart" data-toast="تمت إضافة الدرس للمفضلة">♡</button></div><div class="tabs"><button class="active">نظرة عامة</button><button>الملفات</button><button>الملاحظات</button><button>النقاش</button></div><div class="teacher"><img src="${A}layan.png"><div><small>معلّمة الكورس</small><b>أ. مريم عبدالله</b><span>مدرّسة رياضيات • 4.9 ⭐</span></div><button data-toast="تمت متابعة المعلّمة">+ متابعة</button></div></section><aside class="playlist"><header><div><b>محتوى الوحدة</b><span>6 من 9 دروس</span></div><div class="progress"><i style="width:67%"></i></div></header>${["مقدمة إلى النسبة المئوية", "تحويل الكسور إلى نسب", "النسبة من عدد", "تطبيقات على النسب المئوية", "الخصومات والأسعار", "اختبار الوحدة"].map((x, i) => `<button class="${i === 3 ? "now" : ""} ${i < 3 ? "done" : ""}"><i>${i < 3 ? "✓" : i === 3 ? "▶" : i === 5 ? "★" : "○"}</i><div><b>${x}</b><small>${i === 5 ? "10 أسئلة" : 7 + i + ":" + (i ? "20" : "45") + " دقيقة"}</small></div>${i === 3 ? "<em>+20 XP</em>" : ""}</button>`).join("")}<footer><button data-action="complete">إكمال الدرس والحصول على 20 XP</button></footer></aside></div>`,
  );
}
const qs = [
  {
    q: "إذا كان سعر القميص 200 جنيه والخصم 15%، فما السعر بعد الخصم؟",
    a: ["170 جنيهًا", "175 جنيهًا", "185 جنيهًا", "150 جنيهًا"],
    ok: 0,
  },
  {
    q: "ما النسبة المئوية المكافئة للكسر 3/4؟",
    a: ["25%", "50%", "75%", "80%"],
    ok: 2,
  },
  {
    q: "عدد زاد من 80 إلى 100. ما نسبة الزيادة؟",
    a: ["20%", "25%", "30%", "80%"],
    ok: 1,
  },
];
function quiz() {
  let q = qs[state.q];
  if (state.q >= qs.length) return result();
  return shell(
    `<div class="quiz-wrap"><div class="quiz-head"><button data-go="home">×</button><div><b>اختبار الوحدة الثالثة</b><span>السؤال ${state.q + 1} من ${qs.length}</span></div><div class="timer">◷ 08:42</div></div><div class="quiz-progress"><i style="width:${(state.q / qs.length) * 100}%"></i></div><section class="question"><span class="qtag">اختيار من متعدد • +10 XP</span><h1>${q.q}</h1><div class="answers">${q.a.map((a, i) => `<button data-answer="${i}"><i>${["أ", "ب", "ج", "د"][i]}</i>${a}</button>`).join("")}</div><footer><button class="muted" data-toast="تم تعليم السؤال للمراجعة">♢ علّم للمراجعة</button><button class="primary" disabled id="next">تأكيد الإجابة</button></footer></section><div class="mascot-note"><img src="${A}layan.png"><div><b>خُذ وقتك يا يوسف!</b><span>اقرأ السؤال بهدوء، أنت تستطيع 💪</span></div></div></div>`,
  );
}
function result() {
  let score = state.answers.filter((a, i) => a === qs[i].ok).length;
  return shell(
    `<div class="result"><div class="trophy">🏆</div><span>أحسنت يا بطل!</span><h1>أنهيت الاختبار بنجاح</h1><div class="score-ring" style="--p:${(score / qs.length) * 100}"><div><b>${Math.round((score / qs.length) * 100)}%</b><small>النتيجة النهائية</small></div></div><div class="result-stats"><div><b>${score}</b><span>إجابة صحيحة</span></div><div><b>${qs.length - score}</b><span>تحتاج مراجعة</span></div><div><b>+${score * 10}</b><span>نقطة XP</span></div></div><div><button class="primary" data-go="errors">راجع أخطاءك</button><button class="muted" data-action="retry">إعادة الاختبار</button></div></div>`,
  );
}
function errors() {
  let rows = [
    ["خصم 15% من 200", "اخترت: 185", "الصحيح: 170", "الرياضيات"],
    ["الكسر المكافئ لـ 0.6", "اخترت: 3/4", "الصحيح: 3/5", "الرياضيات"],
    [
      "وظيفة كريات الدم الحمراء",
      "اخترت: المناعة",
      "الصحيح: نقل الأكسجين",
      "العلوم",
    ],
    ["Past tense of go", "اخترت: goed", "الصحيح: went", "الإنجليزية"],
  ];
  return shell(
    `${heading("بنك الأخطاء", "كل خطأ فرصة جديدة للفهم والتقدّم.", '<button class="primary" data-action="review">ابدأ مراجعة ذكية</button>')}<section class="error-summary"><div><i>!</i><b>5</b><span>أخطاء تحتاج مراجعة</span></div><div><i>✓</i><b>18</b><span>خطأ تم إتقانه</span></div><div><i>↗</i><b>78%</b><span>معدل التحسن</span></div><div class="coach"><img src="${A}adam.png"><p><b>اقتراح آدم</b><span>ركّز على النسب المئوية اليوم لمدة 10 دقائق.</span></p></div></section><div class="filter"><button class="active">الكل</button><button>رياضيات</button><button>علوم</button><button>إنجليزي</button><select><option>الأحدث أولًا</option></select></div><section class="error-list">${rows.map((r, i) => `<article><div class="err-no">${i + 1}</div><div><small>${r[3]} • منذ ${i + 1} أيام</small><h3>${r[0]}</h3><p><span>✕ ${r[1]}</span><b>✓ ${r[2]}</b></p></div><button data-toast="تم فتح شرح السؤال">مراجعة الشرح ←</button></article>`).join("")}</section>`,
  );
}
function games() {
  return shell(
    `${heading("التحديات والألعاب", "تعلّم، نافس أصدقاءك، واجمع نقاطًا أكثر!", '<button class="primary" data-toast="جاري البحث عن منافس مناسب">⚡ تحدٍ سريع</button>')}<section class="battle"><div><span>تحدي اليوم</span><h2>سباق الحساب الذهني</h2><p>أجب عن 10 أسئلة أسرع من منافسك واربح 100 XP.</p><div><button data-toast="تم تسجيلك في تحدي اليوم">ابدأ التحدي</button><small>👥 1,240 طالبًا شاركوا اليوم</small></div></div><div class="versus"><img src="${A}adam.png"><b>VS</b><div class="mystery">؟</div></div></section><h2 class="section-title">ألعاب تعليمية</h2><div class="game-grid">${[
      ["🧩", "لغز الأرقام", "حل الألغاز قبل انتهاء الوقت", "+40 XP"],
      ["🚀", "صاروخ الكلمات", "اختر الكلمة الصحيحة وانطلق", "+35 XP"],
      ["🧠", "ذاكرة العالم", "طابق العناصر واختبر ذاكرتك", "+30 XP"],
    ]
      .map(
        (g, i) =>
          `<article class="game g${i}"><span>${g[0]}</span><h3>${g[1]}</h3><p>${g[2]}</p><footer><b>${g[3]}</b><button data-toast="تم تشغيل ${g[1]}">العب الآن</button></footer></article>`,
      )
      .join("")}</div>`,
  );
}
function store() {
  let items = [
    ["🎩", "قبعة المستكشف", 600],
    ["🛹", "لوح التزلج", 850],
    ["🎧", "سماعة الموسيقى", 450],
    ["⚡", "مضاعف النقاط", 1000],
    ["🌌", "خلفية الفضاء", 750],
    ["🦁", "شارة الشجاع", 500],
  ];
  return shell(
    `${heading("متجر النقاط", "كافئ إنجازك وخصص شخصيتك كما تحب.", '<div class="balance">رصيدك <b>⭐ ${state.points.toLocaleString()}</b></div>')}<div class="store-tabs"><button class="active">الكل</button><button>ملابس</button><button>إكسسوارات</button><button>خلفيات</button><button>مزايا</button></div><div class="shop-grid">${items.map((x, i) => `<article><div class="item i${i}">${x[0]}${i === 1 ? "<em>الأكثر طلبًا</em>" : ""}</div><h3>${x[1]}</h3><p>أضف لمسة جديدة لشخصيتك</p><footer><b>⭐ ${x[2]}</b><button data-buy="${x[2]}" data-name="${x[1]}">شراء</button></footer></article>`).join("")}</div>`,
  );
}
function rank() {
  let people = [
    ["سارة محمد", "3,980", "🥇", "layan.png"],
    ["عمر خالد", "3,620", "🥈", "adam.png"],
    ["يوسف أحمد", "2,450", "🥉", "adam.png"],
    ["ليلى حسن", "2,280", "4", "layan.png"],
    ["آدم علي", "2,150", "5", "adam.png"],
  ];
  return shell(
    `${heading("لوحة المتصدرين", "تقدّم في الترتيب وحافظ على إنجازك الأسبوعي.")}<div class="rank-tabs"><button class="active">الأسبوعي</button><button>الشهري</button><button>كل الوقت</button></div><section class="podium"><div class="second"><img src="${A}adam.png"><i>2</i><b>عمر خالد</b><span>⭐ 3,620</span></div><div class="first"><span>♛</span><img src="${A}layan.png"><i>1</i><b>سارة محمد</b><span>⭐ 3,980</span></div><div class="third"><img src="${A}adam.png"><i>3</i><b>يوسف أحمد</b><span>⭐ 2,450</span></div></section><section class="leader-list">${people.map((p, i) => `<article class="${i === 2 ? "me" : ""}"><strong>${p[2]}</strong><img src="${A}${p[3]}"><div><b>${p[0]} ${i === 2 ? "<em>أنت</em>" : ""}</b><span>${i === 0 ? "🔥 12 يومًا متتاليًا" : "الصف السادس"}</span></div><small>⭐ ${p[1]} XP</small></article>`).join("")}</section>`,
  );
}
function live() {
  return shell(
    `${heading("البث المباشر", "حصص مباشرة وتفاعل لحظي مع أفضل المعلّمين.", '<button class="primary" data-toast="تم عرض الجدول الكامل">عرض الجدول</button>')}<section class="live-now"><div class="live-badge">● مباشر الآن</div><div><span>الرياضيات • الصف السادس</span><h2>حل مسائل النسب والتناسب</h2><p>مع أ. مريم عبدالله</p><div><img src="${A}layan.png"><small>342 طالبًا حاضرون الآن</small></div><button data-toast="تم تجهيز غرفة البث">انضم للحصة الآن</button></div><aside><b>45</b><span>دقيقة متبقية</span></aside></section><h2 class="section-title">الحصص القادمة</h2><div class="upcoming">${[
      ["العلوم", "تجارب على الطاقة", "اليوم • 7:00 م", "mint"],
      ["الإنجليزية", "Conversation Club", "غدًا • 5:30 م", "orange"],
      ["الرياضيات", "مراجعة قبل الاختبار", "الخميس • 6:00 م", "violet"],
    ]
      .map(
        (x) =>
          `<article><i class="${x[3]}">◉</i><div><small>${x[0]}</small><b>${x[1]}</b><span>◷ ${x[2]}</span></div><button data-toast="تم ضبط التذكير">ذكّرني</button></article>`,
      )
      .join("")}</div>`,
  );
}
function parent() {
  return shell(
    `${heading("لوحة ولي الأمر", "نظرة واضحة على أداء يوسف وتقدمه التعليمي.", '<button class="primary" data-toast="تم تنزيل التقرير الأسبوعي">↓ التقرير الأسبوعي</button>')}<div class="child-select"><img src="${A}adam.png"><div><b>يوسف أحمد</b><span>الصف السادس • آخر نشاط منذ 20 دقيقة</span></div><button>تغيير الطالب⌄</button></div><section class="stats parent-stats">${stat("↗", "82%", "التقدم العام", "purple")}${stat("A", "91%", "متوسط الدرجات", "green")}${stat("◷", "6.5 س", "وقت التعلّم", "blue")}${stat("!", "5", "أخطاء للمراجعة", "orange")}</section><div class="grid two"><section class="panel"><div class="panel-head"><div><h2>الأداء خلال الأسبوع</h2><p>إجمالي 6 ساعات و32 دقيقة</p></div><select><option>وقت التعلم</option></select></div><div class="line-chart"><svg viewBox="0 0 600 200"><path d="M10 165 C80 150 90 80 160 110 S250 155 310 80 S410 20 470 75 S540 90 590 35"/><path class="area" d="M10 165 C80 150 90 80 160 110 S250 155 310 80 S410 20 470 75 S540 90 590 35 L590 195 L10 195Z"/></svg></div></section><section class="panel"><div class="panel-head"><div><h2>أداء المواد</h2><p>مقارنة بمتوسط الصف</p></div></div>${[
      ["الرياضيات", 88, "#5b5eea"],
      ["العلوم", 76, "#20bd8e"],
      ["الإنجليزية", 91, "#ff9e45"],
    ]
      .map(
        (x) =>
          `<div class="subject"><span>${x[0]}</span><div class="progress"><i style="width:${x[1]}%;background:${x[2]}"></i></div><b>${x[1]}%</b></div>`,
      )
      .join(
        "",
      )}</section></div><section class="panel"><div class="panel-head"><div><h2>توصيات ذكية لهذا الأسبوع</h2><p>اقتراحات مبنية على أداء يوسف</p></div><button data-toast="تم إنشاء اختبار مخصص">+ إنشاء اختبار ليوسف</button></div><div class="recommend"><article><i>!</i><div><b>مراجعة النسب المئوية</b><span>3 أخطاء متكررة تحتاج 10 دقائق فقط</span></div><button data-go="errors">ابدأ المراجعة</button></article><article><i>★</i><div><b>إنجاز رائع في الإنجليزية</b><span>يوسف ضمن أفضل 10% هذا الأسبوع</span></div><button data-toast="تم إرسال تهنئة ليوسف">أرسل تهنئة</button></article></div></section>`,
  );
}
function admin() {
  let users = [
    ["يوسف أحمد", "طالب", "نشط", "منذ 5 دقائق"],
    ["مريم عبدالله", "معلّمة", "نشط", "الآن"],
    ["خالد محمد", "ولي أمر", "نشط", "منذ ساعة"],
    ["سارة علي", "طالبة", "موقوف", "منذ 4 أيام"],
  ];
  return shell(
    `${heading("لوحة الإدارة", "إدارة المنصة ومتابعة مؤشرات الأداء من مكان واحد.", '<button class="primary" data-toast="تم فتح نموذج إضافة مستخدم">+ مستخدم جديد</button>')}<section class="stats">${stat("♧", "12,480", "إجمالي المستخدمين", "purple")}${stat("▤", "86", "الكورسات النشطة", "green")}${stat("$", "57,900", "إيرادات الشهر", "blue")}${stat("↗", "73%", "معدل الإكمال", "orange")}</section><div class="grid two"><section class="panel"><div class="panel-head"><div><h2>نمو المستخدمين</h2><p>+18% مقارنة بالشهر الماضي</p></div><select><option>آخر 6 أشهر</option></select></div><div class="line-chart"><svg viewBox="0 0 600 200"><path d="M10 170 C80 160 90 125 160 135 S250 115 310 100 S400 85 460 60 S540 70 590 25"/><path class="area" d="M10 170 C80 160 90 125 160 135 S250 115 310 100 S400 85 460 60 S540 70 590 25 L590 195 L10 195Z"/></svg></div></section><section class="panel"><div class="panel-head"><div><h2>توزيع المستخدمين</h2><p>حسب نوع الحساب</p></div></div><div class="donut"><div></div><ul><li><i></i>طلاب <b>9,840</b></li><li><i></i>أولياء أمور <b>2,100</b></li><li><i></i>معلّمون <b>540</b></li></ul></div></section></div><section class="panel table"><div class="panel-head"><div><h2>أحدث المستخدمين</h2><p>الحسابات المسجلة مؤخرًا</p></div><button data-toast="تم عرض جميع المستخدمين">عرض الكل</button></div><table><thead><tr><th>المستخدم</th><th>الدور</th><th>الحالة</th><th>آخر نشاط</th><th></th></tr></thead><tbody>${users.map((u, i) => `<tr><td><img src="${A}${i % 2 ? "layan.png" : "adam.png"}"><b>${u[0]}</b></td><td>${u[1]}</td><td><span class="status ${u[2] === "موقوف" ? "off" : ""}">${u[2]}</span></td><td>${u[3]}</td><td>•••</td></tr>`).join("")}</tbody></table></section>`,
  );
}
function rooms() {
  let rs = [
    ["غرفة الرياضيات الهادئة", "12 طالبًا", "25 دقيقة تركيز", "∑", "violet"],
    ["نادي العلوم", "8 طلاب", "مناقشة مفتوحة", "⚗", "mint"],
    ["English Speaking Room", "16 طالبًا", "محادثة صوتية", "Aa", "orange"],
  ];
  return shell(
    `${heading("غرف المذاكرة", "ذاكر مع زملائك في غرف آمنة ومنظمة.", '<button class="primary" data-room-create>+ أنشئ غرفة</button>')}<section class="focus-banner"><div><span>تقنية بومودورو</span><h2>جلسة تركيز جماعية تبدأ خلال 05:24</h2><p>25 دقيقة مذاكرة، 5 دقائق راحة، مع متابعة آدم أو ليان.</p><button data-room-join>انضم إلى جلسة التركيز</button></div><div class="focus-clock">25<small>دقيقة</small></div></section><div class="room-grid">${rs.map((r, i) => `<article><i class="${r[4]}">${r[3]}</i><div><h3>${r[0]}</h3><p>👥 ${r[1]} • ${r[2]}</p><span>${i ? "متاحة" : "الأكثر نشاطًا"}</span></div><button data-room-join>دخول الغرفة</button></article>`).join("")}</div><section class="panel safety"><h2>🛡 بيئة مذاكرة آمنة</h2><p>الغرف التعليمية مراقبة، ولا تُعرض بيانات شخصية. يمكن الإبلاغ أو المغادرة في أي وقت.</p></section>`,
  );
}
function custom() {
  return shell(
    `${heading("خصّص منصتك", "غيّر شكل التجربة بما يناسب ذوقك وطريقة تعلّمك.")}<div class="custom-grid"><section class="panel character-choice"><h2>اختر مرشدك</h2><p>سيبقى اختيارك محفوظًا في حسابك.</p><div><button class="${state.guide === "adam" ? "selected" : ""}" data-pick-guide="adam"><img src="${A}adam-guide.png"><b>آدم</b><span>هادئ وعملي</span></button><button class="${state.guide === "layan" ? "selected" : ""}" data-pick-guide="layan"><img src="${A}layan-guide.jpg"><b>ليان</b><span>مرحة ومشجعة</span></button></div></section><section class="panel theme-choice"><h2>ألوان المنصة</h2><p>اختر اللون الأقرب لك.</p><div class="theme-dots"><button data-theme="violet" style="--c:#5b5eea"></button><button data-theme="ocean" style="--c:#1487a8"></button><button data-theme="forest" style="--c:#178967"></button><button data-theme="sunset" style="--c:#c56543"></button></div><h3>شكل الأزرار</h3><div class="radius-options"><button data-radius="8">مربع ناعم</button><button data-radius="16">دائري</button><button data-radius="28">كبسولة</button></div><label class="sound-toggle"><span><b>المؤثرات الصوتية</b><small>أصوات النجاح والتنبيه</small></span><input type="checkbox" data-sound ${state.sound ? "checked" : ""}></label></section><section class="panel bg-choice"><h2>الخلفية</h2><div><button data-bg="clean">نظيفة</button><button data-bg="stars">نجوم</button><button data-bg="shapes">أشكال</button></div><div class="preview-card"><img src="${guideImage()}"><div><b>هذه مساحتك يا يوسف</b><span>التعلّم بطريقتك أجمل ✨</span></div></div></section></div>`,
  );
}
function teacher() {
  let approved = state.teacherStatus === "approved";
  return shell(
    `${heading("بوابة المدرس", "إدارة محتواك وطلابك وحصصك من مكان واحد.", '<button class="primary" data-teacher-course ' + (approved ? "" : "disabled") + ">+ إنشاء كورس</button>")}<section class="teacher-status ${approved ? "approved" : "pending"}"><i>${approved ? "✓" : "◷"}</i><div><b>${approved ? "حسابك معتمد من الإدارة" : "حسابك قيد مراجعة الأدمن العام"}</b><span>${approved ? "يمكنك الآن نشر الكورسات واستقبال الطلاب والمدفوعات." : "يمكنك تجهيز المحتوى كمسودة، ولن يظهر للطلاب قبل الموافقة."}</span></div><button data-go="approvals">متابعة الطلب</button></section><section class="stats">${stat("▤", "6", "الكورسات", "purple")}${stat("♧", "1,284", "إجمالي الطلاب", "green")}${stat("$", "18,450", "أرباح الشهر", "blue")}${stat("★", "4.9", "تقييم المدرس", "orange")}</section><div class="teacher-actions"><button data-teacher-course><i>＋</i><b>إضافة كورس</b><span>العنوان، الأقسام، السعر والصورة</span></button><button data-teacher-lesson><i>▶</i><b>رفع درس</b><span>فيديو محمي، ملف أو واجب</span></button><button data-teacher-live><i>●</i><b>إنشاء حصة مباشرة</b><span>الموعد والدعوات وغرفة البث</span></button><button data-teacher-invite><i>✉</i><b>دعوة الطلاب</b><span>رابط أو كود دعوة خاص</span></button></div><section class="panel teacher-courses"><div class="panel-head"><div><h2>الكورسات الخاصة بك</h2><p>النشر النهائي يحتاج موافقة الإدارة</p></div><button data-teacher-course>+ كورس جديد</button></div>${[
      ["أساسيات الجبر للصف السادس", "18 درسًا", "250 ر.س", "منشور", "72%"],
      ["الرياضيات الممتعة", "12 درسًا", "180 ر.س", "مراجعة الإدارة", "45%"],
      ["مراجعة الاختبار النهائي", "8 دروس", "مجاني", "مسودة", "15%"],
    ]
      .map(
        (x, i) =>
          `<article><div class="teacher-cover ${["violet", "mint", "orange"][i]}">∑</div><div><h3>${x[0]}</h3><p>${x[1]} • ${x[2]}</p><div class="progress"><i style="width:${x[4]}"></i></div></div><span class="course-state s${i}">${x[3]}</span><button>•••</button></article>`,
      )
      .join("")}</section>`,
  );
}
function approvals() {
  let pending = state.teacherStatus !== "approved";
  return shell(
    `${heading("اعتمادات الأدمن العام", "مراجعة المعلمين والمحتوى قبل إتاحته للطلاب.")}<section class="approval-summary"><div><b>${pending ? "3" : "2"}</b><span>طلبات معلمين</span></div><div><b>7</b><span>كورسات للمراجعة</span></div><div><b>4</b><span>حصص بانتظار الاعتماد</span></div></section><div class="filter"><button class="active">المعلمون</button><button>الكورسات</button><button>الحصص المباشرة</button><button>المرفوضة</button></div><section class="approval-list">${pending ? `<article class="highlight"><img src="${A}layan.png"><div><small>طلب معلم جديد • منذ ساعتين</small><h3>أ. مريم عبدالله</h3><p>مدرسة رياضيات • خبرة 8 سنوات • الهوية والشهادات مرفقة</p><span>✓ الهوية موثقة &nbsp; ✓ المؤهل مرفق &nbsp; ✓ نموذج الدرس جاهز</span></div><button data-teacher-review>مراجعة الطلب</button></article>` : '<article class="approved-row"><i>✓</i><div><h3>تم اعتماد أ. مريم عبدالله</h3><p>أصبح حساب المدرس نشطًا ويمكنه إرسال المحتوى للمراجعة والنشر.</p></div><span>معتمد</span></article>'}<article><img src="${A}adam.png"><div><small>طلب معلم جديد • أمس</small><h3>أ. أحمد سامي</h3><p>مدرس علوم • خبرة 5 سنوات</p></div><button>مراجعة الطلب</button></article></section><section class="panel governance"><h2>مسار الموافقة الإلزامي</h2><div><span>1<b>تسجيل المدرس والتحقق</b></span><i>←</i><span>2<b>مراجعة الأدمن العام</b></span><i>←</i><span>3<b>مراجعة كل كورس</b></span><i>←</i><span>4<b>النشر للطلاب</b></span></div></section>`,
  );
}
function adminUnified() {
  let pending = state.teacherStatus !== "approved";
  return shell(
    `${heading("لوحة الأدمن العام", "التحكم الكامل في المستخدمين والمحتوى والاعتمادات والحماية.", '<button class="primary" data-toast="تم فتح نموذج إضافة مستخدم">+ مستخدم جديد</button>')}<section class="stats">${stat("♧", "12,480", "إجمالي المستخدمين", "purple")}${stat("▤", "86", "الكورسات النشطة", "green")}${stat("◷", pending ? "3" : "2", "طلبات المدرسين", "orange")}${stat("$", "57,900", "إيرادات الشهر", "blue")}</section><div class="admin-tabs"><button class="active">نظرة عامة</button><button>المعلمون والاعتمادات</button><button>الكورسات</button><button>الحصص المباشرة</button><button>الحماية</button><button>المستخدمون</button></div><section class="panel admin-approval"><div class="panel-head"><div><h2>اعتمادات المدرسين والمحتوى</h2><p>لا يمكن لأي مدرس أو كورس أو حصة أن تُنشر دون اعتماد الأدمن العام</p></div><span>${pending ? "3 طلبات جديدة" : "2 طلب جديد"}</span></div>${pending ? `<article class="highlight"><img src="${A}layan.png"><div><small>طلب مدرس جديد • منذ ساعتين</small><h3>أ. مريم عبدالله</h3><p>مدرسة رياضيات • خبرة 8 سنوات • الهوية والشهادات مرفقة</p><span>✓ الهوية موثقة &nbsp; ✓ المؤهل مرفق &nbsp; ✓ نموذج الدرس جاهز</span></div><button data-teacher-review>مراجعة واعتماد</button></article>` : `<article class="approved-row"><i>✓</i><div><h3>تم اعتماد أ. مريم عبدالله</h3><p>يمكنها تجهيز الكورسات، وتظل كل مادة جديدة خاضعة لمراجعة الإدارة.</p></div><span>معتمد</span></article>`}<article><div class="approval-icon">▤</div><div><small>كورس جديد • منذ 4 ساعات</small><h3>الرياضيات الممتعة — أ. أحمد سامي</h3><p>12 درسًا • السعر 180 ر.س • الفيديوهات جاهزة للمراجعة</p></div><button data-toast="تم فتح مراجعة الكورس">مراجعة الكورس</button></article><article><div class="approval-icon">●</div><div><small>حصة مباشرة • غدًا 6:00 م</small><h3>مراجعة الاختبار النهائي</h3><p>240 طالبًا مدعوًا • المدة 60 دقيقة</p></div><button data-toast="تم اعتماد موعد الحصة">اعتماد الحصة</button></article></section><div class="grid two"><section class="panel"><div class="panel-head"><div><h2>مسار الموافقة</h2><p>حوكمة النشر الإلزامية</p></div></div><div class="approval-flow"><span>1<b>توثيق المدرس</b></span><i>←</i><span>2<b>اعتماد الأدمن</b></span><i>←</i><span>3<b>مراجعة المحتوى</b></span><i>←</i><span>4<b>النشر</b></span></div></section><section class="panel security-overview"><div class="panel-head"><div><h2>مراقبة حماية المحتوى</h2><p>آخر 24 ساعة</p></div></div><div><span><b>2,841</b>جلسة فيديو محمية</span><span><b>17</b>محاولة تنزيل محظورة</span><span><b>4</b>تنبيهات مشاركة حساب</span></div></section></div>`,
  );
}
function placement() {
  return shell(
    `${heading("اختبار تحديد المستوى", "مسار شخصي يبدأ من مستواك الحقيقي.", '<button class="primary" data-placement>ابدأ الاختبار</button>')}<section class="placement-hero"><div><span>15 دقيقة • 20 سؤالًا</span><h2>لنكتشف نقاط قوتك معًا</h2><p>يتكيف الاختبار مع إجاباتك، ثم يبني آدم أو ليان خطة تعلم مناسبة.</p><div><b>رياضيات</b><b>لغة</b><b>منطق</b></div></div><img src="${guideImage()}"></section><div class="grid two"><section class="panel"><h2>كيف يعمل؟</h2><ol class="clean-list"><li>أسئلة تبدأ من مستوى صفك</li><li>الصعوبة تتكيف تلقائيًا</li><li>تحليل نقاط القوة والضعف</li><li>خطة تعلم مقترحة فورًا</li></ol></section><section class="panel"><h2>آخر نتيجة</h2><div class="level-result"><b>B1</b><span>مستوى متوسط متقدم</span><small>ننصح بمسار علاج الكسور والنسب</small></div></section></div>`,
  );
}
function paths() {
  let ps = [
    ["تأسيس الرياضيات", "12 أسبوعًا", 68, "∑"],
    ["علاج ضعف الكسور", "4 أسابيع", 34, "½"],
    ["الاستعداد للاختبار النهائي", "6 أسابيع", 12, "★"],
  ];
  return shell(
    `${heading("مسارات التعلم", "خطة واضحة من مستواك الحالي إلى هدفك.", '<button class="primary" data-placement>تحديث مستوى الطالب</button>')}<div class="learning-paths">${ps.map((p, i) => `<article><div class="path-icon ${["violet", "mint", "orange"][i]}">${p[3]}</div><div><span>المسار ${i + 1}</span><h2>${p[0]}</h2><p>${p[1]} • ${8 + i * 3} وحدة تعليمية</p><div class="progress"><i style="width:${p[2]}%"></i></div><small>${p[2]}% مكتمل</small></div><button data-go="lesson">${p[2] ? "استكمل" : "ابدأ"}</button></article>`).join("")}</div>`,
  );
}
function safety() {
  return shell(
    `${heading("السلامة والبلاغات", "بيئة تعليمية آمنة للأطفال والأسر.", '<button class="primary" data-report>+ تقديم بلاغ</button>')}<section class="stats">${stat("⚑", "12", "بلاغًا مفتوحًا", "orange")}${stat("✓", "94%", "حُل خلال 24 ساعة", "green")}${stat("♧", "3", "محادثات تحت المراجعة", "purple")}${stat("🛡", "100%", "الجلسات مراقبة", "blue")}</section><div class="grid two"><section class="panel"><h2>ضوابط التواصل</h2><div class="safety-rules"><span>✓ لا محادثات خاصة غير مراقبة</span><span>✓ ولي الأمر يمكنه مراجعة التواصل</span><span>✓ فلترة الكلمات والروابط</span><span>✓ منع مشاركة أرقام الهاتف</span><span>✓ زر إبلاغ سريع داخل كل جلسة</span></div></section><section class="panel"><h2>أحدث البلاغات</h2>${[
      ["#R-1042", "خطأ في إجابة", "قيد المراجعة"],
      ["#R-1039", "مشكلة بث", "تم الحل"],
      ["#R-1031", "محتوى غير مناسب", "مغلق"],
    ]
      .map(
        (x) =>
          `<div class="report-row"><b>${x[0]}</b><span>${x[1]}</span><em>${x[2]}</em></div>`,
      )
      .join("")}</section></div>`,
  );
}
function finance() {
  return shell(
    `${heading("المحافظ والمدفوعات", "إدارة الأموال والعمولات والاستردادات بشفافية.", '<button class="primary" data-toast="تم تنزيل كشف الحساب">↓ كشف الحساب</button>')}<section class="wallets"><article><span>محفظة ولي الأمر</span><b>1,240 ر.س</b><small>رصيد متاح للشراء</small></article><article><span>محفظة المدرس</span><b>18,450 ر.س</b><small>14,100 متاح للسحب</small></article><article><span>عمولة المنصة</span><b>8,920 ر.س</b><small>هذا الشهر</small></article><article><span>مبالغ معلّقة</span><b>3,260 ر.س</b><small>فترة الاسترداد</small></article></section><section class="panel table"><div class="panel-head"><div><h2>آخر المعاملات</h2><p>الفواتير والتحويلات والاسترداد</p></div><button data-refund>طلب استرداد</button></div><table><thead><tr><th>العملية</th><th>الطرف</th><th>القيمة</th><th>الحالة</th></tr></thead><tbody><tr><td>شراء كورس</td><td>ولي أمر يوسف</td><td>250 ر.س</td><td><span class="status">مكتمل</span></td></tr><tr><td>عمولة مدرس</td><td>أ. مريم</td><td>175 ر.س</td><td><span class="status">معلّق</span></td></tr><tr><td>استرداد</td><td>سارة علي</td><td>180 ر.س</td><td><span class="status off">مراجعة</span></td></tr></tbody></table></section>`,
  );
}
function certificates() {
  return shell(
    `${heading("الشهادات الموثقة", "كل إنجاز قابل للتحقق برقم وQR فريد.")}<section class="certificate-card"><div><span>شهادة إتمام</span><h1>أساسيات الجبر للصف السادس</h1><p>تُمنح إلى <b>يوسف أحمد</b> بعد اجتياز المسار بنسبة 91%</p><small>رقم التحقق: NJH-2026-004821</small><button data-toast="تم تنزيل الشهادة">تنزيل الشهادة</button></div><div class="qr">▦<small>تحقق</small></div></section><section class="panel"><div class="panel-head"><div><h2>إدارة الشهادات</h2><p>الإصدار والتحقق والإلغاء</p></div><button data-verify>التحقق من شهادة</button></div><div class="cert-list"><span><b>NJH-2026-004821</b>نشطة • يوسف أحمد</span><span><b>NJH-2026-004799</b>نشطة • سارة محمد</span><span><b>NJH-2026-004655</b>ملغاة • مراجعة إدارية</span></div></section>`,
  );
}
function audit() {
  let logs = [
    ["الأدمن العام", "اعتماد مدرس", "أ. مريم عبدالله", "الآن"],
    ["ولي الأمر", "دخول بالنيابة", "حساب يوسف أحمد", "منذ 8 دقائق"],
    ["أ. مريم", "إرسال كورس للمراجعة", "الرياضيات الممتعة", "منذ ساعة"],
    ["النظام", "منع محاولة تنزيل", "جلسة فيديو #8291", "منذ ساعتين"],
    ["الأدمن المالي", "موافقة على استرداد", "180 ر.س", "أمس"],
  ];
  return shell(
    `${heading("سجل العمليات Audit Log", "سجل غير قابل للتعديل لكل إجراء حساس.", '<button class="primary" data-toast="تم تصدير السجل">تصدير CSV</button>')}<div class="filter"><button class="active">كل الأنشطة</button><button>دخول بالنيابة</button><button>موافقات</button><button>مالية</button><button>أمان</button></div><section class="audit-list">${logs.map((l, i) => `<article><i>${["✓", "♧", "▤", "🛡", "$"][i]}</i><div><b>${l[1]}</b><span>${l[0]} • ${l[2]}</span></div><small>${l[3]}<br>IP: 10.24.8.${11 + i}</small></article>`).join("")}</section>`,
  );
}
function controls() {
  return shell(
    `${heading("الرقابة الأبوية", "تجربة آمنة ومتوازنة تناسب أسرتك.", '<button class="primary" data-toast="تم حفظ الإعدادات">حفظ التغييرات</button>')}<div class="controls-grid"><section class="panel"><h2>وقت الاستخدام</h2><label class="setting-row"><span><b>الحد اليومي</b><small>بعده تتوقف الألعاب وتظل الدروس متاحة</small></span><select><option>90 دقيقة</option><option>60 دقيقة</option><option>120 دقيقة</option></select></label><label class="setting-row"><span><b>وقت النوم</b><small>منع الإشعارات والأنشطة</small></span><input type="time" value="21:30"></label><label class="setting-row"><span><b>أيام الدراسة</b><small>الأحد إلى الخميس</small></span><input type="checkbox" checked></label></section><section class="panel"><h2>الخصوصية والتفاعل</h2>${[
      ["السماح بالتحديات الجماعية", true],
      ["السماح بغرف المذاكرة", true],
      ["السماح بالمحادثات التعليمية", true],
      ["إظهار الاسم الكامل للطلاب", false],
      ["السماح بالشراء دون موافقة", false],
    ]
      .map(
        (x) =>
          `<label class="setting-row"><span><b>${x[0]}</b><small>${x[1] ? "مفعّل حاليًا" : "يتطلب موافقة ولي الأمر"}</small></span><input type="checkbox" ${x[1] ? "checked" : ""}></label>`,
      )
      .join(
        "",
      )}</section><section class="panel"><h2>سقف الإنفاق</h2><div class="spend-limit"><b>150 ر.س</b><span>الحد الشهري • تم استخدام 40 ر.س</span><div class="progress"><i style="width:27%"></i></div></div><button data-toast="تم إرسال رمز تأكيد لولي الأمر">تغيير الحد</button></section><section class="panel"><h2>تقارير الأسرة</h2><label class="setting-row"><span><b>التقرير الأسبوعي</b><small>كل جمعة الساعة 6 مساءً</small></span><input type="checkbox" checked></label><label class="setting-row"><span><b>تنبيه انخفاض المستوى</b><small>عند انخفاض الدرجة تحت 70%</small></span><input type="checkbox" checked></label><label class="setting-row"><span><b>إشعار تعديل مهم</b><small>عند تغيير ولي الأمر إعدادات الطالب</small></span><input type="checkbox" checked></label></section></div>`,
  );
}
function interventions() {
  let alerts = [
    [
      "يوسف أحمد",
      "كرر خطأ النسب المئوية 3 مرات",
      "أولوية مرتفعة",
      "مراجعة 10 دقائق",
    ],
    ["نور خالد", "لم تدخل منذ 5 أيام", "متابعة", "إرسال تذكير"],
    ["سارة محمد", "تحسن مستواها 22%", "إنجاز", "إرسال تهنئة"],
    ["عمر علي", "شاهد الدرس 4 مرات دون اجتياز", "دعم", "جلسة فردية"],
  ];
  return shell(
    `${heading("التدخل المبكر", "تنبيهات ذكية تساعد المدرس قبل أن يتراجع الطالب.")}<section class="intervention-list">${alerts.map((a, i) => `<article class="a${i}"><img src="${A}${i % 2 ? "layan.png" : "adam.png"}"><div><small>${a[2]}</small><h3>${a[0]}</h3><p>${a[1]}</p></div><button data-toast="تم تنفيذ الإجراء وتسجيله">${a[3]}</button></article>`).join("")}</section><div class="grid two"><section class="panel"><h2>قواعد التنبيه</h2><div class="safety-rules"><span>✓ توقف الطالب عن الدخول 3 أيام</span><span>✓ تكرار الخطأ نفسه 3 مرات</span><span>✓ انخفاض متوسط الدرجة 15%</span><span>✓ عدم تسليم واجبين</span><span>✓ تحسن يستحق التشجيع</span></div></section><section class="panel"><h2>خطة الدعم المقترحة</h2><p>أنشأ النظام 8 جلسات مراجعة و3 رسائل لأولياء الأمور هذا الأسبوع.</p><button data-toast="تمت مراجعة خطة التدخل">مراجعة الخطة</button></section></div>`,
  );
}
function security() {
  return shell(
    `${heading("الأمان والأجهزة", "حماية الحسابات والمحتوى والجلسات.", '<button class="primary" data-toast="تم تشغيل فحص الأمان">تشغيل فحص الأمان</button>')}<section class="security-score"><div class="score-ring" style="--p:88"><div><b>88%</b><small>مستوى الحماية</small></div></div><div><h2>حماية قوية</h2><p>فعّل المصادقة الثنائية للحسابات المالية للوصول إلى 100%.</p><span>✓ كلمات المرور مشفرة</span><span>✓ النسخ الاحتياطي يعمل</span><span>✓ روابط الفيديو مؤقتة</span><span>! حسابان بدون 2FA</span></div></section><div class="grid two"><section class="panel"><h2>المصادقة الثنائية 2FA</h2>${[
      ["الأدمن العام", "مفعلة"],
      ["الأدمن المالي", "غير مفعلة"],
      ["أ. مريم عبدالله", "مفعلة"],
    ]
      .map(
        (x) =>
          `<div class="device-row"><span><b>${x[0]}</b><small>${x[1]}</small></span><button data-toast="تم إرسال إعدادات التحقق">إدارة</button></div>`,
      )
      .join("")}</section><section class="panel"><h2>الأجهزة والجلسات</h2>${[
      ["Windows • Chrome", "الرياض • الآن"],
      ["iPhone 15", "الدمام • منذ ساعتين"],
      ["Android Tablet", "جدة • أمس"],
    ]
      .map(
        (x, i) =>
          `<div class="device-row"><span><b>${x[0]}</b><small>${x[1]}</small></span><button data-toast="تم إنهاء الجلسة">${i ? "إنهاء" : "الحالي"}</button></div>`,
      )
      .join(
        "",
      )}</section></div><section class="panel protection-grid"><div><b>HLS مشفّر</b><span>تجزئة الفيديو ومنع الرابط المباشر</span></div><div><b>Signed URLs</b><span>رابط مؤقت لكل جلسة</span></div><div><b>علامة مائية</b><span>اسم الطالب ورقم الحساب</span></div><div><b>كشف مشاركة الحساب</b><span>تنبيه عند تعدد الأجهزة</span></div><div><b>نسخ احتياطي</b><span>يومي ومشفّر</span></div><div><b>سجل المحاولات</b><span>17 محاولة محظورة اليوم</span></div></section>`,
  );
}
function growth() {
  return shell(
    `${heading("الباقات والإحالات", "نماذج مرنة للاشتراك والنمو.", '<button class="primary" data-toast="تم فتح إنشاء كوبون">+ كوبون خصم</button>')}<section class="plans"><article><span>كورس منفرد</span><b>250 ر.س</b><small>دفع مرة واحدة</small><button>إدارة</button></article><article class="popular"><em>الأكثر اختيارًا</em><span>الباقة الشهرية</span><b>99 ر.س</b><small>كل المواد الأساسية</small><button>إدارة</button></article><article><span>الباقة العائلية</span><b>179 ر.س</b><small>حتى 3 أطفال</small><button>إدارة</button></article><article><span>المدارس والمؤسسات</span><b>حسب العدد</b><small>تقارير وإدارة مركزية</small><button>تواصل</button></article></section><div class="grid two"><section class="panel"><h2>التجربة المجانية</h2><div class="safety-rules"><span>✓ درس كامل مجاني</span><span>✓ اختبار قصير</span><span>✓ تجربة آدم أو ليان</span><span>✓ لعبة تعليمية واحدة</span><span>✓ تقرير مبسط لولي الأمر</span></div><button data-toast="تم تحديث إعدادات التجربة">إعداد التجربة</button></section><section class="panel"><h2>نظام الإحالة</h2><div class="referral"><b>NAJEH-YOUSEF-82</b><button data-toast="تم نسخ كود الدعوة">نسخ</button></div><p>10% خصم للمدعو و200 نقطة للداعي بعد أول عملية شراء.</p><div class="mini-stats"><div><b>248</b><small>دعوة</small></div><div><b>91</b><small>اشتراكًا</small></div><div><b>36%</b><small>تحويل</small></div></div></section></div>`,
  );
}
function policies() {
  let docs = [
    ["سياسة الخصوصية", "محدثة", "20 يوليو 2026"],
    ["شروط استخدام الطالب", "محدثة", "20 يوليو 2026"],
    ["موافقة ولي الأمر", "إلزامية", "18 يوليو 2026"],
    ["اتفاقية المدرس", "مراجعة قانونية", "15 يوليو 2026"],
    ["سياسة الاسترداد", "محدثة", "12 يوليو 2026"],
    ["حقوق الملكية والمحتوى", "إلزامية", "10 يوليو 2026"],
    ["قواعد البث والتواصل", "إلزامية", "8 يوليو 2026"],
  ];
  return shell(
    `${heading("السياسات والاتفاقيات", "حوكمة واضحة تحمي المنصة وجميع مستخدميها.")}<section class="policy-list">${docs.map((d, i) => `<article><i>§</i><div><h3>${d[0]}</h3><span>${d[1]} • ${d[2]}</span></div><button data-toast="تم فتح المستند">عرض وتعديل</button><em>${i === 2 || i === 3 ? "يتطلب توقيعًا" : "منشور"}</em></article>`).join("")}</section><section class="panel"><h2>الموافقات القانونية</h2><p>99.2% من أولياء الأمور وافقوا على أحدث نسخة. 14 مدرسًا يحتاجون إعادة توقيع الاتفاقية.</p><button data-toast="تم إرسال طلبات إعادة التوقيع">إرسال تذكير</button></section>`,
  );
}
function assignments() {
  let as = [
    ["واجب النسب المئوية", "الرياضيات", "اليوم 8:00 م", "قيد الحل"],
    ["تقرير الطاقة المتجددة", "العلوم", "غدًا 6:00 م", "لم يبدأ"],
    ["English Writing Task", "الإنجليزية", "الخميس", "تم التسليم"],
  ];
  return shell(
    `${heading("الواجبات والتسليمات", "تابع المطلوب وسلّم أعمالك في موعدها.", '<button class="primary" data-new-assignment>+ إنشاء واجب</button>')}<section class="assignment-list">${as.map((x, i) => `<article><i class="${["violet", "mint", "orange"][i]}">${["∑", "⚗", "Aa"][i]}</i><div><small>${x[1]}</small><h3>${x[0]}</h3><p>آخر موعد: ${x[2]}</p></div><span class="as${i}">${x[3]}</span><button data-toast="تم فتح الواجب">${i === 2 ? "عرض التصحيح" : "متابعة"}</button></article>`).join("")}</section><section class="panel"><h2>التسليم والتصحيح</h2><div class="assignment-flow"><span>إنشاء الواجب</span><i>←</i><span>تسليم الطالب</span><i>←</i><span>تصحيح آلي أو يدوي</span><i>←</i><span>تعليق وإعادة تسليم</span></div></section>`,
  );
}
function calendar() {
  return shell(
    `${heading("التقويم والحضور", "كل مواعيد التعلم في مكان واحد.", '<button class="primary" data-toast="تمت مزامنة التقويم">مزامنة التقويم</button>')}<div class="calendar-layout"><section class="panel month"><header><button>‹</button><h2>يوليو 2026</h2><button>›</button></header><div class="week">${["أحد", "اثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"].map((x) => `<b>${x}</b>`).join("")}</div><div class="days">${Array.from({ length: 35 }, (_, i) => `<button class="${[8, 14, 20, 24].includes(i) ? "event" : ""} ${i === 20 ? "today" : ""}">${i < 3 ? "" : i - 2}</button>`).join("")}</div></section><aside class="panel agenda"><h2>مواعيد اليوم</h2><article><b>05:00 م</b><span>اختبار الرياضيات</span></article><article><b>06:30 م</b><span>حصة العلوم المباشرة</span></article><article><b>08:00 م</b><span>تسليم الواجب</span></article><h2>الحضور</h2><div class="attendance"><b>92%</b><span>مدة حضور فعلية</span><small>تم التحقق عبر التفاعل داخل الحصة</small></div></aside></div>`,
  );
}
function questions() {
  return shell(
    `${heading("بنك الأسئلة المركزي", "أسئلة مصنفة ومعتمدة وقابلة للتحليل.", '<button class="primary" data-new-question>+ سؤال جديد</button>')}<section class="stats">${stat("?", "8,420", "إجمالي الأسئلة", "purple")}${stat("✓", "7,950", "معتمدة", "green")}${stat("◷", "218", "قيد المراجعة", "orange")}${stat("!", "34", "تحتاج تحسينًا", "blue")}</section><div class="filter"><button class="active">الكل</button><button>رياضيات</button><button>علوم</button><button>لغة</button><select><option>كل مستويات الصعوبة</option></select></div><section class="question-bank">${[
      ["ما النسبة المئوية المكافئة للكسر 3/4؟", "متوسط", "82%", "معتمد"],
      ["إذا كان س = 5، فما قيمة 3س + 2؟", "سهل", "94%", "معتمد"],
      ["فسّر انتقال الطاقة في السلسلة الغذائية", "متقدم", "41%", "مراجعة"],
    ]
      .map(
        (x, i) =>
          `<article><i>${i + 1}</i><div><small>الرياضيات • الصف السادس • ${x[1]}</small><h3>${x[0]}</h3><span>معدل الإجابة الصحيحة: ${x[2]} • استخدم ${120 + i * 44} مرة</span></div><em>${x[3]}</em><button>•••</button></article>`,
      )
      .join("")}</section>`,
  );
}
function authoring() {
  return shell(
    `${heading("محرر الدروس التفاعلي", "أنشئ درسًا غنيًا ثم عاينه قبل إرساله للإدارة.", '<button class="primary" data-submit-content>إرسال للمراجعة</button>')}<div class="author-layout"><aside class="author-tools"><button data-block="text">T نص</button><button data-block="image">▧ صورة</button><button data-block="video">▶ فيديو</button><button data-block="quiz">? سؤال</button><button data-block="drag">↔ سحب وإفلات</button><button data-block="equation">∑ معادلة</button><button data-block="file">▤ ملف</button></aside><section class="lesson-canvas"><span>الوحدة 3 • الدرس 7</span><h1 contenteditable="true">تطبيقات على النسب المئوية</h1><p contenteditable="true">اضغط هنا لكتابة مقدمة الدرس...</p><div class="canvas-video">▶<small>أضف فيديو مع أسئلة داخلية ونقاط توقف</small></div><button class="add-block" data-block="menu">+ إضافة مكوّن جديد</button></section><aside class="author-settings"><h3>إعدادات الدرس</h3><label>الفئة<select><option>الصف السادس</option></select></label><label>المدة<input value="12 دقيقة"></label><label>الإكمال<select><option>مشاهدة + اختبار</option></select></label><h3>المعاينة</h3><button data-toast="تم فتح معاينة الطالب">معاينة كطالب</button><button data-toast="تم حفظ المسودة">حفظ المسودة</button></aside></div>`,
  );
}
function institutions() {
  return shell(
    `${heading("بوابة المدارس والمؤسسات", "إدارة الفصول والمحتوى والتقارير على مستوى المؤسسة.", '<button class="primary" data-toast="تم فتح إضافة مدرسة">+ مؤسسة جديدة</button>')}<section class="institution-hero"><div><span>مدارس المستقبل الأهلية</span><h2>1,820 طالبًا • 74 مدرسًا • 62 فصلًا</h2><p>الاشتراك المؤسسي نشط حتى 31 أغسطس 2027</p></div><button data-toast="تم تنزيل تقرير المؤسسة">التقرير التنفيذي</button></section><section class="stats">${stat("♧", "1,820", "الطلاب", "purple")}${stat("♟", "74", "المدرسون", "green")}${stat("▥", "62", "الفصول", "blue")}${stat("↗", "86%", "معدل الإكمال", "orange")}</section><div class="institution-actions"><button data-toast="تم فتح الاستيراد">رفع الطلاب CSV</button><button data-toast="تم فتح توزيع الكورسات">توزيع الكورسات</button><button data-toast="تم فتح إدارة الفصول">إدارة الفصول</button><button data-toast="تم فتح تخصيص الهوية">الشعار والألوان</button><button data-toast="تم فتح الصلاحيات">مدير المدرسة والمشرفون</button></div>`,
  );
}
function support() {
  return shell(
    `${heading("مركز الدعم والتذاكر", "كل مشكلة لها رقم ومسؤول ووقت حل محدد.", '<button class="primary" data-new-ticket>+ تذكرة جديدة</button>')}<section class="support-kpis">${[
      ["متوسط الرد", "8 دقائق"],
      ["متوسط الحل", "2.4 ساعة"],
      ["الرضا", "96%"],
      ["ضمن SLA", "94%"],
    ]
      .map((x) => `<div><span>${x[0]}</span><b>${x[1]}</b></div>`)
      .join("")}</section><section class="ticket-list">${[
      [
        "#T-8421",
        "مشكلة في تشغيل الفيديو",
        "تقني",
        "قيد المعالجة",
        "منذ 12 دقيقة",
      ],
      ["#T-8418", "استفسار عن الاسترداد", "مالي", "بانتظار العميل", "منذ ساعة"],
      ["#T-8399", "تعديل بيانات الطالب", "حسابات", "تم الحل", "أمس"],
    ]
      .map(
        (x, i) =>
          `<article><b>${x[0]}</b><div><h3>${x[1]}</h3><span>${x[2]} • ${x[4]}</span></div><em class="t${i}">${x[3]}</em><button>عرض</button></article>`,
      )
      .join("")}</section>`,
  );
}
function notifications() {
  return shell(
    `${heading("مركز الإشعارات", "رسائل موحدة عبر القنوات وفي الوقت المناسب.", '<button class="primary" data-toast="تم فتح إنشاء إشعار">+ إشعار جديد</button>')}<div class="channel-grid">${[
      ["داخل المنصة", "12,840", "98%"],
      ["البريد الإلكتروني", "8,210", "71%"],
      ["رسائل الهاتف", "2,940", "86%"],
      ["واتساب", "1,280", "92%"],
    ]
      .map(
        (x, i) =>
          `<article><i>${["♢", "✉", "▯", "💬"][i]}</i><b>${x[0]}</b><span>${x[1]} مرسل</span><small>${x[2]} تم فتحه</small></article>`,
      )
      .join(
        "",
      )}</div><section class="panel"><h2>قواعد الإرسال</h2><div class="safety-rules"><span>✓ لا إشعارات للطفل بعد وقت النوم</span><span>✓ موافقة ولي الأمر على واتساب والرسائل</span><span>✓ قوالب معتمدة من الأدمن</span><span>✓ سجل الاستلام والفتح</span><span>✓ تفضيلات منفصلة لكل مستخدم</span></div></section>`,
  );
}
function accessibility() {
  return shell(
    `${heading("إمكانية الوصول والإنترنت الضعيف", "تجربة تعليمية متاحة للجميع.")}<div class="access-grid"><section class="panel"><h2>إعدادات العرض</h2>${[
      ["تكبير الخط", "100%"],
      ["تباين عالٍ", "غير مفعل"],
      ["تقليل الحركات", "غير مفعل"],
      ["ألوان مناسبة لضعف التمييز", "غير مفعل"],
    ]
      .map(
        (x, i) =>
          `<label class="setting-row"><span><b>${x[0]}</b><small>${x[1]}</small></span>${i ? '<input type="checkbox" data-access>' : '<input type="range" min="90" max="140" value="100" data-font-size>'}</label>`,
      )
      .join(
        "",
      )}</section><section class="panel"><h2>الصوت والنص</h2><label class="setting-row"><span><b>نص مكتوب للفيديو</b><small>Captions عربية</small></span><input type="checkbox" checked></label><label class="setting-row"><span><b>قارئ الشاشة</b><small>تحسين ترتيب القراءة</small></span><input type="checkbox" checked></label><label class="setting-row"><span><b>سرعة صوت المرشد</b><small>0.9×</small></span><input type="range" min="50" max="150" value="90"></label></section><section class="panel network-mode"><h2>وضع الإنترنت الضعيف</h2><div><b>تلقائي</b><span>يتم تخفيض جودة الفيديو وحفظ التقدم محليًا</span></div><button data-toast="تم تشغيل وضع البيانات المنخفضة">تشغيل الآن</button><ul><li>استكمال رفع الواجب تلقائيًا</li><li>مزامنة عند عودة الاتصال</li><li>جودة فيديو تكيفية</li><li>PWA قابلة للتثبيت</li></ul></section></div>`,
  );
}
function quality() {
  return shell(
    `${heading("جودة المحتوى", "قرارات مبنية على التعلم والجودة وليس التقييم فقط.")}<section class="quality-table"><header><span>الكورس</span><span>الإكمال</span><span>النجاح</span><span>التقييم</span><span>الاسترداد</span><span>القرار</span></header>${[
      ["أساسيات الجبر", "78%", "91%", "4.9", "2%", "ممتاز"],
      ["الرياضيات الممتعة", "46%", "68%", "4.1", "7%", "تحسين"],
      ["مراجعة العلوم", "22%", "54%", "3.7", "12%", "إيقاف مؤقت"],
    ]
      .map(
        (x, i) =>
          `<article><b>${x[0]}</b>${x
            .slice(1, 5)
            .map((y) => `<span>${y}</span>`)
            .join("")}<em class="q${i}">${x[5]}</em></article>`,
      )
      .join(
        "",
      )}</section><div class="grid two"><section class="panel"><h2>معايير الجودة</h2><div class="safety-rules"><span>جودة الصوت والصورة</span><span>الأخطاء العلمية والبلاغات</span><span>معدل الإكمال والنجاح</span><span>التحديث وحقوق المحتوى</span></div></section><section class="panel"><h2>تنبيه جودة</h2><p>كورس «مراجعة العلوم» تجاوز حد الاسترداد ويحتاج خطة تصحيح خلال 7 أيام.</p><button data-toast="تم إرسال خطة تحسين للمدرس">إرسال خطة تحسين</button></section></div>`,
  );
}
function versions() {
  return shell(
    `${heading("إدارة نسخ المحتوى", "كل تعديل محفوظ وقابل للمراجعة والرجوع.")}<section class="version-current"><div><span>النسخة المنشورة</span><h2>درس تطبيقات النسب المئوية</h2><p>Version 3.2 • نُشرت في 18 يوليو 2026 • أ. مريم عبدالله</p></div><button data-toast="تم فتح النسخة المنشورة">معاينة</button></section><section class="version-timeline">${[
      ["3.3", "قيد مراجعة الأدمن", "إضافة مثال وأسئلة داخل الفيديو", "اليوم"],
      ["3.2", "منشورة", "تحسين الصوت وإصلاح سؤال", "18 يوليو"],
      ["3.1", "مؤرشفة", "النسخة الأولى المعتمدة", "2 يوليو"],
    ]
      .map(
        (x, i) =>
          `<article><i>${i ? "✓" : "◷"}</i><div><h3>Version ${x[0]} — ${x[1]}</h3><p>${x[2]}</p><span>${x[3]}</span></div><button>${i === 2 ? "استعادة" : "مقارنة"}</button></article>`,
      )
      .join("")}</section>`,
  );
}
function examsecurity() {
  return shell(
    `${heading("حماية الاختبارات", "إعدادات تمنع التحايل وتراجع الحالات بإنصاف.")}<div class="exam-security-grid"><section class="panel"><h2>تكوين الاختبار</h2>${[
      ["ترتيب عشوائي للأسئلة", true],
      ["ترتيب عشوائي للإجابات", true],
      ["سؤال واحد في الصفحة", true],
      ["السماح بالعودة", false],
      ["بنك مختلف لكل طالب", true],
    ]
      .map(
        (x) =>
          `<label class="setting-row"><span><b>${x[0]}</b></span><input type="checkbox" ${x[1] ? "checked" : ""}></label>`,
      )
      .join("")}</section><section class="panel"><h2>المراقبة</h2>${[
      ["تنبيه مغادرة الصفحة", true],
      ["تسجيل فتح تبويب آخر", true],
      ["جهاز واحد فقط", true],
      ["التحقق من الهوية", false],
      ["مراجعة بشرية للحالات", true],
    ]
      .map(
        (x) =>
          `<label class="setting-row"><span><b>${x[0]}</b></span><input type="checkbox" ${x[1] ? "checked" : ""}></label>`,
      )
      .join(
        "",
      )}</section><section class="panel suspicious"><h2>حالات تحتاج مراجعة</h2><b>14</b><p>لا يتم اتهام الطالب تلقائيًا. يعرض النظام الأدلة للمراجع لاتخاذ القرار.</p><button data-toast="تم فتح الحالات المسجلة">فتح المراجعة</button></section></div>`,
  );
}
function analytics() {
  return shell(
    `${heading("تحليلات الإدارة العليا", "صورة تنفيذية للنمو والتعلم والإيرادات.", '<button class="primary" data-toast="تم تصدير التقرير التنفيذي">التقرير التنفيذي</button>')}<section class="stats">${stat("↗", "18.4%", "النمو الشهري", "purple")}${stat("♧", "8,940", "نشطون شهريًا", "green")}${stat("$", "57,900", "الإيرادات", "blue")}${stat("↻", "73%", "الاحتفاظ", "orange")}</section><div class="grid two"><section class="panel"><div class="panel-head"><div><h2>مسار التحويل</h2><p>من الزيارة إلى الاشتراك</p></div></div><div class="funnel"><span style="--w:100%">42,800 زيارة</span><span style="--w:72%">30,900 تسجيل</span><span style="--w:45%">19,200 تجربة</span><span style="--w:24%">10,340 اشتراك</span></div></section><section class="panel"><h2>مؤشرات القرار</h2><div class="decision-kpis"><span><b>86 ر.س</b>تكلفة اكتساب المستخدم</span><span><b>740 ر.س</b>قيمة المستخدم</span><span><b>6.2%</b>معدل الاسترداد</span><span><b>81%</b>إكمال الكورسات</span></div></section></div>`,
  );
}
function approvalcenter() {
  return shell(
    `${heading("مركز الموافقات المتقدم", "مسؤوليات واضحة ومقارنات وتوقيع إلكتروني.")}<section class="approval-board"><div><h3>جديد <b>8</b></h3><article>كورس الرياضيات الممتعة<small>أ. مريم • منذ ساعتين</small></article><article>طلب مدرس جديد<small>أ. خالد • اليوم</small></article></div><div><h3>مراجعة أكاديمية <b>5</b></h3><article>علوم الصف السابع<small>المراجع: د. عمر</small></article></div><div><h3>مراجعة فنية <b>3</b></h3><article>جودة فيديو الإنجليزية<small>SLA: 4 ساعات</small></article></div><div><h3>اعتماد نهائي <b>4</b></h3><article>تعديل سعر كورس<small>توقيع الأدمن مطلوب</small></article></div></section><section class="panel"><h2>أدوات المراجع</h2><div class="institution-actions"><button>مقارنة النسخ</button><button>تعليق داخلي</button><button>طلب تعديل محدد</button><button>تعيين مراجع</button><button>توقيع إلكتروني</button></div></section>`,
  );
}
function operations() {
  return shell(
    `${heading("مركز مراقبة التشغيل", "صحة المنصة والبث والدفع والنسخ الاحتياطي لحظة بلحظة.")}<section class="system-health"><div><i></i><b>جميع الأنظمة تعمل</b><span>آخر فحص منذ 24 ثانية</span></div><small>Uptime 99.98%</small></section><div class="ops-grid">${[
      ["الموقع وAPI", "99.99%", "سليم"],
      ["قاعدة البيانات", "18 ms", "سليم"],
      ["البث المباشر", "96/100", "جيد"],
      ["بوابة الدفع", "99.97%", "سليم"],
      ["التخزين", "62%", "طبيعي"],
      ["آخر نسخة احتياطية", "منذ 3 ساعات", "مكتملة"],
    ]
      .map(
        (x, i) =>
          `<article><i>${["◉", "▥", "▶", "$", "▤", "↻"][i]}</i><span>${x[0]}</span><b>${x[1]}</b><em>${x[2]}</em></article>`,
      )
      .join(
        "",
      )}</div><section class="panel"><h2>بيئات النظام</h2><div class="environments"><span><b>Development</b>تطوير • Build 5.0.18</span><span><b>Testing</b>اختبارات آلية ناجحة</span><span><b>Staging</b>جاهز للمعاينة</span><span><b>Production</b>الإصدار 4.8 مستقر</span></div></section>`,
  );
}
const pages = {
  home,
  courses: coursesPage,
  lesson,
  quiz,
  errors,
  placement,
  paths,
  assignments,
  calendar,
  games,
  store,
  rank,
  live,
  rooms,
  custom,
  parent,
  controls,
  teacher,
  interventions,
  questions,
  authoring,
  institutions,
  support,
  notifications,
  accessibility,
  quality,
  versions,
  examsecurity,
  analytics,
  approvalcenter,
  operations,
  safety,
  finance,
  certificates,
  security,
  growth,
  policies,
  audit,
  approvals: adminUnified,
  admin: adminUnified,
};
function guideReply(text) {
  let t = text.trim();
  if (!t) return;
  state.messages.push({ from: "user", text: t });
  state.guideMood = "think";
  let reply;
  if (/إجابة|الحل|جاوب/.test(t))
    reply =
      "لن أعطيك الإجابة مباشرة، لكن سأقودك إليها. حدّد أولًا: ما المعطيات الموجودة في السؤال، وما المطلوب إيجاده؟";
  else if (/تلميح|ساعد/.test(t) && state.page === "quiz") {
    let hints = [
      "احسب قيمة الخصم أولًا: اضرب السعر في 15 ثم اقسم على 100، وبعدها اطرح الناتج من السعر الأصلي.",
      "حوّل الكسر إلى مقام 100، أو اقسم البسط على المقام ثم اضرب في 100.",
      "أوجد مقدار الزيادة أولًا، ثم اقسمه على العدد الأصلي واضرب في 100.",
    ];
    reply = hints[Math.min(state.q, hints.length - 1)];
  } else if (/اشرح|الصفحة/.test(t)) reply = pageTips[state.page];
  else if (/اقترح|الخطوة|ماذا أفعل|درس|اختبار/.test(t))
    reply =
      state.page === "errors"
        ? "ابدأ بمراجعة أخطاء الرياضيات، ثم اختبر نفسك في 3 أسئلة قصيرة."
        : state.page === "quiz"
          ? "اقرأ السؤال مرتين، استخرج المعطيات، ثم استبعد الاختيارات غير المنطقية."
          : "مستواك في الرياضيات 72%. أنصحك بإكمال درس النسب المئوية ثم خوض اختبار الوحدة.";
  else if (/مرحبا|أهل|السلام/.test(t))
    reply = `وعليكم السلام يا يوسف! أنا ${guideNames[state.guide]}، وسعيد أن أتعلم معك اليوم.`;
  else
    reply =
      "فهمت سؤالك. لنقسّمه إلى خطوة صغيرة: أخبرني ما الجزء الذي فهمته، وسأشرح لك الجزء التالي بطريقة أبسط.";
  setTimeout(() => {
    state.messages.push({ from: "guide", text: reply });
    state.guideMood = "welcome";
    render();
    speak(reply);
  }, 350);
}
function speak(text) {
  if (!("speechSynthesis" in window)) {
    toast("النطق غير متاح في هذا المتصفح");
    return;
  }
  speechSynthesis.cancel();
  let u = new SpeechSynthesisUtterance(text);
  u.lang = "ar-SA";
  u.rate = 0.92;
  u.pitch = state.guide === "layan" ? 1.08 : 0.92;
  speechSynthesis.speak(u);
}
function listen() {
  let SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    toast("استخدم Google Chrome لتفعيل الاستماع الصوتي");
    return;
  }
  let r = new SR();
  r.lang = "ar-SA";
  r.interimResults = false;
  r.onstart = () => toast("أنا أستمع الآن...");
  r.onresult = (e) => {
    let t = e.results[0][0].transcript;
    guideReply(t);
  };
  r.onerror = () => toast("لم أتمكن من سماعك، حاول مرة أخرى");
  r.start();
}
function switchGuide() {
  state.guide = state.guide === "adam" ? "layan" : "adam";
  localStorage.setItem("najeh-guide", state.guide);
  state.messages.push({
    from: "guide",
    text: `مرحبًا يا يوسف، أنا ${guideNames[state.guide]}. تم حفظي كمرشدك المفضل في حسابك.`,
  });
  state.guideMood = "success";
  render();
  speak(state.messages.at(-1).text);
}
function bind() {
  all("[data-go]").forEach(
    (b) =>
      (b.onclick = () => {
        if (b.dataset.course) state.selected = +b.dataset.course;
        state.page = b.dataset.go;
        render();
      }),
  );
  all("[data-toast]").forEach(
    (b) => (b.onclick = () => toast(b.dataset.toast)),
  );
  el("#menu")?.addEventListener("click", () =>
    document.body.classList.toggle("menu-open"),
  );
  el("[data-guide-toggle]")?.addEventListener("click", () => {
    state.guideOpen = !state.guideOpen;
    if (state.guideOpen && state.messages.length === 1)
      state.messages.push({ from: "guide", text: pageTips[state.page] });
    render();
  });
  el("[data-guide-switch]")?.addEventListener("click", switchGuide);
  el("[data-guide-send]")?.addEventListener("click", () =>
    guideReply(el("#guideInput").value),
  );
  el("#guideInput")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") guideReply(e.target.value);
  });
  all("[data-quick]").forEach(
    (b) => (b.onclick = () => guideReply(b.dataset.quick)),
  );
  el("[data-listen]")?.addEventListener("click", listen);
  el("[data-speak-last]")?.addEventListener("click", () =>
    speak(
      [...state.messages].reverse().find((x) => x.from === "guide")?.text ||
        pageTips[state.page],
    ),
  );
  all("[data-answer]").forEach(
    (b) =>
      (b.onclick = () => {
        all("[data-answer]").forEach((x) => x.classList.remove("chosen"));
        b.classList.add("chosen");
        let n = +b.dataset.answer,
          btn = el("#next");
        btn.disabled = false;
        btn.onclick = () => {
          let right = n === qs[state.q].ok;
          state.answers.push(n);
          state.guideMood = right ? "success" : "encourage";
          state.guideOpen = true;
          let msg = right
            ? "إجابة صحيحة! أحسنت في ترتيب خطواتك. استمر بنفس التركيز."
            : "محاولة جيدة. الإجابة ليست صحيحة، لكن لا بأس. راجع المعطيات واطلب مني تلميحًا دون أن أكشف الحل.";
          state.messages.push({ from: "guide", text: msg });
          speak(msg);
          state.q++;
          render();
        };
      }),
  );
  el('[data-action="retry"]')?.addEventListener("click", () => {
    state.q = 0;
    state.answers = [];
    render();
  });
  el('[data-action="play"]')?.addEventListener("click", (e) => {
    e.currentTarget.textContent =
      e.currentTarget.textContent === "▶" ? "❚❚" : "▶";
    toast("تشغيل الفيديو التجريبي");
  });
  el('[data-action="complete"]')?.addEventListener("click", () => {
    state.points += 20;
    state.guideMood = "success";
    state.guideOpen = true;
    let msg =
      "رائع يا يوسف! أكملت الدرس وحصلت على 20 نقطة. أقترح اختبارًا قصيرًا لتثبيت الفهم.";
    state.messages.push({ from: "guide", text: msg });
    speak(msg);
    toast("رائع! حصلت على 20 نقطة XP");
    setTimeout(() => {
      state.page = "quiz";
      render();
    }, 900);
  });
  el('[data-action="review"]')?.addEventListener("click", () => {
    state.q = 0;
    state.answers = [];
    state.page = "quiz";
    render();
  });
  all("[data-buy]").forEach(
    (b) =>
      (b.onclick = () => {
        let p = +b.dataset.buy;
        if (state.points >= p) {
          state.points -= p;
          b.textContent = "تم الشراء ✓";
          b.disabled = true;
          toast(`تم شراء ${b.dataset.name}`);
        } else toast("رصيدك لا يكفي لهذه المكافأة");
      }),
  );
}
function toast(t) {
  let x = el("#toast");
  x.textContent = "✓ " + t;
  x.classList.add("show");
  setTimeout(() => x.classList.remove("show"), 2400);
}
function playTone(type = "success") {
  if (!state.sound) return;
  try {
    let c = new (window.AudioContext || window.webkitAudioContext)(),
      o = c.createOscillator(),
      g = c.createGain();
    o.connect(g);
    g.connect(c.destination);
    o.frequency.value = type === "success" ? 660 : 240;
    g.gain.setValueAtTime(0.09, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.35);
    o.start();
    o.stop(c.currentTime + 0.36);
  } catch (e) {}
}
function showWow(html) {
  let w = document.createElement("div");
  w.className = "wow-overlay";
  w.innerHTML = `<section>${html}<button class="wow-close">×</button></section>`;
  document.body.append(w);
  w.querySelector(".wow-close").onclick = () => w.remove();
  w.onclick = (e) => {
    if (e.target === w) w.remove();
  };
  return w;
}
function liveRoom() {
  let w = showWow(
    `<div class="virtual-room"><header><span>● مباشر</span><b>حل مسائل النسب والتناسب</b><small>342 مشاركًا</small></header><div class="teacher-stage"><div class="board"><h2>3 : 5 = 12 : ؟</h2><p>اكتبوا خطوات الحل في الدردشة</p></div><img src="${A}layan-guide.jpg"></div><div class="room-tools"><button>🎙 الميكروفون</button><button>✋ ارفع يدك</button><button>💬 المحادثة</button><button data-live-exam>📝 اختبار مباشر</button></div></div>`,
  );
  w.querySelector("[data-live-exam]").onclick = () => {
    w.remove();
    let x = showWow(
      `<div class="mini-live-exam"><span>اختبار مباشر • 20 ثانية</span><h2>ما العدد الناقص؟ 3 : 5 = 12 : ؟</h2><div><button data-correct>20</button><button>15</button><button>18</button><button>25</button></div></div>`,
    );
    x.querySelector("[data-correct]").onclick = () => {
      playTone();
      x.querySelector("section").classList.add("celebrate");
      toast("إجابة صحيحة +15 XP");
    };
  };
}
function duel() {
  let w = showWow(
    `<div class="duel"><span>⚡ تحدٍ مباشر</span><div class="duel-players"><div><img src="${A}adam-guide.png"><b>يوسف</b><strong id="p1">0</strong></div><em>VS</em><div><img src="${A}layan.png"><b>نور</b><strong id="p2">0</strong></div></div><h2 id="duelQ">7 × 8 = ؟</h2><div class="duel-answers">${[54, 56, 63, 48].map((n) => `<button data-duel="${n}">${n}</button>`).join("")}</div><small>أجب بسرعة ودقة لتحصل على 100 XP</small></div>`,
  );
  w.querySelectorAll("[data-duel]").forEach(
    (b) =>
      (b.onclick = () => {
        let ok = +b.dataset.duel === 56;
        b.classList.add(ok ? "right" : "wrong");
        if (ok) {
          w.querySelector("#p1").textContent = "1";
          playTone();
          setTimeout(() => {
            w.remove();
            state.points += 100;
            state.guideMood = "success";
            toast("فزت بالتحدي وحصلت على 100 XP!");
            render();
          }, 700);
        } else {
          playTone("error");
          w.querySelector("#p2").textContent = "1";
        }
      }),
  );
}
function parentTest() {
  let w = showWow(
    `<form class="test-builder"><span>اختبار ولي الأمر</span><h2>إنشاء اختبار مخصص ليوسف</h2><label>المادة<select><option>الرياضيات</option><option>العلوم</option><option>الإنجليزية</option></select></label><label>الموضوع<select><option>النسب المئوية</option><option>الكسور</option><option>الجبر</option></select></label><div><label>عدد الأسئلة<input type="number" value="10" min="3" max="30"></label><label>المدة بالدقائق<input type="number" value="15" min="5"></label></div><label>مستوى الصعوبة<select><option>متوسط</option><option>سهل</option><option>متقدم</option></select></label><button type="submit">إنشاء وإرسال الاختبار</button></form>`,
  );
  w.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    w.remove();
    playTone();
    toast("تم إنشاء الاختبار وإرساله إلى يوسف");
  };
}
function createRoom() {
  let w = showWow(
    `<form class="test-builder"><span>غرفة مذاكرة جديدة</span><h2>أنشئ مساحتك الجماعية</h2><label>اسم الغرفة<input value="مراجعة الرياضيات"></label><label>نوع الغرفة<select><option>تركيز 25 دقيقة</option><option>مناقشة مفتوحة</option><option>محادثة صوتية</option></select></label><label>الخصوصية<select><option>العمر والصف نفسيهما</option><option>بدعوة فقط</option></select></label><button type="submit">إنشاء الغرفة</button></form>`,
  );
  w.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    w.remove();
    toast("تم إنشاء الغرفة وإرسال الدعوات");
  };
}
const themes = {
  violet: ["#5b5eea", "#7879f1"],
  ocean: ["#1487a8", "#36a9bd"],
  forest: ["#178967", "#35ad84"],
  sunset: ["#c56543", "#e08b63"],
};
function applyTheme() {
  let t = themes[state.theme] || themes.violet;
  document.documentElement.style.setProperty("--primary", t[0]);
  document.documentElement.style.setProperty("--primary2", t[1]);
  let r = localStorage.getItem("najeh-radius");
  if (r) document.documentElement.style.setProperty("--user-radius", r + "px");
  document.body.dataset.bg = localStorage.getItem("najeh-bg") || "clean";
}
function bindWow() {
  all("[data-room-join]").forEach((b) => (b.onclick = liveRoom));
  el("[data-room-create]")?.addEventListener("click", createRoom);
  all("[data-pick-guide]").forEach(
    (b) =>
      (b.onclick = () => {
        state.guide = b.dataset.pickGuide;
        localStorage.setItem("najeh-guide", state.guide);
        playTone();
        render();
        toast(`تم اختيار ${guideNames[state.guide]} مرشدًا لك`);
      }),
  );
  all("[data-theme]").forEach(
    (b) =>
      (b.onclick = () => {
        state.theme = b.dataset.theme;
        localStorage.setItem("najeh-theme", state.theme);
        applyTheme();
        playTone();
        toast("تم حفظ ألوان المنصة");
      }),
  );
  all("[data-radius]").forEach(
    (b) =>
      (b.onclick = () => {
        localStorage.setItem("najeh-radius", b.dataset.radius);
        applyTheme();
        toast("تم تغيير شكل الأزرار");
      }),
  );
  el("[data-sound]")?.addEventListener("change", (e) => {
    state.sound = e.target.checked;
    localStorage.setItem("najeh-sound", state.sound ? "on" : "off");
    if (state.sound) playTone();
    toast(state.sound ? "تم تشغيل المؤثرات" : "تم إيقاف المؤثرات");
  });
  all("[data-bg]").forEach(
    (b) =>
      (b.onclick = () => {
        localStorage.setItem("najeh-bg", b.dataset.bg);
        applyTheme();
        toast("تم تغيير الخلفية");
      }),
  );
  let liveBtn = all("[data-toast]").find(
    (b) => b.dataset.toast === "تم تجهيز غرفة البث",
  );
  if (liveBtn) liveBtn.onclick = liveRoom;
  let duelBtn = all("[data-toast]").find(
    (b) => b.dataset.toast === "جاري البحث عن منافس مناسب",
  );
  if (duelBtn) duelBtn.onclick = duel;
  let testBtn = all("[data-toast]").find(
    (b) => b.dataset.toast === "تم إنشاء اختبار مخصص",
  );
  if (testBtn) testBtn.onclick = parentTest;
  let support = all("[data-toast]").find(
    (b) => b.dataset.toast === "تم فتح محادثة الدعم",
  );
  if (support)
    support.onclick = () =>
      showWow(
        `<div class="support-card"><div>💬</div><h2>دعم ناجح عبر واتساب</h2><p>فريق الدعم متاح يوميًا من 9 صباحًا إلى 10 مساءً.</p><button data-support-chat>ابدأ المحادثة</button><small>لن يتم إرسال أي رسالة دون موافقتك</small></div>`,
      );
  document
    .querySelector("[data-support-chat]")
    ?.addEventListener("click", () =>
      toast("نسخة العرض: يتم ربط رقم واتساب عند الإطلاق"),
    );
}
const roleAccess = {
  student: [
    "home",
    "courses",
    "lesson",
    "quiz",
    "errors",
    "placement",
    "paths",
    "assignments",
    "calendar",
    "games",
    "store",
    "rank",
    "live",
    "rooms",
    "custom",
    "certificates",
    "safety",
    "support",
    "notifications",
    "accessibility",
  ],
  parent: [
    "parent",
    "controls",
    "home",
    "courses",
    "lesson",
    "quiz",
    "errors",
    "paths",
    "assignments",
    "calendar",
    "finance",
    "safety",
    "certificates",
    "support",
    "notifications",
    "accessibility",
  ],
  teacher: [
    "teacher",
    "interventions",
    "home",
    "courses",
    "lesson",
    "quiz",
    "assignments",
    "calendar",
    "live",
    "questions",
    "authoring",
    "quality",
    "versions",
    "examsecurity",
    "safety",
    "finance",
    "certificates",
    "support",
    "notifications",
    "policies",
  ],
  admin: nav.map((x) => x[0]),
};
const roleHomes = {
  student: "home",
  parent: "parent",
  teacher: "teacher",
  admin: "admin",
};
const roleLabels = {
  student: "الطالب",
  parent: "ولي الأمر",
  teacher: "المدرس",
  admin: "الأدمن العام",
};
function roleBar() {
  let mode = state.viewingAs
    ? `<div class="impersonation ${state.role === "teacher" ? "readonly" : ""}"><b>${state.role === "teacher" ? "وضع مشاهدة فقط" : "دخول بالنيابة مع تحكم"}</b><span>أنت الآن داخل بوابة الطالب «يوسف أحمد» بصفتك ${roleLabels[state.role]}</span><button data-exit-view>العودة إلى لوحة ${roleLabels[state.role]}</button></div>`
    : "";
  let bar = document.createElement("div");
  bar.className = "role-dock";
  bar.innerHTML = `<span>نسخة العرض — البوابة الحالية</span><select data-role><option value="student" ${state.role === "student" ? "selected" : ""}>طالب</option><option value="parent" ${state.role === "parent" ? "selected" : ""}>ولي أمر</option><option value="teacher" ${state.role === "teacher" ? "selected" : ""}>مدرس</option><option value="admin" ${state.role === "admin" ? "selected" : ""}>أدمن عام</option></select>${state.role === "parent" ? '<button data-enter-student="control">دخول بوابة الابن</button>' : ""}${state.role === "teacher" ? '<button data-enter-student="readonly">عرض بوابة الطالب</button>' : ""}${state.role === "admin" ? "<button data-admin-portals>كل البوابات</button>" : ""}`;
  document.body.append(bar);
  if (mode) {
    let m = document.createElement("div");
    m.innerHTML = mode;
    document.body.append(m.firstElementChild);
  }
}
function applyRole() {
  document
    .querySelectorAll(".role-dock,.impersonation")
    .forEach((x) => x.remove());
  roleBar();
  let allowed = state.viewingAs ? roleAccess.student : roleAccess[state.role];
  document
    .querySelectorAll(".sidebar nav [data-go]")
    .forEach(
      (b) =>
        (b.style.display = allowed.includes(b.dataset.go) ? "flex" : "none"),
    );
  if (state.role === "teacher" && state.viewingAs)
    document.body.classList.add("read-only");
  else document.body.classList.remove("read-only");
}
function teacherForm(type) {
  let titles = {
    course: "إنشاء كورس جديد",
    lesson: "رفع درس محمي",
    live: "إنشاء حصة مباشرة",
    invite: "دعوة الطلاب",
  };
  let w = showWow(
    `<form class="test-builder"><span>بوابة المدرس • ${state.teacherStatus === "approved" ? "حساب معتمد" : "حفظ كمسودة فقط"}</span><h2>${titles[type]}</h2><label>العنوان<input required placeholder="اكتب العنوان"></label>${type === "course" ? '<label>المادة والصف<select><option>رياضيات — الصف السادس</option><option>علوم — الصف السابع</option></select></label><label>السعر بالريال<input type="number" value="250"></label>' : ""}${type === "lesson" ? '<label>ملف الدرس<input type="file" accept="video/*,.pdf"></label><label>الحماية<select><option>تشفير + علامة مائية + رابط مؤقت</option></select></label>' : ""}${type === "live" ? '<label>موعد الحصة<input type="datetime-local"></label><label>المنصة<select><option>غرفة ناجح المحمية</option><option>Zoom Integration</option></select></label>' : ""}${type === "invite" ? '<label>الطلاب<select><option>كل طلاب الكورس</option><option>مجموعة محددة</option></select></label><label>رسالة الدعوة<input value="ندعوكم لحضور الدرس التفاعلي"></label>' : ""}<button type="submit">${state.teacherStatus === "approved" ? "إرسال إلى الأدمن للموافقة" : "حفظ كمسودة"}</button></form>`,
  );
  w.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    w.remove();
    toast(
      state.teacherStatus === "approved"
        ? "تم الإرسال إلى الأدمن العام للمراجعة"
        : "تم الحفظ كمسودة حتى اعتماد حساب المدرس",
    );
  };
}
function reviewTeacher() {
  let w = showWow(
    `<div class="review-teacher"><span>مراجعة طلب مدرس</span><h2>أ. مريم عبدالله</h2><div class="verification"><b>✓ الهوية الوطنية</b><b>✓ المؤهل الجامعي</b><b>✓ خبرة 8 سنوات</b><b>✓ نموذج الدرس</b><b>✓ الحساب البنكي</b><b>✓ اتفاقية المدرس</b></div><label>نسبة المدرس<input type="range" min="50" max="90" value="70"><strong>70%</strong></label><div><button data-approve-teacher>اعتماد وتفعيل</button><button data-toast="تم طلب مستند إضافي">طلب استكمال</button><button class="danger" data-toast="تم رفض الطلب">رفض</button></div></div>`,
  );
  w.querySelector("[data-approve-teacher]").onclick = () => {
    state.teacherStatus = "approved";
    localStorage.setItem("najeh-teacher-status", "approved");
    w.remove();
    playTone();
    toast("تم اعتماد المدرس وتسجيل العملية في Audit Log");
    render();
  };
}
function bindV4() {
  el("[data-role]")?.addEventListener("change", (e) => {
    state.role = e.target.value;
    state.viewingAs = "";
    localStorage.setItem("najeh-role", state.role);
    state.page = roleHomes[state.role];
    render();
  });
  el("[data-enter-student]")?.addEventListener("click", (e) => {
    state.viewingAs = "student";
    state.page = "home";
    render();
  });
  el("[data-exit-view]")?.addEventListener("click", () => {
    state.viewingAs = "";
    state.page = roleHomes[state.role];
    render();
  });
  el("[data-admin-portals]")?.addEventListener("click", () => {
    let w = showWow(
      `<div class="portal-grid"><button data-portal="student">بوابة الطالب<small>دخول وتحكم كامل</small></button><button data-portal="parent">بوابة ولي الأمر<small>دخول وتحكم كامل</small></button><button data-portal="teacher">بوابة المدرس<small>دخول وتحكم كامل</small></button><button data-portal="admin">لوحة الأدمن<small>العودة للإدارة</small></button></div>`,
    );
    w.querySelectorAll("[data-portal]").forEach(
      (b) =>
        (b.onclick = () => {
          let p = b.dataset.portal;
          w.remove();
          if (p === "admin") {
            state.viewingAs = "";
            state.page = "admin";
          } else {
            state.viewingAs = p;
            state.page =
              p === "parent" ? "parent" : p === "teacher" ? "teacher" : "home";
          }
          render();
        }),
    );
  });
  all("[data-teacher-course]").forEach(
    (b) => (b.onclick = () => teacherForm("course")),
  );
  all("[data-teacher-lesson]").forEach(
    (b) => (b.onclick = () => teacherForm("lesson")),
  );
  all("[data-teacher-live]").forEach(
    (b) => (b.onclick = () => teacherForm("live")),
  );
  all("[data-teacher-invite]").forEach(
    (b) => (b.onclick = () => teacherForm("invite")),
  );
  el("[data-teacher-review]")?.addEventListener("click", reviewTeacher);
  el("[data-placement]")?.addEventListener("click", () => {
    state.page = "quiz";
    state.q = 0;
    state.answers = [];
    toast("بدأ اختبار تحديد المستوى التكيفي");
    render();
  });
  el("[data-report]")?.addEventListener("click", () => {
    let w = showWow(
      `<form class="test-builder"><span>بلاغ جديد</span><h2>كيف يمكننا مساعدتك؟</h2><label>نوع البلاغ<select><option>محتوى غير مناسب</option><option>سلوك داخل حصة</option><option>خطأ في سؤال</option><option>تنمر أو إساءة</option><option>مشكلة دفع</option></select></label><label>التفاصيل<textarea required rows="5"></textarea></label><button type="submit">إرسال البلاغ بأمان</button></form>`,
    );
    w.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      w.remove();
      toast("تم تسجيل البلاغ برقم R-1047");
    };
  });
  el("[data-refund]")?.addEventListener("click", () =>
    toast("تم إنشاء طلب استرداد وإرساله للمراجعة المالية"),
  );
  el("[data-verify]")?.addEventListener("click", () =>
    toast("الشهادة صحيحة ونشطة"),
  );
  document.querySelectorAll(".video").forEach((v) => {
    v.oncontextmenu = (e) => {
      e.preventDefault();
      toast("المحتوى محمي — التنزيل غير مسموح");
    };
    v.dataset.watermark =
      "يوسف أحمد • 4821 • " + new Date().toLocaleTimeString("ar-SA");
  });
  document.addEventListener("keydown", (e) => {
    if (
      (e.ctrlKey || e.metaKey) &&
      ["s", "u", "p"].includes(e.key.toLowerCase())
    ) {
      e.preventDefault();
      toast("تم منع الإجراء لحماية المحتوى");
    }
  });
}
function quickForm(title, fields, success) {
  let w = showWow(
    `<form class="test-builder"><span>ناجح V5</span><h2>${title}</h2>${fields}<button type="submit">حفظ وإرسال</button></form>`,
  );
  w.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    w.remove();
    playTone();
    toast(success);
  };
}
function bindV5() {
  el("[data-new-assignment]")?.addEventListener("click", () =>
    quickForm(
      "إنشاء واجب جديد",
      '<label>عنوان الواجب<input required></label><label>المادة<select><option>الرياضيات</option><option>العلوم</option></select></label><label>آخر موعد<input type="datetime-local"></label><label>طريقة التصحيح<select><option>تلقائي</option><option>يدوي</option></select></label>',
      "تم إنشاء الواجب وإرساله للمراجعة",
    ),
  );
  el("[data-new-question]")?.addEventListener("click", () =>
    quickForm(
      "إضافة سؤال إلى البنك",
      '<label>نص السؤال<textarea rows="4" required></textarea></label><label>المادة والصف<select><option>رياضيات — السادس</option></select></label><label>الصعوبة<select><option>متوسط</option><option>سهل</option><option>متقدم</option></select></label>',
      "تم حفظ السؤال وإرساله للمراجعة",
    ),
  );
  el("[data-submit-content]")?.addEventListener("click", () =>
    toast("تم إنشاء Version 3.3 وإرساله للمراجعة الأكاديمية"),
  );
  all("[data-block]").forEach(
    (b) => (b.onclick = () => toast("تمت إضافة مكوّن " + b.textContent.trim())),
  );
  el("[data-new-ticket]")?.addEventListener("click", () =>
    quickForm(
      "تذكرة دعم جديدة",
      '<label>نوع المشكلة<select><option>تقنية</option><option>مالية</option><option>حساب</option><option>محتوى</option></select></label><label>الأولوية<select><option>عادية</option><option>عاجلة</option></select></label><label>التفاصيل<textarea rows="5" required></textarea></label>',
      "تم إنشاء التذكرة T-8427",
    ),
  );
  el("[data-font-size]")?.addEventListener(
    "input",
    (e) => (document.documentElement.style.fontSize = e.target.value + "%"),
  );
  all("[data-access]").forEach(
    (b) =>
      (b.onchange = () => {
        document.body.classList.toggle("reduced-motion", b.checked);
        toast("تم تطبيق إعداد الوصول");
      }),
  );
}
function dailyReminder() {
  let today = new Date().toDateString();
  if (localStorage.getItem("najeh-reminder") !== today) {
    localStorage.setItem("najeh-reminder", today);
    setTimeout(() => {
      state.guideOpen = true;
      state.guideMood = "welcome";
      state.messages.push({
        from: "guide",
        text: `صباح النجاح يا يوسف! حافظ على سلسلتك لليوم ${state.streak}. درس واحد قصير يكفي لتتقدم.`,
      });
      render();
    }, 1200);
  }
}
function render() {
  document.title = `ناجح | ${nav.find((x) => x[0] === state.page)?.[1] || "منصة التعلم"}`;
  el("#app").innerHTML = pages[state.page]();
  applyTheme();
  bind();
  bindWow();
  applyRole();
  bindV4();
  bindV5();
  scrollTo(0, 0);
}
render();
dailyReminder();