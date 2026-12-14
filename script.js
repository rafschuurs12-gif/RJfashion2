let cart = 0;
let total = 0;


function addCart(price){

cart++;

total += price;


document.getElementById("cart-count").innerHTML = cart;

document.getElementById("cart-items").innerHTML =
cart + " product(en) toegevoegd";


document.getElementById("total").innerHTML = total;

}



function openCart(){

document.getElementById("cart-box").style.display="block";

}



function closeCart(){

document.getElementById("cart-box").style.display="none";

}