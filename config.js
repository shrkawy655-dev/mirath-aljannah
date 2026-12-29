/**
 * إعدادات ميراث الجنة المركزية
 * -----------------------------
 * 1) عند رفع أي نسخة جديدة، حدّث APP_VERSION هنا وفي version.json وفي sw.js.
 * 2) لتفعيل إحصائيات صاحب التطبيق (عدد المستخدمين + التثبيتات + أكثر الأقسام استخداماً):
 *    - افتح https://analytics.google.com مجاناً وأنشئ Property جديدة لموقع GitHub Pages.
 *    - انسخ Measurement ID (شكله: G-XXXXXXXXXX) وضعه في GA4_MEASUREMENT_ID بالأسفل.
 */
window.MIRATH_CONFIG = {
  APP_NAME: "ميراث الجنة",
  APP_VERSION: "8.0.0",
  APP_BUILD: 800,
  APP_URL: "https://shrkawy655-dev.github.io/mirath-aljannah/",
  GA4_MEASUREMENT_ID: "", // ضع معرف GA4 هنا مثل "G-XXXXXXXXXX" لتفعيل الإحصائيات
  VERSION_CHECK_INTERVAL_MIN: 30
};
