import { pokemons } from "./pokemon-objects.js";
// De functie voor het ophalen van je coordinaten, waaraan een icon aan wordt toegevoegd op de map (Test fase)
export var pokedex = {}
export function getPokemon(num) {
    pokedex[num] = {"id": pokemons[num]["id"], "name": pokemons[num]["name"], "type": pokemons[num]["type"], "weaknesses": pokemons[num]["weaknesses"], "evolution": pokemons[num]["evolution"]}
} 