/* ميراث الجنة — الإصدار 8.0.0
 * تطبيق ويب تقدمي (PWA) نظيف بدون مراقبات DOM ثقيلة أو eval().
 */
(function () {
  "use strict";

  const CFG = window.MIRATH_CONFIG || {
    APP_NAME: "ميراث الجنة",
    APP_VERSION: "8.0.0",
    APP_BUILD: 800,
    APP_URL: "https://shrkawy655-dev.github.io/mirath-aljannah/",
    GA4_MEASUREMENT_ID: "",
    VERSION_CHECK_INTERVAL_MIN: 30
  };

  /* -------------------- أدوات عامة -------------------- */
  const $ = (id) => document.getElementById(id);
  const ar = (x) => String(x).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
  const pad2 = (n) => String(n).padStart(2, "0");
  const pad3 = (n) => String(n).padStart(3, "0");
  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  const norm = (s) =>
    String(s || "")
      .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
      .replace(/[إأآٱ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();

  const store = {
    get(k, d) {
      try {
        const v = localStorage.getItem(k);
        return v !== null ? JSON.parse(v) : d;
      } catch {
        return d;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(k, JSON.stringify(v));
      } catch {
        /* ignore quota errors */
      }
    }
  };

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  let toastTimer = null;
  function toast(msg, ms = 2600) {
    const t = $("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), ms);
  }

  function vibrate(ms = 18) {
    try {
      if (navigator.vibrate) navigator.vibrate(ms);
    } catch {
      /* ignore */
    }
  }

  function todayKey(d = new Date()) {
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }

  function dmyKey(d = new Date()) {
    return `${pad2(d.getDate())}-${pad2(d.getMonth() + 1)}-${d.getFullYear()}`;
  }

  function hijriParts(date = new Date(), offsetDays = state.settings.hijriOffset || 0) {
    const d = new Date(date.getTime() + offsetDays * 86400000);
    try {
      const text = new Intl.DateTimeFormat("ar-EG-u-ca-islamic-umalqura", {
        day: "numeric",
        month: "long",
        year: "numeric"
      }).format(d);
      const dayRaw = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day: "numeric" }).format(d);
      return { text, day: parseInt(dayRaw, 10) || 0 };
    } catch {
      try {
        const text = new Intl.DateTimeFormat("ar-SA-u-ca-islamic", {
          day: "numeric",
          month: "long",
          year: "numeric"
        }).format(d);
        const dayRaw = new Intl.DateTimeFormat("en-u-ca-islamic", { day: "numeric" }).format(d);
        return { text, day: parseInt(dayRaw, 10) || 0 };
      } catch {
        return { text: "", day: 0 };
      }
    }
  }

  /* -------------------- IndexedDB للكاش الأوفلاين (المصحف ورياض الصالحين) -------------------- */
  const IDB_NAME = "mirath_aljannah_db";
  const IDB_STORE = "kv";
  let idbPromise = null;
  function openIDB() {
    if (idbPromise) return idbPromise;
    idbPromise = new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) return reject(new Error("no idb"));
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(IDB_STORE)) {
          req.result.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return idbPromise;
  }
  async function idbGet(key) {
    try {
      const db = await openIDB();
      return await new Promise((resolve) => {
        const tx = db.transaction(IDB_STORE, "readonly");
        const req = tx.objectStore(IDB_STORE).get(key);
        req.onsuccess = () => resolve(req.result ?? null);
        req.onerror = () => resolve(null);
      });
    } catch {
      return null;
    }
  }
  async function idbSet(key, val) {
    try {
      const db = await openIDB();
      await new Promise((resolve) => {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put(val, key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {
      /* ignore */
    }
  }

  /* -------------------- إحصائيات المالك (GA4 اختياري عبر config.js) -------------------- */
  const analytics = {
    enabled: false,
    gaReady: false,
    sessionHits: {},
    isLocal() {
      const h = location.hostname;
      return h === "localhost" || h === "127.0.0.1" || h === "";
    },
    hitCounter(key) {
      if (!CFG.STATS_ENABLED || !CFG.STATS_API || !CFG.STATS_NAMESPACE || this.isLocal()) return;
      try {
        fetch(`${CFG.STATS_API}/hit/${encodeURIComponent(CFG.STATS_NAMESPACE)}/${encodeURIComponent(key)}`, {
          method: "GET",
          mode: "cors",
          keepalive: true
        }).catch(() => {});
      } catch {
        /* ignore */
      }
    },
    trackInstall(source) {
      if (store.get("mirath_counted_install", false)) return;
      store.set("mirath_counted_install", true);
      const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
      this.hitCounter("pwa_installs");
      this.hitCounter(isIOS ? "install_ios" : "install_android");
      if (this.gaReady && typeof window.gtag === "function") {
        window.gtag("event", source, { platform: isIOS ? "ios" : "android_or_desktop", version: CFG.APP_VERSION });
      }
    },
    init() {
      this.enabled = !!CFG.STATS_ENABLED;

      // 1) إحصائيات فورية بدون حساب (abacus.jasoncameron.dev)
      if (this.enabled && !this.isLocal()) {
        this.hitCounter("total_visits");
        if (!store.get("mirath_counted_unique", false)) {
          store.set("mirath_counted_unique", true);
          this.hitCounter("unique_users");
        }
        const now = new Date();
        const dayKey = `${now.getFullYear()}_${pad2(now.getMonth() + 1)}_${pad2(now.getDate())}`;
        if (store.get("mirath_counted_active_day", "") !== dayKey) {
          store.set("mirath_counted_active_day", dayKey);
          this.hitCounter("active_" + dayKey);
        }
      }

      // 2) تتبع التثبيت (Android / iPhone عند الفتح من الشاشة الرئيسية)
      const isStandalone =
        window.matchMedia("(display-mode: standalone)").matches ||
        window.navigator.standalone === true;
      if (isStandalone) {
        this.trackInstall("pwa_installed_user");
      }

      // 3) (اختياري) Google Analytics 4 لو المالك أضاف GA4_MEASUREMENT_ID لاحقًا
      const id = (CFG.GA4_MEASUREMENT_ID || "").trim();
      if (!id || !/^G-[A-Z0-9]+$/i.test(id)) return;
      this.gaReady = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", id, { anonymize_ip: true, app_version: CFG.APP_VERSION });
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
      document.head.appendChild(s);
    },
    event(name, params = {}) {
      if (name === "pwa_install") {
        this.trackInstall("pwa_install");
        return;
      }
      if (name === "section_open" && params.section) {
        const raw = String(params.section);
        let bucket = null;
        if (raw === "mushaf" || raw === "surah_list" || raw.startsWith("surah_") || raw === "quran_search") bucket = "sec_mushaf";
        else if (raw.startsWith("azkar_") || raw === "all_azkar" || raw === "custom_azkar") bucket = "sec_azkar";
        else if (raw === "riyad") bucket = "sec_riyad";
        else if (raw === "nawawi") bucket = "sec_nawawi";
        else if (raw === "qibla") bucket = "sec_qibla";
        else if (raw === "adhan") bucket = "sec_adhan";
        else if (raw === "tasbih") bucket = "sec_tasbih";
        else if (raw === "friday") bucket = "sec_friday";
        else if (raw === "khatma") bucket = "sec_khatma";
        if (bucket && !this.sessionHits[bucket]) {
          this.sessionHits[bucket] = true;
          this.hitCounter(bucket);
        }
      }
      if (this.gaReady && typeof window.gtag === "function") {
        try {
          window.gtag("event", name, params);
        } catch {
          /* ignore */
        }
      }
    }
  };

  /* -------------------- بيانات ثابتة (مدن، مؤذنين، قراء، طرق الحساب) -------------------- */
  const CITIES = [
    { name: "القاهرة", lat: 30.0444, lon: 31.2357, method: 5 },
    { name: "الجيزة", lat: 30.0131, lon: 31.2089, method: 5 },
    { name: "الإسكندرية", lat: 31.2001, lon: 29.9187, method: 5 },
    { name: "المنصورة", lat: 31.0409, lon: 31.3785, method: 5 },
    { name: "طنطا", lat: 30.7865, lon: 31.0004, method: 5 },
    { name: "الزقازيق", lat: 30.5877, lon: 31.5020, method: 5 },
    { name: "بورسعيد", lat: 31.2653, lon: 32.3019, method: 5 },
    { name: "السويس", lat: 29.9668, lon: 32.5498, method: 5 },
    { name: "الإسماعيلية", lat: 30.5965, lon: 32.2715, method: 5 },
    { name: "أسيوط", lat: 27.1809, lon: 31.1837, method: 5 },
    { name: "سوهاج", lat: 26.5569, lon: 31.6948, method: 5 },
    { name: "الأقصر", lat: 25.6872, lon: 32.6396, method: 5 },
    { name: "أسوان", lat: 24.0889, lon: 32.8998, method: 5 },
    { name: "مكة المكرمة", lat: 21.4225, lon: 39.8262, method: 4 },
    { name: "المدينة المنورة", lat: 24.5247, lon: 39.5692, method: 4 },
    { name: "الرياض", lat: 24.7136, lon: 46.6753, method: 4 },
    { name: "جدة", lat: 21.4858, lon: 39.1925, method: 4 },
    { name: "الدمام", lat: 26.4207, lon: 50.0888, method: 4 },
    { name: "الكويت", lat: 29.3759, lon: 47.9774, method: 9 },
    { name: "الدوحة", lat: 25.2854, lon: 51.5310, method: 10 },
    { name: "دبي", lat: 25.2048, lon: 55.2708, method: 8 },
    { name: "أبوظبي", lat: 24.4539, lon: 54.3773, method: 8 },
    { name: "عمّان", lat: 31.9454, lon: 35.9284, method: 3 },
    { name: "القدس الشريف", lat: 31.7683, lon: 35.2137, method: 3 },
    { name: "بغداد", lat: 33.3152, lon: 44.3661, method: 3 },
    { name: "الخرطوم", lat: 15.5007, lon: 32.5599, method: 5 },
    { name: "تونس", lat: 36.8065, lon: 10.1815, method: 18 },
    { name: "الجزائر", lat: 36.7538, lon: 3.0588, method: 19 },
    { name: "الرباط", lat: 34.0209, lon: -6.8416, method: 21 },
    { name: "صنعاء", lat: 15.3694, lon: 44.1910, method: 4 }
  ];

  const CALC_METHODS = [
    [5, "الهيئة المصرية العامة للمساحة"],
    [4, "أم القرى (مكة المكرمة)"],
    [3, "رابطة العالم الإسلامي"],
    [8, "منطقة الخليج"],
    [9, "الكويت"],
    [10, "قطر"],
    [18, "تونس"],
    [19, "الجزائر"],
    [21, "المغرب"],
    [2, "ISNA (أمريكا الشمالية)"],
    [1, "جامعة العلوم الإسلامية بكراتشي"]
  ];

  const MUEZZINS = [
    { id: "mishary", name: "أذان الحرم المكي (معتاد)", local: "adhan/mishary.mp3", url: "https://cdn.aladhan.com/audio/adhans/a1.mp3" },
    { id: "madinah", name: "أذان المسجد النبوي", local: "adhan/muaiqly.mp3", url: "https://cdn.aladhan.com/audio/adhans/a2.mp3" },
    { id: "aqsa", name: "أذان بصوت عذب (الأذان 9)", local: "adhan/qatami.mp3", url: "https://cdn.aladhan.com/audio/adhans/a9.mp3" },
    { id: "zahrani", name: "منصور الزهراني", local: "adhan/nufais.mp3", url: "https://cdn.aladhan.com/audio/adhans/a11-mansour-al-zahrani.mp3" }
  ];

  const RECITERS = [
    { id: "Alafasy_128kbps", name: "مشاري راشد العفاسي" },
    { id: "Husary_128kbps", name: "محمود خليل الحصري" },
    { id: "Minshawy_Murattal_128kbps", name: "محمد صديق المنشاوي" },
    { id: "Abdul_Basit_Murattal_192kbps", name: "عبد الباسط عبد الصمد" },
    { id: "MaherAlMuaiqly128kbps", name: "ماهر المعيقلي" },
    { id: "Yasser_Ad-Dussary_128kbps", name: "ياسر الدوسري" }
  ];

  const PRAYERS = [
    ["Fajr", "الفجر"],
    ["Sunrise", "الشروق"],
    ["Dhuhr", "الظهر"],
    ["Asr", "العصر"],
    ["Maghrib", "المغرب"],
    ["Isha", "العشاء"]
  ];

  const RAHEEQ_CHAPTERS = [
    "موقع العرب وأقوامها",
    "الحكم والإمارات في العرب",
    "ديانات العرب",
    "لمحات من المجتمع العربي الجاهلي",
    "نسب النبي ﷺ وأسرته",
    "المولد وأربعون عامًا قبل النبوة",
    "في ظلال النبوة والرسالة",
    "المرحلة المكية: الدعوة السرية",
    "المرحلة المكية: الدعوة جهرًا",
    "الهجرة إلى الحبشة",
    "مقاطعة بني هاشم",
    "عام الحزن",
    "الطائف والإسراء والمعراج",
    "بيعة العقبة الأولى والثانية",
    "الهجرة إلى المدينة المنورة",
    "بناء المجتمع المدني",
    "غزوات النبي ﷺ",
    "صلح الحديبية",
    "فتح مكة المكرمة",
    "حجة الوداع",
    "الوفاة والالتحاق بالرفيق الأعلى"
  ];

  const TASBIH_PHRASES = [
    "سبحان الله",
    "الحمد لله",
    "لا إله إلا الله",
    "الله أكبر",
    "سبحان الله وبحمده، سبحان الله العظيم",
    "لا حول ولا قوة إلا بالله",
    "أستغفر الله العظيم وأتوب إليه",
    "اللهم صل وسلم على نبينا محمد ﷺ"
  ];

  const RIYAD_URLS = [
    "https://cdn.jsdelivr.net/gh/AhmedBaset/hadith-json@main/db/by_book/other_books/riyad_assalihin.json",
    "https://uthumany.github.io/all-hadith-books/api/riyad-al-salihin.json"
  ];

  /* -------------------- الحالة العامة -------------------- */
  const defaultSettings = {
    dark: false,
    fontScale: 1,
    method: 5,
    school: 0,
    hijriOffset: 0,
    muezzin: "mishary",
    reciter: "Alafasy_128kbps",
    autoAdhan: true,
    notifyEnabled: false,
    prePrayerMin: 10,
    dhikrIntervalMin: 30,
    remindFridayKahf: true,
    remindDuha: false,
    remindWhiteDays: false,
    remindQiyam: false,
    vibrate: true
  };

  const state = {
    settings: Object.assign({}, defaultSettings, store.get("mirath_settings", {})),
    coords: store.get("mirath_coords", { lat: 30.0444, lon: 31.2357, name: "القاهرة", isDefault: true }),
    times: store.get("mirath_times", {
      Fajr: "05:15",
      Sunrise: "06:48",
      Dhuhr: "11:55",
      Asr: "14:43",
      Maghrib: "17:01",
      Isha: "18:24"
    }),
    timesDate: store.get("mirath_times_date", ""),
    azkar: [],
    extras: { stories_quran: [], sahaba: [], duas_prophets: [], friday_sunan: [], dhikr_phrases: [] },
    nawawi: [],
    surahs: [],
    riyad: null,
    navStack: [],
    currentFavMeta: null,
    qiblaCleanup: null,
    audioQueue: [],
    audioIdx: 0,
    playingAyahKey: null,
    activePage: 1,
    deferredPrompt: null,
    swReg: null
  };

  function saveSettings() {
    store.set("mirath_settings", state.settings);
    document.body.classList.toggle("dark", !!state.settings.dark);
    document.documentElement.style.setProperty("--read-scale", String(state.settings.fontScale || 1));
    $("btnTheme").textContent = state.settings.dark ? "☀️" : "🌙";
  }

  /* -------------------- تسجيل الأيام النشطة والإحصائيات -------------------- */
  function recordDailyVisit() {
    const today = todayKey();
    const stats = store.get("mirath_stats", {
      lastDay: "",
      streak: 0,
      totalDays: 0,
      azkarDone: 0,
      tasbihTotal: 0
    });
    if (stats.lastDay !== today) {
      const y = new Date(Date.now() - 86400000);
      stats.streak = stats.lastDay === todayKey(y) ? (stats.streak || 0) + 1 : 1;
      stats.totalDays = (stats.totalDays || 0) + 1;
      stats.lastDay = today;
      store.set("mirath_stats", stats);
    }
  }

  function bumpStat(key, delta = 1) {
    const stats = store.get("mirath_stats", { lastDay: todayKey(), streak: 1, totalDays: 1, azkarDone: 0, tasbihTotal: 0 });
    stats[key] = (stats[key] || 0) + delta;
    store.set("mirath_stats", stats);
  }

  /* -------------------- تحميل البيانات المحلية -------------------- */
  async function loadLocalData() {
    const safeFetch = async (url, fallback) => {
      try {
        const r = await fetch(url);
        if (!r.ok) return fallback;
        return await r.json();
      } catch {
        return fallback;
      }
    };
    const [azkar, extras, nawawi, surahs] = await Promise.all([
      safeFetch("data/azkar.json", []),
      safeFetch("data/extras.json", state.extras),
      safeFetch("data/nawawi.json", { hadiths: [] }),
      safeFetch("data/surahs.json", [])
    ]);
    state.azkar = Array.isArray(azkar) ? azkar : [];
    state.extras = extras || state.extras;
    state.nawawi = Array.isArray(nawawi.hadiths) ? nawawi.hadiths : [];
    state.surahs = Array.isArray(surahs) ? surahs : [];
    buildSections();
    renderResumeChip();
  }

  /* -------------------- حساب مواقيت الصلاة (API + احتياطي فلكي أوفلاين) -------------------- */
  function fixAngle(a) {
    return a - 360 * Math.floor(a / 360);
  }
  function fixHour(h) {
    return h - 24 * Math.floor(h / 24);
  }
  function dtr(d) { return (d * Math.PI) / 180; }
  function rtd(r) { return (r * 180) / Math.PI; }

  function calcOfflineTimes(date, lat, lon, method, school) {
    const tz = -date.getTimezoneOffset() / 60;
    const Y = date.getFullYear(), M = date.getMonth() + 1, D = date.getDate();
    const a = Math.floor((14 - M) / 12);
    const y = Y + 4800 - a;
    const m = M + 12 * a - 3;
    const jd = D + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045 - 0.5;
    const d = jd - 2451545.0;
    const g = fixAngle(357.529 + 0.98560028 * d);
    const q = fixAngle(280.459 + 0.98564736 * d);
    const L = fixAngle(q + 1.915 * Math.sin(dtr(g)) + 0.02 * Math.sin(dtr(2 * g)));
    const e = 23.439 - 0.00000036 * d;
    const RA = rtd(Math.atan2(Math.cos(dtr(e)) * Math.sin(dtr(L)), Math.cos(dtr(L)))) / 15;
    const decl = rtd(Math.asin(Math.sin(dtr(e)) * Math.sin(dtr(L))));
    const eqt = q / 15 - fixHour(RA);
    const midday = fixHour(12 + tz - lon / 15 - eqt);

    const params = {
      5: [19.5, 17.5],
      4: [18.5, 0],
      3: [18, 17],
      2: [15, 15],
      1: [18, 18],
      8: [19.5, 0],
      9: [18, 17.5],
      10: [18, 0]
    }[method] || [19.5, 17.5];

    const timeForAngle = (ang, cw) => {
      const cosH = (Math.sin(dtr(ang)) - Math.sin(dtr(lat)) * Math.sin(dtr(decl))) / (Math.cos(dtr(lat)) * Math.cos(dtr(decl)));
      if (cosH < -1 || cosH > 1) return midday;
      const t = rtd(Math.acos(cosH)) / 15;
      return cw ? midday + t : midday - t;
    };
    const asrFactor = school === 1 ? 2 : 1;
    const asrAng = rtd(Math.atan(1 / (asrFactor + Math.tan(dtr(Math.abs(lat - decl))))));

    const fmt = (h) => {
      h = fixHour(h + 0.5 / 60);
      const hh = Math.floor(h), mm = Math.floor((h - hh) * 60);
      return `${pad2(hh)}:${pad2(mm)}`;
    };

    const maghrib = timeForAngle(-0.833, true);
    const isha = params[1] === 0 ? maghrib + 1.5 : timeForAngle(-params[1], true);

    return {
      Fajr: fmt(timeForAngle(-params[0], false)),
      Sunrise: fmt(timeForAngle(-0.833, false)),
      Dhuhr: fmt(midday),
      Asr: fmt(timeForAngle(asrAng, true)),
      Maghrib: fmt(maghrib),
      Isha: fmt(isha)
    };
  }

  function cleanTimeStr(s) {
    const m = String(s || "").match(/(\d{1,2}):(\d{2})/);
    return m ? `${pad2(m[1])}:${pad2(m[2])}` : "00:00";
  }

  async function fetchTimes(force = false) {
    const today = todayKey();
    if (!force && state.timesDate === today && state.times && state.times.Fajr) {
      renderTimes();
      return;
    }
    const url = `https://api.aladhan.com/v1/timings/${dmyKey()}?latitude=${state.coords.lat}&longitude=${state.coords.lon}&method=${state.settings.method}&school=${state.settings.school}`;
    try {
      const r = await fetch(url);
      if (!r.ok) throw new Error("HTTP " + r.status);
      const j = await r.json();
      const t = j.data && j.data.timings;
      if (!t) throw new Error("invalid");
      state.times = {
        Fajr: cleanTimeStr(t.Fajr),
        Sunrise: cleanTimeStr(t.Sunrise),
        Dhuhr: cleanTimeStr(t.Dhuhr),
        Asr: cleanTimeStr(t.Asr),
        Maghrib: cleanTimeStr(t.Maghrib),
        Isha: cleanTimeStr(t.Isha)
      };
      state.timesDate = today;
      store.set("mirath_times", state.times);
      store.set("mirath_times_date", today);
    } catch {
      state.times = calcOfflineTimes(new Date(), state.coords.lat, state.coords.lon, state.settings.method, state.settings.school);
      store.set("mirath_times", state.times);
    }
    renderTimes();
  }

  function fmt12(hhmm) {
    const [h, m] = cleanTimeStr(hhmm).split(":").map(Number);
    const ap = h < 12 ? "ص" : "م";
    const hh = h % 12 || 12;
    return `${ar(hh)}:${ar(pad2(m))} ${ap}`;
  }

  function getNextPrayerInfo(now = new Date()) {
    let next = null;
    for (const [k, name] of PRAYERS) {
      if (k === "Sunrise") continue;
      const [h, m] = cleanTimeStr(state.times[k]).split(":").map(Number);
      const t = new Date(now);
      t.setHours(h, m, 0, 0);
      if (t > now) {
        next = { key: k, name, time: state.times[k], at: t };
        break;
      }
    }
    if (!next) {
      const [h, m] = cleanTimeStr(state.times.Fajr).split(":").map(Number);
      const t = new Date(now);
      t.setDate(t.getDate() + 1);
      t.setHours(h, m, 0, 0);
      next = { key: "Fajr", name: "الفجر", time: state.times.Fajr, at: t };
    }
    const diff = Math.max(0, next.at - now);
    const hh = Math.floor(diff / 3600000);
    const mm = Math.floor((diff % 3600000) / 60000);
    const ss = Math.floor((diff % 60000) / 1000);
    return { ...next, hh, mm, ss };
  }

  function renderTimes(now = new Date()) {
    const next = getNextPrayerInfo(now);
    const grid = $("prayersGrid");
    if (grid) {
      grid.innerHTML = PRAYERS.map(([k, name]) => {
        const isNext = next.key === k;
        return `<div class="prayer-cell${isNext ? " next" : ""}"><span class="p-name">${esc(name)}</span><span class="p-time">${esc(fmt12(state.times[k]))}</span></div>`;
      }).join("");
    }
    const np = $("nextPrayer");
    if (np) {
      np.textContent = `الصلاة القادمة: ${next.name} (${fmt12(next.time)}) • بعد ${ar(pad2(next.hh))}:${ar(pad2(next.mm))}:${ar(pad2(next.ss))}`;
    }
    const cb = $("cityBtn");
    if (cb) {
      cb.textContent = `📍 ${state.coords.name}${state.coords.isDefault ? " (اضغط للتغيير)" : ""}`;
    }
  }

  /* -------------------- الإشعارات والأذان التلقائي -------------------- */
  async function sendNotification(title, body) {
    if (!("Notification" in window) || Notification.permission !== "granted") {
      toast(`${title}: ${body}`, 4500);
      return;
    }
    try {
      const reg = state.swReg || (await navigator.serviceWorker?.ready);
      if (reg && typeof reg.showNotification === "function") {
        await reg.showNotification(title, {
          body,
          icon: "icon-192.png",
          badge: "icon-192.png",
          dir: "rtl",
          lang: "ar",
          tag: "mirath-" + Date.now()
        });
        return;
      }
    } catch {
      /* fallback below */
    }
    try {
      new Notification(title, { body, icon: "icon-192.png" });
    } catch {
      toast(`${title}: ${body}`, 4500);
    }
  }

  function playAdhan(forceManual = false) {
    const m = MUEZZINS.find((x) => x.id === state.settings.muezzin) || MUEZZINS[0];
    const audio = $("adhanAudio");
    stopAdhan();
    audio.src = m.url;
    audio.play().catch(() => {
      if (forceManual) {
        toast("تعذّر تشغيل صوت الأذان — تأكد من الاتصال بالإنترنت");
      }
    });
  }

  function stopAdhan() {
    const audio = $("adhanAudio");
    try {
      audio.pause();
      audio.currentTime = 0;
    } catch {
      /* ignore */
    }
  }

  function checkScheduledAlerts(now) {
    const today = todayKey(now);
    const curHM = `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
    const fired = store.get("mirath_fired", {});
    if (fired.__day !== today) {
      store.set("mirath_fired", { __day: today });
      fired.__day = today;
      Object.keys(fired).forEach((k) => { if (k !== "__day") delete fired[k]; });
    }

    const mark = (k) => {
      fired[k] = true;
      store.set("mirath_fired", fired);
    };

    // 1) دخول وقت الصلاة
    for (const [k, name] of PRAYERS) {
      if (k === "Sunrise") continue;
      const pTime = cleanTimeStr(state.times[k]);
      if (curHM === pTime && !fired["p_" + k]) {
        mark("p_" + k);
        if (state.settings.autoAdhan) playAdhan(false);
        if (state.settings.notifyEnabled) {
          sendNotification("حان وقت الصلاة", `الآن موعد أذان ${name} حسب توقيت ${state.coords.name}`);
        } else {
          toast(`🕌 حان وقت صلاة ${name}`, 6000);
        }
      }
      // تنبيه قبل الصلاة
      const pre = parseInt(state.settings.prePrayerMin, 10) || 0;
      if (pre > 0 && state.settings.notifyEnabled && !fired["pre_" + k]) {
        const [ph, pm] = pTime.split(":").map(Number);
        const pt = new Date(now);
        pt.setHours(ph, pm, 0, 0);
        const diffMin = Math.round((pt - now) / 60000);
        if (diffMin === pre) {
          mark("pre_" + k);
          sendNotification("اقترب وقت الصلاة", `باقي ${ar(pre)} دقيقة على صلاة ${name}`);
        }
      }
    }

    // 2) تذكير يوم الجمعة (سورة الكهف)
    if (state.settings.notifyEnabled && state.settings.remindFridayKahf && now.getDay() === 5 && curHM === "09:00" && !fired.fri_kahf) {
      mark("fri_kahf");
      sendNotification("جمعة مباركة", "لا تنس قراءة سورة الكهف والإكثار من الصلاة على النبي ﷺ");
    }

    // 3) تذكير صلاة الضحى
    if (state.settings.notifyEnabled && state.settings.remindDuha && curHM === "08:30" && !fired.duha) {
      mark("duha");
      sendNotification("صلاة الضحى", "صلاة الأوابين — ركعتان صدقة عن كل مفصل في جسدك");
    }

    // 4) تذكير قيام الليل
    if (state.settings.notifyEnabled && state.settings.remindQiyam && curHM === "02:30" && !fired.qiyam) {
      mark("qiyam");
      sendNotification("وقت السحر", "الثلث الأخير من الليل وقت استجابة الدعاء — لا تنس ركعتي قيام الليل");
    }

    // 5) تذكير الأيام البيض (13 و14 و15 هجري)
    if (state.settings.notifyEnabled && state.settings.remindWhiteDays && curHM === "20:00" && !fired.white) {
      const tomorrowH = hijriParts(new Date(now.getTime() + 86400000)).day;
      if (tomorrowH === 13 || tomorrowH === 14 || tomorrowH === 15) {
        mark("white");
        sendNotification("صيام الأيام البيض", `غدًا اليوم ${ar(tomorrowH)} من الشهر الهجري — يُستحب الصيام`);
      }
    }

    // 6) ذكر دوري أثناء فتح التطبيق
    const intervalMin = parseInt(state.settings.dhikrIntervalMin, 10) || 0;
    if (state.settings.notifyEnabled && intervalMin > 0) {
      const lastD = store.get("mirath_last_dhikr_ts", 0);
      if (now.getTime() - lastD >= intervalMin * 60000) {
        store.set("mirath_last_dhikr_ts", now.getTime());
        const phrases = [
          "اللهم صل وسلم على نبينا محمد ﷺ",
          "سبحان الله وبحمده، سبحان الله العظيم",
          "لا حول ولا قوة إلا بالله",
          "أستغفر الله العظيم وأتوب إليه",
          "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير"
        ];
        const idx = store.get("mirath_dhikr_idx", 0) % phrases.length;
        store.set("mirath_dhikr_idx", idx + 1);
        sendNotification("ذكر الله", phrases[idx]);
      }
    }
  }

  function tick() {
    const now = new Date();
    const h = now.getHours();
    const ap = h < 12 ? "ص" : "م";
    const hh = h % 12 || 12;
    $("clock").textContent = `${ar(hh)}:${ar(pad2(now.getMinutes()))}:${ar(pad2(now.getSeconds()))} ${ap}`;
    $("gDate").textContent = "📅 " + new Intl.DateTimeFormat("ar-EG", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now);
    const hp = hijriParts(now);
    $("hDate").textContent = hp.text ? "🌙 " + hp.text : "";

    // تحديث تلقائي عند منتصف الليل
    if (state.timesDate && state.timesDate !== todayKey(now)) {
      fetchTimes(true);
    }
    renderTimes(now);
    checkScheduledAlerts(now);
  }

  /* -------------------- التنقل النظيف والرجوع داخل التطبيق -------------------- */
  function setActiveNav(tab) {
    document.querySelectorAll(".nav button").forEach((b) => {
      b.classList.toggle("on", b.dataset.tab === tab);
    });
  }

  function cleanupViewHooks() {
    if (typeof state.qiblaCleanup === "function") {
      state.qiblaCleanup();
      state.qiblaCleanup = null;
    }
  }

  function isFav(id) {
    return store.get("mirath_favs", []).some((f) => f.id === id);
  }

  function updateSubFavBtn(meta) {
    state.currentFavMeta = meta || null;
    const btn = $("btnSubFav");
    if (!meta) {
      btn.hidden = true;
      return;
    }
    btn.hidden = false;
    btn.textContent = isFav(meta.id) ? "⭐" : "☆";
    btn.title = isFav(meta.id) ? "إزالة من المفضلة" : "إضافة للمفضلة";
  }

  function showSub(title, renderFn, { push = true, favMeta = null, navTab = null, track = null } = {}) {
    cleanupViewHooks();
    if (push && state.navStack.length < 30) {
      state.navStack.push({ title, renderFn, favMeta, navTab });
      try {
        history.pushState({ mirath: state.navStack.length }, "");
      } catch {
        /* ignore */
      }
    }
    if (navTab) setActiveNav(navTab);
    $("homeView").classList.remove("on");
    $("subView").classList.add("on");
    $("subTitle").textContent = title;
    updateSubFavBtn(favMeta);
    const panel = $("subPanel");
    panel.innerHTML = "";
    renderFn(panel);
    window.scrollTo({ top: 0, behavior: "instant" });
    if (track) analytics.event("section_open", { section: track });
  }

  function replaceSub(title, renderFn, opts = {}) {
    if (state.navStack.length) {
      state.navStack[state.navStack.length - 1] = { title, renderFn, favMeta: opts.favMeta || null, navTab: opts.navTab || null };
    } else {
      state.navStack.push({ title, renderFn, favMeta: opts.favMeta || null, navTab: opts.navTab || null });
    }
    showSub(title, renderFn, { ...opts, push: false });
  }

  function goHome(fromPop = false) {
    cleanupViewHooks();
    state.navStack = [];
    $("subView").classList.remove("on");
    $("homeView").classList.add("on");
    setActiveNav("home");
    renderResumeChip();
    window.scrollTo({ top: 0, behavior: "instant" });
    if (!fromPop) {
      try {
        history.replaceState({ mirath: 0 }, "");
      } catch {
        /* ignore */
      }
    }
  }

  function goBack(fromPop = false) {
    if (state.navStack.length <= 1) {
      goHome(fromPop);
      return;
    }
    state.navStack.pop();
    const prev = state.navStack[state.navStack.length - 1];
    showSub(prev.title, prev.renderFn, { push: false, favMeta: prev.favMeta, navTab: prev.navTab || "home" });
  }

  window.addEventListener("popstate", () => {
    if (state.navStack.length > 0) {
      goBack(true);
    }
  });

  /* -------------------- بناء الأقسام الرئيسية -------------------- */
  function buildSections() {
    const wrap = $("sectionsWrap");
    if (!wrap) return;
    wrap.innerHTML = "";

    const azkarCount = state.azkar.reduce((n, c) => n + (c.items ? c.items.length : 0), 0);

    const sections = [
      {
        title: "📖 القرآن والمصحف",
        sub: "مصحف عثماني بالصفحات والتفسير والتلاوة والختمة",
        items: [
          { t: "🕌 مصحف المسجد الأقصى (شاشة كاملة)", sub: "٦٠٤ صفحة كاملة أوفلاين • تقليب طبيعي بالسحب", fn: () => openAqsaMushaf(store.get("mirath_aqsa_page", 1)) },
          { t: "المصحف الشريف (صفحات وتفسير)", sub: "٦٠٤ صفحة بالرسم العثماني + تفسير + تلاوة", fn: () => openMushafPage(store.get("mirath_last_page", 1)) },
          { t: "فهرس السور وتحديد الآيات", sub: "١١٤ سورة — من آية إلى آية + صوت", fn: () => openSurahList() },
          { t: "سورة الكهف", sub: "قراءة وتلاوة مباشرة ليوم الجمعة", fn: () => openSurahRange(18, 1, 110) },
          { t: "وقفت هنا", sub: "الرجوع لموضع القراءة المحفوظ", fn: () => openBookmarkView() },
          { t: "الختمة (٣٠ يوم)", sub: "تابع إنجازك يومًا بيوم", fn: () => openKhatma() },
          { t: "البحث في آيات القرآن", sub: "ابحث عن أي كلمة أو آية", fn: () => openQuranSearch() }
        ]
      },
      {
        title: "🕌 يوم الجمعة",
        sub: "سنن الجمعة وسورة الكهف والصلاة على النبي ﷺ",
        items: [
          { t: "سنن وآداب يوم الجمعة", sub: "قائمة تفاعلية بعلامات إنجاز", fn: () => openFridayChecklist() },
          { t: "سورة الكهف (كاملة)", sub: "نور ما بين الجمعتين", fn: () => openSurahRange(18, 1, 110) },
          { t: "أذكار يوم الجمعة", sub: "أدعية وصلوات مأثورة", fn: () => openAzkarCat("friday") }
        ]
      },
      {
        title: "🤲 الأدعية والأذكار",
        sub: `${ar(state.azkar.length)} قسمًا • ${ar(azkarCount)} ذكرًا ودعاءً أوفلاين`,
        items: [
          { t: "أذكار الصباح", sub: "مع عدّاد لكل ذكر وحفظ التقدم", fn: () => openAzkarCat("morning") },
          { t: "أذكار المساء", sub: "مع عدّاد لكل ذكر وحفظ التقدم", fn: () => openAzkarCat("evening") },
          { t: "أذكار بعد الصلاة", fn: () => openAzkarCat("prayer") },
          { t: "أذكار النوم والاستيقاظ", fn: () => openAzkarGroup(["sleep", "wake"], "أذكار النوم والاستيقاظ") },
          { t: "كنوز من الجنة", fn: () => openAzkarCat("kunuz") },
          { t: "الرقية الشرعية الكاملة", fn: () => openAzkarCat("ruqyah_full") },
          { t: "أسماء الله الحسنى (٩٩)", fn: () => openAzkarCat("asma") },
          { t: "كل أقسام الأذكار وحصن المسلم", sub: `${ar(state.azkar.length)} قسمًا كاملًا`, fn: () => openAllAzkar() },
          { t: "أذكارك الخاصة", sub: "أضف أذكارك وأدعيتك الشخصية", fn: () => openCustomAzkar() },
          { t: "المسبحة المتطورة", sub: "عدّاد وهدف واهتزاز", fn: () => openTasbih() }
        ]
      },
      {
        title: "📚 الكتب والقصص",
        sub: "رياض الصالحين، الأربعون النووية، القصص، والرحيق المختوم",
        items: [
          { t: "رياض الصالحين (كامل)", sub: "١٬٨٩٦ حديثًا في ٢٠ كتابًا وبابًا", fn: () => openRiyad() },
          { t: "الأربعون النووية (كاملة أوفلاين)", sub: "٤٢ حديثًا للإمام النووي رحمه الله", fn: () => openNawawi() },
          { t: "الرحيق المختوم", sub: "فهرس السيرة النبوية + روابط القراءة الكاملة", fn: () => openRaheeq() },
          { t: "قصص القرآن الكريم", sub: `${ar(state.extras.stories_quran.length)} قصص مؤثرة`, fn: () => openTextList("قصص القرآن", state.extras.stories_quran, "stories_quran") },
          { t: "قصص الصحابة", sub: `${ar(state.extras.sahaba.length)} سير عطرة`, fn: () => openTextList("قصص الصحابة", state.extras.sahaba, "sahaba") },
          { t: "أدعية الأنبياء", sub: `${ar(state.extras.duas_prophets.length)} دعاءً قرآنيًا`, fn: () => openTextList("أدعية الأنبياء", state.extras.duas_prophets, "duas_prophets") }
        ]
      },
      {
        title: "🗓️ المواقيت والتقويم والإحصائيات",
        sub: "مواقيت الشهر، التقويم الهجري، وإحصائياتك ونسخك الاحتياطي",
        items: [
          { t: "مواقيت الصلاة للشهر كامل", sub: "جدول ٣٠ يومًا حسب مدينتك", fn: () => openMonthlyTimes() },
          { t: "إحصائياتي", sub: "أيام الالتزام، التسبيح، الأذكار، الختمة", fn: () => openStats() },
          { t: "النسخ الاحتياطي والاستعادة", sub: "احفظ بياناتك أو استعدها بأمان", fn: () => openBackup() },
          { t: "شارك التطبيق", sub: "صدقة جارية — شارك الرابط مع أحبابك", fn: () => openShare() }
        ]
      }
    ];

    sections.forEach((sec, si) => {
      const box = el("div", "sec" + (si === 0 ? " open" : ""));
      const head = el("button", "sec-head");
      head.type = "button";
      head.innerHTML = `<span class="sec-num">${ar(si + 1)}</span><span class="sec-meta"><div class="sec-title">${esc(sec.title)}</div><div class="sec-sub">${esc(sec.sub)}</div></span><span class="sec-arrow">◀</span>`;
      head.onclick = () => box.classList.toggle("open");
      const body = el("div", "sec-body");
      sec.items.forEach((it, ii) => {
        const b = el("button", "item-btn");
        b.type = "button";
        b.innerHTML = `<span class="n">${ar(ii + 1)}</span><span class="item-body">${esc(it.t)}${it.sub ? `<span class="item-sub">${esc(it.sub)}</span>` : ""}</span>`;
        b.onclick = it.fn;
        body.appendChild(b);
      });
      box.appendChild(head);
      box.appendChild(body);
      wrap.appendChild(box);
    });
  }

  function renderResumeChip() {
    const slot = $("resumeSlot");
    if (!slot) return;
    slot.innerHTML = "";

    const lastAqsa = store.get("mirath_aqsa_page", 1);
    const aqsaCard = el("button", "aqsa-home-card");
    aqsaCard.type = "button";
    aqsaCard.innerHTML = `<div class="ahc-left"><span class="ahc-ic">🕌</span><div><b>مصحف المسجد الأقصى</b><span>صفحة كاملة سلسة • آخر صفحة: ${ar(lastAqsa)} من ٦٠٤</span></div></div><span class="ahc-badge">أوفلاين</span>`;
    aqsaCard.onclick = () => openAqsaMushaf(lastAqsa);
    slot.appendChild(aqsaCard);

    const bm = store.get("mirath_bookmark", null);
    if (!bm) return;
    const chip = el("button", "resume-chip");
    chip.type = "button";
    const s = state.surahs.find((x) => x.n === bm.surah);
    const label = bm.type === "page"
      ? `المصحف الشريف • صفحة ${ar(bm.page)}`
      : `سورة ${s ? s.short : bm.surah} • آية ${ar(bm.from || 1)}`;
    chip.innerHTML = `<div><b>📌 أكمل من حيث وقفت</b><span>${esc(label)}</span></div><span>←</span>`;
    chip.onclick = () => {
      if (bm.type === "page") openAqsaMushaf(bm.page);
      else openSurahRange(bm.surah, bm.from || 1, bm.to || (s ? s.ayahs : 10));
    };
    slot.appendChild(chip);
  }

  /* -------------------- البحث الشامل -------------------- */
  function setupSearch() {
    const input = $("searchInput");
    const clear = $("searchClear");
    const box = $("searchResults");
    let timer = null;

    const run = () => {
      const q = norm(input.value);
      clear.classList.toggle("show", q.length > 0);
      if (!q) {
        box.hidden = true;
        box.innerHTML = "";
        return;
      }
      const hits = [];

      // 1) السور
      state.surahs.forEach((s) => {
        if (norm(s.name).includes(q) || norm(s.short).includes(q) || String(s.n) === q) {
          hits.push({ tag: "سورة", title: `سورة ${s.short}`, sub: `${s.type} • ${ar(s.ayahs)} آية • ص ${ar(s.page)}`, fn: () => openSurahRange(s.n, 1, s.ayahs) });
        }
      });

      // 2) أقسام الأذكار + نصوصها
      state.azkar.forEach((c) => {
        if (norm(c.name).includes(q) || norm(c.desc).includes(q)) {
          hits.push({ tag: "أذكار", title: c.name, sub: `${ar(c.items.length)} عنصر`, fn: () => openAzkarCat(c.id) });
        } else {
          const matchItem = c.items.find((it) => norm(it.title).includes(q) || norm(it.text).includes(q));
          if (matchItem) {
            hits.push({ tag: "ذكر", title: matchItem.title || c.name, sub: matchItem.text.slice(0, 56) + "…", fn: () => openAzkarCat(c.id) });
          }
        }
      });

      // 3) الأربعون النووية
      state.nawawi.forEach((h) => {
        if (norm(h.text).includes(q) || String(h.hadithnumber) === q) {
          hits.push({ tag: "حديث", title: `الحديث ${ar(h.hadithnumber)} (الأربعون النووية)`, sub: h.text.slice(0, 56) + "…", fn: () => openNawawi(h.hadithnumber) });
        }
      });

      // 4) قصص وأدعية
      [
        ["قصة قرآنية", state.extras.stories_quran, "stories_quran", "قصص القرآن"],
        ["صحابي", state.extras.sahaba, "sahaba", "قصص الصحابة"],
        ["دعاء نبي", state.extras.duas_prophets, "duas_prophets", "أدعية الأنبياء"]
      ].forEach(([tag, arr, key, listTitle]) => {
        (arr || []).forEach((row) => {
          if (norm(row[0]).includes(q) || norm(row[1]).includes(q)) {
            hits.push({ tag, title: row[0], sub: row[1].slice(0, 56) + "…", fn: () => openTextList(listTitle, arr, key) });
          }
        });
      });

      // 5) أدوات سريعة
      [
        { k: "قبلة قِبلة كعبة اتجاه", t: "القبلة", fn: () => openQibla() },
        { k: "اذان مؤذن صلاة منبه", t: "الأذان والتنبيهات", fn: () => openAdhan() },
        { k: "مسبحة تسبيح سبحة", t: "المسبحة المتطورة", fn: () => openTasbih() },
        { k: "ختمة القران", t: "الختمة", fn: () => openKhatma() },
        { k: "رياض الصالحين", t: "رياض الصالحين (كامل)", fn: () => openRiyad() },
        { k: "الرحيق المختوم سيرة", t: "الرحيق المختوم", fn: () => openRaheeq() },
        { k: "جمعة كهف سنن", t: "سنن يوم الجمعة", fn: () => openFridayChecklist() },
        { k: "اعدادات خط ليل مدينة", t: "الإعدادات", fn: () => openSettings() }
      ].forEach((tool) => {
        if (norm(tool.k + " " + tool.t).includes(q)) {
          hits.push({ tag: "قسم", title: tool.t, sub: "انتقال مباشر", fn: tool.fn });
        }
      });

      box.hidden = false;
      box.innerHTML = "";
      box.appendChild(el("div", "search-results-head", hits.length ? `نتائج البحث (${ar(hits.length)})` : "لا توجد نتائج محلية مطابقة"));
      hits.slice(0, 20).forEach((h, i) => {
        const b = el("button", "item-btn");
        b.type = "button";
        b.innerHTML = `<span class="n">${ar(i + 1)}</span><span class="item-body"><span class="tag">${esc(h.tag)}</span> ${esc(h.title)}${h.sub ? `<span class="item-sub">${esc(h.sub)}</span>` : ""}</span>`;
        b.onclick = h.fn;
        box.appendChild(b);
      });
      if (q.length >= 2) {
        const qBtn = el("button", "btn gold", `🔎 ابحث عن «${input.value.trim()}» داخل آيات القرآن الكريم`);
        qBtn.onclick = () => openQuranSearch(input.value.trim());
        box.appendChild(qBtn);
      }
    };

    input.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(run, 140);
    });
    clear.onclick = () => {
      input.value = "";
      run();
      input.focus();
    };
  }

  /* -------------------- المصحف الشريف (صفحات + سور + تفسير + صوت + بحث) -------------------- */
  function stopAyahAudio() {
    state.audioQueue = [];
    state.audioIdx = 0;
    state.playingAyahKey = null;
    const a = $("ayahAudio");
    try {
      a.pause();
      a.currentTime = 0;
    } catch {
      /* ignore */
    }
    document.querySelectorAll(".ayah.playing").forEach((n) => n.classList.remove("playing"));
  }

  function playAyahList(ayahs) {
    stopAyahAudio();
    if (!ayahs || !ayahs.length) return;
    state.audioQueue = ayahs;
    state.audioIdx = 0;
    const audio = $("ayahAudio");
    const rec = state.settings.reciter || "Alafasy_128kbps";

    const playNext = () => {
      if (state.audioIdx >= state.audioQueue.length) {
        stopAyahAudio();
        toast("انتهت التلاوة");
        return;
      }
      const cur = state.audioQueue[state.audioIdx];
      document.querySelectorAll(".ayah.playing").forEach((n) => n.classList.remove("playing"));
      state.playingAyahKey = `${cur.surah}:${cur.num}`;
      const span = document.querySelector(`[data-ayah="${state.playingAyahKey}"]`);
      if (span) {
        span.classList.add("playing");
        span.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
      audio.src = `https://everyayah.com/data/${rec}/${pad3(cur.surah)}${pad3(cur.num)}.mp3`;
      audio.play().catch(() => {
        stopAyahAudio();
        toast("تعذّر تشغيل التلاوة — تأكد من الاتصال بالإنترنت");
      });
    };

    audio.onended = () => {
      state.audioIdx++;
      playNext();
    };
    audio.onerror = () => {
      stopAyahAudio();
      toast("تعذّر تحميل ملف التلاوة لهذه الآية");
    };
    playNext();
  }

  async function showTafsirSheet(surahNum, ayahNum, ayahText) {
    showSub(`تفسير سورة ${getSurahShort(surahNum)} (${ar(ayahNum)})`, (panel) => {
      panel.appendChild(el("div", "mushaf-text", ayahText));
      const controls = el("div", "btn-row");
      const pBtn = el("button", "btn gold", "▶️ استماع للآية");
      pBtn.onclick = () => playAyahList([{ surah: surahNum, num: ayahNum }]);
      const bmBtn = el("button", "btn ghost", "📌 وقفت هنا");
      bmBtn.onclick = () => {
        store.set("mirath_bookmark", { type: "surah", surah: surahNum, from: ayahNum, to: getSurahAyahCount(surahNum) });
        toast("تم الحفظ في «وقفت هنا» 📌");
      };
      controls.append(pBtn, bmBtn);
      panel.appendChild(controls);

      const tafBox = el("div", "dhikr-card");
      tafBox.appendChild(el("div", "dhikr-title", "التفسير الميسر"));
      const body = el("div", "muted", "جاري تحميل التفسير…");
      tafBox.appendChild(body);
      panel.appendChild(tafBox);

      fetch(`https://api.alquran.cloud/v1/ayah/${surahNum}:${ayahNum}/ar.muyassar`)
        .then((r) => r.json())
        .then((j) => {
          body.className = "";
          body.style.lineHeight = "1.95";
          body.textContent = j?.data?.text || "لم يتوفر تفسير لهذه الآية.";
        })
        .catch(() => {
          body.textContent = "تعذّر تحميل التفسير — تأكد من الاتصال بالإنترنت.";
        });
    });
  }

  function getSurahShort(n) {
    const s = state.surahs.find((x) => x.n === Number(n));
    return s ? s.short : ar(n);
  }

  function getSurahAyahCount(n) {
    const s = state.surahs.find((x) => x.n === Number(n));
    return s ? s.ayahs : 7;
  }

  let quranPagesCache = null;
  let quranPagesPromise = null;
  async function loadQuranPagesDB() {
    if (quranPagesCache) return quranPagesCache;
    if (quranPagesPromise) return quranPagesPromise;
    quranPagesPromise = (async () => {
      try {
        const r = await fetch("data/quran-pages.json");
        if (r.ok) {
          quranPagesCache = await r.json();
          return quranPagesCache;
        }
      } catch {
        /* try fallback */
      }
      quranPagesPromise = null;
      return null;
    })();
    return quranPagesPromise;
  }

  async function fetchMushafPage(p) {
    const db = await loadQuranPagesDB();
    if (db && db[String(p)]) {
      const entry = db[String(p)];
      return {
        ayahs: entry.a.map(([sn, an, txt]) => {
          const meta = state.surahs.find((x) => x.n === sn) || { number: sn, name: `سورة ${ar(sn)}` };
          return {
            surah: { number: sn, name: meta.name || `سورة ${meta.short || sn}` },
            numberInSurah: an,
            juz: entry.j,
            text: txt
          };
        })
      };
    }
    const key = `mushaf_p_${p}`;
    const cached = await idbGet(key);
    if (cached) return cached;
    const r = await fetch(`https://api.alquran.cloud/v1/page/${p}/quran-uthmani`);
    if (!r.ok) throw new Error("fetch failed");
    const j = await r.json();
    if (j?.data?.ayahs) {
      idbSet(key, j.data);
      return j.data;
    }
    throw new Error("bad data");
  }

  /* -------------------- مصحف المسجد الأقصى (شاشة كاملة + صفحة واحدة أوفلاين) -------------------- */
  let aqsaState = {
    page: store.get("mirath_aqsa_page", 1),
    fontOffset: store.get("mirath_aqsa_font_off", 0),
    hideMode: false,
    hudOpen: false,
    playing: false,
    inited: false,
    queue: [],
    night: store.get("mirath_aqsa_night", null)
  };

  function closeAqsaMushaf() {
    const reader = $("aqsaReader");
    if (!reader || reader.hidden) return;
    stopAyahAudio();
    aqsaState.playing = false;
    const playBtn = $("aqsaPlayBtn");
    if (playBtn) playBtn.textContent = "▶️ تلاوة";
    $("aqsaSheetBg").hidden = true;
    reader.hidden = true;
    reader.classList.remove("hud-on");
    document.body.classList.remove("aqsa-open");
    renderResumeChip();
  }

  function openAqsaSheet(title, buildFn) {
    const bg = $("aqsaSheetBg");
    const sheet = $("aqsaSheet");
    sheet.innerHTML = "";
    const head = el("div", "btn-row");
    head.style.justifyContent = "space-between";
    head.style.alignItems = "center";
    head.appendChild(el("h3", "", title));
    const x = el("button", "btn ghost sm", "إغلاق ✕");
    x.onclick = () => { bg.hidden = true; };
    head.appendChild(x);
    sheet.appendChild(head);
    buildFn(sheet);
    bg.hidden = false;
  }

  function openAqsaAyahSheet(surahNum, ayahNum, ayahText) {
    const sName = getSurahShort(surahNum);
    openAqsaSheet(`سورة ${sName} • آية ${ar(ayahNum)}`, (sheet) => {
      const txtEl = el("div", "mushaf-text", ayahText);
      txtEl.style.fontSize = "22px";
      sheet.appendChild(txtEl);

      const row = el("div", "btn-row");
      const pBtn = el("button", "btn gold", "▶️ استماع للآية");
      pBtn.onclick = () => playAyahList([{ surah: surahNum, num: ayahNum }]);
      const bmBtn = el("button", "btn", "📌 وقفت هنا");
      bmBtn.onclick = () => {
        store.set("mirath_bookmark", { type: "surah", surah: surahNum, from: ayahNum, to: getSurahAyahCount(surahNum) });
        toast(`تم الحفظ: سورة ${sName} آية ${ar(ayahNum)} 📌`);
      };
      row.append(pBtn, bmBtn);
      sheet.appendChild(row);

      const box = el("div", "dhikr-card");
      box.appendChild(el("div", "dhikr-title", "التفسير الميسر"));
      const body = el("div", "muted", "جاري تحميل التفسير…");
      box.appendChild(body);
      sheet.appendChild(box);

      const tKey = `tafsir_${surahNum}_${ayahNum}`;
      idbGet(tKey).then((cached) => {
        if (cached) {
          body.className = "";
          body.style.lineHeight = "1.9";
          body.textContent = cached;
          return;
        }
        fetch(`https://api.alquran.cloud/v1/ayah/${surahNum}:${ayahNum}/ar.muyassar`)
          .then((r) => r.json())
          .then((j) => {
            const tx = j?.data?.text;
            if (tx) {
              idbSet(tKey, tx);
              body.className = "";
              body.style.lineHeight = "1.9";
              body.textContent = tx;
            } else body.textContent = "لم يتوفر تفسير لهذه الآية.";
          })
          .catch(() => {
            body.textContent = "التفسير يحتاج إنترنت لأول مرة، وبعدها يُحفظ أوفلاين.";
          });
      });
    });
  }

  function openAqsaIndex() {
    openAqsaSheet("📑 فهرس السور (١١٤ سورة)", (sheet) => {
      const f = el("div", "field");
      const inp = el("input");
      inp.type = "search";
      inp.placeholder = "ابحث باسم السورة أو رقم الصفحة…";
      f.appendChild(inp);
      sheet.appendChild(f);

      const list = el("div");
      sheet.appendChild(list);

      const render = (q) => {
        const nq = norm(q);
        list.innerHTML = "";
        if (/^\d+$/.test(q.trim())) {
          const pn = Math.min(604, Math.max(1, parseInt(q.trim(), 10)));
          const pb = el("button", "btn gold", `الانتقال مباشرة إلى صفحة ${ar(pn)}`);
          pb.onclick = () => { $("aqsaSheetBg").hidden = true; renderAqsaPage(pn); };
          list.appendChild(pb);
        }
        state.surahs
          .filter((s) => !nq || norm(s.name).includes(nq) || norm(s.short).includes(nq) || String(s.n) === nq)
          .forEach((s) => {
            const b = el("button", "item-btn");
            b.type = "button";
            b.innerHTML = `<span class="n">${ar(s.n)}</span><span class="item-body">سورة ${esc(s.short)}<span class="item-sub">ص ${ar(s.page)} • ${ar(s.ayahs)} آية • ${esc(s.type)}</span></span>`;
            b.onclick = () => {
              $("aqsaSheetBg").hidden = true;
              renderAqsaPage(s.page);
            };
            list.appendChild(b);
          });
      };
      inp.addEventListener("input", () => render(inp.value));
      render("");
    });
  }

  function fitAqsaFont() {
    const content = $("aqsaContent");
    const block = content.querySelector(".aqsa-text-block");
    if (!content || !block) return;
    content.classList.remove("overflowing");
    const availH = content.clientHeight - 16;
    if (availH <= 100) return;

    // Auto-pick best balanced font size for this page so it fills one screen naturally
    let size = 26 + aqsaState.fontOffset;
    size = Math.max(15, Math.min(34, size));
    content.style.fontSize = size + "px";

    let guard = 0;
    while (block.scrollHeight > availH && size > 15 && guard < 18) {
      size -= 1;
      content.style.fontSize = size + "px";
      guard++;
    }
    if (block.scrollHeight > availH) {
      content.classList.add("overflowing");
    }
    content.scrollTop = 0;
  }

  async function renderAqsaPage(pageNum, animDir = null) {
    const p = Math.min(604, Math.max(1, Number(pageNum) || 1));
    aqsaState.page = p;
    store.set("mirath_aqsa_page", p);
    store.set("mirath_last_page", p);

    $("aqsaPageNum").textContent = ar(p);
    $("aqsaSlider").value = String(p);
    $("aqsaSliderLabel").textContent = `ص ${ar(p)} / ٦٠٤`;
    $("aqsaMiniBar").style.width = ((p / 604) * 100).toFixed(2) + "%";

    const wrap = $("aqsaPageWrap");
    if (animDir) {
      wrap.classList.remove("flip-next", "flip-prev");
      void wrap.offsetWidth;
      wrap.classList.add(animDir === "next" ? "flip-next" : "flip-prev");
    }

    const content = $("aqsaContent");
    content.innerHTML = `<div class="muted" style="text-align:center">جاري فتح صفحة ${ar(p)}…</div>`;

    try {
      const data = await fetchMushafPage(p);
      const ayahs = data.ayahs || [];
      const firstSurahNum = ayahs[0] ? ayahs[0].surah.number : 1;
      const juz = ayahs[0] ? ayahs[0].juz : 1;
      $("aqsaJuz").textContent = `الجزء ${ar(juz)}`;
      $("aqsaSurah").textContent = getSurahShort(firstSurahNum);

      const block = el("div", "aqsa-text-block");
      let lastSurah = 0;
      const queue = [];

      ayahs.forEach((a) => {
        if (a.surah.number !== lastSurah) {
          lastSurah = a.surah.number;
          if (a.numberInSurah === 1) {
            block.appendChild(el("div", "aqsa-surah-head", a.surah.name));
            if (a.surah.number !== 1 && a.surah.number !== 9) {
              block.appendChild(el("div", "aqsa-basmala", "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ"));
            }
          }
        }
        const sp = el("span", "aqsa-ayah" + (aqsaState.hideMode ? " blur" : ""), a.text + " ");
        sp.dataset.ayah = `${a.surah.number}:${a.numberInSurah}`;
        if (aqsaState.hideMode) {
          sp.onclick = (e) => {
            e.stopPropagation();
            sp.classList.toggle("blur");
          };
        }
        const marker = el("span", "aqsa-marker", `﴿${ar(a.numberInSurah)}﴾ `);
        marker.onclick = (e) => {
          e.stopPropagation();
          openAqsaAyahSheet(a.surah.number, a.numberInSurah, a.text);
        };
        sp.appendChild(marker);
        block.appendChild(sp);
        queue.push({ surah: a.surah.number, num: a.numberInSurah });
      });

      aqsaState.queue = queue;
      content.innerHTML = "";
      content.appendChild(block);
      requestAnimationFrame(fitAqsaFont);
    } catch {
      content.innerHTML = `<div class="muted" style="text-align:center;padding:24px">تعذّر تحميل صفحة ${ar(p)} — تأكد من الاتصال بالإنترنت.</div>`;
    }
  }

  function initAqsaEvents() {
    if (aqsaState.inited) return;
    aqsaState.inited = true;

    const reader = $("aqsaReader");
    const stage = $("aqsaStage");
    const wrap = $("aqsaPageWrap");
    const toggleHud = () => {
      aqsaState.hudOpen = !aqsaState.hudOpen;
      reader.classList.toggle("hud-on", aqsaState.hudOpen);
    };

    $("aqsaClose").onclick = closeAqsaMushaf;
    $("aqsaIndexBtn").onclick = openAqsaIndex;
    $("aqsaBmBtn").onclick = () => {
      store.set("mirath_bookmark", { type: "page", page: aqsaState.page });
      toast(`تم الحفظ: صفحة ${ar(aqsaState.page)} 📌`);
    };
    $("aqsaNightBtn").onclick = () => {
      const next = !reader.classList.contains("night");
      reader.classList.toggle("night", next);
      aqsaState.night = next;
      store.set("mirath_aqsa_night", next);
      $("aqsaNightBtn").textContent = next ? "☀️" : "🌙";
    };

    $("aqsaPrevBtn").onclick = () => { if (aqsaState.page > 1) renderAqsaPage(aqsaState.page - 1, "prev"); };
    $("aqsaNextBtn").onclick = () => { if (aqsaState.page < 604) renderAqsaPage(aqsaState.page + 1, "next"); };
    $("aqsaTapNext").onclick = (e) => {
      e.stopPropagation();
      if (aqsaState.page < 604) renderAqsaPage(aqsaState.page + 1, "next");
    };
    $("aqsaTapPrev").onclick = (e) => {
      e.stopPropagation();
      if (aqsaState.page > 1) renderAqsaPage(aqsaState.page - 1, "prev");
    };

    $("aqsaSlider").addEventListener("input", (e) => {
      $("aqsaSliderLabel").textContent = `ص ${ar(e.target.value)} / ٦٠٤`;
    });
    $("aqsaSlider").addEventListener("change", (e) => {
      renderAqsaPage(parseInt(e.target.value, 10) || 1);
    });

    $("aqsaFontMinus").onclick = () => {
      aqsaState.fontOffset = Math.max(-8, aqsaState.fontOffset - 2);
      store.set("mirath_aqsa_font_off", aqsaState.fontOffset);
      fitAqsaFont();
    };
    $("aqsaFontPlus").onclick = () => {
      aqsaState.fontOffset = Math.min(8, aqsaState.fontOffset + 2);
      store.set("mirath_aqsa_font_off", aqsaState.fontOffset);
      fitAqsaFont();
    };
    $("aqsaHideBtn").onclick = () => {
      aqsaState.hideMode = !aqsaState.hideMode;
      $("aqsaHideBtn").classList.toggle("active", aqsaState.hideMode);
      $("aqsaHideBtn").textContent = aqsaState.hideMode ? "👁️ إظهار" : "🙈 تحفيظ";
      renderAqsaPage(aqsaState.page);
    };
    $("aqsaPlayBtn").onclick = () => {
      if (aqsaState.playing) {
        stopAyahAudio();
        aqsaState.playing = false;
        $("aqsaPlayBtn").textContent = "▶️ تلاوة";
      } else {
        aqsaState.playing = true;
        $("aqsaPlayBtn").textContent = "⏹ إيقاف";
        playAyahList(aqsaState.queue);
      }
    };

    $("aqsaSheetBg").onclick = (e) => {
      if (e.target === $("aqsaSheetBg")) $("aqsaSheetBg").hidden = true;
    };

    // Smooth center tap + natural RTL swipe dragging
    let sx = 0, sy = 0, dx = 0, dragging = false;
    stage.addEventListener("touchstart", (e) => {
      if (e.target.closest(".aqsa-marker")) return;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
      dx = 0;
      dragging = true;
      wrap.classList.add("dragging");
    }, { passive: true });

    stage.addEventListener("touchmove", (e) => {
      if (!dragging) return;
      const cx = e.touches[0].clientX - sx;
      const cy = e.touches[0].clientY - sy;
      if (Math.abs(cx) > Math.abs(cy) * 1.2 && Math.abs(cx) > 10) {
        dx = cx;
        wrap.style.transform = `translateX(${Math.max(-90, Math.min(90, dx * 0.45))}px)`;
      }
    }, { passive: true });

    stage.addEventListener("touchend", () => {
      if (!dragging) return;
      dragging = false;
      wrap.classList.remove("dragging");
      wrap.style.transform = "";
      if (Math.abs(dx) > 55) {
        // Natural Arabic RTL Mushaf: drag right -> next page, drag left -> prev page
        if (dx > 0 && aqsaState.page < 604) renderAqsaPage(aqsaState.page + 1, "next");
        else if (dx < 0 && aqsaState.page > 1) renderAqsaPage(aqsaState.page - 1, "prev");
      }
      dx = 0;
    }, { passive: true });

    $("aqsaFrame").addEventListener("click", (e) => {
      if (e.target.closest(".aqsa-marker") || e.target.closest(".aqsa-ayah.blur")) return;
      toggleHud();
    });

    document.addEventListener("keydown", (e) => {
      if (reader.hidden) return;
      if (e.key === "ArrowLeft" && aqsaState.page < 604) renderAqsaPage(aqsaState.page + 1, "next");
      else if (e.key === "ArrowRight" && aqsaState.page > 1) renderAqsaPage(aqsaState.page - 1, "prev");
      else if (e.key === "Escape") {
        if (!$("aqsaSheetBg").hidden) $("aqsaSheetBg").hidden = true;
        else closeAqsaMushaf();
      }
    });

    window.addEventListener("resize", () => {
      if (!reader.hidden) fitAqsaFont();
    });
  }

  function openAqsaMushaf(pageNum = 1) {
    initAqsaEvents();
    const reader = $("aqsaReader");
    const isNight = aqsaState.night === null ? !!state.settings.dark : !!aqsaState.night;
    reader.classList.toggle("night", isNight);
    $("aqsaNightBtn").textContent = isNight ? "☀️" : "🌙";
    reader.hidden = false;
    reader.classList.remove("hud-on");
    aqsaState.hudOpen = false;
    document.body.classList.add("aqsa-open");

    renderAqsaPage(pageNum);
    analytics.event("section_open", { section: "mushaf" });

    if (!store.get("mirath_aqsa_hint_seen", false)) {
      store.set("mirath_aqsa_hint_seen", true);
      const hint = $("aqsaHint");
      hint.classList.add("show");
      setTimeout(() => hint.classList.remove("show"), 3600);
    }
  }

  function openMushafPage(pageNum = 1, push = true) {
    const p = Math.min(604, Math.max(1, Number(pageNum) || 1));
    state.activePage = p;
    store.set("mirath_last_page", p);

    const fn = (panel) => {
      const topRow = el("div", "btn-row");
      const prevBtn = el("button", "btn ghost", "➡ السابقة");
      const nextBtn = el("button", "btn ghost", "التالية ⬅");
      prevBtn.disabled = p <= 1;
      nextBtn.disabled = p >= 604;
      prevBtn.onclick = () => { stopAyahAudio(); openMushafPage(p - 1, false); };
      nextBtn.onclick = () => { stopAyahAudio(); openMushafPage(p + 1, false); };
      topRow.append(prevBtn, nextBtn);
      panel.appendChild(topRow);

      const pageBox = el("div", "mushaf-page");
      pageBox.innerHTML = `<div class="mushaf-head"><span>صفحة ${ar(p)} / ٦٠٤</span><span>جاري التحميل…</span></div><div class="muted" style="text-align:center;padding:30px 0">جاري تحميل نص الصفحة بالرسم العثماني…</div>`;
      panel.appendChild(pageBox);

      // سحب يمين/يسار لتغيير الصفحة
      let sx = 0, sy = 0;
      pageBox.addEventListener("touchstart", (e) => {
        sx = e.changedTouches[0].clientX;
        sy = e.changedTouches[0].clientY;
      }, { passive: true });
      pageBox.addEventListener("touchend", (e) => {
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) > 55 && Math.abs(dy) < 50) {
          stopAyahAudio();
          if (dx > 0 && p < 604) openMushafPage(p + 1, false);
          else if (dx < 0 && p > 1) openMushafPage(p - 1, false);
        }
      }, { passive: true });

      const tools = el("div", "btn-row");
      const bmBtn = el("button", "btn gold", "📌 وقفت هنا");
      bmBtn.onclick = () => {
        store.set("mirath_bookmark", { type: "page", page: p });
        toast(`تم الحفظ: صفحة ${ar(p)} 📌`);
      };
      const playBtn = el("button", "btn", "▶️ تلاوة الصفحة");
      const stopBtn = el("button", "btn ghost", "⏹ إيقاف");
      stopBtn.onclick = stopAyahAudio;
      tools.append(bmBtn, playBtn, stopBtn);
      panel.appendChild(tools);

      const jumpField = el("div", "field");
      jumpField.innerHTML = `<label>الانتقال لصفحة (١ - ٦٠٤)</label>`;
      const jumpRow = el("div", "btn-row");
      const jumpIn = el("input");
      jumpIn.type = "number";
      jumpIn.min = "1";
      jumpIn.max = "604";
      jumpIn.value = String(p);
      jumpIn.style.maxWidth = "120px";
      const jumpGo = el("button", "btn ghost", "اذهب");
      jumpGo.onclick = () => { stopAyahAudio(); openMushafPage(parseInt(jumpIn.value, 10) || 1, false); };
      jumpRow.append(jumpIn, jumpGo);
      jumpField.appendChild(jumpRow);
      panel.appendChild(jumpField);

      panel.appendChild(el("div", "muted", "اضغط على أي آية لعرض التفسير الميسر والاستماع إليها. اسحب يمينًا/يسارًا لتقليب الصفحات."));

      fetchMushafPage(p)
        .then((data) => {
          const ayahs = data.ayahs || [];
          const juz = ayahs[0] ? ayahs[0].juz : 1;
          const sName = ayahs[0] ? ayahs[0].surah.name : "";
          pageBox.innerHTML = "";
          const head = el("div", "mushaf-head");
          head.innerHTML = `<span>${esc(sName)}</span><span>الجزء ${ar(juz)}</span>`;
          pageBox.appendChild(head);

          const textWrap = el("div", "mushaf-text");
          let lastSurah = 0;
          const queue = [];
          ayahs.forEach((a) => {
            if (a.surah.number !== lastSurah) {
              lastSurah = a.surah.number;
              if (a.numberInSurah === 1) {
                textWrap.appendChild(el("div", "mushaf-surah-banner", a.surah.name));
                if (a.surah.number !== 1 && a.surah.number !== 9) {
                  textWrap.appendChild(el("div", "mushaf-basmala", "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ"));
                }
              }
            }
            let t = a.text;
            if (a.numberInSurah === 1 && a.surah.number !== 1 && a.surah.number !== 9) {
              t = t.replace(/^بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ\s*/, "");
            }
            const sp = el("span", "ayah", t + " ");
            sp.dataset.ayah = `${a.surah.number}:${a.numberInSurah}`;
            const num = el("span", "ayah-num", `﴿${ar(a.numberInSurah)}﴾ `);
            sp.appendChild(num);
            sp.onclick = () => showTafsirSheet(a.surah.number, a.numberInSurah, t);
            textWrap.appendChild(sp);
            queue.push({ surah: a.surah.number, num: a.numberInSurah });
          });
          pageBox.appendChild(textWrap);
          pageBox.appendChild(el("div", "mushaf-foot", `— ${ar(p)} —`));
          playBtn.onclick = () => playAyahList(queue);

          // تحميل مسبق للصفحة التالية للسرعة والأوفلاين
          if (p < 604) fetchMushafPage(p + 1).catch(() => {});
        })
        .catch(() => {
          pageBox.innerHTML = `<div class="muted" style="text-align:center;padding:30px 10px">تعذّر تحميل صفحة ${ar(p)}. تأكد من اتصال الإنترنت لأول مرة، وبعدها ستُحفظ أوفلاين تلقائيًا.</div>`;
        });
    };

    if (push) showSub(`المصحف الشريف • ص ${ar(p)}`, fn, { track: "mushaf" });
    else replaceSub(`المصحف الشريف • ص ${ar(p)}`, fn);
  }

  function openSurahList() {
    showSub("فهرس السور", (panel) => {
      const f = el("div", "field");
      const inp = el("input");
      inp.type = "search";
      inp.placeholder = "ابحث باسم السورة أو رقمها…";
      f.appendChild(inp);
      panel.appendChild(f);

      const list = el("div");
      panel.appendChild(list);

      const render = (q) => {
        const nq = norm(q);
        list.innerHTML = "";
        state.surahs
          .filter((s) => !nq || norm(s.name).includes(nq) || norm(s.short).includes(nq) || String(s.n) === nq)
          .forEach((s) => {
            const b = el("button", "item-btn");
            b.type = "button";
            b.innerHTML = `<span class="n">${ar(s.n)}</span><span class="item-body">سورة ${esc(s.short)}<span class="item-sub">${esc(s.type)} • ${ar(s.ayahs)} آية • ص ${ar(s.page)}</span></span>`;
            b.onclick = () => openSurahRange(s.n, 1, s.ayahs);
            list.appendChild(b);
          });
      };
      inp.addEventListener("input", () => render(inp.value));
      render("");
    }, { track: "surah_list" });
  }

  async function fetchSurah(num) {
    const key = `surah_u_${num}`;
    const cached = await idbGet(key);
    if (cached) return cached;
    const r = await fetch(`https://api.alquran.cloud/v1/surah/${num}/quran-uthmani`);
    if (!r.ok) throw new Error("fetch");
    const j = await r.json();
    if (j?.data?.ayahs) {
      idbSet(key, j.data);
      return j.data;
    }
    throw new Error("bad");
  }

  function openSurahRange(surahNum, fromInit = 1, toInit = null) {
    const meta = state.surahs.find((x) => x.n === Number(surahNum)) || { n: surahNum, short: ar(surahNum), ayahs: 7, page: 1 };
    const maxAyah = meta.ayahs;
    let from = Math.min(maxAyah, Math.max(1, Number(fromInit) || 1));
    let to = Math.min(maxAyah, Math.max(from, Number(toInit ?? maxAyah) || maxAyah));

    showSub(`سورة ${meta.short}`, (panel) => {
      const rangeBox = el("div", "grid-2");
      rangeBox.innerHTML = `
        <div class="field"><label>من آية (١ - ${ar(maxAyah)})</label><input type="number" id="rFrom" min="1" max="${maxAyah}" value="${from}"></div>
        <div class="field"><label>إلى آية (١ - ${ar(maxAyah)})</label><input type="number" id="rTo" min="1" max="${maxAyah}" value="${to}"></div>
      `;
      panel.appendChild(rangeBox);

      const recField = el("div", "field");
      recField.innerHTML = `<label>القارئ</label>`;
      const recSel = el("select");
      RECITERS.forEach((r) => {
        const o = el("option", "", r.name);
        o.value = r.id;
        if (r.id === state.settings.reciter) o.selected = true;
        recSel.appendChild(o);
      });
      recSel.onchange = () => {
        state.settings.reciter = recSel.value;
        saveSettings();
      };
      recField.appendChild(recSel);
      panel.appendChild(recField);

      const actions = el("div", "btn-row");
      const btnShow = el("button", "btn ghost", "عرض الآيات");
      const btnPlay = el("button", "btn gold", "▶️ تشغيل");
      const btnStop = el("button", "btn ghost", "⏹ إيقاف");
      const btnBm = el("button", "btn", "📌 وقفت هنا");
      actions.append(btnShow, btnPlay, btnStop, btnBm);
      panel.appendChild(actions);

      const box = el("div", "mushaf-page");
      box.innerHTML = `<div class="muted" style="text-align:center;padding:24px 0">جاري تحميل سورة ${esc(meta.short)}…</div>`;
      panel.appendChild(box);

      let loadedAyahs = [];
      const readBounds = () => {
        const f = Math.min(maxAyah, Math.max(1, parseInt($("rFrom").value, 10) || 1));
        const t = Math.min(maxAyah, Math.max(f, parseInt($("rTo").value, 10) || f));
        $("rFrom").value = f;
        $("rTo").value = t;
        from = f;
        to = t;
        return [f, t];
      };

      const renderAyahs = () => {
        if (!loadedAyahs.length) return;
        const [f, t] = readBounds();
        box.innerHTML = "";
        box.appendChild(el("div", "mushaf-surah-banner", meta.name || `سورة ${meta.short}`));
        if (f === 1 && meta.n !== 1 && meta.n !== 9) {
          box.appendChild(el("div", "mushaf-basmala", "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ"));
        }
        const tw = el("div", "mushaf-text");
        loadedAyahs
          .filter((a) => a.numberInSurah >= f && a.numberInSurah <= t)
          .forEach((a) => {
            let txt = a.text;
            if (a.numberInSurah === 1 && meta.n !== 1 && meta.n !== 9) {
              txt = txt.replace(/^بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ\s*/, "");
            }
            const sp = el("span", "ayah", txt + " ");
            sp.dataset.ayah = `${meta.n}:${a.numberInSurah}`;
            sp.appendChild(el("span", "ayah-num", `﴿${ar(a.numberInSurah)}﴾ `));
            sp.onclick = () => showTafsirSheet(meta.n, a.numberInSurah, txt);
            tw.appendChild(sp);
          });
        box.appendChild(tw);
      };

      btnShow.onclick = renderAyahs;
      btnPlay.onclick = () => {
        const [f, t] = readBounds();
        const q = [];
        for (let i = f; i <= t; i++) q.push({ surah: meta.n, num: i });
        playAyahList(q);
      };
      btnStop.onclick = stopAyahAudio;
      btnBm.onclick = () => {
        const [f, t] = readBounds();
        store.set("mirath_bookmark", { type: "surah", surah: meta.n, from: f, to: t });
        toast(`اتحفظ 📌 سورة ${meta.short} من ${ar(f)} إلى ${ar(t)}`);
      };

      fetchSurah(meta.n)
        .then((d) => {
          loadedAyahs = d.ayahs || [];
          renderAyahs();
        })
        .catch(() => {
          box.innerHTML = `<div class="muted" style="text-align:center;padding:24px 0">تعذّر تحميل السورة — تأكد من الاتصال بالإنترنت.</div>`;
        });
    }, { favMeta: { id: "surah_" + meta.n, title: "سورة " + meta.short, type: "surah", surah: meta.n }, track: "surah_" + meta.n });
  }

  function openBookmarkView() {
    showSub("وقفت هنا", (panel) => {
      const bm = store.get("mirath_bookmark", null);
      if (!bm) {
        panel.appendChild(el("p", "muted", "لسه محفظتش موضع قراءة. افتح المصحف أو أي سورة واضغط «📌 وقفت هنا»."));
        const b = el("button", "btn gold", "افتح المصحف الشريف");
        b.onclick = () => openMushafPage(1);
        panel.appendChild(b);
        return;
      }
      if (bm.type === "page") {
        panel.appendChild(el("p", "", `آخر موضع محفوظ: المصحف الشريف — صفحة ${ar(bm.page)}`));
        const b = el("button", "btn gold", `أكمل من صفحة ${ar(bm.page)}`);
        b.onclick = () => openMushafPage(bm.page);
        panel.appendChild(b);
      } else {
        const s = getSurahShort(bm.surah);
        panel.appendChild(el("p", "", `آخر موضع محفوظ: سورة ${s} — من آية ${ar(bm.from || 1)} إلى آية ${ar(bm.to || bm.from || 1)}`));
        const b = el("button", "btn gold", `أكمل سورة ${s}`);
        b.onclick = () => openSurahRange(bm.surah, bm.from || 1, bm.to);
        panel.appendChild(b);
      }
    });
  }

  function openKhatma(push = true) {
    const render = (panel) => {
      const done = store.get("mirath_khatma_day", 0);
      const pct = Math.min(100, Math.round((done / 30) * 100));
      panel.appendChild(el("p", "", `ختمة جزء واحد يوميًا — أتممت ${ar(done)} من ٣٠ جزءًا (${ar(pct)}٪).`));
      const prog = el("div", "progress");
      const bar = el("i");
      bar.style.width = pct + "%";
      prog.appendChild(bar);
      panel.appendChild(prog);

      const grid = el("div", "grid-3");
      for (let i = 1; i <= 30; i++) {
        const b = el("button", "btn sm " + (i <= done ? "gold" : "ghost"), `الجزء ${ar(i)}${i <= done ? " ✓" : ""}`);
        b.style.width = "100%";
        b.onclick = () => {
          const next = i === done ? i - 1 : i;
          store.set("mirath_khatma_day", next);
          if (next === 30) toast("ما شاء الله! مبارك ختم القرآن الكريم 🎉", 5000);
          openKhatma(false);
        };
        grid.appendChild(b);
      }
      panel.appendChild(grid);

      const resetBtn = el("button", "btn danger", "ابدأ ختمة جديدة");
      resetBtn.onclick = () => {
        store.set("mirath_khatma_day", 0);
        toast("بدأت ختمة جديدة");
        openKhatma(false);
      };
      panel.appendChild(resetBtn);
    };
    if (push) showSub("الختمة (٣٠ يومًا)", render, { track: "khatma" });
    else replaceSub("الختمة (٣٠ يومًا)", render);
  }

  function openQuranSearch(initial = "") {
    showSub("البحث في القرآن", (panel) => {
      const row = el("div", "btn-row");
      const inp = el("input");
      inp.type = "search";
      inp.placeholder = "اكتب كلمة أو جزء من آية…";
      inp.value = initial;
      inp.style.flex = "2";
      inp.style.padding = "10px 12px";
      inp.style.borderRadius = "12px";
      inp.style.border = "1.5px solid var(--line)";
      inp.style.background = "var(--surface-2)";
      inp.style.color = "var(--ink)";
      inp.style.fontFamily = "inherit";
      const go = el("button", "btn gold sm", "بحث");
      row.append(inp, go);
      panel.appendChild(row);

      const res = el("div");
      panel.appendChild(res);

      const doSearch = async () => {
        const q = inp.value.trim();
        if (q.length < 2) return toast("اكتب حرفين على الأقل");
        res.innerHTML = `<p class="muted">جاري البحث في المصحف…</p>`;
        try {
          const r = await fetch(`https://api.alquran.cloud/v1/search/${encodeURIComponent(q)}/all/quran-simple-clean`);
          const j = await r.json();
          const matches = j?.data?.matches || [];
          res.innerHTML = `<p class="muted">عدد النتائج: ${ar(matches.length)}</p>`;
          matches.slice(0, 40).forEach((m) => {
            const c = el("div", "dhikr-card");
            c.appendChild(el("div", "dhikr-title", `${m.surah.name} • آية ${ar(m.numberInSurah)}`));
            c.appendChild(el("div", "dhikr-text", m.text));
            const b = el("button", "btn ghost sm", "فتح السورة عند الآية");
            b.style.marginTop = "8px";
            b.onclick = () => openSurahRange(m.surah.number, m.numberInSurah, Math.min(getSurahAyahCount(m.surah.number), m.numberInSurah + 10));
            c.appendChild(b);
            res.appendChild(c);
          });
        } catch {
          res.innerHTML = `<p class="muted">تعذّر البحث — تأكد من الاتصال بالإنترنت.</p>`;
        }
      };
      go.onclick = doSearch;
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") doSearch(); });
      if (initial) doSearch();
    }, { track: "quran_search" });
  }

  /* -------------------- الأذكار (28 قسم أوفلاين + عدّاد + صورة) -------------------- */
  function renderDhikrCard(item, progKey, onDone) {
    const need = Math.max(1, Number(item.repeat) || 1);
    const prog = store.get(progKey, {});
    let cur = Number(prog[item._idx] || 0);
    const card = el("div", "dhikr-card" + (cur >= need ? " done" : ""));
    if (item.title) card.appendChild(el("div", "dhikr-title", item.title));
    card.appendChild(el("div", "dhikr-text", item.text));
    if (item.virtue) card.appendChild(el("div", "dhikr-virtue", item.virtue));

    const foot = el("div", "dhikr-foot");
    const cBtn = el("button", "count-btn", cur >= need ? `تم ✓ (${ar(need)})` : `${ar(cur)} / ${ar(need)}`);
    cBtn.onclick = () => {
      if (cur >= need) return;
      cur++;
      const p = store.get(progKey, {});
      p[item._idx] = cur;
      store.set(progKey, p);
      if (state.settings.vibrate) vibrate(15);
      if (cur >= need) {
        card.classList.add("done");
        cBtn.textContent = `تم ✓ (${ar(need)})`;
        bumpStat("azkarDone", 1);
        if (state.settings.vibrate) vibrate(40);
      } else {
        cBtn.textContent = `${ar(cur)} / ${ar(need)}`;
      }
      if (onDone) onDone();
    };
    const copyBtn = el("button", "mini-btn", "📋");
    copyBtn.title = "نسخ";
    copyBtn.onclick = () => copyText(item.text);

    const imgBtn = el("button", "mini-btn", "🖼️");
    imgBtn.title = "مشاركة كصورة";
    imgBtn.onclick = () => shareAsImage(item.text, item.title || "ذكر من ميراث الجنة");

    foot.append(cBtn, copyBtn, imgBtn);
    card.appendChild(foot);
    return card;
  }

  function openAzkarCat(catId, navTab = null, push = true) {
    const cat = state.azkar.find((c) => c.id === catId);
    if (!cat) return toast("هذا القسم غير متاح حالياً");
    const progKey = `mirath_az_${catId}_${todayKey()}`;
    const render = (panel) => {
      if (cat.desc) panel.appendChild(el("p", "muted", cat.desc));
      const pText = el("div", "muted");
      const progBar = el("div", "progress");
      const bar = el("i");
      progBar.appendChild(bar);
      panel.append(pText, progBar);

      const updateProg = () => {
        const p = store.get(progKey, {});
        const doneCount = cat.items.filter((it, i) => (p[i] || 0) >= Math.max(1, Number(it.repeat) || 1)).length;
        const pct = cat.items.length ? Math.round((doneCount / cat.items.length) * 100) : 0;
        pText.textContent = `أنجزت اليوم: ${ar(doneCount)} من ${ar(cat.items.length)} (${ar(pct)}٪)`;
        bar.style.width = pct + "%";
      };

      const reset = el("button", "btn ghost sm", "إعادة تصفير عدادات اليوم");
      reset.onclick = () => {
        store.set(progKey, {});
        openAzkarCat(catId, navTab, false);
      };
      panel.appendChild(reset);

      cat.items.forEach((it, idx) => {
        panel.appendChild(renderDhikrCard({ ...it, _idx: idx }, progKey, updateProg));
      });
      updateProg();
    };
    const opts = { favMeta: { id: "az_" + catId, title: cat.name, type: "azkar", catId }, navTab, track: "azkar_" + catId };
    if (push) showSub(cat.name, render, opts);
    else replaceSub(cat.name, render, opts);
  }

  function openAzkarGroup(ids, title) {
    showSub(title, (panel) => {
      ids.forEach((id) => {
        const c = state.azkar.find((x) => x.id === id);
        if (!c) return;
        const b = el("button", "item-btn");
        b.type = "button";
        b.innerHTML = `<span class="n">✦</span><span class="item-body">${esc(c.name)}<span class="item-sub">${ar(c.items.length)} ذكر</span></span>`;
        b.onclick = () => openAzkarCat(id);
        panel.appendChild(b);
      });
    });
  }

  function openAllAzkar() {
    showSub("كل أقسام الأذكار", (panel) => {
      state.azkar.forEach((c, i) => {
        const b = el("button", "item-btn");
        b.type = "button";
        b.innerHTML = `<span class="n">${ar(i + 1)}</span><span class="item-body">${esc(c.name)}<span class="item-sub">${esc(c.desc || "")} (${ar(c.items.length)})</span></span>`;
        b.onclick = () => openAzkarCat(c.id);
        panel.appendChild(b);
      });
    }, { track: "all_azkar" });
  }

  function openCustomAzkar() {
    showSub("أذكارك الخاصة", (panel) => {
      const form = el("div", "dhikr-card");
      form.innerHTML = `
        <div class="dhikr-title">أضف ذكرًا أو دعاءً جديدًا</div>
        <div class="field"><label>النص</label><textarea id="custText" placeholder="اكتب الذكر أو الدعاء هنا…"></textarea></div>
        <div class="field"><label>عدد التكرار</label><input type="number" id="custRep" min="1" max="1000" value="3"></div>
      `;
      const addBtn = el("button", "btn gold", "➕ إضافة");
      form.appendChild(addBtn);
      panel.appendChild(form);

      const list = el("div");
      panel.appendChild(list);

      const render = () => {
        list.innerHTML = "";
        const items = store.get("mirath_custom_azkar", []);
        if (!items.length) {
          list.appendChild(el("p", "muted", "لم تضف أي أذكار خاصة بعد."));
          return;
        }
        items.forEach((it, idx) => {
          const card = renderDhikrCard({ ...it, _idx: idx }, `mirath_cust_p_${todayKey()}`);
          const del = el("button", "mini-btn", "🗑️");
          del.title = "حذف";
          del.onclick = () => {
            const arr = store.get("mirath_custom_azkar", []);
            arr.splice(idx, 1);
            store.set("mirath_custom_azkar", arr);
            render();
            toast("تم الحذف");
          };
          card.querySelector(".dhikr-foot").appendChild(del);
          list.appendChild(card);
        });
      };

      addBtn.onclick = () => {
        const text = $("custText").value.trim();
        const repeat = Math.max(1, parseInt($("custRep").value, 10) || 1);
        if (!text) return toast("اكتب نص الذكر أولًا");
        const arr = store.get("mirath_custom_azkar", []);
        arr.unshift({ text, repeat, title: "ذكر خاص" });
        store.set("mirath_custom_azkar", arr);
        $("custText").value = "";
        render();
        toast("تمت الإضافة ✅");
      };
      render();
    }, { track: "custom_azkar" });
  }

  /* -------------------- يوم الجمعة -------------------- */
  function openFridayChecklist() {
    const key = "mirath_fri_" + todayKey();
    showSub("سنن يوم الجمعة", (panel) => {
      const items = state.extras.friday_sunan || [];
      const pText = el("div", "muted");
      const prog = el("div", "progress");
      const bar = el("i");
      prog.appendChild(bar);
      panel.append(pText, prog);

      const update = () => {
        const done = store.get(key, {});
        const c = items.filter((_, i) => done[i]).length;
        const pct = items.length ? Math.round((c / items.length) * 100) : 0;
        pText.textContent = `أنجزت: ${ar(c)} من ${ar(items.length)} (${ar(pct)}٪)`;
        bar.style.width = pct + "%";
      };

      const kahfBtn = el("button", "btn gold", "📖 افتح سورة الكهف الآن");
      kahfBtn.onclick = () => openSurahRange(18, 1, 110);
      panel.appendChild(kahfBtn);

      const doneState = store.get(key, {});
      items.forEach((row, i) => {
        const label = el("label", "check-row" + (doneState[i] ? " done" : ""));
        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = !!doneState[i];
        cb.onchange = () => {
          const st = store.get(key, {});
          st[i] = cb.checked;
          store.set(key, st);
          label.classList.toggle("done", cb.checked);
          if (state.settings.vibrate) vibrate(12);
          update();
        };
        const info = el("div");
        info.appendChild(el("b", "", row[0]));
        if (row[1]) info.appendChild(el("span", "", row[1]));
        label.append(cb, info);
        panel.appendChild(label);
      });
      update();
    }, { track: "friday" });
  }

  /* -------------------- الكتب والقصص -------------------- */
  async function loadRiyad() {
    if (state.riyad) return state.riyad;
    const cached = await idbGet("book_riyad_v1");
    if (cached && cached.hadiths && cached.hadiths.length) {
      state.riyad = cached;
      return cached;
    }
    for (const url of RIYAD_URLS) {
      try {
        const r = await fetch(url);
        if (!r.ok) continue;
        const j = await r.json();
        if (j && j.chapters && j.hadiths && j.hadiths.length) {
          state.riyad = j;
          idbSet("book_riyad_v1", j);
          return j;
        }
      } catch {
        /* try fallback */
      }
    }
    throw new Error("riyad unavailable");
  }

  function openRiyad() {
    showSub("رياض الصالحين", (panel) => {
      panel.appendChild(el("p", "muted", "كتاب الإمام النووي رحمه الله — ١٬٨٩٦ حديثًا في ٢٠ كتابًا. يُحفظ في جهازك تلقائيًا بعد أول تحميل."));
      const status = el("p", "muted", "جاري تحميل الكتاب…");
      panel.appendChild(status);
      const wrap = el("div");
      panel.appendChild(wrap);

      loadRiyad()
        .then((book) => {
          status.textContent = `تم التحميل: ${ar(book.chapters.length)} كتابًا • ${ar(book.hadiths.length)} حديثًا`;
          const last = store.get("mirath_riyad_last", null);
          if (last) {
            const rb = el("button", "btn gold", `📌 أكمل: ${last.title}`);
            rb.onclick = () => openRiyadChapter(book, last.id);
            wrap.appendChild(rb);
          }

          const sInp = el("input");
          sInp.type = "search";
          sInp.placeholder = "ابحث في جميع أحاديث رياض الصالحين…";
          const sf = el("div", "field");
          sf.appendChild(sInp);
          wrap.appendChild(sf);

          const res = el("div");
          wrap.appendChild(res);

          const renderChapters = () => {
            res.innerHTML = "";
            book.chapters.forEach((ch, idx) => {
              const title = ch.arabic || ch.english || `كتاب ${idx + 1}`;
              const count = book.hadiths.filter((h) => h.chapterId === ch.id).length;
              const b = el("button", "item-btn");
              b.type = "button";
              b.innerHTML = `<span class="n">${ar(idx + 1)}</span><span class="item-body">${esc(title)}<span class="item-sub">${ar(count)} حديثًا</span></span>`;
              b.onclick = () => openRiyadChapter(book, ch.id);
              res.appendChild(b);
            });
          };

          sInp.addEventListener("input", () => {
            const q = norm(sInp.value);
            if (!q) return renderChapters();
            res.innerHTML = "";
            const found = book.hadiths.filter((h) => norm(h.arabic).includes(q)).slice(0, 30);
            res.appendChild(el("p", "muted", `نتائج البحث: ${ar(found.length)}`));
            found.forEach((h) => {
              const c = el("div", "dhikr-card");
              c.appendChild(el("div", "dhikr-title", `حديث رقم ${ar(h.idInBook || h.id)}`));
              c.appendChild(el("div", "dhikr-text", h.arabic));
              res.appendChild(c);
            });
          });
          renderChapters();
        })
        .catch(() => {
          status.textContent = "تعذّر تحميل رياض الصالحين — تأكد من الاتصال بالإنترنت ثم حاول مرة أخرى.";
        });
    }, { favMeta: { id: "book_riyad", title: "رياض الصالحين", type: "riyad" }, track: "riyad" });
  }

  function openRiyadChapter(book, chapterId) {
    const ch = book.chapters.find((c) => c.id === chapterId);
    const title = ch ? ch.arabic || ch.english : "رياض الصالحين";
    store.set("mirath_riyad_last", { id: chapterId, title });
    const list = book.hadiths.filter((h) => h.chapterId === chapterId);

    showSub(title, (panel) => {
      panel.appendChild(el("p", "muted", `${ar(list.length)} حديثًا`));
      let shown = 0;
      const box = el("div");
      panel.appendChild(box);
      const more = el("button", "btn gold", "عرض المزيد من الأحاديث");

      const appendBatch = () => {
        const slice = list.slice(shown, shown + 30);
        slice.forEach((h) => {
          const c = el("div", "dhikr-card");
          c.appendChild(el("div", "dhikr-title", `حديث ${ar(h.idInBook || h.id)}`));
          c.appendChild(el("div", "dhikr-text", h.arabic));
          const foot = el("div", "dhikr-foot");
          const cp = el("button", "mini-btn", "📋 نسخ");
          cp.onclick = () => copyText(h.arabic);
          foot.appendChild(cp);
          c.appendChild(foot);
          box.appendChild(c);
        });
        shown += slice.length;
        more.style.display = shown < list.length ? "inline-flex" : "none";
        more.textContent = `عرض المزيد (${ar(list.length - shown)} متبقٍ)`;
      };

      more.onclick = appendBatch;
      appendBatch();
      panel.appendChild(more);
    });
  }

  function openNawawi(scrollToNum = null) {
    showSub("الأربعون النووية", (panel) => {
      panel.appendChild(el("p", "muted", "٤٢ حديثًا جمعها الإمام النووي رحمه الله — متوفرة كاملة أوفلاين."));
      const last = store.get("mirath_nawawi_last", 0);
      if (last && !scrollToNum) {
        const b = el("button", "btn gold", `📌 أكمل من الحديث ${ar(last)}`);
        b.onclick = () => {
          const node = document.getElementById("nw-" + last);
          if (node) node.scrollIntoView({ behavior: "smooth", block: "start" });
        };
        panel.appendChild(b);
      }

      state.nawawi.forEach((h) => {
        const c = el("div", "dhikr-card");
        c.id = "nw-" + h.hadithnumber;
        c.appendChild(el("div", "dhikr-title", `الحديث ${ar(h.hadithnumber)}`));
        c.appendChild(el("div", "dhikr-text", h.text));
        const foot = el("div", "dhikr-foot");
        const bm = el("button", "mini-btn", "📌 وقفت هنا");
        bm.onclick = () => {
          store.set("mirath_nawawi_last", h.hadithnumber);
          toast(`اتحفظ الحديث ${ar(h.hadithnumber)} 📌`);
        };
        const cp = el("button", "mini-btn", "📋");
        cp.onclick = () => copyText(h.text);
        const im = el("button", "mini-btn", "🖼️");
        im.onclick = () => shareAsImage(h.text.slice(0, 260), `الأربعون النووية - حديث ${ar(h.hadithnumber)}`);
        foot.append(bm, cp, im);
        c.appendChild(foot);
        panel.appendChild(c);
      });

      if (scrollToNum) {
        setTimeout(() => {
          const node = document.getElementById("nw-" + scrollToNum);
          if (node) node.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
      }
    }, { favMeta: { id: "book_nawawi", title: "الأربعون النووية", type: "nawawi" }, track: "nawawi" });
  }

  function openRaheeq() {
    showSub("الرحيق المختوم", (panel) => {
      panel.appendChild(el("p", "muted", "سيرة النبي ﷺ للشيخ صفي الرحمن المباركفوري رحمه الله. لا يتوفر حالياً مصدر JSON مباشر يدعم CORS لدمج النص الكامل داخل المتصفح، لذا وفرنا الفهرس الكامل مع حفظ موضعك ورابط قراءة الكتاب الكامل."));
      const linkBtn = el("a", "btn gold", "📖 قراءة الكتاب كاملًا على المكتبة الشاملة");
      linkBtn.href = "https://shamela.ws/book/9820";
      linkBtn.target = "_blank";
      linkBtn.rel = "noopener noreferrer";
      linkBtn.style.textDecoration = "none";
      panel.appendChild(linkBtn);

      const pos = store.get("mirath_raheeq_pos", 0);
      RAHEEQ_CHAPTERS.forEach((ch, i) => {
        const b = el("button", "item-btn");
        b.type = "button";
        b.innerHTML = `<span class="n">${ar(i + 1)}</span><span class="item-body">${esc(ch)}${pos === i ? '<span class="item-sub">📌 آخر موضع محفوظ</span>' : ""}</span>`;
        b.onclick = () => {
          store.set("mirath_raheeq_pos", i);
          toast(`اتحفظ موضعك: ${ch} 📌`);
          openRaheeqRefresh();
        };
        panel.appendChild(b);
      });
    }, { favMeta: { id: "book_raheeq", title: "الرحيق المختوم", type: "raheeq" }, track: "raheeq" });
  }
  function openRaheeqRefresh() {
    state.navStack.pop();
    openRaheeq();
  }

  function openTextList(title, rows, key) {
    showSub(title, (panel) => {
      (rows || []).forEach((row, i) => {
        const b = el("button", "item-btn");
        b.type = "button";
        b.innerHTML = `<span class="n">${ar(i + 1)}</span><span class="item-body">${esc(row[0])}</span>`;
        b.onclick = () => {
          showSub(row[0], (p2) => {
            p2.appendChild(el("div", "dhikr-text", row[1]));
            const rowB = el("div", "btn-row");
            const cp = el("button", "btn ghost", "📋 نسخ");
            cp.onclick = () => copyText(`${row[0]}\n\n${row[1]}`);
            const im = el("button", "btn gold", "🖼️ مشاركة كصورة");
            im.onclick = () => shareAsImage(row[1].slice(0, 260), row[0]);
            rowB.append(cp, im);
            p2.appendChild(rowB);
          });
        };
        panel.appendChild(b);
      });
    }, { track: key });
  }

  /* -------------------- المسبحة المتطورة -------------------- */
  function openTasbih(navTab = null) {
    showSub("المسبحة المتطورة", (panel) => {
      let phraseIdx = store.get("mirath_t_phrase", 0);
      let target = store.get("mirath_t_target", 33);
      let count = store.get("mirath_t_count", 0);
      const stats = store.get("mirath_stats", { tasbihTotal: 0 });
      let total = stats.tasbihTotal || 0;

      const f1 = el("div", "field");
      f1.innerHTML = `<label>الذكر</label>`;
      const sel = el("select");
      TASBIH_PHRASES.forEach((p, i) => {
        const o = el("option", "", p);
        o.value = String(i);
        if (i === phraseIdx) o.selected = true;
        sel.appendChild(o);
      });
      sel.onchange = () => {
        phraseIdx = parseInt(sel.value, 10) || 0;
        store.set("mirath_t_phrase", phraseIdx);
        phraseLbl.textContent = TASBIH_PHRASES[phraseIdx];
      };
      f1.appendChild(sel);
      panel.appendChild(f1);

      const f2 = el("div", "field");
      f2.innerHTML = `<label>الهدف</label>`;
      const tRow = el("div", "btn-row");
      [33, 99, 100, 1000, 0].forEach((tg) => {
        const b = el("button", "btn sm " + (tg === target ? "gold" : "ghost"), tg === 0 ? "∞" : ar(tg));
        b.onclick = () => {
          target = tg;
          store.set("mirath_t_target", target);
          tRow.querySelectorAll("button").forEach((x) => x.className = "btn sm ghost");
          b.className = "btn sm gold";
          update();
        };
        tRow.appendChild(b);
      });
      f2.appendChild(tRow);
      panel.appendChild(f2);

      const phraseLbl = el("div", "dhikr-title", TASBIH_PHRASES[phraseIdx]);
      phraseLbl.style.textAlign = "center";
      phraseLbl.style.fontSize = "17px";
      panel.appendChild(phraseLbl);

      const ring = el("div", "tasbih-ring");
      ring.setAttribute("role", "button");
      ring.setAttribute("tabindex", "0");
      ring.setAttribute("aria-label", "اضغط للتسبيح");
      const numEl = el("div", "tasbih-num", ar(count));
      const subEl = el("div", "tasbih-sub", target ? `من ${ar(target)}` : "عدّ حر");
      ring.append(numEl, subEl);
      panel.appendChild(ring);

      const totalEl = el("div", "muted", `إجمالي تسبيحك: ${ar(total)}`);
      totalEl.style.textAlign = "center";
      panel.appendChild(totalEl);

      const update = () => {
        numEl.textContent = ar(count);
        subEl.textContent = target ? `من ${ar(target)}` : "عدّ حر";
        totalEl.textContent = `إجمالي تسبيحك: ${ar(total)}`;
      };

      const tap = () => {
        count++;
        total++;
        store.set("mirath_t_count", count);
        bumpStat("tasbihTotal", 1);
        if (state.settings.vibrate) vibrate(16);
        if (target > 0 && count === target) {
          if (state.settings.vibrate) vibrate([60, 40, 60]);
          toast(`تقبّل الله! أتممت ${ar(target)} تسبيحة 🤲`);
        }
        update();
      };
      ring.onclick = tap;
      ring.onkeydown = (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); tap(); } };

      const reset = el("button", "btn ghost", "تصفير العدّاد الحالي");
      reset.onclick = () => {
        count = 0;
        store.set("mirath_t_count", 0);
        update();
      };
      panel.appendChild(reset);
    }, { navTab, track: "tasbih" });
  }

  /* -------------------- القبلة (دعم iOS و Android + مسافة الكعبة) -------------------- */
  function calcQibla(lat, lon) {
    const kLat = dtr(21.4225), kLon = dtr(39.8262);
    const uLat = dtr(lat), uLon = dtr(lon);
    const dLon = kLon - uLon;
    const y = Math.sin(dLon);
    const x = Math.cos(uLat) * Math.tan(kLat) - Math.sin(uLat) * Math.cos(dLon);
    const bearing = (rtd(Math.atan2(y, x)) + 360) % 360;
    const R = 6371;
    const a = Math.sin((kLat - uLat) / 2) ** 2 + Math.cos(uLat) * Math.cos(kLat) * Math.sin(dLon / 2) ** 2;
    const distKm = Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
    return { bearing, distKm };
  }

  function openQibla() {
    showSub("اتجاه القبلة", (panel) => {
      const { bearing, distKm } = calcQibla(state.coords.lat, state.coords.lon);
      panel.appendChild(el("p", "", `اتجاه القبلة من ${state.coords.name}: ${ar(Math.round(bearing))}° من الشمال • المسافة إلى الكعبة: ${ar(distKm)} كم.`));

      const wrap = el("div", "compass-wrap");
      wrap.appendChild(el("div", "compass-kaaba", "🕋"));
      const needle = el("div", "compass-needle");
      needle.style.transform = `rotate(${bearing}deg)`;
      wrap.appendChild(needle);
      panel.appendChild(wrap);

      const status = el("p", "muted", "لف الموبايل أفقيًا حتى يتجه السهم إلى علامة الكعبة ويضيء الإطار بالأخضر.");
      status.style.textAlign = "center";
      panel.appendChild(status);

      const onOrient = (e) => {
        let heading = null;
        if (typeof e.webkitCompassHeading === "number") heading = e.webkitCompassHeading;
        else if (e.absolute && typeof e.alpha === "number") heading = 360 - e.alpha;
        else if (typeof e.alpha === "number") heading = 360 - e.alpha;
        if (heading == null) return;
        const delta = ((bearing - heading) % 360 + 360) % 360;
        needle.style.transform = `rotate(${delta}deg)`;
        const aligned = delta <= 6 || delta >= 354;
        wrap.classList.toggle("aligned", aligned);
        status.textContent = aligned ? "أنت الآن متجه نحو القبلة تمامًا ✅" : `زاوية الانحراف: ${ar(Math.round(Math.min(delta, 360 - delta)))}°`;
      };

      const startCompass = () => {
        const ev = "ondeviceorientationabsolute" in window ? "deviceorientationabsolute" : "deviceorientation";
        window.addEventListener(ev, onOrient, true);
        state.qiblaCleanup = () => window.removeEventListener(ev, onOrient, true);
      };

      // زر إذن البوصلة على iOS 13+
      if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
        const permBtn = el("button", "btn gold", "🧭 تفعيل البوصلة على الآيفون");
        permBtn.onclick = async () => {
          try {
            const res = await DeviceOrientationEvent.requestPermission();
            if (res === "granted") {
              permBtn.remove();
              startCompass();
              toast("تم تفعيل البوصلة ✅");
            } else {
              toast("لم يُسمح بالوصول إلى البوصلة");
            }
          } catch {
            toast("تعذّر تفعيل البوصلة على هذا الجهاز");
          }
        };
        panel.appendChild(permBtn);
      } else {
        startCompass();
      }

      const locBtn = el("button", "btn ghost", "📍 تحديث موقعي لزيادة الدقة");
      locBtn.onclick = () => locate(true);
      panel.appendChild(locBtn);
    }, { track: "qibla" });
  }

  /* -------------------- الأذان والتنبيهات -------------------- */
  function openAdhan() {
    showSub("الأذان والتنبيهات", (panel) => {
      const mField = el("div", "field");
      mField.innerHTML = `<label>صوت الأذان</label>`;
      const sel = el("select");
      MUEZZINS.forEach((m) => {
        const o = el("option", "", m.name);
        o.value = m.id;
        if (m.id === state.settings.muezzin) o.selected = true;
        sel.appendChild(o);
      });
      sel.onchange = () => {
        state.settings.muezzin = sel.value;
        saveSettings();
      };
      mField.appendChild(sel);
      panel.appendChild(mField);

      const row = el("div", "btn-row");
      const pBtn = el("button", "btn gold", "▶️ تجربة الأذان");
      pBtn.onclick = () => playAdhan(true);
      const sBtn = el("button", "btn ghost", "⏹ إيقاف");
      sBtn.onclick = stopAdhan;
      row.append(pBtn, sBtn);
      panel.appendChild(row);

      const mkToggle = (label, key) => {
        const r = el("label", "toggle-row");
        r.appendChild(el("span", "", label));
        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = !!state.settings[key];
        cb.onchange = () => {
          state.settings[key] = cb.checked;
          saveSettings();
        };
        r.appendChild(cb);
        return r;
      };

      panel.appendChild(mkToggle("تشغيل الأذان تلقائيًا وقت الصلاة", "autoAdhan"));
      panel.appendChild(mkToggle("تذكير سورة الكهف صباح الجمعة", "remindFridayKahf"));
      panel.appendChild(mkToggle("تذكير صلاة الضحى", "remindDuha"));
      panel.appendChild(mkToggle("تذكير قيام الليل", "remindQiyam"));
      panel.appendChild(mkToggle("تذكير صيام الأيام البيض", "remindWhiteDays"));

      const preF = el("div", "field");
      preF.innerHTML = `<label>تنبيه قبل الصلاة (بالدقائق)</label>`;
      const preSel = el("select");
      [[0, "بدون"], [5, "٥ دقائق"], [10, "١٠ دقائق"], [15, "١٥ دقيقة"], [30, "٣٠ دقيقة"]].forEach(([v, l]) => {
        const o = el("option", "", l);
        o.value = String(v);
        if (Number(state.settings.prePrayerMin) === v) o.selected = true;
        preSel.appendChild(o);
      });
      preSel.onchange = () => { state.settings.prePrayerMin = Number(preSel.value); saveSettings(); };
      preF.appendChild(preSel);
      panel.appendChild(preF);

      const dhF = el("div", "field");
      dhF.innerHTML = `<label>تذكير بالذكر تلقائيًا كل</label>`;
      const dhSel = el("select");
      [[0, "بدون"], [15, "١٥ دقيقة"], [30, "٣٠ دقيقة"], [60, "ساعة"], [120, "ساعتين"]].forEach(([v, l]) => {
        const o = el("option", "", l);
        o.value = String(v);
        if (Number(state.settings.dhikrIntervalMin) === v) o.selected = true;
        dhSel.appendChild(o);
      });
      dhSel.onchange = () => { state.settings.dhikrIntervalMin = Number(dhSel.value); saveSettings(); };
      dhF.appendChild(dhSel);
      panel.appendChild(dhF);

      const permState = "Notification" in window ? Notification.permission : "unsupported";
      const nBtn = el("button", "btn", permState === "granted" && state.settings.notifyEnabled ? "🔔 الإشعارات مفعّلة ✓" : "🔔 تفعيل إشعارات المتصفح");
      nBtn.onclick = async () => {
        if (!("Notification" in window)) {
          toast("المتصفح لا يدعم الإشعارات — ستعمل التنبيهات داخل التطبيق");
          state.settings.notifyEnabled = true;
          saveSettings();
          return;
        }
        const res = await Notification.requestPermission();
        if (res === "granted") {
          state.settings.notifyEnabled = true;
          saveSettings();
          nBtn.textContent = "🔔 الإشعارات مفعّلة ✓";
          sendNotification("ميراث الجنة", "تم تفعيل التنبيهات بنجاح ✅");
        } else {
          state.settings.notifyEnabled = false;
          saveSettings();
          toast("تم رفض إذن الإشعارات من المتصفح");
        }
      };
      panel.appendChild(nBtn);

      panel.appendChild(el("p", "muted", "ملاحظة: في تطبيقات الويب (PWA)، الأذان والتنبيهات يعملان بأعلى دقة أثناء فتح التطبيق أو عمله في الخلفية؛ لضمان رنين الأذان والتطبيق مغلق تمامًا يلزم تغليف Android أصلي."));
    }, { track: "adhan" });
  }

  /* -------------------- تحديد الموقع والمدينة -------------------- */
  function locate(manual = false) {
    if (!navigator.geolocation) {
      if (manual) openCityPicker();
      return;
    }
    toast("جاري تحديد موقعك…");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        state.coords = {
          lat: Number(pos.coords.latitude.toFixed(4)),
          lon: Number(pos.coords.longitude.toFixed(4)),
          name: "موقعك الحالي",
          isDefault: false
        };
        store.set("mirath_coords", state.coords);
        fetchTimes(true);
        if (manual) toast("تم تحديد موقعك وتحديث المواقيت ✅");
      },
      () => {
        if (manual) {
          toast("تعذّر تحديد الموقع تلقائيًا — اختر مدينتك يدويًا");
          openCityPicker();
        }
      },
      { timeout: 10000 }
    );
  }

  function openCityPicker() {
    showSub("اختيار المدينة", (panel) => {
      const gpsBtn = el("button", "btn gold", "📍 تحديد موقعي تلقائيًا (GPS)");
      gpsBtn.onclick = () => locate(true);
      panel.appendChild(gpsBtn);

      const f = el("div", "field");
      const inp = el("input");
      inp.type = "search";
      inp.placeholder = "ابحث عن مدينتك…";
      f.appendChild(inp);
      panel.appendChild(f);

      const list = el("div");
      panel.appendChild(list);

      const render = (q) => {
        const nq = norm(q);
        list.innerHTML = "";
        CITIES.filter((c) => !nq || norm(c.name).includes(nq)).forEach((c) => {
          const b = el("button", "item-btn");
          b.type = "button";
          b.innerHTML = `<span class="n">📍</span><span class="item-body">${esc(c.name)}</span>`;
          b.onclick = () => {
            state.coords = { lat: c.lat, lon: c.lon, name: c.name, isDefault: false };
            state.settings.method = c.method;
            store.set("mirath_coords", state.coords);
            saveSettings();
            fetchTimes(true);
            toast(`تم اختيار ${c.name} ✅`);
            goHome();
          };
          list.appendChild(b);
        });
      };
      inp.addEventListener("input", () => render(inp.value));
      render("");
    });
  }

  /* -------------------- مواقيت الشهر كامل -------------------- */
  function openMonthlyTimes() {
    showSub("مواقيت الشهر كامل", (panel) => {
      const now = new Date();
      panel.appendChild(el("p", "muted", `مواقيت الصلاة لمدينة ${state.coords.name} — شهر ${ar(now.getMonth() + 1)} / ${ar(now.getFullYear())}`));
      const holder = el("div", "tbl-wrap", "جاري التحميل…");
      panel.appendChild(holder);

      fetch(`https://api.aladhan.com/v1/calendar/${now.getFullYear()}/${now.getMonth() + 1}?latitude=${state.coords.lat}&longitude=${state.coords.lon}&method=${state.settings.method}&school=${state.settings.school}`)
        .then((r) => r.json())
        .then((j) => {
          const days = j?.data || [];
          const tbl = el("table", "ptbl");
          tbl.innerHTML = `<thead><tr><th>اليوم</th><th>الفجر</th><th>الظهر</th><th>العصر</th><th>المغرب</th><th>العشاء</th></tr></thead>`;
          const tbody = document.createElement("tbody");
          days.forEach((d) => {
            const dn = parseInt(d.date.gregorian.day, 10);
            const tr = el("tr", dn === now.getDate() ? "today" : "");
            const t = d.timings;
            tr.innerHTML = `<td>${ar(dn)}</td><td>${esc(fmt12(t.Fajr))}</td><td>${esc(fmt12(t.Dhuhr))}</td><td>${esc(fmt12(t.Asr))}</td><td>${esc(fmt12(t.Maghrib))}</td><td>${esc(fmt12(t.Isha))}</td>`;
            tbody.appendChild(tr);
          });
          tbl.appendChild(tbody);
          holder.innerHTML = "";
          holder.appendChild(tbl);
        })
        .catch(() => {
          holder.textContent = "تعذّر تحميل جدول الشهر — تأكد من الاتصال بالإنترنت.";
        });
    }, { track: "monthly_times" });
  }

  /* -------------------- المفضلة، الإحصائيات، النسخ الاحتياطي، المشاركة، الإعدادات -------------------- */
  function toggleFavCurrent() {
    const meta = state.currentFavMeta;
    if (!meta) return;
    let favs = store.get("mirath_favs", []);
    if (favs.some((f) => f.id === meta.id)) {
      favs = favs.filter((f) => f.id !== meta.id);
      toast("اتشالت من المفضلة");
    } else {
      favs.push(meta);
      toast("اتضافت للمفضلة ⭐");
    }
    store.set("mirath_favs", favs);
    updateSubFavBtn(meta);
  }

  function openFavs(navTab = "favs") {
    showSub("المفضلة", (panel) => {
      const favs = store.get("mirath_favs", []);
      if (!favs.length) {
        panel.appendChild(el("p", "muted", "لسه مفيش حاجة في المفضلة. افتح أي قسم واضغط علامة النجمة ☆ بالأعلى."));
        return;
      }
      favs.forEach((f, i) => {
        const b = el("button", "item-btn");
        b.type = "button";
        b.innerHTML = `<span class="n">${ar(i + 1)}</span><span class="item-body">${esc(f.title)}</span>`;
        b.onclick = () => {
          if (f.type === "azkar") openAzkarCat(f.catId);
          else if (f.type === "surah") openSurahRange(f.surah, 1, getSurahAyahCount(f.surah));
          else if (f.type === "riyad") openRiyad();
          else if (f.type === "nawawi") openNawawi();
          else if (f.type === "raheeq") openRaheeq();
        };
        panel.appendChild(b);
      });
    }, { navTab, track: "favs" });
  }

  function openStats() {
    showSub("إحصائياتي", (panel) => {
      const st = store.get("mirath_stats", { streak: 0, totalDays: 0, azkarDone: 0, tasbihTotal: 0 });
      const kh = store.get("mirath_khatma_day", 0);
      const favs = store.get("mirath_favs", []).length;
      const g = el("div", "grid-2");
      [
        ["🔥 أيام متتالية", st.streak || 0],
        ["📅 إجمالي الأيام", st.totalDays || 0],
        ["🤲 أذكار أُنجزت", st.azkarDone || 0],
        ["📿 إجمالي التسبيح", st.tasbihTotal || 0],
        ["📖 الختمة (أجزاء)", kh],
        ["⭐ المفضلة", favs]
      ].forEach(([l, v]) => {
        const c = el("div", "stat-card");
        c.append(el("b", "", ar(v)), el("span", "", l));
        g.appendChild(c);
      });
      panel.appendChild(g);
    }, { track: "stats" });
  }

  function openBackup() {
    showSub("النسخ الاحتياطي والاستعادة", (panel) => {
      panel.appendChild(el("p", "muted", "احفظ نسخة من إعداداتك ومفضلتك وختمتك وموضع القراءة وأذكارك الخاصة في ملف JSON، واستعدها في أي وقت."));
      const expBtn = el("button", "btn gold", "⬇️ تحميل نسخة احتياطية");
      expBtn.onclick = () => {
        const dump = {};
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.startsWith("mirath_")) dump[k] = localStorage.getItem(k);
        }
        const blob = new Blob([JSON.stringify(dump, null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `mirath-aljannah-backup-${todayKey()}.json`;
        a.click();
        toast("تم تحميل النسخة الاحتياطية ✅");
      };
      panel.appendChild(expBtn);

      const f = el("div", "field");
      f.innerHTML = `<label>استعادة من ملف نسخة احتياطية</label>`;
      const inp = document.createElement("input");
      inp.type = "file";
      inp.accept = ".json,application/json";
      inp.onchange = async () => {
        const file = inp.files?.[0];
        if (!file) return;
        try {
          const data = JSON.parse(await file.text());
          Object.entries(data).forEach(([k, v]) => {
            if (k.startsWith("mirath_") && typeof v === "string") localStorage.setItem(k, v);
          });
          toast("تمت الاستعادة بنجاح — جاري إعادة التحميل…");
          setTimeout(() => location.reload(), 900);
        } catch {
          toast("الملف غير صالح");
        }
      };
      f.appendChild(inp);
      panel.appendChild(f);
    });
  }

  function copyText(txt) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => toast("تم النسخ ✅")).catch(() => fallbackCopy(txt));
    } else fallbackCopy(txt);
  }
  function fallbackCopy(txt) {
    const ta = document.createElement("textarea");
    ta.value = txt;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); toast("تم النسخ ✅"); } catch { toast("تعذّر النسخ"); }
    ta.remove();
  }

  function shareAsImage(text, title) {
    const canvas = $("shareCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = 1080, H = 1080;
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, "#0a563d");
    grad.addColorStop(1, "#053324");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#e9c96c";
    ctx.lineWidth = 10;
    ctx.strokeRect(48, 48, W - 96, H - 96);
    ctx.lineWidth = 2;
    ctx.strokeRect(66, 66, W - 132, H - 132);

    ctx.direction = "rtl";
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffe9a8";
    ctx.font = "bold 46px Tajawal, sans-serif";
    ctx.fillText(title || "ميراث الجنة", W / 2, 165);

    ctx.fillStyle = "#ffffff";
    ctx.font = "44px Amiri Quran, Tajawal, serif";
    const words = String(text).replace(/\n+/g, " ").split(/\s+/);
    const lines = [];
    let line = "";
    for (const w of words) {
      const test = line ? line + " " + w : w;
      if (ctx.measureText(test).width > W - 200) {
        lines.push(line);
        line = w;
      } else line = test;
    }
    if (line) lines.push(line);
    const shown = lines.slice(0, 8);
    const startY = Math.max(290, H / 2 - (shown.length * 76) / 2);
    shown.forEach((l, i) => ctx.fillText(l, W / 2, startY + i * 76));

    ctx.fillStyle = "#e9c96c";
    ctx.font = "bold 32px Tajawal, sans-serif";
    ctx.fillText("تطبيق ميراث الجنة", W / 2, H - 105);

    canvas.toBlob(async (blob) => {
      if (!blob) return toast("تعذّر إنشاء الصورة");
      const file = new File([blob], "mirath-aljannah-dhikr.png", { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: "ميراث الجنة" });
          return;
        } catch {
          /* fallback download */
        }
      }
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "mirath-aljannah-dhikr.png";
      a.click();
      toast("تم حفظ الصورة ✅");
    });
  }

  function openShare() {
    const link = CFG.APP_URL || location.href;
    const msg = `🌿 تطبيق ميراث الجنة\nمصحف عثماني، أذكار الصباح والمساء، مواقيت الصلاة، الأذان، القبلة، رياض الصالحين، الأربعون النووية، والمسبحة.\nافتحه وثبّته من هنا:\n${link}\nجزاك الله خيرًا — شاركه ولك الأجر 🤲`;
    showSub("شارك التطبيق", (panel) => {
      panel.appendChild(el("div", "dhikr-card", msg));
      const wa = el("a", "btn gold", "📤 مشاركة عبر واتساب");
      wa.href = `https://wa.me/?text=${encodeURIComponent(msg)}`;
      wa.target = "_blank";
      wa.rel = "noopener noreferrer";
      wa.style.textDecoration = "none";
      panel.appendChild(wa);

      const cp = el("button", "btn", "📋 نسخ الرابط والرسالة");
      cp.onclick = () => copyText(msg);
      panel.appendChild(cp);

      if (navigator.share) {
        const nat = el("button", "btn ghost", "مشاركة عبر تطبيقات الجهاز");
        nat.onclick = () => navigator.share({ title: "ميراث الجنة", text: msg, url: link }).catch(() => {});
        panel.appendChild(nat);
      }
    });
  }

  function openSettings() {
    showSub("الإعدادات", (panel) => {
      const cityBtn = el("button", "btn gold", `📍 المدينة الحالية: ${state.coords.name} (تغيير)`);
      cityBtn.onclick = () => openCityPicker();
      panel.appendChild(cityBtn);

      const mkSel = (label, options, val, onChange) => {
        const f = el("div", "field");
        f.innerHTML = `<label>${esc(label)}</label>`;
        const s = el("select");
        options.forEach(([v, l]) => {
          const o = el("option", "", l);
          o.value = String(v);
          if (String(v) === String(val)) o.selected = true;
          s.appendChild(o);
        });
        s.onchange = () => onChange(s.value);
        f.appendChild(s);
        return f;
      };

      panel.appendChild(mkSel("طريقة حساب مواقيت الصلاة", CALC_METHODS, state.settings.method, (v) => {
        state.settings.method = Number(v);
        saveSettings();
        fetchTimes(true);
      }));

      panel.appendChild(mkSel("مذهب حساب صلاة العصر", [[0, "الجمهور (شافعي / مالكي / حنبلي)"], [1, "الحنفي"]], state.settings.school, (v) => {
        state.settings.school = Number(v);
        saveSettings();
        fetchTimes(true);
      }));

      panel.appendChild(mkSel("تعديل التاريخ الهجري", [[-2, "-٢ يوم"], [-1, "-١ يوم"], [0, "بدون تعديل"], [1, "+١ يوم"], [2, "+٢ يوم"]], state.settings.hijriOffset, (v) => {
        state.settings.hijriOffset = Number(v);
        saveSettings();
        tick();
      }));

      panel.appendChild(mkSel("حجم خط القراءة", [[0.9, "صغير"], [1, "متوسط"], [1.15, "كبير"], [1.3, "كبير جدًا"]], state.settings.fontScale, (v) => {
        state.settings.fontScale = Number(v);
        saveSettings();
      }));

      panel.appendChild(mkSel("القارئ المفضل", RECITERS.map((r) => [r.id, r.name]), state.settings.reciter, (v) => {
        state.settings.reciter = v;
        saveSettings();
      }));

      const mkTog = (label, key) => {
        const r = el("label", "toggle-row");
        r.appendChild(el("span", "", label));
        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = !!state.settings[key];
        cb.onchange = () => { state.settings[key] = cb.checked; saveSettings(); };
        r.appendChild(cb);
        return r;
      };
      panel.appendChild(mkTog("الوضع الليلي", "dark"));
      panel.appendChild(mkTog("اهتزاز خفيف مع التسبيح والأذكار", "vibrate"));

      const updBtn = el("button", "btn", "🔄 فحص وجود تحديثات الآن");
      updBtn.onclick = () => checkForUpdates(true);
      panel.appendChild(updBtn);

      panel.appendChild(el("p", "muted", `الإصدار الحالي: ${CFG.APP_VERSION} (بناء ${CFG.APP_BUILD})`));
    }, { track: "settings" });
  }

  /* -------------------- التحديث التلقائي (SW + version.json) -------------------- */
  let refreshing = false;
  async function registerSW() {
    if (!("serviceWorker" in navigator)) return;
    try {
      const reg = await navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" });
      state.swReg = reg;
      reg.update().catch(() => {});

      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (refreshing) return;
        const guard = sessionStorage.getItem("mirath_reloaded_for");
        if (guard === String(CFG.APP_BUILD)) return;
        refreshing = true;
        sessionStorage.setItem("mirath_reloaded_for", String(CFG.APP_BUILD));
        location.reload();
      });

      reg.addEventListener("updatefound", () => {
        const nw = reg.installing;
        if (!nw) return;
        nw.addEventListener("statechange", () => {
          if (nw.state === "installed" && navigator.serviceWorker.controller) {
            nw.postMessage({ type: "SKIP_WAITING" });
          }
        });
      });
    } catch {
      /* ignore in non-HTTPS local preview */
    }
  }

  async function checkForUpdates(manual = false) {
    try {
      const r = await fetch(`./version.json?t=${Date.now()}`, { cache: "no-store" });
      if (!r.ok) throw new Error("no version");
      const v = await r.json();
      if (v.build && Number(v.build) > Number(CFG.APP_BUILD)) {
        if (state.swReg) state.swReg.update().catch(() => {});
        $("updateText").textContent = `يتوفر تحديث جديد (${v.version})`;
        $("updateBanner").classList.add("show");
        if (manual) toast(`تم اكتشاف نسخة جديدة (${v.version}) — اضغط تحديث الآن`);
      } else if (manual) {
        toast(`أنت على أحدث إصدار (${CFG.APP_VERSION}) ✅`);
      }
    } catch {
      if (manual) toast("تعذّر فحص التحديثات — تأكد من الاتصال بالإنترنت");
    }
  }

  function applyUpdate() {
    const go = async () => {
      try {
        if ("caches" in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map((k) => caches.delete(k)));
        }
        if (state.swReg) await state.swReg.update();
      } catch {
        /* ignore */
      }
      location.reload();
    };
    go();
  }

  /* -------------------- تثبيت التطبيق (PWA Install Prompt) -------------------- */
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    state.deferredPrompt = e;
    if (!store.get("mirath_install_dismissed", false)) {
      $("installBanner").classList.add("show");
    }
  });

  window.addEventListener("appinstalled", () => {
    state.deferredPrompt = null;
    $("installBanner").classList.remove("show");
    analytics.event("pwa_install", { version: CFG.APP_VERSION });
    toast("تم تثبيت تطبيق ميراث الجنة على جهازك 🎉");
  });

  /* -------------------- التهيئة وربط الأحداث -------------------- */
  function bindEvents() {
    $("btnBack").onclick = () => goBack(false);
    $("btnSubFav").onclick = toggleFavCurrent;
    $("btnShareTop").onclick = openShare;
    $("btnSettings").onclick = openSettings;
    $("btnTheme").onclick = () => {
      state.settings.dark = !state.settings.dark;
      saveSettings();
    };
    $("cityBtn").onclick = openCityPicker;
    $("btnQibla").onclick = openQibla;
    $("btnAdhan").onclick = openAdhan;
    $("btnLocate").onclick = () => locate(true);

    $("btnApplyUpdate").onclick = applyUpdate;
    $("btnDismissUpdate").onclick = () => $("updateBanner").classList.remove("show");
    $("btnInstallApp").onclick = async () => {
      if (!state.deferredPrompt) return;
      state.deferredPrompt.prompt();
      await state.deferredPrompt.userChoice;
      state.deferredPrompt = null;
      $("installBanner").classList.remove("show");
    };
    $("btnDismissInstall").onclick = () => {
      store.set("mirath_install_dismissed", true);
      $("installBanner").classList.remove("show");
    };

    document.querySelectorAll(".nav button").forEach((btn) => {
      btn.onclick = () => {
        const tab = btn.dataset.tab;
        state.navStack = [];
        if (tab === "home") goHome();
        else if (tab === "morning") openAzkarCat("morning", "morning");
        else if (tab === "evening") openAzkarCat("evening", "evening");
        else if (tab === "tasbih") openTasbih("tasbih");
        else if (tab === "favs") openFavs("favs");
      };
    });

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        tick();
        checkForUpdates(false);
        if (state.swReg) state.swReg.update().catch(() => {});
      }
    });
  }

  function init() {
    $("versionTag").textContent = `الإصدار ${CFG.APP_VERSION}`;
    $("appFooter").textContent = `ميراث الجنة • الإصدار ${CFG.APP_VERSION} • صدقة جارية بإذن الله`;
    saveSettings();
    recordDailyVisit();
    bindEvents();
    setupSearch();
    analytics.init();
    loadLocalData();
    tick();
    setInterval(tick, 1000);
    fetchTimes(false);
    registerSW();
    setTimeout(() => checkForUpdates(false), 3500);
    setInterval(() => checkForUpdates(false), (CFG.VERSION_CHECK_INTERVAL_MIN || 30) * 60000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
