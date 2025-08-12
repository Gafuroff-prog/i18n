import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          hero: {
            navbar: {
              home: "Home",
              about: "About us",
              portfolio: "Portfolio"
            },
            title: "Work that we produce<br/> for our clients",
            desc: "Lorem Ipsum is simply dummy text of the printing<br/> and typesetting industry. Lorem Ipsum has been the<br/> industry's standard.",
            button: "Get more details",
            darkMode: "Dark Mode",
            lightMode: "Light Mode"
          }
        }
      },
      uz: {
        translation: {
          hero: {
            navbar: {
              home: "Bosh sahifa",
              about: "Biz haqimizda",
              portfolio: "Portfolio"
            },
            title: "Mijozlarimiz uchun<br/> yaratgan ishlarimiz",
            desc: "Lorem Ipsum — bu bosma va matn terish<br/> sanoatining shunchaki namunaviy matni. Lorem<br/> Ipsum uzoq yillardan beri sanoat standarti bo‘lib<br/> kelmoqda.",
            button: "Batafsil ma'lumot olish",
            darkMode: "Qorong'u rejim",
            lightMode: "Yorug' rejim"
          }
        }
      },
      ru: {
        translation: {
          hero: {
            navbar: {
              home: "Главная",
              about: "О нас",
              portfolio: "Портфолио"
            },
            title: "Работа, которую мы<br/> выполняем для наших<br/> клиентов",
            desc: "Lorem Ipsum — это просто фиктивный текст<br/> полиграфической и наборной индустрии. Lorem<br/> Ipsum давно стал отраслевым стандартом.",
            button: "Узнать больше",
            darkMode: "Темный режим",
            lightMode: "Светлый режим"
          }
        }
      }
    },
    lng: "en",
    fallbackLng: "en",
    interpolation: { escapeValue: false }
  });

export default i18n;
