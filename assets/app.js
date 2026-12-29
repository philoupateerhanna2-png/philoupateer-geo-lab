/* ─────────────────────────────────────────────────────────────
   Philoupateer · Earth Science Lab — app
   ───────────────────────────────────────────────────────────── */
(function () {
  "use strict";

  var SAMPLES = window.SAMPLES || [];
  var byId = {};
  SAMPLES.forEach(function (s) { byId[s.id] = s; });

  var CLASS_ORDER = ["igneous", "metamorphic", "sedimentary", "mineral"];

  var PROP_ORDER = ["colour", "hardness", "streak", "lustre", "cleavage", "hcl", "magnet"];

  var $ = function (sel, root) { return (root || document).querySelector(sel); };

  /* ── language ─────────────────────────────────────────── */
  var LANG = "en";
  try { if (localStorage.getItem("geo-lang") === "ar") LANG = "ar"; } catch (e) {}

  var I18N = {
    en: {
      brandSub: "Earth Science Lab",
      navSpecimens: "Specimens", navKit: "Exam kit", navHow: "How to read a sample", navPractice: "Practice",
      heroEyebrow: "Grade 10 · Practical Examination · Egyptian STEM Schools",
      heroL1: "Thirty-one specimens,", heroL2: "one dark room.",
      heroLede: "Minerals and rocks from the practical exam, each one a model you can turn. Under every sample: your own notes first, then the properties that identify it, then the two lines you can write in the exam.",
      statSpecimens: "Specimens", statTime: "Exam time", statTools: "Kit tools", statProps: "Properties asked",
      min: "min", minAbbr: "min.",
      kitH: "The kit on the bench",
      kitP: "Each tool answers one question. Run them in this order and you will not have to guess.",
      cabinetH: "The cabinet",
      emptyMsg: "No specimen matches that.",
      practiceH: "Practice",
      practiceP: "Ten questions from the cabinet: a photo to name, properties to name, and classes to sort. Your score at the end.",
      quizStartP: "No timer, no penalty. Every wrong answer shows you the line you should have written.",
      quizStartBtn: "Start a round",
      quizNext: "Next", quizAgain: "Another round",
      howH: "How to read a sample in 90 seconds",
      howP: "The order matters: the cheap tests come first and rule out most of the cabinet.",
      footerP: "Built for Philoupateer. Specimens photographed from the class set; properties are the standard reference values for each rock and mineral.",
      btnPhoto: "Photo", btnSpin: "Spin", photoCap: "Class-set photo",
      hint: "drag to turn · scroll to zoom",
      ownLabel: "From your sheet",
      propsH: "Properties", noteH: "Worth knowing",
      identifyLabel: "How to identify it on the bench",
      examLabel: "In the exam, write these",
      prev: "← Prev", next: "Next →",
      specimen: "SPECIMEN",
      classes: { igneous: "Igneous", metamorphic: "Metamorphic", sedimentary: "Sedimentary", mineral: "Mineral" },
      props: {
        colour: "Colour", hardness: "Hardness", streak: "Streak", lustre: "Lustre",
        cleavage: "Cleavage", hcl: "Dilute HCl", magnet: "Magnet"
      },
      all: "All", varies: "varies",
      qPhoto: "Which specimen is this?",
      qProps: "Which specimen has these properties?",
      qClass: "Which class does this specimen belong to?",
      qIdentify: "Which specimen does this describe?",
      correct: "Correct.", wrong: "Not quite — it is",
      progress: "Question", of: "of", scoreWord: "correct",
      finalIs: "You scored", verdictGreat: "That is exam-ready.", verdictOk: "Close. Read the ones you missed.", verdictLow: "Run the kit in order: lens, knife, glass, acid, streak.",
      missedH: "Look again at:",
      countOne: "specimen shown", countMany: "specimens shown",
      catalogAll: "Every sample from the sheets, ordered by class.",
      searchPh: "Search name, colour, property…"
    },
    ar: {
      brandSub: "معمل علوم الأرض",
      navSpecimens: "العينات", navKit: "أدوات الامتحان", navHow: "إزاي تقرا عينة", navPractice: "تدريب",
      heroEyebrow: "الصف العاشر · الامتحان العملي · مدارس المتفوقين",
      heroL1: "واحد وثلاثين عينة،", heroL2: "في غرفة واحدة مظلمة.",
      heroLede: "معادن وصخور من الامتحان العملي، كل واحدة مجسم تقدر تلفّه. تحت كل عينة: ملاحظاتك أنت الأول، وبعدها الخواص اللي تعرّفها، وبعدها السطرين اللي تكتبهم في الامتحان.",
      statSpecimens: "عينة", statTime: "زمن الامتحان", statTools: "أدوات", statProps: "خواص مطلوبة",
      min: "دقيقة", minAbbr: "دقيقة",
      kitH: "الأدوات على الترابيزة",
      kitP: "كل أداة تجاوب سؤال واحد. مشي بالترتيب ده ومش هتحتاج تخمّن.",
      cabinetH: "الدولاب",
      emptyMsg: "مفيش عينة تطابق البحث.",
      practiceH: "تدريب",
      practiceP: "عشر أسئلة من الدولاب: صورة تعرّفها، خواص تعرّفها، وتصنيف ترتّبه. والنتيجة في الآخر.",
      quizStartP: "مفيش وقت ولا خصم. كل غلطة بتوريك السطر اللي كان المفروض تكتبه.",
      quizStartBtn: "ابدأ جولة",
      quizNext: "التالي", quizAgain: "جولة تانية",
      howH: "إزاي تقرا عينة في 90 ثانية",
      howP: "الترتيب مهم: الاختبارات الرخيصة الأول وبتحذف معظم الدولاب.",
      footerP: "معمول لـ Philoupateer. العينات مصوّرة من طقم المعمل، والخواص هي القيم المرجعية المعروفة لكل صخر ومعدن.",
      btnPhoto: "الصورة", btnSpin: "دوران", photoCap: "صورة من الطقم",
      hint: "اسحب للف · عجلة الماوس للتقريب",
      ownLabel: "من ورقتك",
      propsH: "الخواص", noteH: "معلومات إضافية",
      identifyLabel: "إزاي تتعرف عليها على الترابيزة",
      examLabel: "اكتب دول في الامتحان",
      prev: "→ السابق", next: "التالي ←",
      specimen: "عينة",
      classes: { igneous: "نارية", metamorphic: "متحولة", sedimentary: "رسوبية", mineral: "معادن" },
      props: {
        colour: "اللون", hardness: "الصلادة", streak: "المخدش", lustre: "اللمعان",
        cleavage: "التشقق", hcl: "HCl مخفف", magnet: "المغناطيس"
      },
      all: "الكل", varies: "متغيّرة",
      qPhoto: "أي عينة دي؟",
      qProps: "أي عينة لها الخواص دي؟",
      qClass: "العينة دي تنتمي لأي تصنيف؟",
      qIdentify: "الوصف ده لأي عينة؟",
      correct: "صح.", wrong: "مش بالظبط — هي",
      progress: "سؤال", of: "من", scoreWord: "صح",
      finalIs: "نتيجتك", verdictGreat: "جاهز للامتحان.", verdictOk: "قريب. اقرا اللي غلطت فيه.", verdictLow: "امشي بالأدوات بالترتيب: عدسة، سكينة، زجاج، حامض، مخدش.",
      missedH: "راجع دول:",
      countOne: "عينة معروضة", countMany: "عينة معروضة",
      catalogAll: "كل العينات من الورق، مرتبة حسب التصنيف.",
      searchPh: "ابحث بالاسم أو اللون أو خاصية…"
    }
  };

  var KIT = {
    en: [
      ["Magnifying lens", "Grains or no grains? Coarse (granite, gabbro) or fine (basalt, rhyolite) — this decides intrusive vs extrusive before anything else."],
      ["Knife blade", "Hardness around 5.5. Scratches the sample = soft (gypsum 2, calcite 3, marble, slate). Does not = hard."],
      ["Piece of glass", "Hardness around 5.5–6. Quartz, quartzite, granite and pyrite scratch it. Fluorite (4) and calcite (3) do not."],
      ["Fingernail", "Hardness 2.5. Only gypsum (2) and graphite (1–2) give way."],
      ["White porcelain tile", "The streak test. Pyrite and graphite give black. Too hard to streak = the sample is above 6."],
      ["Dilute HCl", "Strong fizz = calcite, marble, limestone. Weak fizz = dolomite. No fizz = most of the rest."],
      ["Magnet", "Only some basalts and gabbros pull, because of magnetite. Everything else in this set is inert."],
      ["Iron nail", "A second hardness needle, and a partner for the magnet test — it shows how strongly the sample attracts."]
    ],
    ar: [
      ["عدسة مكبّرة", "حبيبات ولا لأ؟ خشن (جرانيت، جابرو) ولا ناعم (بازلت، ريوليت) — ده يحدد جوفية ولا سطحية قبل أي حاجة."],
      ["نصل سكينة", "الصلادة حوالي 5.5. يخدش العينة = طري (جبس 2، كالسيت 3، رخام، سليت). ما يخدشهاش = صلب."],
      ["قطعة زجاج", "الصلادة حوالي 5.5–6. الكوارتز والكوارتزايت والجرانيت والبايرايت تخدشه. الفلورايت (4) والكالسيت (3) لا."],
      ["ظفر الإصبع", "الصلادة 2.5. الجبس (2) والجرافيت (1–2) بس هما اللي يتأثروا."],
      ["بلاطة بورسلين", "اختبار المخدش. البايرايت والجرافيت يعطوا أسود. أصلب من إنه يتخدش = العينة فوق 6."],
      ["HCl مخفف", "فوران قوي = كالسيت، رخام، حجر جيري. فوران ضعيف = دولوميت. لا فوران = معظم الباقي."],
      ["مغناطيس", "بعض البازلت والجابرو بس بينجذبوا، بسبب المغنتيت. الباقي في المجموعة مش مغناطيسي."],
      ["مسمار حديد", "إبرة صلادة تانية، وشريك لاختبار المغناطيس — بيوريك قوة الجذب قد إيه."]
    ]
  };

  var STEPS = {
    en: [
      ["Grained or not?", "Grains you can see = intrusive igneous or coarse sedimentary. No grains = extrusive, or a fine sedimentary rock."],
      ["Layered?", "Bands that bend around crystals = foliation, so it is metamorphic (gneiss, schist, slate). Flat sheets that split = shale or slate."],
      ["Hard or soft?", "Fingernail, then knife, then glass. Three tests place the sample on the Mohs scale to within one."],
      ["Does it fizz?", "One drop of dilute HCl. A strong fizz means carbonate — calcite, marble, limestone."],
      ["Streak, then magnet.", "Last, because they answer one question each: pyrite vs gold, and magnetite-bearing basalt."]
    ],
    ar: [
      ["محبب ولا لأ؟", "حبيبات تشوفها = نارية جوفية أو رسوبية خشنة. بلا حبيبات = سطحية أو رسوبية ناعمة."],
      ["متطبق ولا متورق؟", "أشرطة تلتف حول البلورات = تورّق، إذًا متحولة (جنايس، شيست، سليت). ألواح مستوية تنفصل = شيل أو سليت."],
      ["صلب ولا طري؟", "الظفر، ثم السكينة، ثم الزجاج. تلات اختبارات تحدد مكان العينة على مقياس موهس بفرق واحد."],
      ["بيفور ولا لأ؟", "قطرة HCl مخفف. فوران قوي = كربونات: كالسيت، رخام، حجر جيري."],
      ["المخدش ثم المغناطيس.", "في الآخر، لأن كل واحد بيجاوب سؤال واحد: بايرايت ولا ذهب، وبازلت فيه مغنتيت."]
    ]
  };

  function t(key) {
    var d = I18N[LANG];
    return d[key] != null ? d[key] : I18N.en[key];
  }

  /* ── per-sample accessors ─────────────────────────────── */
  SAMPLES.forEach(function (s) {
    var ex = (window.EXTRA || {})[s.id] || {};
    s.ownEn = ex.own || [];
    s.identifyEn = ex.identify || "";
    s.arData = (window.SAMPLES_AR || {})[s.id] || {};
  });

  function nm(s) { return LANG === "ar" && s.arData.name ? s.arData.name : s.name; }
  function altName(s) { return LANG === "ar" ? s.name : s.arData.name || s.ar; }
  function texture(s) { return (LANG === "ar" && s.arData.texture) || s.texture; }
  function prop(s, k) { return (LANG === "ar" && s.arData.props && s.arData.props[k]) || (s.p[k] ? s.p[k].v : ""); }
  function own(s) { return (LANG === "ar" && s.arData.own) || s.ownEn; }
  function identify(s) { return (LANG === "ar" && s.arData.identify) || s.identifyEn; }
  function extraNote(s) { return (LANG === "ar" && s.arData.extra) || s.note || ""; }
  function examLines(s) { return (LANG === "ar" && s.arData.exam) || s.exam || []; }
  function clsLabel(s) { return t("classes")[s.cls]; }

  var SUB_AR = {
    "Intrusive": "جوفية",
    "Extrusive": "سطحية",
    "Foliated": "متورقة",
    "Massive (non-foliated)": "كتلية (غير متورقة)",
    "Clastic": "فتاتية",
    "Chemical": "كيميائية",
    "Chemical (calcareous)": "كيميائية (كلسية)",
    "Chemical (evaporite)": "كيميائية (تبخرية)",
    "Biochemical": "كيميائية حيوية",
    "Mineral": "معدن"
  };
  function subLabel(s) {
    if (LANG !== "ar") return s.sub;
    return SUB_AR[s.sub] || (s.arData && s.arData.sub) || s.sub;
  }

  function metaFor(s) {
    var parts = [];
    if (s.cls === "mineral") {
      parts.push(t("classes").mineral);
      if (s.chem) parts.push(s.chem);
    } else if (s.cls === "metamorphic") {
      parts.push(subLabel(s));
      if (s.proto) parts.push("· " + s.proto.split(" —")[0].split(" (")[0]);
    } else {
      parts.push(subLabel(s));
      if (s.chem && s.chem !== "—") parts.push(s.chem);
    }
    return parts.join(" ");
  }

  function searchBlob(s) {
    var bits = [s.name, s.ar, s.no, s.sub, s.chem, s.texture, s.proto, s.note, s.identifyEn];
    bits = bits.concat(s.ownEn);
    Object.keys(s.p).forEach(function (k) { bits.push(k + " " + s.p[k].v); });
    var ar = s.arData || {};
    bits.push(ar.name || "", ar.texture || "", ar.extra || "", ar.identify || "");
    if (ar.props) Object.keys(ar.props).forEach(function (k) { bits.push(ar.props[k]); });
    if (ar.own) bits = bits.concat(ar.own);
    return bits.join(" ").toLowerCase();
  }

  /* ── grid ─────────────────────────────────────────────── */
  var grid = $("#grid"), filtersEl = $("#filters"), searchEl = $("#search"), emptyEl = $("#empty");
  var activeClass = "all", query = "", visible = SAMPLES.slice(), currentIndex = -1;

  function card(s) {
    var el = document.createElement("button");
    el.className = "card";
    el.type = "button";
    el.dataset.id = s.id;
    el.innerHTML =
      '<div class="card-img">' +
        '<img src="' + s.photo + '" alt="' + nm(s) + '" loading="lazy" decoding="async">' +
        (s.no && s.no !== "—" ? '<span class="card-no">№ ' + s.no + "</span>" : "") +
        '<span class="card-cls" data-cls="' + s.cls + '">' + clsLabel(s) + "</span>" +
      "</div>" +
      '<div class="card-body">' +
        '<span class="card-name">' + nm(s) + "</span>" +
        '<span class="card-meta">' + metaFor(s) + "</span>" +
      "</div>";
    el.addEventListener("click", function () { open(s.id); });
    return el;
  }

  function render() {
    var q = query.trim().toLowerCase();
    visible = SAMPLES.filter(function (s) {
      if (activeClass !== "all" && s.cls !== activeClass) return false;
      if (q && searchBlob(s).indexOf(q) === -1) return false;
      return true;
    });
    grid.innerHTML = "";
    var frag = document.createDocumentFragment();
    visible.forEach(function (s) { frag.appendChild(card(s)); });
    grid.appendChild(frag);
    emptyEl.hidden = visible.length > 0;
    $("#catalog-sub").textContent = (activeClass === "all" && !q)
      ? t("catalogAll")
      : visible.length + " " + (visible.length === 1 ? t("countOne") : t("countMany"));
  }

  function buildFilters() {
    var counts = { all: SAMPLES.length };
    CLASS_ORDER.forEach(function (c) { counts[c] = 0; });
    SAMPLES.forEach(function (s) { counts[s.cls]++; });
    var opts = [["all", t("all")]].concat(CLASS_ORDER.map(function (c) { return [c, t("classes")[c]]; }));
    filtersEl.innerHTML = "";
    opts.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", String(o[0] === activeClass));
      b.innerHTML = o[1] + ' <span class="n">' + counts[o[0]] + "</span>";
      b.addEventListener("click", function () {
        activeClass = o[0];
        Array.prototype.forEach.call(filtersEl.children, function (c) {
          c.setAttribute("aria-selected", String(c === b));
        });
        render();
      });
      filtersEl.appendChild(b);
    });
  }

  searchEl.addEventListener("input", function () { query = searchEl.value; render(); });

  /* ── static content ───────────────────────────────────── */
  function buildKit() {
    var ul = $("#kit-list");
    ul.innerHTML = "";
    KIT[LANG].forEach(function (item, i) {
      var li = document.createElement("li");
      li.innerHTML = '<span class="kit-n">' + String(i + 1).padStart(2, "0") + "</span>" +
                     "<b>" + item[0] + "</b><p>" + item[1] + "</p>";
      ul.appendChild(li);
    });
  }

  function buildSteps() {
    var ol = $("#steps");
    ol.innerHTML = "";
    STEPS[LANG].forEach(function (item) {
      var li = document.createElement("li");
      li.innerHTML = "<b>" + item[0] + "</b><p>" + item[1] + "</p>";
      ol.appendChild(li);
    });
  }

  /* ── detail ───────────────────────────────────────────── */
  var canvas = $("#stage-canvas");
  var viewer = null;

  function ensureViewer() {
    if (viewer) return viewer;
    if (!window.Specimen3D) return null;
    viewer = window.Specimen3D.create(canvas);
    if (!viewer || !viewer.ok) {
      $(".stage").classList.add("no-webgl");
      viewer = null;
      return null;
    }
    return viewer;
  }

  function fillPanel(s) {
    $("#d-eyebrow").textContent = s.cls === "mineral" ? clsLabel(s) : clsLabel(s) + " · " + subLabel(s);
    $("#d-name").textContent = nm(s);
    $("#d-alt").textContent = altName(s);
    $("#d-texture").textContent = texture(s);
    $("#d-no").textContent = t("specimen") + (s.no && s.no !== "—" ? " № " + s.no : "");
    $("#d-class").textContent = clsLabel(s).toUpperCase();

    var ownUl = $("#d-own");
    ownUl.innerHTML = "";
    own(s).forEach(function (line) {
      var li = document.createElement("li");
      li.textContent = line;
      ownUl.appendChild(li);
    });

    var dl = $("#d-props");
    dl.innerHTML = "";
    PROP_ORDER.forEach(function (key) {
      if (!s.p[key]) return;
      var wrap = document.createElement("div");
      var dt = document.createElement("dt");
      dt.textContent = t("props")[key];
      var dd = document.createElement("dd");
      dd.textContent = prop(s, key);
      if (s.p[key].u) {
        var tag = document.createElement("span");
        tag.className = "varies";
        tag.textContent = t("varies");
        dd.appendChild(tag);
      }
      wrap.appendChild(dt); wrap.appendChild(dd);
      dl.appendChild(wrap);
    });

    var note = extraNote(s);
    $("#d-note").textContent = note;
    $("#d-note-wrap").style.display = note ? "" : "none";

    $("#d-identify").textContent = identify(s);

    var ex = $("#d-exam");
    ex.innerHTML = "";
    examLines(s).forEach(function (line) {
      var li = document.createElement("li");
      li.textContent = line;
      ex.appendChild(li);
    });

    var img = $("#d-photo");
    img.src = (window.PRACTICE && PRACTICE[s.id]) || s.photo;
    img.alt = nm(s);

    var prev = visible[(currentIndex - 1 + visible.length) % visible.length];
    var next = visible[(currentIndex + 1) % visible.length];
    $("#prev-name").textContent = nm(prev);
    $("#next-name").textContent = nm(next);

    $("#stage-hint").textContent = t("hint");
  }

  function open(id, push) {
    var s = byId[id];
    if (!s) return;
    currentIndex = visible.findIndex(function (x) { return x.id === id; });
    if (currentIndex === -1) { visible = SAMPLES.slice(); currentIndex = SAMPLES.indexOf(s); }

    detail.hidden = false;
    document.body.style.overflow = "hidden";
    fillPanel(s);

    var v = ensureViewer();
    if (v) { v.paused = false; v.resize(); v.show(s); }

    var hint = $("#stage-hint");
    hint.classList.remove("gone");
    clearTimeout(hint._t);
    hint._t = setTimeout(function () { hint.classList.add("gone"); }, 4600);

    if (push !== false && location.hash !== "#/" + id) history.pushState({ id: id }, "", "#/" + id);
  }

  var detail = $("#detail");

  function close() {
    detail.hidden = true;
    document.body.style.overflow = "";
    if (viewer) viewer.paused = true;
    if (location.hash) history.pushState({}, "", location.pathname + location.search);
  }

  function step(dir) {
    if (!visible.length) return;
    var i = (currentIndex + dir + visible.length) % visible.length;
    open(visible[i].id);
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) { close(); return; }
    if (e.target.closest("#prev")) { step(-1); return; }
    if (e.target.closest("#next")) { step(1); return; }
    if (e.target.closest("#btn-photo")) {
      $("#stage-photo").classList.toggle("on");
      $("#btn-photo").classList.toggle("is-on");
      return;
    }
    if (e.target.closest("#btn-spin")) {
      var b = $("#btn-spin");
      var on = !b.classList.contains("is-on");
      b.classList.toggle("is-on", on);
      if (viewer) viewer.setSpin(on);
    }
  });

  document.addEventListener("keydown", function (e) {
    if (detail.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") { e.preventDefault(); step(LANG === "ar" ? 1 : -1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); step(LANG === "ar" ? -1 : 1); }
  });

  window.addEventListener("popstate", function () {
    var m = /^#\/(.+)$/.exec(location.hash);
    if (m && byId[m[1]]) open(m[1], false);
    else if (!detail.hidden) close();
  });

  /* ── practice ─────────────────────────────────────────── */
  var QUIZ = { pool: [], i: 0, score: 0, misses: [], answered: false };

  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t2 = a[i]; a[i] = a[j]; a[j] = t2;
    }
    return a;
  }

  function pick(n, list) { return shuffle(list).slice(0, n); }

  function makeQuestion(s, type) {
    var opts = [], answer = s;
    if (type === "class") {
      var cls = CLASS_ORDER.slice();
      opts = cls.map(function (c) { return { label: t("classes")[c], ok: c === s.cls }; });
    } else {
      var others = SAMPLES.filter(function (x) { return x.id !== s.id && x.cls === s.cls; });
      if (others.length < 3) others = SAMPLES.filter(function (x) { return x.id !== s.id; });
      opts = pick(3, others).map(function (x) { return { label: nm(x), ok: false }; });
      opts.push({ label: nm(s), ok: true });
    }
    return { sample: s, type: type, options: shuffle(opts) };
  }

  function buildRound() {
    var types = ["photo", "photo", "photo", "props", "props", "props", "class", "class", "identify", "identify"];
    var photoPool = SAMPLES.filter(function (s) { return window.PRACTICE && window.PRACTICE[s.id]; });
    if (photoPool.length < 3) photoPool = SAMPLES;
    var used = {}, chosen = [];
    types.forEach(function (ty) {
      var pool = ty === "photo" ? photoPool : SAMPLES;
      var cand = shuffle(pool).filter(function (s) { return !used[s.id]; });
      var s = cand[0] || shuffle(pool)[0];
      used[s.id] = 1;
      chosen.push(s);
    });
    QUIZ.pool = chosen.map(function (s, i) { return makeQuestion(s, types[i]); });
    QUIZ.i = 0; QUIZ.score = 0; QUIZ.misses = [];
  }

  function renderQuestion() {
    var q = QUIZ.pool[QUIZ.i];
    if (!q) return finishRound();
    QUIZ.answered = false;

    $("#quiz-progress").textContent = t("progress") + " " + (QUIZ.i + 1) + " " + t("of") + " " + QUIZ.pool.length;
    $("#quiz-score").textContent = QUIZ.score + " " + t("scoreWord");
    $("#quiz-bar-fill").style.width = (QUIZ.i / QUIZ.pool.length) * 100 + "%";

    var s = q.sample;
    var prompt = $("#quiz-q");
    var photoBox = $("#quiz-photo");
    var img = $("#quiz-img");

    if (q.type === "photo") {
      prompt.textContent = t("qPhoto");
      img.src = (window.PRACTICE && PRACTICE[s.id]) || s.photo; img.alt = "";
      photoBox.hidden = false;
    } else if (q.type === "props") {
      prompt.textContent = t("qProps");
      var lines = [];
      lines.push(t("props").colour + ": " + prop(s, "colour"));
      lines.push(t("props").hardness + ": " + prop(s, "hardness"));
      lines.push(t("props").hcl + ": " + prop(s, "hcl"));
      prompt.innerHTML = "<span>" + t("qProps") + "</span><em>" + lines.join(" &nbsp;·&nbsp; ") + "</em>";
      photoBox.hidden = true;
    } else if (q.type === "class") {
      prompt.textContent = t("qClass");
      img.src = (window.PRACTICE && PRACTICE[s.id]) || s.photo; img.alt = "";
      photoBox.hidden = false;
    } else {
      prompt.textContent = t("qIdentify");
      prompt.innerHTML = "<span>" + t("qIdentify") + "</span><em>" + identify(s) + "</em>";
      photoBox.hidden = true;
    }

    var box = $("#quiz-options");
    box.innerHTML = "";
    q.options.forEach(function (o, idx) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "quiz-opt";
      b.textContent = o.label;
      b.addEventListener("click", function () { answer(b, o.ok, q); });
      box.appendChild(b);
    });

    $("#quiz-feedback").hidden = true;
    $("#quiz-next").hidden = true;
  }

  function answer(btn, ok, q) {
    if (QUIZ.answered) return;
    QUIZ.answered = true;

    Array.prototype.forEach.call($("#quiz-options").children, function (b) {
      b.disabled = true;
      if (b.textContent === (q.type === "class" ? t("classes")[q.sample.cls] : nm(q.sample))) b.classList.add("is-right");
    });

    var fb = $("#quiz-feedback");
    if (ok) {
      QUIZ.score++;
      btn.classList.add("is-right");
      fb.innerHTML = "<b>" + t("correct") + "</b> " + identify(q.sample);
      fb.className = "quiz-feedback ok";
    } else {
      btn.classList.add("is-wrong");
      QUIZ.misses.push(q.sample);
      fb.innerHTML = "<b>" + t("wrong") + " " + nm(q.sample) + ".</b> " + identify(q.sample);
      fb.className = "quiz-feedback no";
    }
    fb.hidden = false;
    $("#quiz-score").textContent = QUIZ.score + " " + t("scoreWord");
    $("#quiz-next").hidden = false;
  }

  function finishRound() {
    $("#quiz-body").hidden = true;
    $("#quiz-done").hidden = false;
    $("#quiz-final").textContent = QUIZ.score + " / " + QUIZ.pool.length;
    var v = QUIZ.score >= 9 ? t("verdictGreat") : QUIZ.score >= 6 ? t("verdictOk") : t("verdictLow");
    $("#quiz-verdict").textContent = v;

    var box = $("#quiz-misses");
    box.innerHTML = "";
    if (QUIZ.misses.length) {
      var h = document.createElement("p");
      h.className = "mono missed-h";
      h.textContent = t("missedH");
      box.appendChild(h);
      var ul = document.createElement("ul");
      ul.className = "missed-list";
      QUIZ.misses.forEach(function (s) {
        var li = document.createElement("li");
        var a = document.createElement("button");
        a.type = "button";
        a.textContent = nm(s);
        a.addEventListener("click", function () { open(s.id); });
        li.appendChild(a);
        ul.appendChild(li);
      });
      box.appendChild(ul);
    }
  }

  $("#quiz-go").addEventListener("click", function () {
    $("#quiz-start").hidden = true;
    $("#quiz-done").hidden = true;
    $("#quiz-body").hidden = false;
    buildRound();
    renderQuestion();
  });

  $("#quiz-again").addEventListener("click", function () {
    $("#quiz-done").hidden = true;
    $("#quiz-body").hidden = false;
    buildRound();
    renderQuestion();
  });

  $("#quiz-next").addEventListener("click", function () {
    QUIZ.i++;
    if (QUIZ.i >= QUIZ.pool.length) finishRound();
    else renderQuestion();
  });

  /* ── language switch ──────────────────────────────────── */
  function applyLang() {
    var html = document.documentElement;
    html.lang = LANG;
    html.dir = LANG === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (I18N[LANG][k] != null) el.textContent = I18N[LANG][k];
    });

    document.querySelectorAll(".lang button").forEach(function (b) {
      b.classList.toggle("is-on", b.dataset.lang === LANG);
    });

    searchEl.placeholder = t("searchPh");

    buildKit();
    buildSteps();
    buildFilters();
    render();

    if (!detail.hidden) {
      var id = /^#\/(.+)$/.exec(location.hash);
      if (id && byId[id[1]]) fillPanel(byId[id[1]]);
    }
    if (!$("#quiz-body").hidden && QUIZ.pool.length) renderQuestion();
  }

  document.querySelector(".lang").addEventListener("click", function (e) {
    var b = e.target.closest("[data-lang]");
    if (!b) return;
    LANG = b.dataset.lang;
    try { localStorage.setItem("geo-lang", LANG); } catch (e) {}
    applyLang();
  });

  /* ── boot ─────────────────────────────────────────────── */
  applyLang();
  $("#stat-count").textContent = SAMPLES.length;

  var m = /^#\/(.+)$/.exec(location.hash);
  if (m && byId[m[1]]) setTimeout(function () { open(m[1], false); }, 60);

  /* deep links: #practice scrolls to the drill, #quiz starts a round */
  if (location.hash === "#practice" || location.hash === "#quiz") {
    setTimeout(function () {
      var sec = document.getElementById("practice");
      if (sec) sec.scrollIntoView();
      if (location.hash === "#quiz") {
        var go = document.getElementById("quiz-go");
        if (go) go.click();
      }
    }, 80);
  }
})();
