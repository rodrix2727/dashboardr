//Hecho por tristan y rodrigo 
function coloresToguapos() {
 

    let colorcito = document.getElementById("colorcito").value;
    let mensaje = "";
 
   
 
    if (colorcito === "") {
        document.getElementById("resultado").textContent = "ERROR: Selecciona un color.";
 
    } else {
 
        
 
        if (colorcito === "morado" || colorcito === "azul") {
            document.getElementById("resultado").textContent = "ERROR: Pon un color que tenga un semaforo";
 
        } else {
 
            if (colorcito === "rojo") {
                mensaje = " NO AVANZAR";
 
            } else if (colorcito === "amarillo") {
                mensaje = " Avanza con precaucion";
 
            } else if (colorcito === "verde") {
                mensaje = " Avanza";
            }
 
     
            document.getElementById("resultado").textContent = mensaje;
        }
    }
 
}