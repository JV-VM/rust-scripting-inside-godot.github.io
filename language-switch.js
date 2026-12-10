const languageLink = document.querySelector("[data-language-switch]");
const alternatePage = new URL(languageLink.href);

function updateLanguageLink() {
  alternatePage.hash = window.location.hash;
  languageLink.href = alternatePage.href;
}

updateLanguageLink();
window.addEventListener("hashchange", updateLanguageLink);
