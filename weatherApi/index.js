const weatherCard = document.getElementById("weatherCard");
const currentlocationBtn = document.getElementById("currentLocation");
const searchBtn = document.getElementById("searchBtn");
let inputValue = document.getElementById("search");
let loadingStatus = document.getElementById("status");
let errorStatus=document.getElementById("errorStatus");
const bgMap = {
    "01d": "sunny.png",
    "01n": "clear_night.png",

    "02d": "partly_clouds.png",
    "02n": "cloudy_night.png",

    "03d": "cloudy.png",
    "03n": "cloudy_night.png",

    "04d": "overcast.png",
    "04n": "overcast.png",

    "09d": "rain.png",
    "09n": "rainy_night.png",

    "10d": "light_rain.png",
    "10n": "rainy_night.png",

    "11d": "thunderstorm.png",
    "11n": "thunderstorm.png",

    "13d": "snow.png",
    "13n": "snow.png",

    "50d": "mist.png",
    "50n": "mist.png"
};

const weatherIconMap = {
    "01d": {
        icon: "fa-sun",
        color: "#f7b733"
    },
    "01n": {
        icon: "fa-moon",
        color: "#4c5c96"
    },

    "02d": {
        icon: "fa-cloud-sun",
        color: "#f9d976"
    },
    "02n": {
        icon: "fa-cloud-moon",
        color: "#8fa0c9"
    },

    "03d": {
        icon: "fa-cloud",
        color: "#a0aec0"
    },
    "03n": {
        icon: "fa-cloud",
        color: "#a0aec0"
    },

    "04d": {
        icon: "fa-cloud",
        color: "#718096"
    },
    "04n": {
        icon: "fa-cloud",
        color: "#718096"
    },

    "09d": {
        icon: "fa-cloud-showers-heavy",
        color: "#5dade2"
    },
    "09n": {
        icon: "fa-cloud-showers-heavy",
        color: "#5dade2"
    },

    "10d": {
        icon: "fa-cloud-sun-rain",
        color: "#4ea8de"
    },
    "10n": {
        icon: "fa-cloud-moon-rain",
        color: "#3c6e91"
    },

    "11d": {
        icon: "fa-bolt",
        color: "#f1c40f"
    },
    "11n": {
        icon: "fa-bolt",
        color: "#f1c40f"
    },

    "13d": {
        icon: "fa-snowflake",
        color: "#b3e5fc"
    },
    "13n": {
        icon: "fa-snowflake",
        color: "#b3e5fc"
    },

    "50d": {
        icon: "fa-smog",
        color: "#95a5a6"
    },
    "50n": {
        icon: "fa-smog",
        color: "#95a5a6"
    }
};


function formatDayDate(d = new Date()) {
    const dayp = d.toLocaleDateString(undefined, {
        weekday: "long"
    });
    const datep = d.toLocaleDateString(undefined, {
        day: "numeric",
        month: "long",
        year: "numeric"
    }).toUpperCase();
    return {
        dayp,
        datep
    };
}

function sectionOne({
    name,
    state,
    country,
    temp,
    description,
    icon
}) {

    const sectionOneContainer = document.createElement("div");
    let image=bgMap[icon];
    sectionOneContainer.style.backgroundImage = `url("${image}")`;
    sectionOneContainer.classList.add("sectionOneBg");
    const sectionOnePartOne = document.createElement("div");
    sectionOnePartOne.classList.add("section-one-part-one");
    sectionOneContainer.appendChild(sectionOnePartOne);
    const day = document.createElement("p");
    day.classList.add("day");
    sectionOnePartOne.appendChild(day);
    const date = document.createElement("p");
    date.classList.add("date");
    sectionOnePartOne.appendChild(date);

    const {
        dayp,
        datep
    } = formatDayDate();
    day.textContent = dayp;
    date.textContent = datep;
    const location = document.createElement("p");
    sectionOnePartOne.appendChild(location);

    const locationIcon = document.createElement("i");
    locationIcon.classList.add("fa-solid", "fa-location-dot");
    location.appendChild(locationIcon);
    location.classList.add("location");
    location.append(` ${name}, ${state}, ${country}`);






    const sectionOnePartTwo = document.createElement("div");
    sectionOnePartTwo.classList.add("section-one-part-two");
    sectionOneContainer.appendChild(sectionOnePartTwo);
    const weatherLogo = document.createElement("p");
    weatherLogo.classList.add("day");

    sectionOnePartTwo.appendChild(weatherLogo);
    const iconData = weatherIconMap[icon];
    const logo = document.createElement("i");
    logo.classList.add("fa-solid", iconData.icon);
    logo.style.color = iconData.color;
    weatherLogo.appendChild(logo);


    const temperature = document.createElement("p");
    temperature.classList.add("temp");
    temperature.textContent = temp + "° C";
    sectionOnePartTwo.appendChild(temperature);
    const descrip = document.createElement("p");
    descrip.classList.add("description");
    descrip.textContent = description;
    sectionOnePartTwo.appendChild(descrip);

    return sectionOneContainer;

}

