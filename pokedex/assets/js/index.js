const pokemonList = document.getElementById("listPokemons");
const loadMoreBtn = document.getElementById("paginationBtn");

const maxRecords = 151;
const limit = 7;
let offset = 0;

function loadPokemonItens(offset, limit) {
  pokeApi.getPokemons(offset, limit).then((pokemons) => {
    const newHtml = pokemons
      .map(
        (pokemon) => `
      <li class="pokemon ${pokemon.type}">
        <span class="numberPokemon">#${pokemon.number}</span>
        <span class="namePokemon">${pokemon.name}</span>
        <div class="detailPokemon">
            <ol class="typePokemon">
               ${pokemon.types
                 .map((type) => `<li class="type ${type}">${type}</li>`)
                 .join(" ")}
            </ol>
            <img src="${pokemon.photo}" alt="${pokemon.name}">
        </div>
      </li>
    `
      )
      .join("");
    pokemonList.innerHTML += newHtml;
  });
}

loadPokemonItens(offset, limit);
loadMoreBtn.addEventListener("click", () => {
  offset += limit;
  const qtdRecordsWithNextPage = offset + limit;

  if (qtdRecordsWithNextPage >= maxRecords) {
    const newLimit = maxRecords - offset;
    loadPokemonItens(offset, newLimit);
  } else {
    loadPokemonItens(offset, limit);
  }
});
