import { getWeatherData, getWeatherByCoords, getFlagUrl } from "./api.js";
import {
  uiElement,
  updateThemeIcon,
  renderCityList,
  renderError,
  clearError,
  setLoader,
  renderWeatherData,
  renderRecentChips,
  updateUnitToggle,
} from "./ui.js";

// projede tutulan veriler
const STATE = {
  theme: localStorage.getItem("theme") || "dark",
  recent: JSON.parse(localStorage.getItem("recent") || "[]"),
  units: localStorage.getItem("units") || "metric",
};

// proje yülkendiği anda yapılacaklar
// body elementine eriş
const body = document.body;
// body e tema değerni atribute olaral ekle
body.setAttribute("data-theme", STATE.theme);
// sayfa ilk yüklendiğinde doğru ikonun ekrana gelmesini sağla
updateThemeIcon(STATE.theme);

// fonksiyonlar
// mevcut değeri local stroge kaydet
const persist = () => {
  localStorage.setItem("theme", STATE.theme);
  localStorage.setItem("recent", JSON.stringify(STATE.recent));
  localStorage.setItem("units", STATE.units);
};

// son aratılara ekleme yapan fonksiyon
const pushRecent = (city) => {
  // son aratılanı diziye ekle
  // dizide aynı şehirler isminden max 1 tssne olmalı
  // en son aratılan 6 sehri sınırla
  const updated = [
    city,
    ...STATE.recent.filter((c) => c.toLowerCase() !== city.toLowerCase()),
  ].slice(0, 6);
  // state nesnesini güncelle
  STATE.recent = updated;
  // son aratılanları ekrana bas
  renderRecentChips(STATE.recent, (city) => {
    uiElement.searchInput.value = city;
    handleSearch(city);
  });
  // so n güncellemeleri local stroge kaydet
  persist();
};

// form gönderilince çalışan fonlsiyon
const handleSearch = async (city) => {
  // şehir ismini al
  const name = city.trim();

  // şehir ismi girilmediyse ekrna hatayı bas
  if (!name) {
    renderError("Şehir ismi zorunludur");
    return;
  }

  // önceden hata varsa temizle
  clearError();

  // ekrana loader bas
  setLoader(true);

  try {
    // apiden hava durumu verilerini al
    const data = await getWeatherData(city, STATE.units);

    // şehir bulunamazsa ekrana hatayı bas
    if (data.cod === "404") {
      return renderError("Şehir bulunamadı");
    }

    // bayrak için url oluştur
    const flagUrl = getFlagUrl(data.sys.country);

    // son  aratılanları güncelle
    pushRecent(name);

    // ekrana hava durumu verilerini bas
    renderWeatherData(data, flagUrl, STATE.units);
  } catch (error) {
    // api den hata geldiyse ekrana bas
    renderError(error.message || "Şehir bulunamadı");
  } finally {
    // api den cevap gelince loaderı ekrandan kaldır
    setLoader(false);
  }
};

// kullanıcının konumuna göre ara
const handleGeoSearch = () => {
  window.navigator.geolocation.getCurrentPosition(
    // kullanıcı izin verirse
    async (position) => {
      // kullanıcının enlem ve boylam derecelerine eriş
      const { latitude, longitude } = position.coords;

      // ekrana loader bas
      setLoader(true);

      // apiden hava durumu için istek at
      const data = await getWeatherByCoords(latitude, longitude, STATE.units);

      // loaderi gizle

      setLoader(false);

      // bayrak url oluştur
      const flagUrl = getFlagUrl(data.sys.country);

      // ekrana hava durumu verisi bas
      renderWeatherData(data, flagUrl, STATE.units);

      // son aratılanları güncelle
      pushRecent(data.name);
    },
    // kullanıcı izin vermezse
    () => {
      renderError("Konum bilgisi alınamadı");
    }
  );
};

// events
// sayfa içriği yüklendiğinde
document.addEventListener("DOMContentLoaded", () => {
  // kullanıcı konumuna göre arat
  handleGeoSearch();
  // şehir listesini yükle
  renderCityList();
  // son aratılanları ekrana bas
  renderRecentChips(STATE.recent, (city) => {
    uiElement.searchInput.value = city;
    handleSearch(city);
  });

  // son seçilen birime ective clası ver
  updateUnitToggle(STATE.units);
});

// form göderildğinde
uiElement.searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = uiElement.searchInput.value;

  handleSearch(city);
});

// tema butonuna tıklanma olayını izle
uiElement.themeBtn.addEventListener("click", () => {
  STATE.theme === "light" ? "dark" : "light";

  // tema değerini body e ...
  body.setAttribute("data-theme", STATE.theme);

  // son temayı local stroge kaydet
  persist();

  // iconu güncelle
  updateThemeIcon(STATE.theme);
});

// konum butonuna tıklanma olayını izle
uiElement.locateBtn.addEventListener("click", handleGeoSearch);

// birim alanındakibutonlarA TIKLANMA
uiElement.unitToggle.querySelectorAll("button").forEach((btn) => {
  btn.addEventListener("click", async () => {
    // hangi birim seçildi
    const nextUnits = btn.value;
    // aynı birim seçildiyse fonk durdur
    if (STATE.units === nextUnits) return;

    // secili birimi tuttuğumuxn değişken
    STATE.units = nextUnits;
    // local stroge son güncelleme
    persist();
    // arayüzü güncelle
    updateUnitToggle(nextUnits);

    // son yapılan aratmayı
    handleSearch(STATE.recent[0]);
  });
});
