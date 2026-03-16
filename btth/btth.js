//  Danh sách sản phẩm 
/*
Đang có danh sach sản phẩm : render theo html 
1. Tạo mảng chứa sản phẩm 
    
*/
let products = [
    {
        id :1, 
        name :"Sản phẩm 1", 
        price:5000, 

    }, 
    {
        id :2, 
        name :"Sản phẩm 2", 
        price:2000, 

    }, 
    {
        id :3, 
        name :"Sản phẩm 3", 
        price:3000, 

    }
    , 
    {
        id :3, 
        name :"Sản phẩm 3", 
        price:3000, 

    }
    , 
    {
        id :3, 
        name :"Sản phẩm 3", 
        price:3000, 

    }
    , 
    {
        id :3, 
        name :"Sản phẩm 3", 
        price:3000, 

    }
    , 

]; // tạo hàm hiển thị danh sách sản phẩm 

localStorage.setItem("products",JSON.stringify(products)); 

function renderProduct(){
    let str=""; 
    for(let i = 0 ; i<products.length; i++){
        str+= `<div class="product-card">
                    <img src="/img/banhchung.webp" alt="">
                    <h3>${products[i].name}</h3>
                    <p class="price">${products[i].price}</p>
                    <button class="btn-add" >Thêm vào giỏ</button>
                </div>`; 
    }; 
    document.getElementById("product-list").innerHTML =str ; 
} ; 
renderProduct(); 
