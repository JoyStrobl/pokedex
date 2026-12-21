const baseUrl = "https://pokeapi.co/api/v2/pokemon";
const limit = 20;
let offset = 0;


async function loadPokemonList() {
    try {
        const response = await fetch(`${baseUrl}?limit=${limit}&offset=${offset}`);
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error("Error loading Pokémon:", error);
    }
}


loadPokemonList();