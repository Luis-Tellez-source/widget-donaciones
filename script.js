const boton = document.getElementById("botonDonacion");

const fondo = document.getElementById("fondo");

const cerrar = document.getElementById("cerrar");

boton.onclick = () => {

    fondo.style.display = "flex";

}

cerrar.onclick = () => {

    fondo.style.display = "none";

}

fondo.onclick = (e)=>{

    if(e.target==fondo){

        fondo.style.display="none";

    }

}