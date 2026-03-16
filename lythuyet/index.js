/*
    Local storage : Dịch vụ lưu trữ dữ liệu trên trình duyệt 
    Dung lượng : 
        local storage , session storage : tầm 5-10 MB : 1MB = 1024KB
        1 ảnh tầm 100kb 

        local storage : lưu dữ liệu mãi mãi : khi đóng trình duyệt, tắt máy .... dữ liệu không bị mất 
        session storage : phiên làm việc : nếu đóng trình duyệt và tắt máy dữ liệu sẽ bị mất . 

        CÁCH LƯU DỮ LIỆU : 
        THAO TÁC LÀM VIỆC (LẤY VỀ , CẬP NHẬT , XÓA)

        1.THAO TÁC LƯU DỮ LIỆU 
        localStorage.setItem("key:tên giá trị cần lưu","value:giá trị cần lưu"); 

        KHI LƯU DỮ LIỆU DẠNG OBJECT VÀ ARRAY THÌ CÁC EM PHẢI CHUYỂN SANG ĐỊNH DẠNG JSON.
        CÁCH CHUYỂN SANG ĐỊNH DẠNG JSON : JSON.stringify(giá trị)
                                        :JSON.parse (Giá trị lấy về); 
                2.lẤY DỮ LIỆU 
        localStorage.getItem("tên key"); 

        3.Xóa dữ liệu 
        Xóa 1 hàng :localStorage.removeItem(tên key); 
        Xóa hết : localStorage.clear(); 







*/
// let fullName = "Lê Minh Thu"; 
// localStorage.setItem("fullName",fullName); 
// let students = ["hoa","thu","my"]; 
// localStorage.setItem("sutdents",JSON.stringify(students)); 
// localStorage.clear(); 
let students = localStorage.getItem("students");

console.log("students", students);

let age = 18;
localStorage.setItem("age", age);
// localStorage.removeItem("age");
console.log(localStorage.getItem("fullname"));

// let products =[{
//     id:1 , 
//     name:"mì tôm", 
//     price : 5000, 
// }, 
// {
//     id:2 , 
//     name: "bim bim", 
//     price:150000,
// }]; 
localStorage.setItem("products",JSON.stringify(products)); 
console.log("products", JSON.parse(localStorage.getItem("products")));