function sectionTwo({
    precipitation,
    humidity,
    wind,
    daily,
    feelsLike
}) {
    const sectionTwoContainer = document.createElement("div");
    sectionTwoContainer.classList.add("sectionTwo");
    
    const sectionTwoPartOne = document.createElement("div");
    sectionTwoPartOne.classList.add("section-two-part-one");
    sectionTwoContainer.appendChild(sectionTwoPartOne);

    let featuresValues = [{
            feature: "Precipitation",
            value: (precipitation ?? 0) + " mm",
            color: "#4A90E2"
        },
        {
            feature: "Humidity",
            value: (humidity ?? 0) + " %",
            color: "#7FD1B9"
        },
        {
            feature: "Wind",
            value: wind ? `${Math.round(wind.speed)} km/h ${wind.dir}` : "—",
            color: "#7FD1B9"
        },
        {
            feature: "Feels Like",
            value: feelsLike !== null ? `${ Math.round(feelsLike) + "°C"}` : "—",
            color: "#fff"
        }
    ];
    featuresValues.forEach(item => {
        const detailcard = document.createElement("div");
        detailcard.classList.add("detail-card");

        sectionTwoPartOne.appendChild(detailcard);
        const feature = document.createElement("h5");
        feature.classList.add("feature");
        feature.textContent = item.feature;
        detailcard.appendChild(feature);
        const value = document.createElement("p");
        value.classList.add("value");
        value.textContent = item.value;
        detailcard.appendChild(value);

    });

    const sectionTwoPartTwo = document.createElement("div");
    sectionTwoPartTwo.classList.add("section-two-part-two");
    sectionTwoContainer.appendChild(sectionTwoPartTwo);
    daily.forEach((d, id) => {
        const weatherReportCard = document.createElement("div");
        weatherReportCard.classList.add("weather-report");
        if (id === 0) weatherReportCard.id = "today";
        sectionTwoPartTwo.appendChild(weatherReportCard);
        const weatherSymbol = document.createElement("p");
        weatherSymbol.classList.add("symbol");

        weatherReportCard.appendChild(weatherSymbol);
        const iconData = weatherIconMap[d.icon];
        const symbol = document.createElement("i");
        symbol.classList.add("fa-solid", iconData.icon);
        symbol.style.color = iconData.color;
        weatherSymbol.appendChild(symbol);

        const deg = document.createElement("p");
        deg.classList.add("temp");

        deg.innerHTML = `
            <span>${Math.round(d.max)}<sup>°</sup></span>
            /
            <span>${Math.round(d.min)}<sup>°</sup></span>
            C
            `;
        weatherReportCard.appendChild(deg);
        if (id === 0) deg.classList.add("t");
        const day = document.createElement("p");
        day.classList.add("description");
        day.textContent = d.day;
        weatherReportCard.appendChild(day)
        if (id === 0) day.classList.add("t");
    });


    return sectionTwoContainer;


}

function clearNode(node) {
    while (node.firstChild) {
        node.removeChild(node.firstChild);
    }
}

function windDirection(deg) {
    const dirs = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
    return dirs[Math.round(deg / 22.5) % 16];
}
let API_KEY = "237fef221e4d0be6a7f254941e59fe0d";

function currentLocation() {
    return new Promise((resolve, reject) => {
        if (!("geolocation" in navigator)) return fallback();
        navigator.geolocation.getCurrentPosition(
            pos => resolve({
                lat: pos.coords.latitude,
                lon: pos.coords.longitude,
                source: "gps"
            }),
            () => fallback(), {
                enableHighAccuracy: true,
                timeout: 8000,
                maximumAge: 60000
            }
        );
        async function fallback() {
            try {
                const r = await fetch("https://ipapi.co/json/");
                const d = await r.json();
                resolve({
                    lat: d.latitude,
                    lon: d.longitude,
                    source: "ip"
                });
            } catch (e) {
                reject(e);
            }
        }
    });
}

