// إعدادات المتجر - عدّل هنا فقط
window.STORE = {
  name: "ELORA",
  tagline: "Made to Glow",
  whatsapp: "201000000000",   // رقم واتساب المتجر: 20 ثم الرقم بدون صفر
  instagram: "",              // لينك انستجرام (اختياري)
  currency: "ج.م",
  accent: "#623434",
  banners: [                  // type: "logo" | "dots" ; image اختياري
    {type: "logo", title: "ELORA", sub: "Made to Glow"},
    {type: "dots", title: "كولكشن جديد", sub: "ألوان ناعمة تناسب كل يوم"},
    {type: "dots", title: "خصومات على الكيتس", sub: "وفّري لحد ١٥٪"}
  ],
  // العروض لفترة محدودة. للإيقاف غيّري enabled إلى false
  offers: {
    enabled: true,
    title: "عروض لفترة محدودة",
    badge: "Limited time",
    gloss: "Lip gloss", blusher: "Blusher", highlighter: "Highlighter",  // أسماء الأقسام في الشيت
    items: [
      {icon: "🎁", en: "Buy 1 lip gloss + 1 blusher, get the highlighter free", ar: "اشتري ليب جلوس + بلاشر والهايلايتر هدية"},
      {icon: "🚚", en: "Buy lip gloss + blusher + highlighter, get free shipping", ar: "اشتري ليب جلوس + بلاشر + هايلايتر والشحن مجاناً"}
    ]
  },
  // لينك الشيت: Google Sheets > File > Share > Publish to web > CSV
  sheetCsvUrl: ""
};
