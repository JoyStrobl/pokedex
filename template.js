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
        ${getPokemonStatsTemplate(pokemon)}
        ${getPokemonNavigationTemplate()}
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
        <div id="aboutContent" class="dialog-pokemon-about">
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
            <button type="button" id="aboutTab" class="dialog-tab active" aria-label="Show Pokemon information" aria-controls="aboutContent" aria-pressed="true" onclick="showAbout()">About</button>
            <button type="button" id="statsTab" class="dialog-tab" aria-label="Show Pokemon base stats" aria-controls="statsContent" aria-pressed="false" onclick="showStats()">Base Stats</button>
        </div>
    `;
}


function getPokemonStatsTemplate(pokemon) {
    return `
        <div id="statsContent" class="dialog-pokemon-about d-none">
            <h3>Base Stats</h3>
            <ul class="pokemon-stats">
                ${getPokemonStats(pokemon)}
            </ul>
        </div>
    `;
}


function getPokemonStats(pokemon) {
    let stats = "";

    for (let i = 0; i < pokemon.stats.length; i++) {
        stats += getPokemonStatTemplate(pokemon.stats[i]);
    }

    return stats;
}


function getPokemonStatTemplate(stat) {
    return `
        <li class="pokemon-stat">
            <div class="stat-info">
                <span class="stat-name">${formatStatName(stat.stat.name)}</span>
                <span class="stat-value">${stat.base_stat}</span>
            </div>
            <div class="stat-bar" aria-hidden="true">
                <div class="stat-bar-fill" style="width: ${stat.base_stat / 255 * 100}%"></div>
            </div>
        </li>
    `;
}


function formatStatName(name) {
    switch (name) {
        case "hp": return "HP";
        case "attack": return "Attack";
        case "defense": return "Defense";
        case "special-attack": return "Special Attack";
        case "special-defense": return "Special Defense";
        case "speed": return "Speed";
        default: return name;
    }
}


function getPokemonNavigationTemplate() {
    return `
        <div class="dialog-navigation">
            <button type="button" id="prevButton" class="navigation-button" data-id="prev-button" aria-label="Previous Pokemon" onclick="showPreviousPokemon()">
                <span aria-hidden="true">‹</span> Previous
            </button>
            <button type="button" id="nextButton" class="navigation-button" data-id="next-button" aria-label="Next Pokemon" onclick="showNextPokemon()">
                Next <span aria-hidden="true">›</span>
            </button>
        </div>
    `;
}