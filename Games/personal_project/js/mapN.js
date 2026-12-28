import * as object from "./pokemons/water/generalPoints.js";
import * as general from "./pokemons/general/generalNormal.js";
const pokemonCount = 151;
const pokemonTypes = [
    "water", "fire", "grass", "normal", "poison", "flying", 
    "fighting", "ground", "rock", "bug", "psychic", "ice", 
    "ghost", "steel", "fairy"
]
var pokedex = {};
var starters = [1, 4, 7, 25];
var grassGeneral = [10, 13, 16, 19, 21];
var grassBugLessCommon = [43, 46, 48, 69, 102];
var waterGeneral = [60, 118, 120];
var waterWater = [72, 86, 114, 116, 129];
var waterBeach = [90, 98];
var waterRock = [138, 140]
var waterRare = [54];
var waterRare = [131];
var underWaterFull = 147;
var poisonMiddle = [23, 29, 32, 109];
var posionRare = [88];
var electricLessRare = [81, 100];
var electricRare = [125, 145];
var groundMiddle = [27, 50, 74];
var groundRare = [95, 104, 111];
var fireMiddle = [37, 58];
var fireRare = [ 77, 126];
var fairyMiddle = [35, 39];
var middleAirMix = [41];
var rareAirMix = [123, 149];
var superRareAirMix = [142, 144, 145, 146, 149];
var normalMiddleRare = [52, 83, 84, 108, 113, 115, 132, 133];
var normalRare = [123, 127, 128, 143];
var impossible = [150, 151];
var fightingNormal = [56];
var fightingMiddle = [66];
var fightingMiddleRare = [106];
var ghostNormal = [92];
var psychicMiddle = [63];
var psychicMiddleRare = [79, 96];
var psychicRare = [122, 124];
var underWaterFull = 147;
let waterTypeNames = [];
let waterTypeImg = [];
let waterTypeID = [];
let grassTypeNames = [];
let grassTypeImg = [];
let grassTypeID = [];
let grassTypeLessNames = [];
let grassTypeLessImg = [];
let grassTypeLessID = [];
let waterPoints1 = [object.waterGeneral1, object.waterGeneral3, object.waterGeneral4];
let waterPoints2 = [object.waterGeneral5, object.waterGeneral6, object.waterGeneral7];
var waterRandom = Math.floor(Math.random() * 3);

//leaflet-marker-icon leaflet-zoom-animated leaflet-interactive
var startDistance = 0.00595219899384;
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
    
    
    
    // Check of locatie navigator werkt (dat je locatie opgevraagd mag worden)
}
//Hiermee wordt een layer object aangemaakt waarbinnen je kunt kiezen 
// in het soort openstreetmap type
var baseLayers = {
    "OpenTopoMap": OpenTopoMap,
    "OpenStreetMap": baseMaps

};
// Hier wordt binnen het layer object ook een checkbox toegevoegd
// voor de markers die je wel of niet wilt zien
// Een filter hierin volgt nader


L.control.layers(baseLayers).addTo(map);
for(let i = 1; i <= pokemonCount; i++) {

    await getPokemon(i);

    let pokemonID = pokedex[i]["id"];
    let pokemonType = pokedex[i]["types"];
    let pokemonName = pokedex[i]["name"];
    let pokemonImg = pokedex[i]["img"];
    

    for (let i = 0; i < pokemonType.length; i++) {
        // pokemon types wordt aangemaakt en toevoegd aan een span object
        let type = document.createElement("span");
        type.innerText = pokemonType[i]["type"]["name"];
        // 
    }
    for (let x = 0; x < 5; x++) {
        var grassRandom = Math.floor(Math.random() * 5);
        if(i == grassGeneral[grassRandom]) {
            grassTypeNames.push(pokemonName);
            grassTypeImg.push(pokemonImg);
            grassTypeID.push(pokemonID);
        }
    }
        //filter pokemon on water type
        // maak hier een variatie waardoor er 2 soorten water type 
        // pokemons naar voren komen die je op 2 plekken kunt zetten
    for (let x = 0; x < 3; x++) {
        var waterRandom = Math.floor(Math.random() * 3);
        if(i == waterGeneral[waterRandom]) {
            waterTypeNames.push(pokemonName);
            waterTypeImg.push(pokemonImg);
            waterTypeID.push(pokemonID);

        }
    }
    for (let x = 0; x < 5; x++) {
        var lessRandom = Math.floor(Math.random() * 10);
        if(i == grassBugLessCommon[lessRandom]) {
            grassTypeLessNames.push(pokemonName);
            grassTypeLessImg.push(pokemonImg);
            grassTypeLessID.push(pokemonID);

        }
    }

}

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
    console.log(latitude);
    console.log(longitude);
    status.textContent = "";
    lat.textContent = latitude;
    lon.textContent = longitude;
    lat.classList.add("background");
    lon.classList.add("background");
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

