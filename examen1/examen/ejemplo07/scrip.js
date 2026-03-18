let boton = document.getElementById("btnCalcular");

boton.addEventListener("click", function () {
    let n1 = Number(document.getElementById("nota1").value);
    let n2 = Number(document.getElementById("nota2").value);
    let n3 = Number(document.getElementById("nota3").value);
    let n4 = Number(document.getElementById("nota4").value);

    let salida = document.getElementById("resultado");

    let promedio = (n1 + n2 + n3 + n4) / 4;

    if (promedio >= 60) {
        salida.textContent = "Promedio: " + promedio + " - Aprobado";
        salida.style.color = "green";
    } else {
        salida.textContent = "Promedio: " + promedio + " - Reprobado";
        salida.style.color = "red";
    }
});
    