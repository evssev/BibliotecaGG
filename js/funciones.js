const formLogin = document.getElementById("formLogin");

if (formLogin) {
  formLogin.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const usuario = document.getElementById("usuarioLogin").value.trim();
    const clave = document.getElementById("claveLogin").value;
    const mensaje = document.getElementById("mensajeLogin");

   
    let valido = (usuario === "admin" && clave === "1234");

    
    const guardados = JSON.parse(localStorage.getItem("usuarios") || "[]");
    for (const u of guardados) {
      if (u.usuario === usuario && u.clave === clave) {
        valido = true;
      }
    }

    if (valido) {
      sessionStorage.setItem("sesion", usuario); 
      window.location.href = "usuarios.html";   
    } else {
      mensaje.textContent = "Usuario o contraseña incorrectos.";
    }
  });
}


const tablaUsuarios = document.getElementById("tablaUsuarios");

if (tablaUsuarios) {
  const sesion = sessionStorage.getItem("sesion");
  if (!sesion) {
    window.location.href = "index.html";
  } else {
    document.getElementById("saludo").textContent = "Bienvenido(a), " + sesion;
  }
}

const btnSalir = document.getElementById("btnSalir");

if (btnSalir) {
  btnSalir.addEventListener("click", function (evento) {
    evento.preventDefault();
    sessionStorage.removeItem("sesion");
    window.location.href = "index.html";
  });
}


const formRegistro = document.getElementById("formRegistro");

if (formRegistro) {
  formRegistro.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const respuesta = document.getElementById("respuestaRegistro");
    const clave = document.getElementById("claveRegistro").value;
    const confirma = document.getElementById("confirmaClave").value;
    const usuario = document.getElementById("usuarioRegistro").value.trim();

    
    if (clave !== confirma) {
      respuesta.innerHTML = '<div class="alert alert-danger">Las contraseñas no coinciden.</div>';
      return;
    }

    
    const guardados = JSON.parse(localStorage.getItem("usuarios") || "[]");

    // Validación: el usuario no debe existir
    for (const u of guardados) {
      if (u.usuario === usuario) {
        respuesta.innerHTML = '<div class="alert alert-danger">Ese usuario ya existe.</div>';
        return;
      }
    }


    guardados.push({
      nombre: document.getElementById("nombreCompleto").value,
      documento: document.getElementById("documento").value,
      correo: document.getElementById("correoRegistro").value,
      usuario: usuario,
      clave: clave
    });
    localStorage.setItem("usuarios", JSON.stringify(guardados));

    respuesta.innerHTML = '<div class="alert alert-success">¡Registro exitoso! Ya puedes iniciar sesión.</div>';
    formRegistro.reset();
  });
}
const formContacto = document.getElementById("formContacto");

if (formContacto) {
  formContacto.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nombre = document.getElementById("nombre").value;

    document.getElementById("respuestaContacto").innerHTML =
      '<div class="alert alert-success">Gracias, ' + nombre + '. Recibimos tu mensaje y te responderemos pronto.</div>';

    formContacto.reset();
  });
}