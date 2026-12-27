import i18n from "i18next";
import {initReactI18next} from "react-i18next";

import en from "./en/translations.json";
import el from "./el/translations.json";

const savedLanguage = localStorage.getItem("language") || "en";
i18n.use(initReactI18next)
    .init({
        resources: {
            en: {
                translation: en,
            },
            el: {
                translation: el,
            },
        },
        lng: savedLanguage,
        fallbackLng: "en",
        supportedLngs: ["en", "el"],
        interpolation: {
            escapeValue: false,
        },
    });
i18n.on("languageChanged", (language) => {
    localStorage.setItem("language", language);
});
export default i18n;