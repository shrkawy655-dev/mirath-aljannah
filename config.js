/**
 * إعدادات ميراث الجنة المركزية
 * -----------------------------
 * 1) عند رفع أي نسخة جديدة، حدّث APP_VERSION و APP_BUILD هنا وفي version.json وفي sw.js.
 * 2) إحصائيات صاحب التطبيق مفعّلة تلقائياً بدون أي حساب عبر رابط:
 *    https://shrkawy655-dev.github.io/mirath-aljannah/stats.html
 * 3) (اختياري) لو أضفت حساب Google Analytics 4 لاحقاً، ضع Measurement ID في GA4_MEASUREMENT_ID.
 */
window.MIRATH_CONFIG = {
  APP_NAME: "ميراث الجنة",
  APP_VERSION: "8.1.0",
  APP_BUILD: 810,
  APP_URL: "https://shrkawy655-dev.github.io/mirath-aljannah/",
  STATS_API: "https://abacus.jasoncameron.dev",
  STATS_NAMESPACE: "mirath-aljannah-shrkawy655",
  STATS_ENABLED: true,
  GA4_MEASUREMENT_ID: "",
  VERSION_CHECK_INTERVAL_MIN: 30
};
