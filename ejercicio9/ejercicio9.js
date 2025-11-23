async function obtenerDatos(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Error en la petición");
        }
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error("Ocurrió un error:", error);
    }
}
obtenerDatos("https://jsonplaceholder.typicode.com/users");
obtenerDatos("https://jsonplaceholder.typicode.com/NOEXISTE");