fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
        title: "Mi título",
        body: "Contenido del post",
        userId: 1
    })
})
.then(res => res.json())
.then(data => console.log(data));