const items = [];

const input = document.getElementById("text_agregar_producto");
const boton = document.getElementById("btn_Agregar");

function agregar() {
  const producto = input.value.trim();

  if (!producto) {
    alert("Escribe un producto");
    return;
  }

  items.push(producto);
  input.value = "";
  Mostrar();
}


boton.addEventListener("click", agregar);
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    agregar();
  }
});



function eliminar(index) {
  items.splice(index, 1);
  Mostrar();
}



function Mostrar() {
  const ul = document.getElementById("lista");
  ul.innerHTML = "";

    items.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = item + "";

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "❌";
    btnEliminar.addEventListener("click", () => eliminar(index));

    

   
    li.appendChild(btnEliminar);
    ul.appendChild(li);
  
  });
}