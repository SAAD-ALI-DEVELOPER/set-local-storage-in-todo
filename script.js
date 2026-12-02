
let input = document.getElementById("itemInput");
let button = document.getElementById("addBtn");
let ul = document.getElementById("myList");
let clearBtn = document.getElementById("clearBtn");


let todos = JSON.parse(localStorage.getItem("todos")) || [];



function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}



function showTodos() {

    ul.innerHTML = "";

    todos.forEach(function (value, index) {

        let li = document.createElement("li");

        li.textContent = value;
        li.className = "forli";

        let deleteBtn = document.createElement("button");

        deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';

        deleteBtn.addEventListener("click", function () {

            todos.splice(index, 1);

            saveTodos();
            showTodos();

        });

        li.appendChild(deleteBtn);
        ul.appendChild(li);

    });

}



button.addEventListener("click", function () {

    let value = input.value.trim();

    if (value === "") {
        alert("Please enter something!");
        return;
    }

    todos.push(value);

    saveTodos();
    showTodos();

    input.value = "";
    input.focus();

});



clearBtn.addEventListener("click", function () {

    todos = [];

    localStorage.removeItem("todos");

    showTodos();

});



input.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        button.click();
    }

});



showTodos();
