let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price){
    cart.push({name, price});
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert("Added to cart");
}

function updateCartCount(){
    let countEl = document.getElementById("cartCount");
    if(countEl){
        countEl.innerText = cart.length;
    }
}

function loadCart(){
    let list = document.getElementById("cartItems");
    let total = 0;

    if(list){
        list.innerHTML = "";
        cart.forEach(item=>{
            let li = document.createElement("li");
            li.innerText = `${item.name} - ₹${item.price}`;
            list.appendChild(li);
            total += item.price;
        });
        document.getElementById("totalPrice").innerText =
            "Total: ₹" + total;
    }
    updateCartCount();
}

function clearCart(){
    localStorage.removeItem("cart");
    location.reload();
}

loadCart();
