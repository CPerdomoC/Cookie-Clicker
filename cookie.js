// --- VARIABLES ---
let galletas = 0;
let fuerzaClic = 1;
let costoMejora = 10;

// --- REFERENCIAS HTML ---
const displayContador = document.getElementById('contador');
const displayFuerza = document.getElementById('fuerza');
const displayCosto = document.getElementById('costo-mejora');
const btnClick = document.getElementById('btn-click');
const btnMejorar = document.getElementById('btn-mejorar');

// --- ACTUALIZAR PANTALLA ---
function actualizarDatos() {
    displayContador.innerText = galletas;
    displayFuerza.innerText = fuerzaClic;
    displayCosto.innerText = costoMejora;

    // Habilitar o deshabilitar botón según si te alcanza
    if (galletas >= costoMejora) {
        btnMejorar.disabled = false;
        // Cambio visual simple: Texto normal
        btnMejorar.style.opacity = "1"; 
    } else {
        btnMejorar.disabled = true;
        // Cambio visual simple: Texto un poco transparente
        btnMejorar.style.opacity = "0.6"; 
    }
}

// --- LOGICA DE CLIC EN GALLETA ---
btnClick.addEventListener('click', () => {
    galletas = galletas + fuerzaClic;
    actualizarDatos();
});

// --- LOGICA DE COMPRA (Aquí subimos el precio) ---
btnMejorar.addEventListener('click', () => {
    if (galletas >= costoMejora) {
        // 1. Te cobramos
        galletas = galletas - costoMejora;

        // 2. Te damos la mejora
        fuerzaClic = fuerzaClic + 1;

        // 3. SUBIMOS EL PRECIO (La parte importante)
        // Multiplicamos el costo actual por 1.5
        costoMejora = Math.round(costoMejora * 1.5);

        // 4. Actualizamos todo
        actualizarDatos();
    }
});

actualizarDatos();