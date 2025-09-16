// API configuration
const API_KEY = 'cd1134ad39d734299aee25d74e7dddd5'; // Replace with your OpenWeatherMap API key
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// DOM elements
const searchInput = document.getElementById('input');
const searchBtn = document.getElementById('search-btn');
const cityName = document.querySelector('.city-name');
const weatherIcon = document.querySelector('.weather-icon');
const temperature = document.querySelector('.temperature');
const description = document.querySelector('.description');
const humidity = document.querySelector('.humidity');
const wind = document.querySelector('.wind');
const pressure = document.querySelector('.pressure');
const clouds = document.querySelector('.clouds');
const feelsLike = document.querySelector('.feels_like');
const tempMin = document.querySelector('.temp_min');
const tempMax = document.querySelector('.temp_max');
const visibility = document.querySelector('.visibility');
const seaLevel = document.querySelector('.sea_level');
const groundLevel = document.querySelector('.grnd_level');
const weatherContainer = document.querySelector('.weather-container');
const sunrise = document.querySelector('.sunrise');
const sunset = document.querySelector('.sunset');

// Initially hide weather container
weatherContainer.style.display = 'none';

// Event listeners
searchBtn.addEventListener('click', getWeather);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        getWeather();
    }
});

// Get weather data
async function getWeather() {
    const city = searchInput.value.trim();
    
    if (!city) {
        showError('Please enter a city name');
        return;
    }

    // Show loading state
    showLoading();

    try {
        const response = await fetch(`${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        const data = await response.json();

        if (response.ok) {
            updateWeatherUI(data);
            showWeather();
        } else {
            hideWeather();
            showError('City not found. Please try again.');
        }
    } catch (error) {
        console.error('Error fetching weather data:', error);
        hideWeather();
        showError('Error fetching weather data. Please try again.');
    } finally {
        hideLoading();
    }
}

// Show loading state
function showLoading() {
    weatherContainer.style.display = 'block';
    weatherContainer.style.opacity = '0.5';
    searchBtn.disabled = true;
    searchBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
}

// Hide loading state
function hideLoading() {
    searchBtn.disabled = false;
    searchBtn.innerHTML = '<i class="fas fa-search"></i>';
}

// Show weather container
function showWeather() {
    weatherContainer.style.display = 'block';
    weatherContainer.style.opacity = '1';
}

// Hide weather container
function hideWeather() {
    weatherContainer.style.display = 'none';
}

// Show error message
function showError(message) {
    alert(message);
}

// Format time from Unix timestamp
function formatTime(timestamp) {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Update UI with weather data
function updateWeatherUI(data) {
    // Update city name
    cityName.textContent = `${data.name}, ${data.sys.country}`;
    
    // Update weather icon
    const iconCode = data.weather[0].icon;
    weatherIcon.innerHTML = `<img src="https://openweathermap.org/img/wn/${iconCode}@2x.png" alt="Weather icon">`;
    
    // Update temperature and description
    temperature.textContent = `${Math.round(data.main.temp)}°C`;
    description.textContent = data.weather[0].description;
    
    // Update other weather details with formatted text
    humidity.textContent = `Humidity: ${data.main.humidity}%`;
    wind.textContent = `Wind Speed: ${data.wind.speed} m/s`;
    pressure.textContent = `Pressure: ${data.main.pressure} hPa`;
    clouds.textContent = `Clouds: ${data.clouds.all}%`;
    feelsLike.textContent = `Feels Like: ${Math.round(data.main.feels_like)}°C`;
    tempMin.textContent = `Min Temp: ${Math.round(data.main.temp_min)}°C`;
    tempMax.textContent = `Max Temp: ${Math.round(data.main.temp_max)}°C`;
    visibility.textContent = `Visibility: ${(data.visibility / 1000).toFixed(1)} km`;
    
    // Update sunrise and sunset times
    sunrise.textContent = `Sunrise: ${formatTime(data.sys.sunrise)}`;
    sunset.textContent = `Sunset: ${formatTime(data.sys.sunset)}`;
    
    // Update sea level and ground level if available
    updateOptionalData('sea_level', data.main.sea_level, 'hPa');
    updateOptionalData('grnd_level', data.main.grnd_level, 'hPa');
}

// Update optional weather data
function updateOptionalData(elementClass, value, unit) {
    const element = document.querySelector(`.${elementClass}`);
    const parentElement = element.parentElement;
    
    if (value) {
        element.textContent = `${elementClass.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}: ${value} ${unit}`;
        parentElement.style.display = 'flex';
    } else {
        parentElement.style.display = 'none';
    }
}
