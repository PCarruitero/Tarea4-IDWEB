fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => {
        data.forEach(u => {
            console.log(u.name);

            const li = document.createElement("li");
            li.textContent = u.name;
            document.getElementById("usuarios").appendChild(li);
        });
    });