(function () {
  const mapFrame = document.getElementById("google-map");
  const status = document.getElementById("map-status");
  if (!mapFrame || !status) return;

  const places = {
    poly: {
      query: "Lviv Polytechnic National University",
      zoom: 16,
      label: "Показано мітку: головний корпус Львівської політехніки.",
    },
    opera: {
      query: "Lviv National Opera",
      zoom: 16,
      label: "Показано мітку: Львівський національний академічний театр опери та балету.",
    },
    rynok: {
      query: "Rynok Square Lviv",
      zoom: 16,
      label: "Показано мітку: площа Ринок у Львові.",
    },
  };

  let currentPlace = "poly";
  let currentType = "m";

  function buildPlaceUrl() {
    const place = places[currentPlace];
    return (
      "https://maps.google.com/maps?q=" +
      encodeURIComponent(place.query) +
      "&z=" +
      place.zoom +
      "&t=" +
      currentType +
      "&output=embed"
    );
  }

  document.querySelectorAll("[data-map-type]").forEach(function (button) {
    button.addEventListener("click", function () {
      currentType = button.getAttribute("data-map-type");
      mapFrame.src = buildPlaceUrl();
      status.textContent =
        places[currentPlace].label + " Схема відображення: " + button.textContent + ".";
    });
  });

  document.querySelectorAll("[data-place]").forEach(function (button) {
    button.addEventListener("click", function () {
      currentPlace = button.getAttribute("data-place");
      mapFrame.src = buildPlaceUrl();
      status.textContent = places[currentPlace].label;
    });
  });

  document.getElementById("show-route").addEventListener("click", function () {
    mapFrame.src =
      "https://maps.google.com/maps?saddr=" +
      encodeURIComponent("Lviv Polytechnic National University") +
      "&daddr=" +
      encodeURIComponent("Lviv National Opera") +
      "&t=" +
      currentType +
      "&output=embed";
    status.textContent =
      "Прокладено пішохідний маршрут від Львівської політехніки до Оперного театру.";
  });
})();
