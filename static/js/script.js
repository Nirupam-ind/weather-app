// static/js/script.js

const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherDisplayDiv = document.getElementById('weather-display');
const bodyElement = document.body; 

// weather conditions to image filenames
const weatherBackgrounds = {
    'Clear Sky': 'clear.png',
    'Clouds': 'cloudy.png',
    'Broken Clouds': 'broken_clouds.png',
    'Rain': 'rain.png',
    'Drizzle': 'rain.jpg', 
    'Thunderstorm': 'thunderstorm.png',
    'Snow': 'snow.png',
    'Mist': 'mist.png',
    'Smoke': 'mist.png',
    'Haze': 'fog.png',
    'Dust': 'mist.png',
    'Fog': 'fog.jpg',
    'Sand': 'sandstorm.png',
    'Sunny':'sunng.png',
    '' : 'default.png' // Default image
};

// Function to update the background based on weather condition
const updateBackground = (weatherMainCondition) => {
    const imageName = weatherBackgrounds[weatherMainCondition] || 'default.png';
    bodyElement.style.backgroundImage = `url('/static/img/${imageName}')`;
};

// Function to fetch weather and update the UI
const fetchWeather = async () => {
    const city = cityInput.value.trim();
    if (city === "") return;

    try {
        const response = await fetch(`/weather?city=${city}`);
        const data = await response.json();
        console.log(data);

        if (response.ok) {
            const iconCode = data.weather[0].icon;
            const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
            
            const temp = data.main.temp.toFixed(1);
            const description = data.weather[0].description;
            const mainCondition = data.weather[0].main; // Get the main weather condition (e.g., "Clouds", "Rain")
            const humidity = data.main.humidity;
            const windSpeed = data.wind.speed;
            const cityName = data.name;
            const country = data.sys.country;

            // Update the background first
            updateBackground(mainCondition);

            // New HTML structure to be injected
            weatherDisplayDiv.innerHTML = `
                <h1 class="city-name">${cityName}, ${country}</h1>
                <div class="weather-icon">
                    <img src="${iconUrl}" alt="${description}">
                </div>
                <div class="temp">${temp}</div>
                <div class="description">${description}</div>
                <div class="details">
                    <span>Humidity: ${humidity}%</span>
                    <span>Wind: ${windSpeed} m/s</span>
                </div>
            `;
        } else {
            // If there's an error, try to set a default background or previous background
            updateBackground(''); // Set default on error
            weatherDisplayDiv.innerHTML = `<h1 class="city-name">Error</h1><p class="placeholder">${data.error || 'City not found'}</p>`;
        }
    } catch (error) {
        updateBackground(''); // Set default on network error
        weatherDisplayDiv.innerHTML = `<h1 class="city-name">Error</h1><p class="placeholder">Could not fetch weather data.</p>`;
    }
};

// Initial background setting (e.g., to 'default.jpg' when the page loads)
document.addEventListener('DOMContentLoaded', () => {
    updateBackground(''); // Set initial background to default
});


// Event Listeners
searchBtn.addEventListener('click', fetchWeather);
cityInput.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
        fetchWeather();
    }
});