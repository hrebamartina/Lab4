(function () {
  let n = 0;
  document.querySelectorAll(".buy").forEach(function (b) {
    b.addEventListener("click", function () {
      document.getElementById("count").textContent = ++n;
    });
  });

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function updateClock() {
    const now = new Date();
    document.getElementById("clock-time").textContent =
      pad(now.getHours()) + ":" + pad(now.getMinutes()) + ":" + pad(now.getSeconds());
    document.getElementById("clock-date").textContent = now.toLocaleDateString("uk-UA", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  updateClock();
  setInterval(updateClock, 1000);

  const weatherMap = {
    0: "Ясно",
    1: "Переважно ясно",
    2: "Мінлива хмарність",
    3: "Хмарно",
    45: "Туман",
    48: "Паморозь",
    51: "Мряка",
    53: "Мряка",
    55: "Сильна мряка",
    61: "Невеликий дощ",
    63: "Дощ",
    65: "Сильний дощ",
    71: "Невеликий сніг",
    73: "Сніг",
    75: "Сильний сніг",
    80: "Злива",
    95: "Гроза",
  };

  fetch(
    "https://api.open-meteo.com/v1/forecast?latitude=49.8397&longitude=24.0297&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Europe/Kyiv"
  )
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      const current = data.current;
      document.getElementById("weather-temp").textContent =
        Math.round(current.temperature_2m) + " °C";
      document.getElementById("weather-desc").textContent =
        (weatherMap[current.weather_code] || "Поточні умови") +
        ", вологість " +
        current.relative_humidity_2m +
        "%, вітер " +
        Math.round(current.wind_speed_10m) +
        " км/год";
    })
    .catch(function () {
      document.getElementById("weather-temp").textContent = "Немає даних";
      document.getElementById("weather-desc").textContent =
        "Не вдалося завантажити прогноз для Львова";
    });

  fetch("https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?json")
    .then(function (response) {
      return response.json();
    })
    .then(function (rates) {
      const usd = rates.find(function (item) {
        return item.cc === "USD";
      });
      const eur = rates.find(function (item) {
        return item.cc === "EUR";
      });
      document.getElementById("currency-usd").textContent =
        "USD: " + Number(usd.rate).toFixed(2) + " грн";
      document.getElementById("currency-eur").textContent =
        "EUR: " + Number(eur.rate).toFixed(2) + " грн, курс на " + usd.exchangedate;
    })
    .catch(function () {
      document.getElementById("currency-usd").textContent = "Немає даних";
      document.getElementById("currency-eur").textContent =
        "Не вдалося завантажити курс НБУ";
    });
})();

jQuery(function ($) {
  $.datepicker.regional.uk = {
    closeText: "Закрити",
    prevText: "Попередній",
    nextText: "Наступний",
    currentText: "Сьогодні",
    monthNames: [
      "Січень",
      "Лютий",
      "Березень",
      "Квітень",
      "Травень",
      "Червень",
      "Липень",
      "Серпень",
      "Вересень",
      "Жовтень",
      "Листопад",
      "Грудень",
    ],
    monthNamesShort: [
      "Січ",
      "Лют",
      "Бер",
      "Кві",
      "Тра",
      "Чер",
      "Лип",
      "Сер",
      "Вер",
      "Жов",
      "Лис",
      "Гру",
    ],
    dayNames: [
      "неділя",
      "понеділок",
      "вівторок",
      "середа",
      "четвер",
      "п’ятниця",
      "субота",
    ],
    dayNamesShort: ["нед", "пнд", "вів", "срд", "чтв", "птн", "сбт"],
    dayNamesMin: ["Нд", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"],
    weekHeader: "Тиж",
    dateFormat: "dd.mm.yy",
    firstDay: 1,
    isRTL: false,
    showMonthAfterYear: false,
    yearSuffix: "",
  };
  $.datepicker.setDefaults($.datepicker.regional.uk);

  $("#tabs").tabs();
  $("#accordion").accordion({
    collapsible: true,
    heightStyle: "content",
  });
  $("#datepicker").datepicker({
    minDate: 0,
    onSelect: function (dateText) {
      $("#delivery-hint").text("Обрана дата доставки: " + dateText);
    },
  });

  $("#gallery-photos").unitegallery({
    gallery_theme: "tiles",
    tiles_type: "justified",
    tile_enable_border: true,
    tile_border_color: "#F9ECE5",
    tile_outline_color: "#19A2B3",
    lightbox_textpanel_title_color: "#D7C84A",
    lightbox_textpanel_desc_color: "#ffffff",
  });

  $("#gallery-slider").unitegallery({
    gallery_theme: "slider",
    gallery_width: "100%",
    gallery_height: 420,
    gallery_autoplay: true,
    slider_scale_mode: "fit",
    slider_enable_text_panel: true,
    slider_textpanel_title_color: "#D7C84A",
    slider_textpanel_desc_color: "#ffffff",
  });

  $("#gallery-video").unitegallery({
    gallery_theme: "video",
    gallery_width: "100%",
    gallery_height: 420,
    theme_skin: "right-thumb",
    theme_autoplay: false,
  });

  const editedVideo = document.getElementById("edited-video");
  const siteAudio = document.getElementById("site-audio");
  if (editedVideo && siteAudio) {
    editedVideo.addEventListener("play", function () {
      siteAudio.currentTime = 0;
      siteAudio.play().catch(function () {});
    });
    editedVideo.addEventListener("pause", function () {
      siteAudio.pause();
    });
    editedVideo.addEventListener("ended", function () {
      siteAudio.pause();
    });
  }
});
