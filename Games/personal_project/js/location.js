import { getPosition } from "./functions";
var map = L.map('map').setView([52.15550, 5.38892],15);
var OpenTopoMap = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
    maxZoom: 17,
    attribution: 'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, <a href="http://viewfinderpanoramas.org">SRTM</a> | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC-BY-SA</a>)'
});
OpenTopoMap.addTo(map);

var baseMaps = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,

});
baseMaps.addTo(map);
window.onload = async function() {
    geoFindMe();
    getPosition();
    
    
    
    // Check of locatie navigator werkt (dat je locatie opgevraagd mag worden)
}
var baseLayers = {
    "OpenTopoMap": OpenTopoMap,
    "OpenStreetMap": baseMaps

};
L.control.layers(baseLayers).addTo(map);

function geoFindMe() {
  const status = document.querySelector("#status");
  const mapLink = document.querySelector("#map-link");
  const lat = document.querySelector("#latitude");
  const lon = document.querySelector("#longitude");
  mapLink.textContent = "";
    console.log("Go Find Me")
  function success(position) {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;

    status.textContent = "";
    lat.textContent = latitude;
    lon.textContent = longitude;
    lat.classList.add("background");
    lon.classList.add("background");
    console.log(latitude);
    console.log(longitude);
  }

  function error() {
    status.textContent = "Unable to retrieve your location";
  }
  if (!navigator.geolocation) {
    status.textContent = "Geolocation is not supported by your browser";
  } else {
    navigator.geolocation.getCurrentPosition(success, error);
  }
}

document.querySelector("#find-me").addEventListener("click", getPosition);
// Functie voor het toevoegen van je eigen locatie icon
function getPosition() {
    console.log("Get position")

    // Het ophalen van de html elementen voor de coordinaten plek
    const status = document.querySelector("#status");
    const lat = document.querySelector("#latitude");
    const lon = document.querySelector("#longitude");
    
    // Hier wordt de locatie opgehaald en in de html objecten gezet
    // Deze worden niet weergegeven. Gezien coordinaten zien raar is
    function success(position) {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;

        status.textContent = "";
        lat.textContent = latitude;
        lon.textContent = longitude;
        lat.classList.add("background");
        lon.classList.add("background");
        console.log(latitude);
    console.log(longitude);
    }
    // Mocht er iets fout gaat met het ophalen van je locatie komt er 
    // De juister soort error 
    function error() {
        status.textContent = "Unable to retrieve your location";
    }
    if (!navigator.geolocation) {
        status.textContent = "Geolocation is not supported by your browser";
    } else {
        navigator.geolocation.getCurrentPosition(success, error);
    }
    var oldMarker = document.querySelector(".avatar-icon");
    // Hier wordt de oude icon verwijderd van de kaart en een nieuwe
    // toegevoegd op de nieuwe coordinaten
    console.log(oldMarker);
    if (oldMarker) {
        oldMarker.remove();
        const lat = document.querySelector("#latitude").innerHTML;
        const lon = document.querySelector("#longitude").innerHTML;
        var avatarIcon = L.icon({
        iconUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/182.png",
        iconSize: [60, 60],
        className: "avatar-icon",
    });
    var marker = L.marker([lat, lon], {icon:avatarIcon});
    marker.addTo(map);
    }
    // Hier wordt een nieuwe icon toegevoegd
    else {
    const lat = document.querySelector("#latitude").innerHTML;
    const lon = document.querySelector("#longitude").innerHTML;
    var avatarIcon = L.icon({
        iconUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/182.png",
        iconSize: [60, 60],
        className: "avatar-icon",
    });
    console.log(lat + ", " + lon);
    var marker = L.marker([lat, lon], {icon:avatarIcon});
    marker.addTo(map);
    }
}