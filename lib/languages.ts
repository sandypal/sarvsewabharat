/**
 * Short Hindi and Punjabi versions of the homepage.
 *
 * Set `languagesReviewed` to true only after a fluent speaker has checked both.
 * Until then the pages open by address but are hidden from search engines, the
 * footer and the sitemap.
 */
export const languagesReviewed: boolean = false;

export const languages = {
  hi: {
    name: "हिन्दी",
    locale: "hi_IN",
    path: "/hi/",
    title: "सर्व सेवा सशक्तिकरण संगठन, लुधियाना, पंजाब",
    description: "लुधियाना, पंजाब की स्वयंसेवी संस्था, जो विद्यार्थियों, रक्तदाताओं और नए कौशल सीख रही महिलाओं का साथ देती है। दान करें या स्वयंसेवक बनें।",
    heading: "एक कदम मानवता की ओर",
    intro: "हम पंजाब के स्वयंसेवक हैं। हम विद्यार्थियों की पढ़ाई, ज़रूरतमंद मरीज़ों के लिए रक्तदान और महिलाओं के कौशल प्रशिक्षण में मदद करते हैं।",
    donate: "दान करें",
    volunteer: "स्वयंसेवक बनें",
    english: "यह हमारी वेबसाइट का छोटा हिन्दी पृष्ठ है। आगे के पृष्ठ अंग्रेज़ी में हैं।",
    workTitle: "हमारे कार्यक्रम",
    more: "और जानें",
    work: [
      { slug: "shiksha-sankalp", name: "शिक्षा संकल्प", text: "योग्य विद्यार्थियों को फ़ीस, छात्रवृत्ति, किताबों और मार्गदर्शन में सहायता।" },
      { slug: "sarv-sewa-life-savers", name: "सर्व सेवा लाइफ़ सेवर्स", text: "रक्त की तुरंत ज़रूरत वाले मरीज़ों को स्वैच्छिक रक्तदाताओं से जोड़ना।" },
      { slug: "shakti-sankalp", name: "शक्ति संकल्प", text: "महिलाओं के लिए सिलाई, कंप्यूटर, डिजिटल और व्यवसाय से जुड़ा प्रशिक्षण।" },
      { slug: "social-work-internship", name: "सोशल वर्क इंटर्नशिप", text: "विद्यार्थियों को समाज सेवा का व्यावहारिक अनुभव।" },
    ],
    giveTitle: "आपका दान",
    give: "आप ऑनलाइन, यूपीआई या बैंक ट्रांसफ़र से दान कर सकते हैं। 80G रसीद के लिए अपना पैन नंबर दें।",
    csrTitle: "कंपनियों के लिए",
    csr: "हमारी संस्था CSR-1 में पंजीकृत है। पंजीकरण संख्या: CSR00111802।",
    csrLink: "CSR साझेदारी देखें",
    contactTitle: "हमसे बात करें",
  },
  pa: {
    name: "ਪੰਜਾਬੀ",
    locale: "pa_IN",
    path: "/pa/",
    title: "ਸਰਵ ਸੇਵਾ ਸਸ਼ਕਤੀਕਰਨ ਸੰਗਠਨ, ਲੁਧਿਆਣਾ, ਪੰਜਾਬ",
    description: "ਲੁਧਿਆਣਾ, ਪੰਜਾਬ ਦੀ ਸਵੈ-ਸੇਵੀ ਸੰਸਥਾ, ਜੋ ਵਿਦਿਆਰਥੀਆਂ, ਖ਼ੂਨਦਾਨੀਆਂ ਅਤੇ ਨਵੇਂ ਹੁਨਰ ਸਿੱਖ ਰਹੀਆਂ ਔਰਤਾਂ ਦਾ ਸਾਥ ਦਿੰਦੀ ਹੈ। ਦਾਨ ਕਰੋ ਜਾਂ ਵਲੰਟੀਅਰ ਬਣੋ।",
    heading: "ਇੱਕ ਕਦਮ ਮਨੁੱਖਤਾ ਵੱਲ",
    intro: "ਅਸੀਂ ਪੰਜਾਬ ਦੇ ਵਲੰਟੀਅਰ ਹਾਂ। ਅਸੀਂ ਵਿਦਿਆਰਥੀਆਂ ਦੀ ਪੜ੍ਹਾਈ, ਲੋੜਵੰਦ ਮਰੀਜ਼ਾਂ ਲਈ ਖ਼ੂਨਦਾਨ ਅਤੇ ਔਰਤਾਂ ਦੀ ਹੁਨਰ ਸਿਖਲਾਈ ਵਿੱਚ ਮਦਦ ਕਰਦੇ ਹਾਂ।",
    donate: "ਦਾਨ ਕਰੋ",
    volunteer: "ਵਲੰਟੀਅਰ ਬਣੋ",
    english: "ਇਹ ਸਾਡੀ ਵੈੱਬਸਾਈਟ ਦਾ ਛੋਟਾ ਪੰਜਾਬੀ ਪੰਨਾ ਹੈ। ਅਗਲੇ ਪੰਨੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹਨ।",
    workTitle: "ਸਾਡੇ ਪ੍ਰੋਗਰਾਮ",
    more: "ਹੋਰ ਜਾਣੋ",
    work: [
      { slug: "shiksha-sankalp", name: "ਸ਼ਿਕਸ਼ਾ ਸੰਕਲਪ", text: "ਯੋਗ ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਫ਼ੀਸ, ਵਜ਼ੀਫ਼ੇ, ਕਿਤਾਬਾਂ ਅਤੇ ਮਾਰਗਦਰਸ਼ਨ ਵਿੱਚ ਸਹਾਇਤਾ।" },
      { slug: "sarv-sewa-life-savers", name: "ਸਰਵ ਸੇਵਾ ਲਾਈਫ਼ ਸੇਵਰਜ਼", text: "ਖ਼ੂਨ ਦੀ ਤੁਰੰਤ ਲੋੜ ਵਾਲੇ ਮਰੀਜ਼ਾਂ ਨੂੰ ਸਵੈ-ਇੱਛਕ ਖ਼ੂਨਦਾਨੀਆਂ ਨਾਲ ਜੋੜਨਾ।" },
      { slug: "shakti-sankalp", name: "ਸ਼ਕਤੀ ਸੰਕਲਪ", text: "ਔਰਤਾਂ ਲਈ ਸਿਲਾਈ, ਕੰਪਿਊਟਰ, ਡਿਜੀਟਲ ਅਤੇ ਕਾਰੋਬਾਰ ਨਾਲ ਜੁੜੀ ਸਿਖਲਾਈ।" },
      { slug: "social-work-internship", name: "ਸੋਸ਼ਲ ਵਰਕ ਇੰਟਰਨਸ਼ਿਪ", text: "ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਸਮਾਜ ਸੇਵਾ ਦਾ ਅਮਲੀ ਤਜਰਬਾ।" },
    ],
    giveTitle: "ਤੁਹਾਡਾ ਦਾਨ",
    give: "ਤੁਸੀਂ ਆਨਲਾਈਨ, ਯੂਪੀਆਈ ਜਾਂ ਬੈਂਕ ਟ੍ਰਾਂਸਫ਼ਰ ਰਾਹੀਂ ਦਾਨ ਕਰ ਸਕਦੇ ਹੋ। 80G ਰਸੀਦ ਲਈ ਆਪਣਾ ਪੈਨ ਨੰਬਰ ਦਿਓ।",
    csrTitle: "ਕੰਪਨੀਆਂ ਲਈ",
    csr: "ਸਾਡੀ ਸੰਸਥਾ CSR-1 ਵਿੱਚ ਰਜਿਸਟਰਡ ਹੈ। ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਨੰਬਰ: CSR00111802।",
    csrLink: "CSR ਭਾਈਵਾਲੀ ਵੇਖੋ",
    contactTitle: "ਸਾਡੇ ਨਾਲ ਗੱਲ ਕਰੋ",
  },
} as const;

export type Language = keyof typeof languages;

/** Tells search engines which pages are versions of each other. The homepage, /hi/ and /pa/ must all list it. */
export const languageAlternates = languagesReviewed
  ? { "en-IN": "/", "hi-IN": languages.hi.path, "pa-IN": languages.pa.path, "x-default": "/" }
  : undefined;
