@@ -0,0 +1,20 @@
/* =====================================================
   sources.js — ملف واحد لكل روابط الصوت والبث والخلفيات
   غيّر أي رابط هنا فقط (الملفات داخل assets/ كما هي).
   ===================================================== */
window.SOURCES = {
  adhan:      "assets/adhan.mp3",        // الأذان (الظهر والعصر والمغرب والعشاء)
  adhanFajr:  "assets/fajr-adhan.mp3",   // أذان الفجر
  sabah:      "assets/sabah.mp3",        // أذكار الصباح
  masaa:      "assets/masaa.mp3",        // أذكار المساء
  makkah:     "https://aloula.sba.sa/live/quran",  // بث مكة المكرمة
  madina:     "https://aloula.sba.sa/live/sunna",  // بث المدينة المنورة

  // الخلفيات الأربع (الامتداد الفعلي لكل ملف داخل assets/Backgrounds/)
  bg: [
    "assets/Backgrounds/Background1.jpg",
    "assets/Backgrounds/Background2.png",
    "assets/Backgrounds/Background3.jpg",
    "assets/Backgrounds/Background4.jpg"
  ]
};
