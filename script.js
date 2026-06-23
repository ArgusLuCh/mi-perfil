// 1. Variable que guarda el número actual (puede cambiar, por eso "let")
let contador = 0;

// 2. Buscamos los elementos del HTML por su id
const titulo = document.getElementById("titulo");
const botonSumar = document.getElementById("botonSumar");
const botonReset = document.getElementById("botonReset");
const botonRestar = document.getElementById("botonRestar");

// 3. Cuando hagan click en "Sumar +1"...
botonSumar.addEventListener("click", function () {
  contador = contador + 1;           // sumamos 1 al contador
  titulo.textContent = "Contador: " + contador;  // actualizamos el texto
  console.log("Contador actual:", contador);     // lo vemos en consola
});

// 4. Cuando hagan click en "Reiniciar"...
botonReset.addEventListener("click", function () {
  contador = 0;
  titulo.textContent = "Contador: " + contador;
});

botonRestar.addEventListener("click", function () {
  contador = contador - 1;           // restamos 1 al contador
  titulo.textContent = "Contador: " + contador;  // actualizamos el texto
  console.log("Contador actual:", contador);     // lo vemos en consola
});

// 1. Nuestro "array de objetos" — como una tabla
const tareas = [
  { id: 1, nombre: "Aprender HTML y CSS", completada: true },
  { id: 2, nombre: "Aprender JavaScript", completada: true },
  { id: 3, nombre: "Hacer mi primer CRUD", completada: false },
  { id: 4, nombre: "Hacer una pagina web", completada: false },
  { id: 5, nombre: "Subir una pagina web funcional", completada: false },
  { id: 6, nombre: "Crear un repo en github", completada: false }
];

// 2. Buscamos el <ul> vacío
const contenedorTareas = document.getElementById("contenedorTareas");

// 3. Recorremos el array y por cada objeto, creamos un <li>
tareas.forEach(function (tarea) {
  const li = document.createElement("li");        // crea un <li> nuevo
  li.textContent = tarea.nombre;                   // le pone el texto

  if (tarea.completada) {
    li.style.textDecoration = "line-through" ;      // tachado si está completada
    li.style.color = "#ff0000";
    li.textContent = "✅" + tarea.nombre;
  }
    else {
      li.textContent = "⬜" + tarea.nombre;
    }

  contenedorTareas.appendChild(li);                 // lo agrega al <ul>
});

// Sección de usuarios desde API
const contenedorUsuarios = document.getElementById("contenedorUsuarios");

console.log("Pidiendo datos...");
async function obtenerUsuarios() {
  const respuesta = await fetch("https://jsonplaceholder.typicode.com/users");
  const usuarios = await respuesta.json();
  console.log(usuarios);

  usuarios.forEach(function(usuario) {
    const li = document.createElement("li");
    li.textContent = "👤 " + usuario.name + " — " + usuario.email;
    contenedorUsuarios.appendChild(li);
  });
}

obtenerUsuarios();