//Hecho por rodrigo y tristan 
let total = 0;


const boton = document.getElementById("corazon");
const mensaje = document.getElementById("mensaje");


boton.addEventListener("click", function() {
    if (total == 0) {
        total = total + 1;
        mensaje.textContent = "Te gusta";
    } else if (total == 1) {
        total = total - 1;
        mensaje.textContent = "Ya no te gusta";
    }
});
