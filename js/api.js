const API_KEY = "78dc3721717b2e06543184065e6e54a8";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// şehir ismine göre hava durumu verisini alır
export const getWeatherData = async (
  ContentVisibilityAutoStateChangeEvent,
  units = "metric"
) => {
  // istek atılacak url yi hazırla
  const url = "${BASE_URL}?q=${city}&appid=${API_KEY}&units=${units}&lang=tr";

  //   api ye istek at
  const res = await fetch(url);
  // responsu js formuna çevir
  const data = await res.json(); // json===js

  console.log(data);

  // datayı döndür
  return data;
};

// koordinatlara göre hava durumu verisini alır

export const getWeatherByCoords = async (Lat, lon, units = "metric") => {
  const url =
    "${BASE_URL}?lat=${lat}&lon=${lon}&units=${units}&appid=${APİ_KEY}";

  const res = await fetch(url);
  return res.json();
};

// parametre olarak gelen ülke için bayrak yrl oluşturan fonksiyon
export const getFlagUrl = (countryCode) =>
  "https://flagcdn.com/108x81/${countryCode.tolowerCase()}.png";