document.querySelector("#find-me").addEventListener("click", geoFindMe);

async function getPokemon(num) {
    let url = "https://pokeapi.co/api/v2/pokemon/" + num.toString();

    // Here you get the url of the baisc information of the pokemon
    
    let res = await fetch(url);
    let pokemon = await res.json();
    // Here you fetch the information from the api link and put it in JSON format
    // console.log(pokemon);

    let pokemonId = pokemon["id"];
    let pokemonName = pokemon["name"];
    let pokemonType = pokemon["types"];
    let pokemonImg = pokemon["sprites"]["front_default"];

    
    
    pokedex[num] = {"id": pokemonId,"name" : pokemonName, "img" : pokemonImg, "types" : pokemonType};

}

setInterval(getPosition, 10000);
addPokemon();
setInterval(addPokemon, 60000);
setInterval(removePokemons, 59000)
// setInterval(showPokemon, 10000);
// Haalt je locatie op en geeft locatie een icon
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

function addPokemon() {
    console.log("Add pokemon")

    let randomWater = Math.floor(Math.random() * waterTypeNames.length);
    let randomWater2 = Math.floor(Math.random() * waterTypeNames.length);
    var grassRandom = Math.floor(Math.random() * grassTypeNames.length);

    let randomTwo = Math.floor(Math.random() * grassTypeNames.length);
    var waterPointRandom = Math.floor(Math.random() * 3);
    var waterPointRandom2 = Math.floor(Math.random() * 3);


    var objectWaterIcon = [];
    for (var i = 0; i < waterTypeImg.length; i++) {
        objectWaterIcon[i] = L.icon({
            iconUrl: waterTypeImg[i],
            iconSize: [60, 60],
            className: "water-g",
        });
    }
    var objectGeneralIcon = [];
    for (var i = 0; i < grassTypeImg.length; i++) {
        objectGeneralIcon[i] = L.icon({
            iconUrl: grassTypeImg[i],
            iconSize: [60, 60],
            className: "grass-g",
        });
    }
    // GEOJSON
    // Water pokemon
    L.geoJSON(waterPoints1[waterPointRandom], {
        // hier wordt een marker toegevoegd aan de geoJson gemaakte locatie
        pointToLayer: function (feature, latIng) {
            return L.marker(latIng, {icon:objectWaterIcon[randomWater] });
        },
    onEachFeature: function (feature, layer) {
        const name = feature.properties.name || waterTypeNames[randomWater];
        const info = feature.properties.popupContent || "fight"

        layer.bindPopup(`<strong>${name}</strong><br><a href="/fight/${waterTypeID[randomWater]}">${info}</a>`);
    }
    }).addTo(map);
    // water pokemon 2
    L.geoJSON(waterPoints2[waterPointRandom2], {
        // hier wordt een marker toegevoegd aan de geoJson gemaakte locatie
        pointToLayer: function (feature, latIng) {
            return L.marker(latIng, {icon:objectWaterIcon[randomWater2] });
        },
    onEachFeature: function (feature, layer) {
        const name = feature.properties.name || waterTypeNames[randomWater2];
        const info = feature.properties.popupContent || "fight"

        layer.bindPopup(`<strong>${name}</strong><br><a href="/fight/${waterTypeID[randomWater2]}">${info}</a>`);
    }
    }).addTo(map);
    // Grass pokemon
    for (let w = 0; w < 3; w++) {
        L.geoJSON(general.listOne[waterPointRandom], {
        // hier wordt een marker toegevoegd aan de geoJson gemaakte locatie
        pointToLayer: function (feature, latIng) {
            return L.marker(latIng, {icon:objectGeneralIcon[randomTwo] });
        },
        onEachFeature: function (feature, layer) {
            const name = feature.properties.name || grassTypeNames[randomTwo];
            const info = feature.properties.popupContent || "fight"
            layer.bindPopup(`<strong>${name}</strong><br><a href="/fight/${grassTypeID[randomTwo]}">${info}</a>`);
        }
        }).addTo(map);
        L.geoJSON(general.listTwo[waterPointRandom2], {
        // hier wordt een marker toegevoegd aan de geoJson gemaakte locatie
        pointToLayer: function (feature, latIng) {
            return L.marker(latIng, {icon:objectGeneralIcon[grassRandom] });
        },
        onEachFeature: function (feature, layer) {
            const name = feature.properties.name || grassTypeNames[grassRandom];
            const info = feature.properties.popupContent || "fight"
            layer.bindPopup(`<strong>${name}</strong><br><a href="/fight/${grassTypeID[grassRandom]}">${info}</a>`);
        }
        }).addTo(map);
        }
    var generalRandom =  Math.floor(Math.random() * 5);
    var trueLocation = [ 
        false, false, false, false, false, false, false, false, 
        false, false, false, false, false, false, false, false,
    ]
    for (var i = 0; i < 3; i++) {
        var randomLocation = Math.floor(Math.random() * 16);
        var grassLessRandom = Math.floor(Math.random() * grassTypeLessImg.length);

       
        var objectGrassIcon = L.icon({
        iconUrl: grassTypeLessImg[grassLessRandom],
        iconSize: [60, 60],
        className: "pokemon-GL",
        });
        
        if (trueLocation[randomLocation] == false) {
            var objectTest = {"type":"Feature","properties":{},"geometry":{"coordinates":[general.listCoordinates[randomLocation][0], general.listCoordinates[randomLocation][1]],"type":"Point"}}
            trueLocation[randomLocation] = true;
        } else if (trueLocation[randomLocation]) {
            trueLocation[randomLocation] = false;
            randomLocation+3;
            var objectTest = {"type":"Feature","properties":{},"geometry":{"coordinates":[general.listCoordinates[randomLocation][0], general.listCoordinates[randomLocation][1]],"type":"Point"}}
        } else {
            var objectTest = {"type":"Feature","properties":{},"geometry":{"coordinates":[general.listCoordinates[randomLocation][0], general.listCoordinates[randomLocation][1]],"type":"Point"}}

        }
        L.geoJSON(objectTest, {
        // hier wordt een marker toegevoegd aan de geoJson gemaakte locatie
        pointToLayer: function (feature, latIng) {
            return L.marker(latIng, {icon:objectGrassIcon});
        },
        onEachFeature: function (feature, layer) {
            const name = feature.properties.name || grassTypeLessNames[grassLessRandom];
            const info = feature.properties.popupContent || "fight"
            layer.bindPopup(`<strong>${name}</strong><br><a href="/fight/${grassTypeLessID[grassLessRandom]}">${info}</a>`);
        }
        }).addTo(map);
    }

}

