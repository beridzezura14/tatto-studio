"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Language = "ka" | "en";

const copy = {
  en: {
    header: {
      home: "Home",
      artist: "Artist",
      gallery: "Gallery",
      booking: "Booking",
      studio: "Tattoo Studio / Tbilisi",
    },
    hero: {
      words: ["INK", "BEYOND", "SKIN"],
      eyebrow: "01 / Tattoo Art",
      text: "Custom tattoo compositions inspired by identity, darkness and modern body aesthetics.",
      book: "Book Session",
      instagram: "Instagram",
      scroll: "Scroll",
    },
    work: {
      eyebrow: "Selected Work",
      title: "Marks made to be remembered.",
      meta: "02 / Portfolio",
      text: "A curated collection of custom tattoo compositions shaped around body movement, contrast, silence and personal identity.",
      items: [
        { title: "Sacred Blackwork", type: "Back Piece" },
        { title: "Fine Line Ritual", type: "Minimal" },
        { title: "Dark Ornament", type: "Ornamental" },
        { title: "Skin Memory", type: "Editorial" },
      ],
    },
    artistSection: {
      side: "Artist / Story",
      eyebrow: "03 / Philosophy",
      title: "Ink is not decoration. It is a permanent language.",
      text: "Every tattoo starts with a story, but becomes something more precise: placement, contrast, rhythm, skin tone and movement. The work is designed to feel personal from the first sketch to the final healed result.",
      principles: [
        "Custom composition",
        "Body-aware placement",
        "Clean healing process",
      ],
      note: "Designed for skin. Built to last.",
    },
    styles: {
      eyebrow: "04 / Styles",
      title: "Different styles. Same obsession with detail.",
      imageAlt: "Tattoo Style",
      items: [
        {
          title: "Blackwork",
          desc: "Bold contrast, heavy shadows and symbolic compositions.",
        },
        {
          title: "Fine Line",
          desc: "Minimal precise tattoo details with elegant flow.",
        },
        {
          title: "Ornamental",
          desc: "Decorative body-focused geometry and sacred forms.",
        },
      ],
    },
    booking: {
      eyebrow: "05 / Booking",
      title: "Tell us your idea.",
      text: "Describe your tattoo concept or upload a reference image. We'll review it and contact you for details.",
      details: [
        ["Location", "Tbilisi, Georgia"],
        ["Availability", "Private sessions only"],
        ["Response", "Within 24 hours"],
        ["Instagram", "@inknoir"],
      ],
      fields: {
        name: "Name",
        phone: "Phone",
        idea: "Your idea",
        reference: "Reference photo",
        upload: "Upload image",
        submit: "Send Request",
        ideaPlaceholder:
          "Describe tattoo style, placement, size, meaning...",
      },
    },
    faq: {
      eyebrow: "06 / FAQ",
      title: "Before the ink.",
      items: [
        {
          question: "How should I prepare?",
          answer:
            "Sleep well, eat before the session, avoid alcohol, and bring references if you have them.",
        },
        {
          question: "Does it hurt?",
          answer:
            "Pain depends on placement, size and your body. We'll guide you through breaks if needed.",
        },
        {
          question: "How long does healing take?",
          answer:
            "Most tattoos need around 2-4 weeks for surface healing, but full settling takes longer.",
        },
        {
          question: "Do I need a deposit?",
          answer:
            "Yes, a small deposit confirms your appointment and covers preparation/sketch time.",
        },
      ],
    },
    footer: {
      text: "Custom tattoo compositions focused on identity, contrast and timeless body aesthetics.",
      cta: "Book Consultation",
      navigation: "Navigation",
      contact: "Contact",
      location: "Tbilisi, Georgia",
      copyright: "© 2026 Ink/Noir",
      note: "Designed for skin.",
    },
    artistPage: {
      eyebrow: "Artist / Philosophy",
      title: ["The", "Artist"],
      text: "Tattoo work built around identity, body movement, contrast and silence. Every piece is designed to feel personal, precise and permanent.",
      side: "Ink / Noir / Studio",
      facts: [
        ["Experience", "7+ Years"],
        ["Style", "Blackwork / Fine Line"],
        ["Location", "Tbilisi, Georgia"],
        ["Sessions", "Private only"],
      ],
      statement: "Statement",
      statementTitle: "Ink is not decoration. It is a permanent language.",
      statementText:
        "The process starts with listening: the idea, the placement, the meaning, the body. From there, each composition is shaped with restraint, contrast and detail so the final tattoo feels like it always belonged there.",
    },
    galleryPage: {
      eyebrow: "Gallery / Archive",
      title: "Ink Gallery",
      text: "Selected tattoo works, process details and dark visual references.",
      imageAlt: "Tattoo gallery",
    },
  },
  ka: {
    header: {
      home: "მთავარი",
      artist: "არტისტი",
      gallery: "გალერეა",
      booking: "ჯავშანი",
      studio: "ტატუ სტუდია / თბილისი",
    },
    hero: {
      words: ["მელანი", "ᲙᲐᲜᲡ", "ᲛᲘᲦᲛᲐ"],
      eyebrow: "01 / ტატუს ხელოვნება",
      text: "ინდივიდუალურად შექმნილი ტატუ კომპოზიციები იდენტობის და თანამედროვე სხეულის ესთეტიკის შთაგონებით.",
      book: "სესიის დაჯავშნა",
      instagram: "ინსტაგრამი",
      scroll: "ქვემოთ",
    },
    work: {
      eyebrow: "რჩეული ნამუშევრები",
      title: "ᲜᲐᲛᲣᲨᲔᲕᲠᲔᲑᲘ, ᲠᲝᲛᲚᲔᲑᲘᲪ ᲠᲩᲔᲑᲐ.",
      meta: "02 / პორტფოლიო",
      text: "ინდივიდუალური ტატუ კომპოზიციების რჩეული კოლექცია, შექმნილი სხეულის მოძრაობის, კონტრასტის, სიჩუმისა და პირადი იდენტობის გარშემო.",
      items: [
        { title: "ᲡᲐᲙᲠᲐᲚᲣᲠᲘ ᲑᲚᲔᲥᲕᲝᲠᲙᲘ", type: "ზურგის კომპოზიცია" },
        { title: "FINE LINE ᲠᲘᲢᲣᲐᲚᲘ", type: "მინიმალი" },
        { title: "ᲛᲣᲥᲘ ᲝᲠᲜᲐᲛᲔᲜᲢᲘ", type: "ორნამენტალი" },
        { title: "ᲙᲐᲜᲘᲡ ᲛᲔᲮᲡᲘᲔᲠᲔᲑᲐ", type: "ედიტორიალი" },
      ],
    },
    artistSection: {
      side: "არტისტი / ამბავი",
      eyebrow: "03 / ფილოსოფია",
      title: "ᲢᲐᲢᲣ ᲛᲣᲓᲛᲘᲕᲘ ᲔᲜᲐᲐ.",
      text: "ყოველი ტატუ იწყება ამბით, მაგრამ შემდეგ უფრო ზუსტ ფორმას იღებს: ადგილი, კონტრასტი, რიტმი, კანის ტონი და მოძრაობა. ნამუშევარი ისე იქმნება, რომ პირველი ესკიზიდან საბოლომდე პირად გამოცდილებად დარჩეს.",
      principles: [
        "ინდივიდუალური კომპოზიცია",
        "სხეულზე მორგებული განთავსება",
        "სუფთა შეხორცების პროცესი",
      ],
      note: "შექმნილია კანისთვის. რჩება დიდხანს.",
    },
    styles: {
      eyebrow: "04 / სტილები",
      title: "ᲡᲢᲘᲚᲘ ᲓᲔᲢᲐᲚᲔᲑᲘᲗ ᲘᲬᲧᲔᲑᲐ.",
      imageAlt: "ტატუს სტილი",
      items: [
        {
          title: "Blackwork",
          desc: "მკვეთრი კონტრასტი, ღრმა ჩრდილები და სიმბოლური კომპოზიციები.",
        },
        {
          title: "Fine Line",
          desc: "მინიმალური, ზუსტი დეტალები ელეგანტური დინებით.",
        },
        {
          title: "Ornamental",
          desc: "სხეულზე ორიენტირებული გეომეტრია და საკრალური ფორმები.",
        },
      ],
    },
    booking: {
      eyebrow: "05 / ჯავშანი",
      title: "ᲛᲝᲒᲕᲬᲔᲠᲔ ᲨᲔᲜᲘ ᲘᲓᲔᲐ.",
      text: "აღწერე ტატუს კონცეფცია ან ატვირთე რეფერენს ფოტო. იდეას გადავხედავთ და დეტალებისთვის დაგიკავშირდებით.",
      details: [
        ["ლოკაცია", "თბილისი, საქართველო"],
        ["ხელმისაწვდომობა", "მხოლოდ პირადი სესიები"],
        ["პასუხი", "24 საათის განმავლობაში"],
        ["ინსტაგრამი", "@inknoir"],
      ],
      fields: {
        name: "სახელი",
        phone: "ტელეფონი",
        idea: "შენი იდეა",
        reference: "რეფერენს ფოტო",
        upload: "ფოტოს ატვირთვა",
        submit: "გაგზავნა",
        ideaPlaceholder: "აღწერე სტილი, ადგილი, ზომა, მნიშვნელობა...",
      },
    },
    faq: {
      eyebrow: "06 / კითხვები",
      title: "ᲡᲔᲡᲘᲐᲛᲓᲔ.",
      items: [
        {
          question: "როგორ მოვემზადო?",
          answer:
            "კარგად გამოიძინე, ჭამე სესიამდე, მოერიდე ალკოჰოლს და თუ გაქვს, მოიტანე რეფერენსები.",
        },
        {
          question: "მტკივნეულია?",
          answer:
            "ტკივილი დამოკიდებულია ადგილზე, ზომასა და სხეულზე. საჭიროების შემთხვევაში შესვენებებს ერთად დავგეგმავთ.",
        },
        {
          question: "რამდენ ხანში ხორცდება?",
          answer:
            "ზედაპირული შეხორცება უმეტესად 2-4 კვირას სჭირდება, თუმცა საბოლოო დამშვიდებას მეტი დრო უნდა.",
        },
        {
          question: "დეპოზიტი საჭიროა?",
          answer:
            "დიახ, მცირე დეპოზიტი ადასტურებს ჯავშანს და ფარავს მომზადების/ესკიზის დროს.",
        },
      ],
    },
    footer: {
      text: "ინდივიდუალური ტატუ კომპოზიციები იდენტობაზე, კონტრასტსა და მუდმივ სხეულის ესთეტიკაზე.",
      cta: "კონსულტაციის დაჯავშნა",
      navigation: "ნავიგაცია",
      contact: "კონტაქტი",
      location: "თბილისი, საქართველო",
      copyright: "© 2026 Ink/Noir",
      note: "შექმნილია კანისთვის.",
    },
    artistPage: {
      eyebrow: "არტისტი / ფილოსოფია",
      title: ["ᲩᲕᲔᲜᲘ", "ᲐᲠᲢᲘᲡᲢᲘ"],
      text: "ტატუ ნამუშევრები იდენტობის, სხეულის მოძრაობის, კონტრასტისა და სიჩუმის გარშემო. ყოველი კომპოზიცია პირადი, ზუსტი და მუდმივია.",
      side: "Ink / Noir / Studio",
      facts: [
        ["გამოცდილება", "7+ წელი"],
        ["სტილი", "Blackwork / Fine Line"],
        ["ლოკაცია", "თბილისი, საქართველო"],
        ["სესიები", "მხოლოდ პირადი"],
      ],
      statement: "განცხადება",
      statementTitle: "ᲢᲐᲢᲣ ᲛᲣᲓᲛᲘᲕᲘ ᲔᲜᲐᲐ.",
      statementText:
        "პროცესი მოსმენით იწყება: იდეა, ადგილი, მნიშვნელობა და სხეული. შემდეგ თითოეული კომპოზიცია თავშეკავებით, კონტრასტითა და დეტალით იძერწება, რომ საბოლოო ტატუ ისე იგრძნობოდეს, თითქოს ყოველთვის იქ იყო.",
    },
    galleryPage: {
      eyebrow: "გალერეა / არქივი",
      title: "ᲒᲐᲚᲔᲠᲔᲐ",
      text: "რჩეული ტატუ ნამუშევრები, პროცესის დეტალები და ბნელი ვიზუალური რეფერენსები.",
      imageAlt: "ტატუ გალერეა",
    },
  },
} as const;

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  copy: (typeof copy)[Language];
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const languageStorageKey = "ink-noir-language";
const languageChangeEvent = "ink-noir-language-change";

function getStoredLanguage(): Language {
  if (typeof window === "undefined") {
    return "ka";
  }

  const savedLanguage = window.localStorage.getItem(languageStorageKey);

  return savedLanguage === "en" || savedLanguage === "ka"
    ? savedLanguage
    : "ka";
}

function getServerLanguage(): Language {
  return "ka";
}

function subscribeToLanguageChange(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(languageChangeEvent, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(languageChangeEvent, callback);
  };
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribeToLanguageChange,
    getStoredLanguage,
    getServerLanguage,
  );

  const setLanguage = (nextLanguage: Language) => {
    window.localStorage.setItem(languageStorageKey, nextLanguage);
    window.dispatchEvent(new Event(languageChangeEvent));
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      copy: copy[language],
    }),
    [language],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}
