window.VillaVita = window.VillaVita || {};

(function () {
  const items = [
    { src: "assets/images/courtyard.jpg", alt: "Courtyard pool and covered gazebo at Villa Vita Grata", category: "exterior", title: "Courtyard pool" },
    { src: "assets/images/entrance.jpg", alt: "Brick entrance hall leading to the courtyard pool", category: "exterior", title: "Entrance hall" },
    { src: "assets/images/gate.jpg", alt: "Villa Vita Grata gate with Grateful Life sign", category: "exterior", title: "Grateful Life gate" },
    { src: "assets/images/doors.jpg", alt: "Etched glass entrance doors and mosaic floor medallion", category: "exterior", title: "Entrance doors" },
    { src: "assets/images/pool.jpg", alt: "Daytime courtyard swimming pool beside brick rooms", category: "amenities", title: "Courtyard pool by day" },
    { src: "assets/images/pool-night.jpg", alt: "Courtyard pool lit green at night", category: "amenities", title: "Pool at night" },
    { src: "assets/images/pool-steps.jpg", alt: "Tiled pool steps in the courtyard", category: "amenities", title: "Pool steps" },
    { src: "assets/images/lounge.jpg", alt: "Covered gazebo lounge overlooking the pool", category: "amenities", title: "Gazebo lounge" },
    { src: "assets/images/dining.jpg", alt: "Long dining table set for guests beside the brick courtyard", category: "amenities", title: "Courtyard dining" },
    { src: "assets/images/bbq.jpg", alt: "Outdoor brick barbecue and garden patio", category: "amenities", title: "Garden barbecue" },
    { src: "assets/images/garden.jpg", alt: "Mosaic garden walkway and circular planter", category: "exterior", title: "Garden walk" },
    { src: "assets/images/corridor.jpg", alt: "Brick corridor with mosaic floor leading to the courtyard", category: "exterior", title: "Brick corridor" },
    { src: "assets/images/room-deluxe.jpg", alt: "Deluxe room with bed, sofa, television, and courtyard windows", category: "rooms", title: "Deluxe room" },
    { src: "assets/images/room-queen.jpg", alt: "Queen room with ceiling fan, painting, and wooden bench", category: "rooms", title: "Queen room" },
    { src: "assets/images/bathroom.jpg", alt: "Accessible bathroom with grab bars and hot shower", category: "rooms", title: "Accessible bathroom" },
    { src: "assets/images/mural-venice.jpg", alt: "Hand-painted Venice canal mural on the garden wall", category: "exterior", title: "Venice mural" },
    { src: "assets/images/mural-paris.jpg", alt: "Hand-painted Eiffel Tower mural on the garden wall", category: "exterior", title: "Paris mural" },
    { src: "assets/images/patio-night.jpg", alt: "Garden patio and circular planter at dusk", category: "exterior", title: "Garden at dusk" },
    { src: "assets/images/courtyard-night.jpg", alt: "Night view through the entrance toward the courtyard pool", category: "amenities", title: "Courtyard at night" },
  ];

  function resolved(item) {
    return {
      src: window.VillaVita.asset(item.src),
      alt: item.alt,
      category: item.category,
      title: item.title,
    };
  }

  function renderGrid(root) {
    root.innerHTML = items
      .map(resolved)
      .map(function (item, index) {
        return (
          '<button class="gallery-item card group cursor-pointer text-left" type="button" data-category="' +
          item.category +
          '" data-index="' +
          index +
          '">' +
          '<img class="h-56 w-full object-cover transition duration-300 group-hover:scale-105 sm:h-64" src="' +
          item.src +
          '" alt="' +
          item.alt +
          '">' +
          '<span class="block px-4 py-3 text-sm font-medium text-clay">' +
          item.title +
          "</span></button>"
        );
      })
      .join("");
  }

  function bindFilters() {
    const buttons = document.querySelectorAll("[data-gallery-filter]");
    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        const filter = button.getAttribute("data-gallery-filter");
        buttons.forEach(function (other) {
          const active = other === button;
          other.classList.toggle("chip-active", active);
          other.setAttribute("aria-pressed", active ? "true" : "false");
        });
        document.querySelectorAll(".gallery-item").forEach(function (card) {
          const show = filter === "all" || card.getAttribute("data-category") === filter;
          card.classList.toggle("hidden", !show);
        });
      });
    });
  }

  function bindLightbox() {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox) return;
    const image = document.getElementById("lightbox-image");
    const caption = document.getElementById("lightbox-caption");
    const photos = items.map(resolved);
    let current = 0;

    function show(index) {
      current = (index + photos.length) % photos.length;
      image.src = photos[current].src;
      image.alt = photos[current].alt;
      caption.textContent = photos[current].title;
      lightbox.classList.remove("hidden");
      lightbox.classList.add("flex");
      document.body.classList.add("overflow-hidden");
      document.getElementById("lightbox-close").focus();
    }

    function hide() {
      lightbox.classList.add("hidden");
      lightbox.classList.remove("flex");
      document.body.classList.remove("overflow-hidden");
    }

    document.querySelectorAll(".gallery-item").forEach(function (card) {
      card.addEventListener("click", function () {
        show(Number(card.getAttribute("data-index")));
      });
    });

    document.getElementById("lightbox-close").addEventListener("click", hide);
    document.getElementById("lightbox-prev").addEventListener("click", function () {
      show(current - 1);
    });
    document.getElementById("lightbox-next").addEventListener("click", function () {
      show(current + 1);
    });
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) hide();
    });
    document.addEventListener("keydown", function (event) {
      if (lightbox.classList.contains("hidden")) return;
      if (event.key === "Escape") hide();
      if (event.key === "ArrowLeft") show(current - 1);
      if (event.key === "ArrowRight") show(current + 1);
    });
  }

  window.VillaVita.mountGallery = function mountGallery() {
    const root = document.getElementById("gallery-grid");
    if (!root) return;
    renderGrid(root);
    bindFilters();
    bindLightbox();
  };
})();
