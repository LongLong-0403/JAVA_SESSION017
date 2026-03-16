const todos = [
    { id: 1, task: "Mua bánh chung", done: false },
    { id: 2, task: "Dọn nhà đón Tết", done: false },
    { id: 3, task: "Gói bánh chưng", done: false },
    { id: 4, task: "Trang trí nhà cứa bang hoa mai, hoa dao", done: false },
    { id: 5, task: "Mua phong bao lì xì", done: false },
    { id: 6, task: "Chuẩn bị mâm ngũ quả", done: false },
];
function renderToDoList() {
    str = "";
    
    for (let i = 0; i < todos.length; i++) {
        let statusClass = todos[i].done ? "done" : "";
        
        str += `<div class="card ${statusClass}">
            <input type="checkbox" 
                   ${todos[i].done ? "checked" : ""} 
                   onchange="toggleTodo(${i})">

            <p class="text">${todos[i].task}</p>
        </div>`
    };


    document.getElementById("list-product").innerHTML = str;

}



function toggleTodo(index) {
    todos[index].done = !todos[index].done;

    localStorage.setItem("myTodos", JSON.stringify(todos));
    renderToDoList();

}
renderToDoList();
localStorage.setItem("myTodos", JSON.stringify(todos)); 