async function weatherApi(lat, lon) {
    let weatherapi = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
    return weatherapi.json();
}
async function forecastWeather(lat, lon) {
    const r = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
    const data = await r.json();
    let byDate = {};
    data.list.forEach(item => {
        const d = new Date(item.dt * 1000);
        const key = d.toISOString().slice(0, 10)
        if (!byDate[key]) {
            byDate[key] = {
                date: d,
                temps: [],
                icon: item.weather[0].icon,
                desc: item.weather[0].main
            };
        }
        byDate[key].temps.push(item.main.temp);

    });
    const byDateArray = Object.values(byDate)
        .sort((a, b) => a.date - b.date)
        .slice(0, 4)
        .map(e => ({
            day: e.date.toLocaleDateString(undefined, {
                weekday: "short"
            }),
            fullDate: `${e.date.getDate()} ${e.date.toLocaleString(undefined, { month: "long" }).toUpperCase()} ${e.date.getFullYear()}`,
            min: Math.min(...e.temps),
            max: Math.max(...e.temps),
            icon: e.icon,
            desc: e.desc
        }));

    return byDateArray;
}
async function geocodeByName(city) {
    const r = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${API_KEY}`);
    const d = await r.json();
    if (!d.length) throw new Error("Location not Found!");
    return {
        lat: d[0].lat,
        lon: d[0].lon,
        name: d[0].name,
        state: d[0].state,
        country: d[0].country
    };
}
async function reversegeoCode(lat, lon) {
    const r = await fetch(`https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${API_KEY}`);
    const d = await r.json();
    return d[0] ? {
        name: d[0].name,
        state: d[0].state,
        country: d[0].country
    } : {};
}
async function showingBycoods(lat, lon, extra = {}) {
    loadingStatus.textContent="loading weather...";
    clearNode(weatherCard);
    const [now, daily, rev] = await Promise.all([
        weatherApi(lat, lon),
        forecastWeather(lat, lon),
        !extra.name ? reversegeoCode(lat, lon) : Promise.resolve(extra)
    ]);
    let place = {
        ...rev,
        ...extra
    };
    const card1 = sectionOne({
        name: place.name,
        state: place.state,
        country: place.country,
        temp: now.main?.temp,
        description: now.weather?. [0]?.description,
        icon: now.weather?. [0]?.icon
    });

    const precip = (now.rain && now.rain["1h"]) || (now.snow && now.snow["1h"]) || 0;
    const wind = now.wind ? {
        speed: (now.wind.speed * 3.6),
        dir: windDirection(now.wind.deg || 0)
    } : null;
    const feelsLike = now.main?.feels_like ?? null;
    const card2 = sectionTwo({
        precipitation: precip,
        humidity: now.main?.humidity,
        wind,
        daily,
        feelsLike
    });
    hideLoading();
    weatherCard.appendChild(card1);
    weatherCard.appendChild(card2);
}

async function start() {
  errorStatus.textContent="";
  showLoading();
    try {
        const loc = await currentLocation();
        await showingBycoods(loc.lat, loc.lon);
    } catch (e) {
      hideLoading();
        statusLine.textContent = "Could not get location. Search a city.";
    }
}
searchBtn.addEventListener("click", async (ev) => {
    errorStatus.textContent="";
    ev.preventDefault();
    const q = inputValue.value.trim();
    if (!q) return;

    clearNode(weatherCard);
    showLoading();
    loadingStatus.textContent="Searching...";
    inputValue.value="";
    try {
        const g = await geocodeByName(q);

        await showingBycoods(g.lat, g.lon, {
            name: g.name,
            state: g.state,
            country: g.country
        });
    } catch (e) {
        hideLoading();
        errorStatus.textContent=`${q} Location not found.`;
    }

});
function showLoading() {
  document.getElementById("loadingOverlay").style.display = "flex";
}

function hideLoading() {
  document.getElementById("loadingOverlay").style.display = "none";
}
currentlocationBtn.addEventListener("click", start);
window.addEventListener("DOMContentLoaded", start);