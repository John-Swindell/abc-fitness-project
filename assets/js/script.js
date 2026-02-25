document.addEventListener("DOMContentLoaded", function() {

    const addToCartBtns = document.querySelectorAll(".add-cart-btn");
    addToCartBtns.forEach(btn => {
        btn.addEventListener("click", function() {
            const itemName = this.previousElementSibling.innerText;
            let cart = JSON.parse(sessionStorage.getItem("shoppingCart")) || [];
            cart.push(itemName);
            sessionStorage.setItem("shoppingCart", JSON.stringify(cart));
            alert(itemName + " added to cart!");
        });
    });

    const modal = document.getElementById("cart-modal");
    const viewCartBtn = document.getElementById("view-cart-btn");
    const closeSpan = document.getElementsByClassName("close")[0];
    const cartList = document.getElementById("cart-items");

    if (viewCartBtn) {
        viewCartBtn.onclick = function() {
            modal.style.display = "block";
            displayCartItems();
        }
    }

    if (closeSpan) {
        closeSpan.onclick = function() {
            modal.style.display = "none";
        }
    }

    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }

    function displayCartItems() {
        let cart = JSON.parse(sessionStorage.getItem("shoppingCart")) || [];
        cartList.innerHTML = "";
        if (cart.length === 0) {
            cartList.innerHTML = "<li>Your cart is empty.</li>";
        } else {
            cart.forEach(item => {
                let li = document.createElement("li");
                li.innerText = item;
                cartList.appendChild(li);
            });
        }
    }

    const clearBtns = [document.getElementById("clear-cart-btn"), document.getElementById("modal-clear-btn")];
    clearBtns.forEach(btn => {
        if (btn) {
            btn.addEventListener("click", function() {
                sessionStorage.removeItem("shoppingCart");
                displayCartItems();
                alert("Cart cleared.");
            });
        }
    });

    const processBtns = [document.getElementById("process-order-btn"), document.getElementById("modal-process-btn")];
    processBtns.forEach(btn => {
        if (btn) {
            btn.addEventListener("click", function() {
                sessionStorage.removeItem("shoppingCart");
                displayCartItems();
                alert("Thank you for your order.");
            });
        }
    });

    const subscribeBtn = document.getElementById("subscribe-btn");
    if (subscribeBtn) {
        subscribeBtn.addEventListener("click", function() {
            alert("Thank you for subscribing.");
        });
    }

    const submitBtn = document.getElementById("submit-btn");
    if (submitBtn) {
        submitBtn.addEventListener("click", function(e) {
            e.preventDefault();
            const nameInput = document.getElementById("contact-name");
            const emailInput = document.getElementById("contact-email");
            const messageInput = document.getElementById("contact-message");
            if (nameInput.value && emailInput.value && messageInput.value) {
                const customOrder = {
                    name: nameInput.value,
                    email: emailInput.value,
                    message: messageInput.value,
                    date: new Date().toLocaleString()
                };
                localStorage.setItem("customOrder", JSON.stringify(customOrder));
                alert("Thank you for your message. Your details have been saved.");
                nameInput.value = "";
                emailInput.value = "";
                messageInput.value = "";
            } else {
                alert("Please fill out all fields.");
            }
        });
    }

});
