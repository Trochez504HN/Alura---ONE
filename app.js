let NumeroSecreto = GenerarNumeroSecreto();   // Llama a la función para generar el número secreto
let intentos = 1; // Inicializa el contador de intentos

// Función para asignar texto a un elemento HTML
// Recibe el selector del elemento y el texto a asignar
function AsignarTextoElemento(elemento, texto) {
    let ElementoHTML = document.querySelector(elemento);
    ElementoHTML.innerHTML = texto;
    return;
}

// Genera un número aleatorio entre 1 y 10
function GenerarNumeroSecreto() {

    return Math.floor(Math.random() * 10) + 1;

}

function MensajesIniciales() {
    AsignarTextoElemento('h1', 'Juego de adivinar el numero secreto');
    // Llama a la función para asignar el texto al h1
    AsignarTextoElemento('p', 'Adivina el número del 1 al 10');
    // Llama a la función para asignar el texto al párrafo
}

MensajesIniciales(); // Llama a la función para mostrar los mensajes iniciales

function VerificarIntento() {
    let NumeroDeUsuario = parseInt(document.getElementById('ValorUsuario').value); // Obtiene el valor del input

    if (NumeroDeUsuario === NumeroSecreto) { // Compara el número del usuario con el número secreto
        AsignarTextoElemento('p', `¡Felicidades! Adivinaste el número secreto en ${intentos} ${(intentos === 1) ? 'intento' : 'intentos'}.`);
        document.getElementById('reiniciar').disabled = false; // Habilita el botón de reinicio

        return;
    } else { // El usuario no adivinó el número
        if (NumeroDeUsuario > NumeroSecreto) { // Compara si el número del usuario es mayor que el número secreto
            AsignarTextoElemento('p', `El número secreto es menor. Intenta de nuevo.`);
        } else if (NumeroDeUsuario < NumeroSecreto) { // Compara si el número del usuario es menor que el número secreto
            AsignarTextoElemento('p', `El número secreto es mayor. Intenta de nuevo.`);
        }
        intentos++; // Incrementa el contador de intentos
        /* if (intentos >= 3) { // Verifica si se han alcanzado los 3 intentos
             AsignarTextoElemento('p', 'Has agotado tus intentos. El número secreto era: ' + NumeroSecreto);
             document.getElementById('reiniciar').disabled = false; // Habilita el botón de reinicio*/
        LimpiarCaja();
    }
    return;
}

function LimpiarCaja() {
    document.getElementById('ValorUsuario').value = ''; // Limpia el valor del input
    return;

}
function ReiniciarJuego() {
    NumeroSecreto = GenerarNumeroSecreto(); // Genera un nuevo número secreto
    intentos = 1; // Reinicia el contador de intentos
    MensajesIniciales(); // Muestra los mensajes iniciales
    LimpiarCaja(); // Limpia el valor del input
    document.getElementById('reiniciar').disabled = true; // Deshabilita el botón de reinicio
    return;
}

let NumerosSorteados = []; // Array para almacenar los números sorteados    
function SortearNumero() {
    let NumeroAleatorio;
    do {
        NumeroAleatorio = Math.floor(Math.random() * 10) + 1; // Genera un número aleatorio entre 1 y 10
    } while (NumerosSorteados.includes(NumeroAleatorio) && NumerosSorteados.length < 10); // Repite si el número ya fue sorteado y no se han sorteado todos los números

    if (NumerosSorteados.length < 10) { // Verifica si aún hay números disponibles para sortear
        NumerosSorteados.push(NumeroAleatorio); // Agrega el número sorteado al array
        AsignarTextoElemento('#numero-sorteado', `Número sorteado: ${NumeroAleatorio}`); // Muestra el número sorteado en el HTML
    } else {
        AsignarTextoElemento('#numero-sorteado', 'Todos los números del 1 al 10 han sido sorteados.'); // Mensaje cuando se han sorteado todos los números
    }
    return;
}