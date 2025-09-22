const offset = 0;
const limit = 14;
const apiUrl = `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`;

function convertPokemonToHtml(pokemon) {
    return `
      <li class="pokemon">
        <span class="numberPokemon">#${pokemon.number}</span>
        <span class="namePokemon">${pokemon.name}</span>
        <div class="detailPokemon">
            <ol class="typePokemon">
               ${pokemon.types.map((type)=> `<li class="type">${type}</li>`).join(" ")}
            </ol>
            <img src="${pokemon.photo}" alt="${pokemon.name}">
        </div>
      </li>
    `;
}

const pokemonList = document.getElementById("listPokemons");

function getPokemons() {
    return fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            const detailPromises = data.results.map(pokemon =>
                fetch(pokemon.url).then(res => res.json())
            );
            return Promise.all(detailPromises);
        });
}

getPokemons().then((pokemons) => {
    const newList = pokemons.map(convertPokemonToHtml);
    const newHtml = newList.join('');
    pokemonList.innerHTML += newHtml;
});