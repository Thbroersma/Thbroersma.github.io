import { pokemons } from "./pokemon-objects.js";
// De functie voor het ophalen van je coordinaten, waaraan een icon aan wordt toegevoegd op de map (Test fase)
export var pokedex = {}
export function getPosition() {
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
export function getPokemon(num) {
    pokedex[num] = {"id": pokemons[num]["id"], "name": pokemons[num]["name"], "type": pokemons[num]["type"], "weaknesses": pokemons[num]["weaknesses"], "evolution": pokemons[num]["evolution"]}
} 