let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

function asignarTextoElemeno (elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;

}
function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
  
    if (numeroDeUsuario === numeroSecreto){
        asignarTextoElemeno("p", `Acertaste el numero en ${intentos} ${(intentos === 1) ? "vez" : "veces"}`);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else {
        //El usuario no acertó
        if (numeroDeUsuario > numeroSecreto){
            asignarTextoElemeno("p", "El número secreto es menor");
        } else {
            asignarTextoElemeno("p", "El numero secreto es mayor");
        }
        intentos++;
        limpiarCaja(); 
    }
    return;
}

function limpiarCaja(){
    document.querySelector("#valorUsuario").value = "";
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    // si ya sorteamos todos los numeros
    if(listaNumerosSorteados.length == numeroMaximo){
    asignarTextoElemeno("p", "Ya se sortearon todos los númeross posibles");
    } else {
 // si el numero generado esta inclido en la lista hacemos una operacion si no hacemos lo otro
    if(listaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto();
        } else {
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
        }
    }
}

function condicionesIniciales(){
    asignarTextoElemeno("h1","Juego del número secreto!");
    asignarTextoElemeno("p",`Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
    console.log("Número secreto:", numeroSecreto);
}

function reiniciarJuego(){
    //limpiar juego
    limpiarCaja();
    //indicar mensaje de intervalo de números
   condicionesIniciales();
    //generar el numero aleatorio
    document.querySelector("#reiniciar").setAttribute("disabled", "true");
}

condicionesIniciales();


//Bueno