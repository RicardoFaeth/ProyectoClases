const items = [];

    function agregar() {
      const input = document.getElementById("productoInput");
      const producto = input.value.trim();

      if (producto === "") {
        alert("Escribe un producto");
        return;
      }

      items.push(producto);
      input.value = ""; // limpiar textbox
      render();
    }