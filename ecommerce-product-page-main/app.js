
const minus = document.querySelector("main section > div > aside img[alt='minus']");
const plus = document.querySelector("main section > div > aside img[alt='plus']");
const showCount = document.querySelector("main section > div > aside a");
const product = document.querySelector("main section img");
const navImage = document.querySelectorAll("main section > nav img");
const addToCart = document.getElementById("addToCart");
const showcart = document.querySelector("#showcart");
const cart = document.querySelector("#cart");
const dropDown = document.getElementById("dropDown");
const cartFill = document.getElementById("cartFill");
const cartEmpty = document.getElementById("cartEmpty");
const quant = document.querySelector("#cartFill > div > nav > label");
const total = document.getElementById("total");
const iconDelete = document.querySelector("#delete");
const wrapperImage = document.querySelectorAll("#wrapper section article > nav img");
const wrapperProduct = document.querySelector("#wrapper section article div img + img");
const cancel = document.querySelector("#cancel");
const wrapper = document.getElementById("wrapper");
const container = document.getElementById("container");
const previous = document .getElementById("previous");
const menu = document.getElementById("menu");
const next = document.getElementById("next");
const close = document.getElementById("close");
const mobile = document.getElementById("mobile");

let count = 0;
let counter = 0;

menu.onclick = function(){
    mobile.style.display = "block";
}
close.onclick = function(){
    mobile.style.display = "none";
}
next.onclick = function(){
    counter++;
    if(counter == 1){
        wrapperProduct.src = " images/image-product-2.jpg"
    }else if(counter == 2){
        wrapperProduct.src = "images/image-product-3.jpg"
    }else if(counter === 3){
        wrapperProduct.src = "images/image-product-4.jpg";
    }else{
        counter = 4;
    }
}
previous.onclick = function(){
   counter--;
    if(counter == 3){
        wrapperProduct.src = " images/image-product-3.jpg"
    }else if(counter == 2){
        wrapperProduct.src = "images/image-product-2.jpg"
    }else if(counter === 1){
        wrapperProduct.src = "images/image-product-1.jpg";
    }else{
        wrapperProduct.src = "images/image-product-4.jpg"
        counter = 0;
    } 
}
wrapperImage.forEach(items => {
    items.onclick = function(){
        wrapperProduct.src = items.src;
        wrapperImage.forEach(i => i.classList.remove("active"));
        items.classList.add("active");
    }
});
product.onclick = function(){
    wrapper.style.display = "flex";
    container.style.opacity = "0.2";
}

cancel.onclick = function(){
    wrapper.style.display = "none";
    container.style.display = "block"
    container.style.opacity = "1";
}

iconDelete.onclick = function(){
    dropDown.style.display = "none";
    count = 0;
    showCount.innerHTML = "0";
    showcart.innerHTML = "0";
}
cart.onclick = function(){
    quant.innerHTML = `x ${count}`;
    total.innerHTML = "$" + 125 * count;
    if(count === 0){
        dropDown.style.display ="block";
        cartFill.style.display = "none";
        cartEmpty.style.display = "flex";
    }else{
        dropDown.style.display = "block";
        cartEmpty.style.display = "none";
    }
}
addToCart.onclick = function(){
    showcart.style.display = "block";
    showcart.innerHTML = `${count}`;
}

plus.onclick = function(){
    count++;
    showCount.innerHTML = `${count}`;
    dropDown.style.display = "none";
}
minus.onclick = function(){
    dropDown.style.display = "none";
    if(count > 0){
        count--;
        showCount.innerHTML = `${count}`;
    }
}

navImage.forEach(item =>
    item.onclick = function(){
        product.src = item.src;
        navImage.forEach(i => i.classList.remove("active"));
        item.classList.add("active");
    }
)