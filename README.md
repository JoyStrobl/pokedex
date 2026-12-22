# Pokédex
A responsive Pokédex web application developed as part of the
Frontend Development course at Developer Akademie.
The application uses the PokéAPI to display Pokémon and their
individual characteristics.

## Features
- Load the first 20 Pokémon
- Load additional Pokémon in groups of 20
- Store loaded Pokémon in arrays
- Display Pokémon names, IDs, types and official artwork
- Background colors based on Pokémon types
- Search loaded Pokémon by name
- Search with a minimum of three characters
- Display a message when no Pokémon are found
- Animated Pokéball loading spinner
- Disable buttons while loading data
- Pokémon detail dialog
- Display height, weight and abilities
- Display base stats with visual stat bars
- Navigation between Pokémon
- API error handling
- Pagination handling
- Responsive layout
- Keyboard navigation and accessibility attributes
- Custom Pokéball logo and favicon
- Locally hosted Poppins font

## Technologies
- HTML5
- CSS3
- JavaScript
- REST API
- Git and GitHub

## API
Pokémon data is provided by the PokéAPI: https://pokeapi.co/

## Project Structure
```text
pokedex/
├── assets/
│   ├── fonts/
│   │   ├── OFL.txt
│   │   ├── Poppins-Bold.ttf
│   │   ├── Poppins-Regular.ttf
│   │   └── Poppins-SemiBold.ttf
│   └── img/
│       └── pokeball.svg
├── styles/
│   ├── cards.css
│   ├── dialog.css
│   ├── responsive.css
│   └── types.css
├── .gitignore
├── index.html
├── README.md
├── script.js
├── style.css
└── template.js
```

## Getting Started
1. Clone the repository:
   ```bash
   git clone https://github.com/JoyStrobl/pokedex.git
   ```
2. Open the project in Visual Studio Code.
3. Open `index.html` using Live Server.
An internet connection is required to retrieve Pokémon data
from the PokéAPI.

## Credits
- Pokémon data and artwork: PokéAPI
- Font: Poppins, SIL Open Font License

## Author
Joy Strobl
