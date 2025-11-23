document.getElementById("agregarBtn").addEventListener("click", () => {
    const texto = document.getElementById("tareaInput").value;
    if (texto === "") return;
    const li = document.createElement("li");
    li.innerHTML = `${texto} <button class="eliminar">Eliminar</button>`;
    document.getElementById("lista").appendChild(li);
});
document.getElementById("lista").addEventListener("click", (event) => {
    if (event.target.classList.contains("eliminar")) {
        event.target.parentNode.remove();
    }
});