document.getElementById("agregarBtn").addEventListener("click", () => {
    const texto = document.getElementById("tareaInput").value;
    if (texto === "") return;
    const li = document.createElement("li");
    li.textContent = texto;
    const btn = document.createElement("button");
    btn.textContent = "Eliminar";
    btn.addEventListener("click", () => {
        li.remove();
    });
    li.appendChild(btn);
    document.getElementById("lista").appendChild(li);
});