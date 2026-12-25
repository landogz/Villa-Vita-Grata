window.VillaVita = window.VillaVita || {};

window.VillaVita.mountMap = function mountMap() {
  const frame = document.getElementById("villa-map");
  if (!frame || !window.VillaVita.config) return;
  frame.src = window.VillaVita.config.mapEmbed;
  const link = document.getElementById("villa-map-link");
  if (link) link.href = window.VillaVita.config.mapLink;
};
