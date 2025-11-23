let asc = true;
document.getElementById("ordenarBtn").addEventListener("click", () => {
    const filas = Array.from(document.querySelectorAll("#tabla tr")).slice(1);
    filas.sort((a, b) => {
        const edadA = Number(a.children[1].textContent);
        const edadB = Number(b.children[1].textContent);
        return asc ? edadA - edadB : edadB - edadA;
    });
    const tabla = document.getElementById("tabla");
    filas.forEach(f => tabla.appendChild(f));0
    asc = !asc;
});