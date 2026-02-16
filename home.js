const bt1 =document.querySelector("button");
const photo = document.querySelector("img");
//const listAddrs = [
//    "https://plus.unsplash.com/premium_photo-1708834155836-4eec278332b6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyfHx8ZW58MHx8fHx8",
    //"https://unsplash.com/photos/a-table-topped-with-plates-and-bowls-filled-with-food-akKH_gHzzPA",
//]
function changes(){
    photo.setAttribute("src", "Screenshot_20251026_172307")
}
bt1.addEventListener("click",changes);