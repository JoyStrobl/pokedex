function getPokemonCardTemplate(pokemon) {
    return `
        <li>
            <button type="button" class="pokemon-card" data-id="card" aria-label="View ${pokemon.name}">
                <span class="pokemon-number">#${pokemon.id}</span>
                <span class="pokemon-name">${pokemon.name}</span>
                <img class="pokemon-image" data-id="card-image" src="${pokemon.sprites.other["official-artwork"].front_default}" alt="${pokemon.name}">
            </button>
        </li>
    `;
}