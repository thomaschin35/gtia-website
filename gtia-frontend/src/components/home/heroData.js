// Home page content: the member count and the photos beside it in the hero,
// and the words in the greetings bar. Edit the numbers here.

export const memberStats = {
  ambassadors: 50,
  countries: 13,
};

// Small round photos next to the count (128px squares in public/).
export const memberPhotos = [
  "/assets/images/home/ambassadors/marketing.jpg",
  "/assets/images/home/ambassadors/finance.jpg",
  "/assets/images/home/ambassadors/aboutus.jpg",
  "/assets/images/home/ambassadors/culture.jpg",
];

/**
 * "Hello" in the languages our members speak, scrolling in the greetings bar
 * above the footer. (The greetings on the globe come from the ambassadors
 * in globeData.js.) `lang` lets screen readers and fonts treat each word
 * correctly.
 */
export const greetings = [
  { word: "¡Hola!", lang: "es" },
  { word: "안녕하세요", lang: "ko" },
  { word: "Bonjour", lang: "fr" },
  { word: "नमस्ते", lang: "hi" },
  { word: "你好", lang: "zh" },
  { word: "Hello", lang: "en" },
  { word: "Olá", lang: "pt" },
  { word: "Merhaba", lang: "tr" },
  { word: "Xin chào", lang: "vi" },
  { word: "Salaam", lang: "ar" },
  { word: "Jambo", lang: "sw" },
  { word: "Ciao", lang: "it" },
  { word: "こんにちは", lang: "ja" },
  { word: "Hallo", lang: "de" },
  { word: "Kamusta", lang: "tl" },
  { word: "Sawubona", lang: "zu" },
];