function removePokemons() {
    console.log("Remove pokemons")

    const oldPokemons = document.querySelectorAll(".pokemon-GL");
    const oldWater = document.querySelectorAll(".water-g");
    const oldGrass = document.querySelectorAll(".grass-g");

    for (let i =0; i < oldPokemons.length; i++) {
        oldPokemons[i].remove();

    }
    for (let i =0; i < oldWater.length; i++) {
        oldWater[i].remove();

    }
    for (let i =0; i < oldGrass.length; i++) {
        oldGrass[i].remove();

    }
}
// if(navigator.geolocation) {
//         navigator.geolocation.getCurrentPosition(function(position){
//             // De functie voor het krijgen van je latitude en longitude locatie
//             // van je huidige locatie
//             var lat = position.coords.latitude + 0.01575908932086;
//             var lon = position.coords.longitude - 0.01575908932086;
//             var latitude = position.coords.latitude;
//             var longitude = position.coords.longitude;
//             document.getElementById('coordinates').textContent = 'Amersfoort';
//             // functie voor het open van de openstreetmap op je huidige locatie
//             var map = L.map('map').setView({lat, lon},15);
//             var avatarIcon = L.icon({
//                 iconUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/182.png",
//                 iconSize: [60, 60],
//                 className: "avatar-icon",
//             });
//             // Zorg nog voor het juist laden van de afbeelding
//             // Kijk naar een setInterval voor get coordinaten
           
//             L.marker([latitude, longitude], {icon:avatarIcon}).addTo(map);

//                 
        
//         // getPokemonSelected
//         let randomWater = Math.floor(Math.random() * waterTypeNames.length);
//         let randomWater2 = Math.floor(Math.random() * waterTypeNames.length);
//         var grassRandom = Math.floor(Math.random() * grassTypeNames.length);

//         let randomTwo = Math.floor(Math.random() * grassTypeNames.length);

