const baseUrl = "https://pokeapi.co/api/v2/pokemon";
const limit = 20;
let offset = 0;

let allPokemon = [];
let currentPokemon = [];


async function fetchData(url) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Error fetching data");
    }
    return await response.json();
}


async function loadPokemonList() {
    setLoadMoreDisabled(true);
    try {
        const data = await fetchData(`${baseUrl}?limit=${limit}&offset=${offset}`);
        await loadPokemonDetails(data.results);
        currentPokemon = allPokemon.slice();
        renderPokemon();
        offset += limit;
    } catch (error) {
        console.error("Error loading Pokemon:", error);
    }
    setLoadMoreDisabled(false);
}


async function loadPokemonDetails(pokemonList) {
    for (let i = 0; i < pokemonList.length; i++) {
        const pokemon = await fetchData(pokemonList[i].url);
        allPokemon.push(pokemon);
    }
}


function renderPokemon() {
    const pokemonList = document.getElementById("pokemonList");
    pokemonList.innerHTML = "";

    for (let i = 0; i < currentPokemon.length; i++) {
        pokemonList.innerHTML += getPokemonCardTemplate(currentPokemon[i]);
    }
}


function initLoadMoreButton() {
    const loadMoreButton = document.getElementById("loadMoreButton");
    loadMoreButton.addEventListener("click", loadPokemonList);
}


function setLoadMoreDisabled(isDisabled) {
    const loadMoreButton = document.getElementById("loadMoreButton");
    loadMoreButton.disabled = isDisabled;
}


initLoadMoreButton();
loadPokemonList();