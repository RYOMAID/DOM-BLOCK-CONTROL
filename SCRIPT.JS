const titulo = document.getElementById("titulo");
const boton = document.getElementById("boton");

boton.addEventListener("click", function() {
  titulo.textContent = "Adios";
  titulo.style.color = "red";
});