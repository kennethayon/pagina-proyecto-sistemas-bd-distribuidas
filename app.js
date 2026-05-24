// === CONFIGURACIÓN DE TU SERVIDOR ===
const API_URL = "https://sistema-papeleria.onrender.com";

// === 1. FUNCIÓN DE REGISTRO ===
async function registrarUsuario() {
    const nombre = document.getElementById('reg_nombre').value;
    const usuario = document.getElementById('reg_usuario').value;
    const correo = document.getElementById('reg_correo').value;
    const contrasena = document.getElementById('reg_password').value;

    if (!nombre || !usuario || !correo || !contrasena) {
        alert("Por favor, llena todos los campos del registro.");
        return;
    }

    const respuesta = await fetch(`${API_URL}/registro`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, usuario, correo, contrasena })
    });

    const resultado = await respuesta.json();
    
    if (resultado.success) {
        alert(resultado.mensaje);
        // Regresa a la pantalla de login para que inicie sesión
        document.getElementById('form-login').classList.remove('hidden');
        document.getElementById('form-registro').classList.add('hidden');
    } else {
        alert(resultado.mensaje);
    }
}

// === 2. FUNCIÓN DE INICIO DE SESIÓN ===
async function iniciarSesion() {
    const usuario = document.getElementById('login_usuario').value;
    const contrasena = document.getElementById('login_password').value;

    if (!usuario || !contrasena) {
        alert("Ingresa usuario y contraseña.");
        return;
    }

    const respuesta = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usuario, contrasena })
    });

    const resultado = await respuesta.json();

    if (resultado.success) {
        alert("¡Bienvenido " + resultado.nombre + "!");
        // Aquí ocurre la magia: Si los datos están bien, lo mandamos al menú
        window.location.href = "menu.html";
    } else {
        alert(resultado.mensaje);
    }
}