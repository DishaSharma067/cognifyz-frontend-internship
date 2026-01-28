fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data => {
        const list = document.getElementById("userList");
        if (!list) return;

        data.forEach(user => {
            const li = document.createElement("li");
            li.textContent = user.name;
            list.appendChild(li);
        });
    });

    let darkMode = true;

function changeColor() {
    if (darkMode) {
        document.body.style.background =
            "linear-gradient(135deg, #0a0f1c, #1c2b3a, #2b3f55)";
    } else {
        document.body.style.background =
            "linear-gradient(135deg, #050b14, #0b1c2d, #102a43)";
    }
    darkMode = !darkMode;
}

document.getElementById("contactForm")
.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const error = document.getElementById("error");

    if (name === "" || email === "") {
        error.textContent = "All fields are required!";
        error.style.color = "red";
    } else {
        error.textContent = "Form submitted successfully!";
        error.style.color = "lightgreen";
    }
});
