window.VillaVita = window.VillaVita || {};

window.VillaVita.fallbackConfig = {
  name: "Villa Vita Grata",
  tagline: "Unwind, relax and have fun",
  phoneDisplay: "0969 644 7214",
  phoneHref: "tel:+639696447214",
  phoneAltDisplay: "0910 998 1079",
  phoneAltHref: "tel:+639109981079",
  email: "villavitagrata@gmail.com",
  inquiryEmail: "villavitagrata@gmail.com",
  facebook: "https://www.facebook.com/193923193814610",
  booking: "https://www.agoda.com/villa-vita-grata/hotel/botolan-ph.html",
  address: "Purok 7, Tampo, Botolan, 2202 Zambales",
  plusCode: "72RG+38 Botolan, Zambales",
  checkIn: "2:00 PM",
  checkInUntil: "10:00 PM",
  checkOut: "11:00 AM",
  rating: "4.9",
  reviewCount: "15",
  fromRate: "Inquire for current rates",
  mapEmbed: "https://maps.google.com/maps?q=15.290266,120.025806&z=16&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Villa+Vita+Grata+Botolan+Zambales",
};

window.VillaVita.loadSiteData = function loadSiteData() {
  return axios
    .get(window.VillaVita.asset("assets/data/site.json"), {
      headers: { Accept: "application/json" },
    })
    .then(function (response) {
      window.VillaVita.config = response.data;
      return response.data;
    })
    .catch(function () {
      window.VillaVita.config = window.VillaVita.fallbackConfig;
      return window.VillaVita.config;
    });
};
