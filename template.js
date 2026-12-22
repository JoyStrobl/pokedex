function getPokemonCardTemplate(pokemon) {
    return `
        <li>
            <button type="button" class="pokemon-card ${pokemon.types[0].type.name}" data-id="card" aria-label="View ${pokemon.name}" onclick="openPokemonDialog(${pokemon.id})">
                <span class="pokemon-number">#${pokemon.id}</span>
                <span class="pokemon-name">${pokemon.name}</span>
                <img class="pokemon-image" data-id="card-image" src="${pokemon.sprites.other["official-artwork"].front_default}" alt="${pokemon.name}">
                <span class="pokemon-types">${getPokemonTypes(pokemon)}</span>
            </button>
        </li>
    `;
}


function getPokemonTypes(pokemon) {
    let types = "";

    for (let i = 0; i < pokemon.types.length; i++) {
        types += getPokemonTypeTemplate(pokemon.types[i].type.name);
    }

    return types;
}


function getPokemonTypeTemplate(type) {
    return `<span class="pokemon-type">${type}</span>`;
}


function getNoPokemonFoundTemplate() {
    return `
        <li class="not-found" data-id="not-found">
            No Pokémon found.
        </li>
    `;
}


function getPokemonCardTemplate(pokemon) {
    return `
        <li>
            <button type="button" class="pokemon-card ${pokemon.types[0].type.name}" data-id="card" aria-label="View ${pokemon.name}" onclick="openPokemonDialog(${pokemon.id})">
                <span class="pokemon-number">#${pokemon.id}</span>
                <span class="pokemon-name">${pokemon.name}</span>
                <img class="pokemon-image" data-id="card-image" src="${pokemon.sprites.other["official-artwork"].front_default}" alt="${pokemon.name}">
                <span class="pokemon-types">${getPokemonTypes(pokemon)}</span>
            </button>
        </li>
    `;
}


function getCloseDialogButtonTemplate() {
    return `
        <button type="button" class="dialog-close-button" data-id="close-dialog-button" aria-label="Close dialog" onclick="closePokemonDialog()">×</button>
    `;
}