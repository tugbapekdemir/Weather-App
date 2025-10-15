import { cities } from "./constants";

// arayüz elementleri
const uiElement = {
  themeBtn: document.querySelector(".theme-btn"),
  locateBtn: document.querySelector("#locate-btn"),
  dataList: document.querySelector("#city-list"),
  searchForm: document.querySelector("#search-form"),
  searchInput: document.querySelector("#city-input"),
  errorContainer: document.querySelector("#error-message"),
  loader: document.querySelector("#loader"),
  weatherContainer: document.querySelector(".weather-container"),
  recentChips: document.querySelector("recent-chips"),
  unitToggle: document.querySelector(".unit-toggle"),
};

// tema ikonunu güncelleyecek fonksiyon
const updateThemeIcon = (theme) => {
  const icon = uiElement.themeBtn.querySelector("i");
  icon.className = theme === "light" ? "bi bi-moon-fill" : "bi bi-sun-fill";
};

// datalist içerisinde şehirleri basıcak fonksiyon
const renderCityList = () => {
  cities.ForEach((city) => {
    const opt = document.createElement("option");
    opt.value = city;
    uiElement.dataList.appendChild(opt);
  });
};

// hata mesajını ekrana bas
const renderError = (message) => {
  uiElement.errorContainer.textContent = message;
  uiElement.errorContainer.classList.add("show");
};

// hata mesajını kaldır
const clearError = () => {
  uiElement.errorContainer.textContent = "";
  uiElement.errorContainer.classList.remove("show");
};

// loaderi gizle /göster
const setLoader = (visible) => {
  uiElement.loader.classList.toggle("show", visible);
};

// unix zaman formatında gelen veriyi formatlayan fonksiyon
const formatTime = (unixTime, units) => {
  const d = new Date(unixTime * 1000);

  // zamanın içerisinde saat ve dakikayı al
  return d.toLocaleTimeString(units === "imperial" ? "en" : "tr", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

// ekrana hava durumu verilerini bas
const renderWeatherData = (data, flagUrl, units = "metric") => {
  // hata varsa temizle
  clearError();

  // unit parametresine göre ekrana basilacak deegeri belirle
  const tempUnit = units === "imperial" ? "°F" : "°C";
  // UNİT PARAMETRESİNE GÖRE HIZ BİRİMİNİ BELİRLE
  const speendUnit = units === "imperial" ? "mph" : "m/s";

  // içeriği ekrana bas
  uiElement.weatherContainer.innerHTML = `
      <article class="weather-card">
            <!-- header -->
            <div class="weather-header">
              <div class="location-info">
                <h2>${data.name}, ${data.sys.country}</h2>
                <div> <img src="${flagUrl}" alt="bayrak" /> </div>
              </div>
              <p id="date">${new Date().toLocaleDateString("tr", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}</p>
            </div>

          <!-- havadurumu verisi -->
            <div class="weather-info">
              <div class="temperature">
                <h3>${data.main.temp} ${tempUnit}</h3>
                <p>Hissedilen <span>${
                  data.main.feels_like
                } ${tempUnit}</span></p>
              </div>

              <div class="weather-icon">
                <img src="https://openweathermap.org/img/wn/${
                  data.weather[0].icon
                }@4x.png" />
                <p>${data.weather[0].description}</p>
              </div>
            </div>

            <!-- detaylar -->
            <div class="weather-details">
              <!-- detay -->
              <div class="details">
                <i class="bi bi-arrow-down"></i>
                <div>
                  <p>Min</p>
                  <b>${data.main.temp_min} ${tempUnit}</b>
                </div>
              </div>
              <!-- detay -->
              <div class="details">
                <i class="bi bi-arrow-up"></i>
                <div>
                  <p>Max</p>
                  <b>${data.main.temp_max} ${tempUnit}</b>
                </div>
              </div>
              <!-- detay -->
              <div class="details">
                <i class="bi bi-wind"></i>
                <div>
                  <p>Rüzgar Hızı</p>
                  <b>${data.wind.speed} ${speedUnit}</b>
                </div>
              </div>
              <!-- detay -->
              <div class="details">
                <i class="bi bi-wind"></i>
                <div>
                  <p>Rüzgar Derecesi</p>
                  <b>${data.wind.deg}°</b>
                </div>
              </div>
              <!-- detay -->
              <div class="details">
                <i class="bi bi-droplet"></i>
                <div>
                  <p>Nem</p>
                  <b>${data.main.humidity} %</b>
                </div>
              </div>
              <!-- detay -->
              <div class="details">
                <i class="bi bi-speedometer2"></i>
                <div>
                  <p>Basınç</p>
                  <b>${data.main.pressure} hPa</b>
                </div>
              </div>
              <!-- detay -->
              <div class="details">
                <i class="bi bi-eye"></i>
                <div>
                  <p>Görüş</p>
                  <b>${data.visibility / 1000} ${speedUnit}</b>
                </div>
              </div>
              <!-- detay -->
              <div class="details">
                <i class="bi bi-cloud"></i>
                <div>
                  <p>Bulut</p>
                  <b>${data.clouds.all} %</b>
                </div>
              </div>
              <!-- detay -->
              <div class="details">
                <i class="bi bi-sun"></i>
                <div>
                  <p>Gün Doğumu</p>
                  <b>${formatTime(data.sys.sunrise, units)}</b>
                </div>
              </div>
              <!-- detay -->
              <div class="details">
                <i class="bi bi-moon"></i>
                <div>
                  <p>Gün Batımı</p>
                  <b>${formatTime(data.sys.sunset, units)}</b>
                </div>
              </div>
            </div>
          </article>
  `;
};

// son aratılanları ekrana bas

const renderRecentChips = (recentChips, onselect) => {
  uiElement.recentChips.innerHTML = "";

  recentCities.ForEach((city) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip";
    btn.textContent = city;
    btn.addEventListener("click", () => onselect(city));
    uiElement.recentChips.appendChild(btn);
  });
};

// seçili birimi güncelle

const updateUnitToggle = (units) => {
  uiElement.unitToggle.querySelectorAll("button").forEach((btn) => {
    // butonun degeri secilen degere eşit mi

    const isActive = btn.value === units;
    btn.classList.toggle("active", isActive);
  });
};

// değişken fonksiyonları diğer dosyalarda kullanmak için export ediyoruz
export {
  uiElement,
  updateThemeIcon,
  renderCityList,
  renderError,
  clearError,
  setLoader,
  renderWeatherData,
  renderRecentChips,
  updateUnitToggle,
};
