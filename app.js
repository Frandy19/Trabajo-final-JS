const boton = document.getElementById('btn-cargar');
const contenedor = document.getElementById('contenedor');
const mensajeError = document.getElementById('mensaje-error');

boton.addEventListener('click', obtenerUsuarios);

function obtenerUsuarios() {

    contenedor.innerHTML = '';
    mensajeError.classList.add('oculto');

    fetch('https://jsonplaceholder.typicode.com/users')
        .then(respuesta => {

            if (!respuesta.ok) {
                throw new Error('Error en la red');
            }
            return respuesta.json();
        })
        .then(datos => {
            mostrarDatos(datos);
        })
        .catch(error => {
            console.log(error);
            mensajeError.classList.remove('oculto');
        });
}

function mostrarDatos(usuarios) {
    usuarios.forEach(usuario => {
        const div = document.createElement('div');
        div.className = 'tarjeta';

        const nombre = document.createElement('h3');
        nombre.textContent = usuario.name;

        const email = document.createElement('p');
        email.textContent = usuario.email;

        div.appendChild(nombre);
        div.appendChild(email);

        contenedor.appendChild(div);
    });
}