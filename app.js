// Primero capturo los elementos del HTML que voy a manipular. 
// Los guardo en variables para tener el control de los botones, el buscador, el contenedor y mi loader.
const botonCargar = document.getElementById('load-btn');
const entradaBusqueda = document.getElementById('search-input');
const contenedorUsuarios = document.getElementById('user-grid');
const indicadorCarga = document.getElementById('loader');

// Creo esta lista vacia para guardar los datos que me traiga la API.
// Esto me permite filtrar a los usuarios después sin tener que volver a llamar a la API.
let listaDeUsuarios = []; 

// Aquí creé la función principal para obtener la información.
function obtenerUsuarios() {
    // Lo primero que hago es mostrar mi loader y limpiar la pantalla 
    // para que el usuario sepa que mi aplicación está trabajando.
    indicadorCarga.classList.remove('hidden');
    contenedorUsuarios.innerHTML = '';

    // Uso fetch() para conectarme a la URL de la API y pedir los datos.
    /* 
        Esto genera una Promesa: mi código espera a que el servidor responda. Esto es basicamente el concepto de una Promesa en JavaScript: 
        una operación que puede completarse en el futuro, y que puede tener éxito (resolverse) o fallar (rechazarse). 
        En este caso fetch() devuelve una Promesa que se resuelve cuando el servidor responde con los datos. 
        Mientras tanto, mi código no se bloquea y puede seguir ejecutándose, lo que es fundamental para mantener la fluidez de la aplicación.
    */

    fetch('https://jsonplaceholder.typicode.com/users') 
        .then(respuesta => {
            // Reviso si la conexión fue exitosa. Si no lanzo un error.
            if (!respuesta.ok) throw new Error('No se pudo conectar con el servidor');
            
            // Si todo está bien, transformo la respuesta a formato JSON para poder leerla.
            return respuesta.json(); 
        })
        .then(datos => {
            // Guardo los datos en mi variable global y llamo a mi función para dibujarlos.
            listaDeUsuarios = datos; 
            dibujarTarjetas(listaDeUsuarios); 
        })
        .catch(error => {
            // Si algo falla (como el internet, por ejemplo), capturo el error y muestro un mensaje.
            console.error('Detalle del error:', error);
            contenedorUsuarios.innerHTML = `<p style="color:red">Hubo un problema al cargar tu red de crecimiento.</p>`;
        })
        .finally(() => {
            // Sin importar si hubo éxito o error, oculto el indicador de carga al terminar.
            indicadorCarga.classList.add('hidden');
        });
}

// Esta función la diseñé para construir visualmente las tarjetas en el navegador.
function dibujarTarjetas(usuarios) {
    // Limpio el contenedor antes de agregar contenido nuevo.
    contenedorUsuarios.innerHTML = ''; 

    // Si la búsqueda no arroja resultados, muestro un mensaje de "no encontrado".
    if (usuarios.length === 0) {
        contenedorUsuarios.innerHTML = '<p class="empty-state">No encontré coincidencias para tu búsqueda.</p>';
        return;
    }

    // Recorro el arreglo de usuarios y, por cada uno, creo un elemento "div" dinámicamente.
    usuarios.forEach(usuario => {
        const tarjeta = document.createElement('div');
        tarjeta.classList.add('card');

        // Inyecto el contenido HTML con los datos específicos de la API (nombre, email, etc.)
        tarjeta.innerHTML = `
            <h3>${usuario.name}</h3>
            <p><strong>📧 Email:</strong> ${usuario.email}</p>
            <p><strong>📍 Ciudad:</strong> ${usuario.address.city}</p>
            <p><strong>💼 Empresa:</strong> ${usuario.company.name}</p>
            <p><strong>📞 Tel:</strong> ${usuario.phone}</p>
            <p><strong>🌐 Web:</strong> ${usuario.website}</p>
            <span class="tag">ESTUDIANDE ITLA</span>
        `;
        
        // Agrego la tarjeta terminada al contenedor principal de mi página.
        contenedorUsuarios.appendChild(tarjeta);
    });
}

// Configuré este evento para que el buscador funcione en tiempo real mientras escribo.
entradaBusqueda.addEventListener('input', (evento) => {
    // Convierto lo que escribo a minúsculas para que la búsqueda sea precisa.
    const busqueda = evento.target.value.toLowerCase();
    
    // Filtro mi lista original comparando el nombre de los usuarios con mi búsqueda.
    const filtrados = listaDeUsuarios.filter(u => 
        u.name.toLowerCase().includes(busqueda)
    );
    
    // Vuelvo a ejecutar mi función de dibujo pero solo con los usuarios filtrados.
    dibujarTarjetas(filtrados);
});

// IMPORTANTISIMO, le asigno la función de carga al clic del botón principal.
botonCargar.addEventListener('click', obtenerUsuarios);
