
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", function() {
    console.log("Navegando a: " + this.textContent);
  });
});
let total = 0;
let lista = document.getElementById("lista");
let totalTexto = document.getElementById("total");

function agregar(nombre, precio) {
  let item = document.createElement("li");
  item.textContent = nombre + " - $" + precio;
  lista.appendChild(item);

  total += precio;
  totalTexto.textContent = total;
}

function calcular() {
  let cantidad = document.getElementById("cantidad").value;
  let resultado = cantidad * 8000;
  document.getElementById("resultado").textContent = 
    "Total: $" + resultado;
}