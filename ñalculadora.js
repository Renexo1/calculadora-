let pantalla = document.getElementById("pantalla");

let historial = document.getElementById("historial"); 

let ultimoResultado = null;

function mostrar(valor) {
    pantalla.value += valor;
}

function operar(operador) {
    pantalla.value += " " + operador + " ";
}

function resultado() {
    try {
        // Uso try catch por que java script usa ** para las potencias en lugar del triangulito
        let expresion = pantalla.value.replace(/\^/g,"**");
        let igual = eval(expresion);
        historial.innerHTML += pantalla.value + " = " + igual + "<br>";
        pantalla.value = igual;
        ultimoResultado = igual; 
     
    } catch (e) {
        console.log(e);
        pantalla.value = "ERRORSOTE";
    }

}

function porcentaje() {
    if (pantalla.value !== "") {
        let valor = eval(pantalla.value) /100;
        historial.innerHTML += pantalla.value + " %= " + valor + "<br>";
        pantalla.value = valor;
    }
}

function raiz() {
    if (pantalla.value !== "") {
        let valor = Math.sqrt(eval(pantalla.value));
        historial.innerHTML += "√ ("+ pantalla.value +") =" + valor + "<br>";
        pantalla.value = valor; 
    }
}

function pi() {
    pantalla.value = Math.PI.toFixed(4);
    historial.innerHTML += "π =" + pantalla.value + "<br>"
}

function sin() {
    if (pantalla.value !== "") {
        let valor = Math.sin(parseFloat(pantalla.value)*Math.PI /180);
        historial.innerHTML += "sin("+ pantalla.value +")=" + valor + "<br>";
        pantalla.value = valor;
    }
}

function cos() {
    if (pantalla.value !== "") {
        let valor = Math.cos(parseFloat(pantalla.value)*Math.PI /180);
        historial.innerHTML += "cos("+ pantalla.value +")=" + valor + "<br>";
        pantalla.value = valor;
    }
}

function tan() {
    if (pantalla.value !== "") {
        let valor = Math.tan(parseFloat(pantalla.value)*Math.PI /180);
        historial.innerHTML += "tan("+ pantalla.value +")=" + valor + "<br>";
        pantalla.value = valor;
    }
}

function log() {
    if (pantalla.value !== "") {
        let valor = Math.log10(eval(pantalla.value));
        historial.innerHTML += "log("+ pantalla.value +")=" + valor + "<br>";
        pantalla.value = valor;
    }
}

function fraccion() {
    let partes = pantalla.value.split("/");
    if (partes.length === 2) {
        let a = parseFloat(partes[0]);
        let b = parseFloat(partes[1]);
    
    if (b !== 0) {
        let igual = a / b;
        historial.innerHTML += a + "/" + b + "=" + igual + "<br>"
        pantalla.value = igual;
    }
    else {pantalla.value = "Error Garrafal";}

    }
    else {pantalla.value = "Escribir en forma a/b";}
}
    
function borrar() {
    pantalla.value = "";
}

function potencia() {
    pantalla.value += "^";
}