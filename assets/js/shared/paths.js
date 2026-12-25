window.VillaVita = window.VillaVita || {};

window.VillaVita.inPages = function inPages() {
  return /\/pages\//.test(window.location.pathname);
};

window.VillaVita.asset = function asset(path) {
  return (window.VillaVita.inPages() ? "../" : "") + path;
};

window.VillaVita.page = function page(path) {
  if (path === "index.html") {
    return window.VillaVita.inPages() ? "../index.html" : "index.html";
  }
  return window.VillaVita.inPages() ? path.replace("pages/", "") : path;
};
