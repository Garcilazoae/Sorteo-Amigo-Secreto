// El p//Lista de amigos vacía
let amigos = [];

//Función para agregar un amigo
function agregarAmigo() {
    let input = document.getElementById("amigo");
    let nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, escribe un nombre válido.");
        return;
    }

    if (amigos.includes(nombre)) {
        alert("Ese nombre ya fue agregado.");
        return;
    }

    amigos.push(nombre);
    input.value = "";
    mostrarLista();
}

// Mostrar lista en pantalla
function mostrarLista() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    amigos.forEach(function(amigo) {
        let item = document.createElement("li");
        item.textContent = amigo;
        lista.appendChild(item);
    });
}

//Sortear amigo y eliminarlo del array
function sortearAmigo() {
    if (amigos.length === 0) {
        alert("No quedan nombres para sortear. ¡Agrega más amigos!");
        return;
    }

    // Elegimos índice aleatorio
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);

    // Obtenemos el amigo sorteado
    let amigoSorteado = amigos[indiceAleatorio];

    // Lo eliminamos del array para que no vuelva a salir
    amigos.splice(indiceAleatorio, 1);

    // Mostramos el resultado
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li>🎉 El amigo secreto es: <strong>${amigoSorteado}</strong></li>`;

    // Actualizamos la lista en pantalla
    mostrarLista();
}
