const apiKey = "b3fceb5c81ec769aa7a2043286df3176";



async function getWeather() {

    const city = document.getElementById("city").value;

    if(city === ""){
        alert("Please enter city name");
        return;
    }

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(url);

        const data = await response.json();

        console.log(data)

        if(data.cod !== 200){
            alert("City not found");
            return;
        }

        document.getElementById("cityName").innerText =
        data.name;

        document.getElementById("temp").innerText =
        `🌡 Temperature: ${data.main.temp}°C`;

        document.getElementById("condition").innerText =
        `☁ Condition: ${data.weather[0].main}`;

        document.getElementById("humidity").innerText =
        `💧 Humidity: ${data.main.humidity}%`;

        document.getElementById("wind").innerText =
        `🌬 Wind Speed: ${data.wind.speed} m/s`;

    }
    catch(error){
        alert("Something went wrong");
    }
}