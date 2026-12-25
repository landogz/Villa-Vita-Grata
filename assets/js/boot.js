window.VillaVita = window.VillaVita || {};

(function () {
  function start() {
    window.VillaVita.loadSiteData().then(function () {
      if (window.VillaVita.mountLayout) window.VillaVita.mountLayout();
      if (window.VillaVita.mountGallery) window.VillaVita.mountGallery();
      if (window.VillaVita.mountInquiry) window.VillaVita.mountInquiry();
      if (window.VillaVita.mountMap) window.VillaVita.mountMap();
      document.dispatchEvent(new CustomEvent("villavita:ready"));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
