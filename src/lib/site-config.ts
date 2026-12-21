export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://dentivilla.com";

export const CLINIC = {
  brand: "Dentivilla",
  brandAr: "دينتيفيلا",
  tagline: "Aesthetic & Restorative Dentistry",
  taglineAr: "طب وتجميل وترميم الأسنان",
  // Unified spelling everywhere (fixed El Gebaly vs El-Gebaly inconsistency)
  doctorName: "Dr. Mohamed Yasser El-Gebaly",
  doctorNameAr: "د. محمد ياسر الجبالي",
  doctorTitle: "General Dentist | Aesthetic & Restorative Dentistry",
  doctorTitleAr: "طبيب أسنان عام | تجميل وترميم الأسنان",
  phoneDisplay: "0113 208 1093",
  phoneHref: "tel:+201132081093",
  whatsappNumber: "201132081093",
  whatsappUrl:
    "https://wa.me/201132081093?text=Hello%20Dentivilla%2C%20I%20would%20like%20to%20book%20a%20dental%20consultation.",
  whatsappUrlAr:
    "https://wa.me/201132081093?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20%D8%AF%D9%8A%D9%86%D8%AA%D9%8A%D9%81%D9%8A%D9%84%D8%A7%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%AD%D8%AC%D8%B2%20%D9%85%D9%88%D8%B9%D8%AF%20%D9%83%D8%B4%D9%81.",
  email: "contact@dentivilla.com",
  emailHref: "mailto:contact@dentivilla.com",
  addressEn:
    "Medical Center 3, 3 Abu Dawood El-Zahery St., off Mostafa El-Nahhas St. (at El-Wazir traffic light), International Schools Area, next to El-Raya School, Nasr City, Cairo",
  addressShortEn: "Medical Center 3, 3 Abu Dawood El-Zahery St., Nasr City",
  addressAr:
    "ميديكال سنتر 3، 3 شارع أبو داود الظاهري متفرع من شارع مصطفى النحاس (إشارة الوزير)، منطقة المدارس الدولية، بجوار مدرسة الراية، مدينة نصر، القاهرة",
  addressShortAr: "ميديكال سنتر 3، 3 ش أبو داود الظاهري، مدينة نصر",
  // FIXED: Matches actual street address (Abu Dawood El-Zahery / Mostafa El-Nahhas) instead of Makram Ebeid
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=3+Abu+Dawood+El-Zahery+St%2C+Mostafa+El-Nahhas%2C+Nasr+City%2C+Cairo%2C+Egypt",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=3+Abu+Dawood+El-Zahery+St,+Mostafa+El-Nahhas,+Nasr+City,+Cairo,+Egypt&t=&z=15&ie=UTF8&iwloc=&output=embed",
  hoursDaysEn: "Saturday – Thursday",
  hoursDaysAr: "السبت – الخميس",
  hoursTimeEn: "2 PM – 10 PM",
  hoursTimeAr: "2 م – 10 م",
  closedDayEn: "Friday: Closed",
  closedDayAr: "الجمعة: مغلق",
  instagram: "https://instagram.com/dentivilla",
  facebook: "https://facebook.com/dentivilla",
  policyUpdatedEn: "November 2026",
  policyUpdatedAr: "نوفمبر 2026",
} as const;
