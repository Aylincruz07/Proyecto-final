       
       //Animacion inicio
       document.getElementById("botonBienvenida").addEventListener("click", () => {
    setTimeout(() => {
        document.getElementById("sobre-mi").scrollIntoView({
            behavior: "smooth"
        });
    }); 
});
    //formulario para publicar
    const btn = document.getElementById("boton_Publicar");
    const texto = document.getElementById("textoBlog");
    const contenedor = document.getElementById("mensajes_Nuevos");

    btn.addEventListener("click", () => {
        const contenido = texto.value.trim();

        if (contenido === "") {
            alert("Escribe algo para publicar:");
            return;
        }

        const nuevo = document.createElement("div");
        nuevo.classList.add("mensaje");
        nuevo.innerHTML = `<p>${contenido}</p>`;

        contenedor.appendChild(nuevo);

        texto.value = "";
    });
