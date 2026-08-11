let totalAcumulado = 0.00;

// Función para actualizar la suma y reflejarla en el HTML
function actualizarTotal(precio) {
    totalAcumulado += precio;
    document.getElementById("precio-total").innerText = totalAcumulado.toFixed(2);
}

// Función para agregar la fruta visualmente y sumar su precio
function agregarFruta(nombre, color, precio) {
    var vaso = document.getElementById("vaso-contenido");
    var bloque = document.createElement("div");
    bloque.className = "bloque-fruta-efecto";
    bloque.style.backgroundColor = color;
    bloque.innerText = nombre;
    vaso.appendChild(bloque);

    actualizarTotal(precio);
}

// Función para aplicar aderezos/toppings y sumar su precio
function agregarAderezo(tipo, precio) {
    let agregado = false;
    
    if (tipo === 'chamoy') {
        document.getElementById("capa-chamoy").style.height = "45px";
        agregado = true;
    }
    if (tipo === 'tajin') {
        document.getElementById("capa-tajin").style.opacity = "1";
        agregado = true;
    }
    if (tipo === 'limon') {
        document.getElementById("capa-limon").style.height = "25px";
        agregado = true;
    }

    if (agregado) {
        actualizarTotal(precio);
    }
}

// Función para reiniciar el vaso y poner el total a cero
function vaciarVaso() {
    // Vacía los elementos del vaso visual
    document.getElementById("vaso-contenido").innerHTML = "";
    document.getElementById("capa-chamoy").style.height = "0px";
    document.getElementById("capa-tajin").style.opacity = "0";
    document.getElementById("capa-limon").style.height = "0px";

    // Reinicia el contador de dinero
    totalAcumulado = 0.00;
    document.getElementById("precio-total").innerText = "0.00";
}