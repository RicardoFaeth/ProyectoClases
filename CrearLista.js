  function render() {
      const ul = document.getElementById("lista");
      ul.innerHTML = "";

      items.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        ul.appendChild(li);
      });
    }