import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import i18n from "./i18n";
import "./App.css"; 
import photo from "./assets/photo.png"; 

export default function App() {
  const { t } = useTranslation();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {

    const savedMode = localStorage.getItem("darkMode") === "true";
    setDarkMode(savedMode);
    document.body.classList.toggle("dark", savedMode);
  }, []);

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    document.body.classList.remove("lang-en", "lang-uz", "lang-ru");
    document.body.classList.add(`lang-${lang}`);
  };

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.body.classList.toggle("dark", newMode);
    localStorage.setItem("darkMode", newMode);
  };

  return (
    <div className="main">
      <div className="top-controls">
        <select onChange={(e) => changeLanguage(e.target.value)}>
          <option value="en">English</option>
          <option value="uz">O‘zbekcha</option>
          <option value="ru">Русский</option>
        </select>

        <button onClick={toggleDarkMode} className="dark-btn">
          {darkMode ? t("hero.darkMode") :  t("hero.lightMode")}
        </button>
      </div>

      <h1 className="Logo">Logo</h1>

      <h1
        className="title"
        dangerouslySetInnerHTML={{ __html: t("hero.title") }}
      />
      <p
        className="desc"
        dangerouslySetInnerHTML={{ __html: t("hero.desc") }}
      />
      <button className="more">{t("hero.button")}</button>

      <nav>
        <ul>
          <li>{t("hero.navbar.home")}</li>
          <li>{t("hero.navbar.about")}</li>
          <li>{t("hero.navbar.portfolio")}</li>
        </ul>
      </nav>
      <img src= {photo} alt="" />
    </div>
  );
}
