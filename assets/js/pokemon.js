// ----------------
// CONSUMO POKEAPI
// ----------------

const pokeBaseUrl = 'https://pokeapi.co/api/v2'; // URL Base de la API

const form = document.getElementById('poke-form');
const pokeContainer = document.getElementById('poke-container');
const nombreInput = document.getElementById('nombre');

// No podemos acceder a una propiedad llamada official-artwork con notación de punto (other.official-artwork) porque JS lo interpreta como una resta.
// Para eso usamos la notación de corchetes (dentro de los corchetes siempre entre comillas)
const renderPokemon = (pokemon) => {
  const pokeCard = `
    <div class="card shadow rounded-3">
      <img src="${pokemon.sprites.other['official-artwork'].front_default}" class="card-img-top" alt="${pokemon.name} image" >
      <div class="card-body">
        <h5 class="card-title">${pokemon.name}</h5>
        <p class="card-text">Type: ${pokemon.types.map((type) => type.type.name).join(', ')}</p>
      </div>
    </div>
  `;
  pokeContainer.innerHTML = pokeCard;
};

const getPokemonByName = async (name) => {
  try {
    const response = await fetch(`${pokeBaseUrl}/pokemon/${name}`);
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error('Hubo un error al consultar la API:', error);
  }
};
// getPokemonByName('pikachu');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const pokemonBuscado = nombreInput.value;
  const button = event.target.querySelector('button'); // seleccionar botón del formulario

  // Deshabilitar botón
  button.disabled = true;

  try {
    const pokemonEncontrado = await getPokemonByName(pokemonBuscado);

    if (pokemonEncontrado) {
      renderPokemon(pokemonEncontrado);
    } else {
      pokeContainer.innerHTML =
        '<p class="text-danger text-center small">Pokemon no encontrado</p>';
    }
  } catch (error) {
    console.error('Error procesando el formulario:', error);
  } finally {
    // Habilitar el boton
    button.disabled = false;
    // resetear formulario
    event.target.reset();
  }
});
