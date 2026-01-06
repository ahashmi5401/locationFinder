let countryScreen = document.getElementById('country');
let cityScreen = document.getElementById('city');
let btn = document.getElementById('btn');
let flagImageDiv = document.getElementById('flagImage');

let countryImg = async (country) => {
    try {   
        const response = await fetch(`https://restcountries.com/v3.1/name/${country}`);
        const data = await response.json();
        console.log(data);

        const flagImgUrl = data[0].flags.png;
        console.log(flagImgUrl);
        flagImageDiv.innerHTML = `<img src="${flagImgUrl}" alt="${country} Flag" class="w-[100%] h-[100%] object-cover rounded-md shadow-md">`;

    } catch (err) {
        console.error("Error fetching country image:", err);
    }
}

let nameCountryCity = async (lat, lon) => {
    try {
        const response = await fetch(`https://geocode.xyz/${lat},${lon}?geoit=json&auth=388490184358872871741x3886`);
        const data = await response.json();
        console.log(data);

        const country = data.country ;
        const city = data.city ;

        countryImg(country);
        countryScreen.innerText = country;
        cityScreen.innerText = city;
    } catch (err) {
        console.error("Error fetching location info:", err);
    }
};


let getLocation = () => {
    navigator.geolocation.getCurrentPosition(
        function (position) {
            console.log(position);
            
            let lat = position.coords.latitude;
            let lon = position.coords.longitude;
            console.log('Latitude: ' + lat + ', Longitude: ' + lon);
            nameCountryCity(lat, lon);
        },
        function (error) {
            alert('Error occurred. Error code: ' + error.code);
        }
    );
};
getLocation();


btn.addEventListener('click', () => getLocation());