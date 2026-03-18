let contenido = document.getElementById("contenido");

let btnquienes_somos = document.getElementById("quienes_somos");
let btnmision_vision = document.getElementById("mision_vision");
let btngaleria_actividad = document.getElementById("galeria_actividad");
let btncalculadora_promedios = document.getElementById("calculadora_promedios");

// QUIENES SOMOS
btnquienes_somos.addEventListener("click", function () {
    contenido.innerHTML = `
    <p>¿QUIÉNES SOMOS?</p>
    <h3>
    Somos una institución educativa comprometida con la formación integral de nuestros estudiantes...
    </h3>

    <div class="imagen">
        <img src="WhatsApp Image 2026-03-16 at 11.34.46 AM.jpeg">
    </div>
    `;
});

// MISION Y VISION
btnmision_vision.addEventListener("click", function () {
    contenido.innerHTML = `
    <p>MISIÓN</p>
    <h3>
    Brindar una educación integral y de calidad...
    </h3>

    <div class="imagen">
        <img src="PXL_20260311_145325050.MP.jpg">
    </div>

    <p>VISIÓN</p>
    <h3>
    Ser una institución educativa reconocida...
    </h3>

    <div class="imagen">
        <img src="PXL_20260311_145207922.PORTRAIT.ORIGINAL.jpg">
    </div>
    `;
});

// GALERIA
btngaleria_actividad.addEventListener("click", function () {
    contenido.innerHTML = `
    <p>FOGATA</p>
    <p>La fogata es una actividad donde los alumnos comparten...</p>
    `;
});

// CALCULADORA DE PROMEDIOS
btncalculadora_promedios.addEventListener("click", function () {
    contenido.innerHTML = `
        <h2>Calculadora de Promedios</h2>

        <input type="number" id="nota1" placeholder="Nota 1"><br><br>
        <input type="number" id="nota2" placeholder="Nota 2"><br><br>
        <input type="number" id="nota2" placeholder="Nota 3"><br><br>
        
        <button onclick="calcularPromedio()">Calcular</button>

        <p id="resultado"></p>
    `;
});

// FUNCION DE PROMEDIO
function calcularPromedio() {
    let n1 = parseFloat(document.getElementById("nota1").value);
    let n2 = parseFloat(document.getElementById("nota2").value);
    let n3 = parseFloat(document.getElementById("nota2").value);
    let n4 = parseFloat(document.getElementById("nota2").value);

    if (isNaN(n1) || isNaN(n2)) {
        document.getElementById("resultado").innerText = "Ingresa valores válidos";
        return;
    }

    let promedio = (n1 + n2 + n3 + n4) / 4;

    document.getElementById("resultado").innerText = "Promedio: " + promedio;
}