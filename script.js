let cart = 0;

const buttons = document.querySelectorAll(".cart-btn");
const counter = document.getElementById("cart-count");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        cart++;

        counter.textContent = cart;

        button.innerText = "Added ✓";

        setTimeout(() => {
            button.innerText = "Add to Cart";
        }, 1000);

    });

});