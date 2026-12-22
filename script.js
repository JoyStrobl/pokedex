const baseUrl = "https://pokeapi.co/api/v2/pokemon";
const limit = 20;
let offset = 0;
let hasMorePokemon = true;

let allPokemon = [];
let currentPokemon = [];
let currentPokemonIndex = 0;


async function fetchData(url) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Error fetching data");
    }
    return await response.json();
}


async function loadPokemonList() {
    setLoadingState(true);
    hideErrorMessage();
    try {
        const data = await fetchData(`${baseUrl}?limit=${limit}&offset=${offset}`);
        await loadPokemonDetails(data.results);
        updatePokemonList(data);
    } catch (error) {
        console.error("Error loading Pokemon:", error);
        showErrorMessage();
    }
    setLoadingState(false);
}


async function loadPokemonDetails(pokemonList) {
    const newPokemon = [];

    for (let i = 0; i < pokemonList.length; i++) {
        const pokemon = await fetchData(pokemonList[i].url);
        newPokemon.push(pokemon);
    }

    for (let i = 0; i < newPokemon.length; i++) {
        allPokemon.push(newPokemon[i]);
    }
}


function updatePokemonList(data) {
    currentPokemon = allPokemon.slice();
    offset += limit;
    hasMorePokemon = data.next !== null;
    setLoadMoreVisibility(hasMorePokemon);
    renderPokemon();
}


function renderPokemon() {
    const pokemonList = document.getElementById("pokemonList");
    let content = "";

    if (currentPokemon.length === 0) {
        pokemonList.innerHTML = getNoPokemonFoundTemplate();
        return;
    }

    for (let i = 0; i < currentPokemon.length; i++) {
        content += getPokemonCardTemplate(currentPokemon[i]);
    }
    pokemonList.innerHTML = content;
}


function showErrorMessage() {
    const errorMessage = document.getElementById("errorMessage");
    errorMessage.classList.remove("d-none");
}


function hideErrorMessage() {
    const errorMessage = document.getElementById("errorMessage");
    errorMessage.classList.add("d-none");
}


function initLoadMoreButton() {
    const loadMoreButton = document.getElementById("loadMoreButton");
    loadMoreButton.addEventListener("click", loadPokemonList);
}


function setLoadMoreDisabled(isDisabled) {
    const loadMoreButton = document.getElementById("loadMoreButton");
    loadMoreButton.disabled = isDisabled;
}


function setSearchDisabled(isDisabled) {
    const searchInput = document.getElementById("searchInput");
    const searchButton = document.getElementById("searchButton");

    searchInput.disabled = isDisabled;
    searchButton.disabled = isDisabled;
}


function setLoadingState(isLoading) {
    const loadingSpinner = document.getElementById("loadingSpinner");
    setLoadMoreDisabled(isLoading);
    setSearchDisabled(isLoading);

    if (isLoading) {
        loadingSpinner.classList.remove("d-none");
    } else {
        loadingSpinner.classList.add("d-none");
    }
}


function getSearchInput() {
    const searchInput = document.getElementById("searchInput");
    return searchInput.value.trim().toLowerCase();
}


function initSearchButton() {
    const searchButton = document.getElementById("searchButton");
    const searchInput = document.getElementById("searchInput");

    searchButton.addEventListener("click", searchPokemon);
    searchInput.addEventListener("input", resetSearch);

    searchInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            searchPokemon();
        }
    });
}


function searchPokemon() {
    const searchTerm = getSearchInput();

    if (searchTerm.length < 3) {
        return;
    }

    currentPokemon = allPokemon.filter(pokemon => pokemon.name.includes(searchTerm));
    setLoadMoreVisibility(false);
    renderPokemon();
}


function resetSearch() {
    if (getSearchInput() === "") {
        currentPokemon = allPokemon.slice();
        setLoadMoreVisibility(hasMorePokemon);
        renderPokemon();
    }
}


function setLoadMoreVisibility(isVisible) {
    const loadMoreButton = document.getElementById("loadMoreButton");

    if (isVisible) {
        loadMoreButton.classList.remove("d-none");
    } else {
        loadMoreButton.classList.add("d-none");
    }
}


function openPokemonDialog(pokemonId) {
    const pokemonDialog = document.getElementById("pokemonDialog");
    currentPokemonIndex = currentPokemon.findIndex(pokemon => pokemon.id === pokemonId);

    if (currentPokemonIndex === -1) {
        return;
    }

    renderPokemonDialog(currentPokemon[currentPokemonIndex]);
    setDialogPosition();
    pokemonDialog.showModal();
    document.body.classList.add("no-scroll");
}


function setDialogPosition() {
    const pokemonDialog = document.getElementById("pokemonDialog");
    const searchInput = document.getElementById("searchInput");
    const topPosition = searchInput.getBoundingClientRect().top;
    const dialogTop = Math.max(16, topPosition);

    pokemonDialog.style.top = dialogTop + "px";
    pokemonDialog.style.maxHeight = `calc(100% - ${dialogTop + 16}px)`;
}


function renderPokemonDialog(pokemon) {
    const pokemonDialogContent = document.getElementById("pokemonDialogContent");
    pokemonDialogContent.innerHTML = getPokemonDialogTemplate(pokemon);

    updateNavigationButtons();
}


function closePokemonDialog() {
    const pokemonDialog = document.getElementById("pokemonDialog");
    pokemonDialog.close();
}


function initDialogBackdrop() {
    const pokemonDialog = document.getElementById("pokemonDialog");

    pokemonDialog.addEventListener("click", event => {
        if (event.target === pokemonDialog) {
            closePokemonDialog();
        }
    });
}


function initDialogScrollLock() {
    const pokemonDialog = document.getElementById("pokemonDialog");

    pokemonDialog.addEventListener("close", () => {
        document.body.classList.remove("no-scroll");
    });
}


function showAbout() {
    document.getElementById("aboutContent").classList.remove("d-none");
    document.getElementById("statsContent").classList.add("d-none");
    setActiveTab("aboutTab", "statsTab");
}


function showStats() {
    document.getElementById("aboutContent").classList.add("d-none");
    document.getElementById("statsContent").classList.remove("d-none");
    setActiveTab("statsTab", "aboutTab");
}


function setActiveTab(activeTabId, inactiveTabId) {
    const activeTab = document.getElementById(activeTabId);
    const inactiveTab = document.getElementById(inactiveTabId);

    activeTab.classList.add("active");
    inactiveTab.classList.remove("active");

    activeTab.setAttribute("aria-pressed", "true");
    inactiveTab.setAttribute("aria-pressed", "false");
}


function showPreviousPokemon() {
    if (currentPokemonIndex > 0) {
        currentPokemonIndex--;
        renderPokemonDialog(currentPokemon[currentPokemonIndex]);
    }
}


function showNextPokemon() {
    if (currentPokemonIndex < currentPokemon.length - 1) {
        currentPokemonIndex++;
        renderPokemonDialog(currentPokemon[currentPokemonIndex]);
    }
}


function updateNavigationButtons() {
    const prevButton = document.getElementById("prevButton");
    const nextButton = document.getElementById("nextButton");

    prevButton.disabled = currentPokemonIndex === 0;
    nextButton.disabled = currentPokemonIndex === currentPokemon.length - 1;
}


initLoadMoreButton();
initSearchButton();
initDialogBackdrop();
initDialogScrollLock();
loadPokemonList();