// Filtrar cursos entre Todos, Ciencias Básicas, Electrónica, Gratis y PRO
function filtrar(criterio, botonPresionado) {
    const tarjetas = document.querySelectorAll('.card');
    const botones = document.querySelectorAll('.filtro-btn');

    botones.forEach(btn => btn.classList.remove('activo'));
    if (botonPresionado) {
        botonPresionado.classList.add('activo');
    }

    tarjetas.forEach(tarjeta => {
        const tipo = tarjeta.getAttribute('data-tipo');
        const etapa = tarjeta.getAttribute('data-etapa');

        const coincide =
            criterio === 'todos' ||
            tipo === criterio ||
            etapa === criterio;

        tarjeta.style.display = coincide ? 'flex' : 'none';
    });
}

// Buscador rápido en el lobby
function buscarContenido() {
    const texto = document.getElementById('buscador').value.toLowerCase().trim();
    const tarjetas = document.querySelectorAll('.card');

    tarjetas.forEach(tarjeta => {
        const titulo = tarjeta.querySelector('h3').innerText.toLowerCase();
        const desc = tarjeta.querySelector('p').innerText.toLowerCase();

        if (texto === '' || titulo.includes(texto) || desc.includes(texto)) {
            tarjeta.style.display = 'flex';
        } else {
            tarjeta.style.display = 'none';
        }
    });
}

// Simulación de modales de acceso
function abrirModal(tipo) {
    if (tipo === 'login') {
        alert('Aquí se abrirá el formulario de Inicio de Sesión para estudiantes.');
    } else {
        alert('Aquí se abrirá el registro gratuito para acceder a los cursos base.');
    }
}
