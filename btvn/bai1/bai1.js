const todos = [
    { id: 1, task: "Mua bánh chung", done: false },
    { id: 2, task: "Dọn nhà đón Tết", done: false },
    { id: 3, task: "Gói bánh chưng", done: false },
    { id: 4, task: "Trang trí nhà cửa", done: false },
];
function renderToDoList(){
    str = "";
    for (let i = 0; i < todos.length; i++) {
        str += `<div class="card"><p class="text">🌸${todos[i].task}</p> <p class="text1">chưa làm</p></div>`
    };
    document.getElementById("list-product").innerHTML = str;

}
renderToDoList(); 
localStorage.setItem("myTodos",JSON.stringify(todos)); 