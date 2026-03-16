let todos = JSON.parse(localStorage.getItem("myTodos")) || [
    { id: 1, task: "Mua bánh chưng", done: false },
    { id: 2, task: "Dọn nhà đón Tết", done: false },
    { id: 3, task: "Gói bánh chưng", done: false },
    { id: 4, task: "Trang trí nhà cửa bằng hoa mai, hoa đào", done: false },
    { id: 5, task: "Mua phong bao lì xì", done: false },
    { id: 6, task: "Chuẩn bị mâm ngũ quả", done: false },
];

function renderToDoList() {

    let str = "";

    for (let i = 0; i < todos.length; i++) {

        let statusClass = todos[i].done ? "done" : "";

        str += `
<div class="card ${statusClass}">

    <div class="left">
        <input type="checkbox"
            ${todos[i].done ? "checked" : ""}
            onchange="toggleTodo(${i})">

        <p class="text">${todos[i].task}</p>
    </div>

    <div class="right">
        <button class="edit-btn" onclick="editTodo(${i})">✏️</button>
        <button class="delete-btn" onclick="deleteTodo(${i})">🗑</button>
    </div>

</div>
`;
    }

    document.getElementById("list-product").innerHTML = str;
}

function toggleTodo(index) {

    todos[index].done = !todos[index].done;

    localStorage.setItem("myTodos", JSON.stringify(todos));

    renderToDoList();
}

function addTask() {

    const input = document.getElementById("taskInput");
    const value = input.value.trim();

    if (value === "") {
        alert("Vui lòng nhập công việc");
        return;
    }

    let newTodo = {
        id: todos.length + 1,
        task: value,
        done: false
    };

    todos.push(newTodo);

    localStorage.setItem("myTodos", JSON.stringify(todos));

    input.value = "";

    renderToDoList();
}

function deleteTodo(index) {

    todos.splice(index, 1);

    localStorage.setItem("myTodos", JSON.stringify(todos));

    renderToDoList();
}

/* chỉnh sửa */
function editTodo(index) {

    let newTask = prompt("Chỉnh sửa công việc:", todos[index].task);

    if (newTask !== null && newTask.trim() !== "") {

        todos[index].task = newTask.trim();

        localStorage.setItem("myTodos", JSON.stringify(todos));

        renderToDoList();
    }
}
function deleteAll(){

    if(confirm("Bạn có chắc muốn xóa toàn bộ công việc không?")){

        todos = [];

        localStorage.setItem("myTodos", JSON.stringify(todos));

        renderToDoList();
    }
}

renderToDoList();