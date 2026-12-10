//Actividad 13 resuelta: Calculadora

//PASO 1: Variables

let contador = 0;
let detalleVisible = false;

//Constantes (no se modifica)
const pi = 3.14;
const gravedad = 9.8;

//Obteniendo el texto que el usuario ha introducido en los campos del formulario
let texto1 = document.getElementById("nota1").value;
let texto2 = document.getElementById("nota2").value;
let texto3 = document.getElementById("nota3").value;

//Primera funcion vamos a calcular la media

function calcularMedia() {

    //Que no tengamos datos en blanco

    if (texto1 === "" || texto2 === "" || texto3 === "") {
        document.getElementById("resultado").textContent = "ERROR: Introduce 3 notas.";

    } else {
        let nota1 = Number(texto1);
        let nota2 = Number(texto2);
        let nota3 = Number(texto3);
        // Controlar que las notas sean de 0 a 10

        if (nota1 < 0 || nota1 > 10 || nota2 < 0 || nota2 > 10 || nota3 < 0 || nota3 > 10) {
            document.getElementById("resultado").textContent = "ERROR: Las notas deben estar entre 0 y 10.";


        } else {

            //Calcular la media

            let media = (nota1 + nota2 + nota3) / 3;

            //Que nos diga la calificación

            let mensaje = "";

            if (media < 5) {
                mensaje = " Suspenso";

            } else if (media < 7) {
                mensaje = " Aprobado";

            } else if (media < 9) {
                mensaje = " Notable";

            } else {
                mensaje = " Sobresaliente";

            }

            document.getElementById("resultado").textContent = "La media es "+media+mensaje;



        }
    }

}