//         var objectWaterIcon = [];
//         for (var i = 0; i < waterTypeImg.length; i++) {
//             objectWaterIcon[i] = L.icon({
//                 iconUrl: waterTypeImg[i],
//                 iconSize: [60, 60],
//             });
//         }
//         var objectGeneralIcon = [];
//         for (var i = 0; i < grassTypeImg.length; i++) {
//             objectGeneralIcon[i] = L.icon({
//                 iconUrl: grassTypeImg[i],
//                 iconSize: [60, 60],
//             });
//         }
//         console.log(objectGeneralIcon);
//         // GEOJSON
//         // Water pokemon
//         L.geoJSON(waterPoints1[waterPointRandom], {
//             // hier wordt een marker toegevoegd aan de geoJson gemaakte locatie
//             pointToLayer: function (feature, latIng) {
//                 return L.marker(latIng, {icon:objectWaterIcon[randomWater] });
//             },
//         onEachFeature: function (feature, layer) {
//             const name = feature.properties.name || waterTypeNames[randomWater];
//             const info = feature.properties.popupContent || "fight"

//             layer.bindPopup(`<strong>${name}</strong><br><a href="/fight/${waterTypeID[randomWater]}">${info}</a>`);
//         }
//         }).addTo(map);
//         // water pokemon 2
//         L.geoJSON(waterPoints2[waterPointRandom2], {
//             // hier wordt een marker toegevoegd aan de geoJson gemaakte locatie
//             pointToLayer: function (feature, latIng) {
//                 return L.marker(latIng, {icon:objectWaterIcon[randomWater2] });
//             },
//         onEachFeature: function (feature, layer) {
//             const name = feature.properties.name || waterTypeNames[randomWater2];
//             const info = feature.properties.popupContent || "fight"

//             layer.bindPopup(`<strong>${name}</strong><br><a href="/fight/${waterTypeID[randomWater2]}">${info}</a>`);
//         }
//         }).addTo(map);
//         // Grass pokemon
//         for (let w = 0; w < 3; w++) {
//             L.geoJSON(general.listOne[waterRandom], {
//             // hier wordt een marker toegevoegd aan de geoJson gemaakte locatie
//             pointToLayer: function (feature, latIng) {
//                 return L.marker(latIng, {icon:objectGeneralIcon[randomTwo] });
//             },
//             onEachFeature: function (feature, layer) {
//                 const name = feature.properties.name || grassTypeNames[randomTwo];
//                 const info = feature.properties.popupContent || "fight"
//                 layer.bindPopup(`<strong>${name}</strong><br><a href="/fight/${grassTypeID[randomTwo]}">${info}</a>`);
//             }
//             }).addTo(map);
//             L.geoJSON(general.listTwo[waterRandom], {
//             // hier wordt een marker toegevoegd aan de geoJson gemaakte locatie
//             pointToLayer: function (feature, latIng) {
//                 return L.marker(latIng, {icon:objectGeneralIcon[grassRandom] });
//             },
//             onEachFeature: function (feature, layer) {
//                 const name = feature.properties.name || grassTypeNames[grassRandom];
//                 const info = feature.properties.popupContent || "fight"
//                 layer.bindPopup(`<strong>${name}</strong><br><a href="/fight/${grassTypeID[grassRandom]}">${info}</a>`);
//             }
//             }).addTo(map);
//         }
//         for (let w = 0; w < 16; w++) {
//             var grassLessRandom = Math.floor(Math.random() * 10);
//             console.log("random:" + grassLessRandom);
//             var bigGeneralIcons = L.icon({
//                 iconUrl: grassTypeLessImg[grassLessRandom],
//                 iconSize: [60, 60],
//             });
//             var objectTest = {"type":"Feature","properties":{},"geometry":{"coordinates":[general.listCoordinates[w][0], general.listCoordinates[w][1]],"type":"Point"}}
//             L.geoJSON(objectTest, {
//             // hier wordt een marker toegevoegd aan de geoJson gemaakte locatie
//             pointToLayer: function (feature, latIng) {
//                 return L.marker(latIng, {icon:bigGeneralIcons});
//             },
//             onEachFeature: function (feature, layer) {
//                 const name = feature.properties.name || grassTypeNames[1];
//                 const info = feature.properties.popupContent || "fight"
//                 layer.bindPopup(`<strong>${name}</strong><br><a href="/fight/${grassTypeID[randomTwo]}">${info}</a>`);
//             }
//             }).addTo(map);
//         }
    
//     })    
//     } else {
//         alert("Geolocatiion not supported by this browser")
//     }
// setInterval(getLocation, 10000)
