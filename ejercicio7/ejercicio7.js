fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data => {
        data.forEach(u => {
            const li = document.createElement("li");
            li.textContent = `${u.name} - ${u.email}`;
            document.getElementById("lista").appendChild(li);
        });
    });