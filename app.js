const apiKey = '278c7e926450f6808631d9264fbc6e41'; // Replace with your OpenWeatherMap API key
// Replace with your actual OpenWeatherMap API Key


const searchButton = document.querySelector('button');
const cityInput = document.getElementById('city');

// Event listener for search button


// Fetch weather data from API
async function fetchWeatherData(city) {
    try {
        // Fetch Current Weather
        const currentWeatherResponse = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
        

        const currentWeatherData = await currentWeatherResponse.json();
        updateCurrentWeather(currentWeatherData);

        // Fetch Forecast Weather
        const forecastResponse = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`);
      

        const forecastData = await forecastResponse.json();
        updateForecast(forecastData);

    } catch (error) {
        alert(error.message);
    }
}

// Update the current weather section
function updateCurrentWeather(data) {
    document.getElementById('cityName').textContent = data.name;
    document.getElementById('temperature').textContent = `${data.main.temp}°C`;
    document.getElementById('description').textContent = `Description: ${data.weather[0].description}`;

    const iconCode = data.weather[0].icon;
    document.querySelector('.current-weather .icon').innerHTML = `<img src="http://openweathermap.org/img/wn/${iconCode}@2x.png" alt="Weather Icon">`;
}

// Update the 4-day forecast section
function updateForecast(forecastData) {
    const forecastElements = document.querySelectorAll('.forecast .day');
    let forecastIndex = 0;

    // OpenWeatherMap gives 3-hour intervals, we select one per day (~ noon)
    for (let i = 7; i < forecastData.list.length && forecastIndex < 4; i += 8) {
        const dayData = forecastData.list[i];
        const date = new Date(dayData.dt_txt);
        const weekday = date.toLocaleDateString('en-US', { weekday: 'long' });
        const temp = `${dayData.main.temp}°C`;
        const iconCode = dayData.weather[0].icon;

        const dayElement = forecastElements[forecastIndex];
        dayElement.querySelector('.weekday').textContent = weekday;
        dayElement.querySelector('.icon').innerHTML = `<img src="http://openweathermap.org/img/wn/${iconCode}@2x.png" alt="Weather Icon">`;
        dayElement.querySelector('.temp').textContent = temp;

        forecastIndex++;
    }
}
