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


function getPokemonDialogTemplate(pokemon) {
    return `
        <div class="dialog-pokemon-header">
            ${getCloseDialogButtonTemplate()}
            <span class="dialog-pokemon-number">#${pokemon.id}</span>
            <h2 class="dialog-pokemon-name">${pokemon.name}</h2>
        </div>
        ${getPokemonArtworkTemplate(pokemon)}
        ${getPokemonTabsTemplate()}
        ${getPokemonAboutTemplate(pokemon)}
    `;
}


function getPokemonArtworkTemplate(pokemon) {
    return `
        <div class="dialog-pokemon-artwork ${pokemon.types[0].type.name}">
            <img class="dialog-pokemon-image" data-id="dialog-image" src="${pokemon.sprites.other["official-artwork"].front_default}" alt="${pokemon.name}">
            <div class="pokemon-types">${getPokemonTypes(pokemon)}</div>
        </div>
    `;
}


function getCloseDialogButtonTemplate() {
    return `
        <button type="button" class="dialog-close-button" data-id="close-dialog-button" aria-label="Close dialog" onclick="closePokemonDialog()">×</button>
    `;
}


function getPokemonAboutTemplate(pokemon) {
    return `
        <div class="dialog-pokemon-about">
            <h3>About</h3>
            <p>Height: ${pokemon.height / 10} m</p>
            <p>Weight: ${pokemon.weight / 10} kg</p>
            <p>Abilities:</p>
            <ul class="pokemon-abilities">
                ${getPokemonAbilities(pokemon)}
            </ul>
        </div>
    `;
}


function getPokemonAbilities(pokemon) {
    let abilities = "";

    for (let i = 0; i < pokemon.abilities.length; i++) {
        abilities += getPokemonAbilityTemplate(pokemon.abilities[i].ability.name);
    }

    return abilities;
}


function getPokemonAbilityTemplate(ability) {
    return `<li class="pokemon-ability">${ability}</li>`;
}


function getPokemonTabsTemplate() {
    return `
        <div class="dialog-tabs">
            <button type="button" id="aboutTab" class="dialog-tab active" aria-label="Show Pokemon information">About</button>
            <button type="button" id="statsTab" class="dialog-tab" aria-label="Show Pokemon base stats">Base Stats</button>
        </div>
    `;
}