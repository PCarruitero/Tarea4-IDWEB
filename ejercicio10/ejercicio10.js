document.getElementById("form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const datos = {
        nombre: e.target.nombre.value,
        email: e.target.email.value
    };
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos)
    });
    const data = await response.json();
    document.getElementById("mensaje").textContent = "Datos enviados correctamente";
});