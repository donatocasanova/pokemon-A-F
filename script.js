const form = document.getElementById("pokeForm");
const resultado = document.getElementById("resultado");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    resultado.innerHTML = "";


    const p1 = document.getElementById("p1").value.toLowerCase();
    const p2 = document.getElementById("p2").value.toLowerCase();

    if (p1) obtenerPokemon(p1);
    if (p2) obtenerPokemon(p2);
});

function obtenerPokemon(nombre) {
    fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`)
        .then(res => {
            if (!res.ok) throw new Error("No encontrado");
            return res.json();
        })
        .then(data => {
            const tipos = data.types.map(t => t.type.name).join(", ");
            const card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `
                <h3>${data.name.toUpperCase()}</h3>
                <img src="${data.sprites.front_default}">
                <p>Tipo: ${tipos}</p>
                <p>Altura: ${data.height}</p>
                <p>Peso: ${data.weight}</p>
            `;
            resultado.appendChild(card);
        })
        .catch(() => {
            resultado.innerHTML += `<p>No se encontró a: ${nombre}</p>`;
        });
}

document.getElementById("fuego").addEventListener("click", function () {
    resultado.innerHTML = ""; 
    mostrarPorTipo("fire");
});

document.getElementById("agua").addEventListener("click", function () {
    resultado.innerHTML = ""; 
    mostrarPorTipo("water");
});

function mostrarPorTipo(tipo) {
    fetch(`https://pokeapi.co/api/v2/type/${tipo}`)
        .then(res => res.json())
        .then(data => {
            const primeros = data.pokemon.slice(0, 6);
            primeros.forEach(p => {
                obtenerPokemon(p.pokemon.name);
            });
        });
}