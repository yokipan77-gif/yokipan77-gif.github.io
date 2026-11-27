(function () {
  const data = window.SITE_DATA;
  const langBtn = document.getElementById("lang-toggle");
  const themeBtn = document.getElementById("theme-toggle");
  const projectList = document.getElementById("project-list");
  const focusList = document.getElementById("focus-list");

  const storedLang = localStorage.getItem("yoki_lang");
  let lang = storedLang === "en" || storedLang === "zh"
    ? storedLang
    : (navigator.language && navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en");

  const storedTheme = localStorage.getItem("yoki_theme");
  let theme = storedTheme === "dark" || storedTheme === "light"
    ? storedTheme
    : (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", theme);
    themeBtn.textContent = theme === "dark" ? "☀" : "☾";
  }

  function render() {
    const dict = data.i18n[lang];
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    langBtn.textContent = lang === "zh" ? "EN" : "中文";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    projectList.innerHTML = data.projects.map((p) => {
      const tagsHtml = p.tags.map((t) => `<span class="tag">${t}</span>`).join("");
      const releaseLink = p.release
        ? `<a href="${p.release}" target="_blank" rel="noopener">${dict["btn.release"]}</a>`
        : "";
      return `
        <article class="project-item">
          <div class="project-top">
            <a class="project-title" href="${p.repo}" target="_blank" rel="noopener">${p.name}</a>
            <span class="project-time">${p.time}</span>
          </div>
          <p class="project-desc">${p.description[lang]}</p>
          <div class="project-bottom">
            <div class="tags">${tagsHtml}</div>
            <div class="project-links">
              <a href="${p.repo}" target="_blank" rel="noopener">${dict["btn.repo"]}</a>
              ${releaseLink}
            </div>
          </div>
        </article>
      `;
    }).join("");

    focusList.innerHTML = data.focus[lang].map((item) => `<li>${item}</li>`).join("");
  }

  langBtn.addEventListener("click", () => {
    lang = lang === "zh" ? "en" : "zh";
    localStorage.setItem("yoki_lang", lang);
    render();
  });

  themeBtn.addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    localStorage.setItem("yoki_theme", theme);
    applyTheme();
  });

  applyTheme();
  render();
})();
