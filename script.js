function login() {
    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;

    fetch("/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({username: user, password: pass})
    })
    .then(res => res.json())
    .then(data => {
        if (data.token) {
            localStorage.setItem("token", data.token);
            window.location.href = "/dashboard";
        } else {
            document.getElementById("msg").innerText = data.error;
        }
    });
}

function signup() {
    let user = document.getElementById("signupUser").value;
    let pass = document.getElementById("signupPass").value;

    fetch("/signup", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({username: user, password: pass})
    })
    .then(res => res.json())
    .then(data => {
        if (data.message === "Signup successful") {
            window.location.href = "/login";
        } else {
            document.getElementById("msg").innerText = data.error;
        }
    });
}

function loadTasks() {
    fetch("/tasks", {
        headers: {
            "Authorization": "Bearer " + localStorage.getItem("token")
        }
    })
    .then(res => res.json())
    .then(data => {
        let list = document.getElementById("taskList");
        list.innerHTML = "";

        data.forEach(task => {
            let li = document.createElement("li");
            li.innerHTML = `
                ${task.text}
                <span>
                   <button onclick="editTask(${task.id}, '${encodeURIComponent(task.text)}')">Edit</button>
                   <button onclick="deleteTask(${task.id})">Del</button>
                </span>
            `;
            list.appendChild(li);
        });
    });
}

function addTask() {
    let text = document.getElementById("taskInput").value;

    fetch("/tasks", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + localStorage.getItem("token")
        },
        body: JSON.stringify({text: text})
    })
    .then(res => res.json())
    .then(data => {
        loadTasks();
        document.getElementById("taskInput").value = "";
    });
}

function editTask(id, encodedText) {
    let oldText = decodeURIComponent(encodedText);

    let newText = prompt("Edit your task:", oldText);

    if (!newText === null || newText.trim() === "") return;

    fetch("/tasks/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + localStorage.getItem("token")
        },
        body: JSON.stringify({text: newText})
    })
    .then(() => loadTasks());
}


function deleteTask(id) {
    fetch("/tasks/" + id, {
        method: "DELETE",
        headers: {
            "Authorization": "Bearer " + localStorage.getItem("token")
        }
    })
    .then(() => loadTasks());
}

function logout() {
    localStorage.removeItem("token");
    window.location.href = "/login";
}