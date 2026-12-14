


/*
   DEFAULT ORDER
 */

const order = {
    drink: "espresso",
    size: "medium",
    milk: "regular",
    extras: [],
    quantity: 1
};


/*
   CART - LOAD FROM LOCALSTORAGE
 */

let cart = [];

try {
    cart = JSON.parse(localStorage.getItem("coffeeCart")) || [];

    if (!Array.isArray(cart)) {
        cart = [];
    }
} catch (error) {
    cart = [];
}


/*
   PRICES
 */

const prices = {

    // Drinks
    espresso: 2.5,
    latte: 3.8,
    cappuccino: 3.6,
    matcha: 4.0,
    chai: 3.4,
    hotchocolate: 5.2,

    // Sizes
    small: 0,
    medium: 0.5,
    large: 1,

    // Extras
    extrashot: 0.75,
    vanilla: 0.6,
    caramel: 0.6,
    whipped: 0.5

};


/*
   DRINK COLOURS
 */

const drinkColours = {

    espresso: "#1e0c04",
    latte: "#7b4f2e",
    cappuccino: "#b07442",
    matcha: "#4a7c3f",
    chai: "#b5812a",
    hotchocolate: "#603F26"

};


/*
   CUP SIZES
 */

const sizeHeight = {

    small: "40%",
    medium: "65%",
    large: "90%"

};


/*
   EXTRA LABELS
 */

const extraLabels = {

    extrashot: "Extra Shot",
    vanilla: "Vanilla Syrup",
    caramel: "Caramel Syrup",
    whipped: "Whipped Cream"

};


/*
   DOM ELEMENTS
 */

const cup = document.getElementById("cup");

const summary = document.getElementById("summary");

const quantityValue = document.getElementById("quantityValue");

const cartItems = document.getElementById("cartItems");

const cartTotal = document.getElementById("cartTotal");

const message = document.getElementById("message");


/*
   SAVE CART TO LOCALSTORAGE
 */

function saveCart() {

    localStorage.setItem("coffeeCart", JSON.stringify(cart));

}


/*
   CALCULATE TOTAL
*/

function calculateTotal() {

    let total = prices[order.drink] + prices[order.size];

    order.extras.forEach((extra) => {

        total += prices[extra];

    });

    return total * order.quantity;

}


/*
   UPDATE COFFEE CUP
 */

function updateCup() {

    // Update drink colour
    cup.style.setProperty(
        "--fill-colour",
        drinkColours[order.drink]
    );


    // Update cup size
    cup.style.setProperty(
        "--fill-height",
        sizeHeight[order.size]
    );


    // Update extra badges
    ["extrashot", "vanilla", "caramel", "whipped"].forEach((extra) => {

        document.getElementById("badge-" + extra)
            .classList.toggle(
                "visible",
                order.extras.includes(extra)
            );

    });

}


/*
   UPDATE ORDER SUMMARY
 */

function updateSummary() {

    const cap = (text) => {

        return text.charAt(0).toUpperCase() + text.slice(1);

    };


    // Milk label
    const milkLabel = order.milk === "none"
        ? "No milk"
        : cap(order.milk) + " milk";


    // Extra toppings
    const extraRows = order.extras.map((extra) => {

        return `
            <div class="summary-row">

                <span>${extraLabels[extra]}</span>

                <span>+$${prices[extra].toFixed(2)}</span>

            </div>
        `;

    }).join("");


    // Unit price
    const unitPrice = calculateTotal() / order.quantity;


    // Display summary
    summary.innerHTML = `

        <h3>Your Order</h3>

        <div class="summary-row">
            <span>${cap(order.drink)}</span>
            <span>$${prices[order.drink].toFixed(2)}</span>
        </div>

        <div class="summary-row">
            <span>${cap(order.size)}</span>
            <span>+$${prices[order.size].toFixed(2)}</span>
        </div>

        <div class="summary-row">
            <span>${milkLabel}</span>
            <span>—</span>
        </div>

        ${extraRows}

        <div class="summary-row">
            <span>Quantity</span>
            <span>${order.quantity}</span>
        </div>

        <hr class="summary-divider">

        <div class="summary-total">
            <span>Total</span>
            <span>$${(unitPrice * order.quantity).toFixed(2)}</span>
        </div>

    `;


    quantityValue.textContent = order.quantity;

}


/*
   INCREASE QUANTITY
 */

document.getElementById("increaseQty").addEventListener("click", () => {

    order.quantity++;

    updateSummary();

});


/*
   DECREASE QUANTITY
 */

document.getElementById("decreaseQty").addEventListener("click", () => {

    if (order.quantity > 1) {

        order.quantity--;

    }

    updateSummary();

});


/*
   ADD TO CART
 */

document.getElementById("addToCart").addEventListener("click", () => {

    const cartOrder = {

        drink: order.drink,

        size: order.size,

        milk: order.milk,

        extras: [...order.extras],

        quantity: order.quantity,

        total: calculateTotal()

    };


    // Add item to cart
    cart.push(cartOrder);


    // Save cart
    saveCart();


    // Update cart display
    renderCart();


    message.textContent = "Order added to cart successfully! ☕";

});


/*
   DISPLAY CART
 */

function renderCart() {

    // Empty cart
    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">Your cart is empty ☕</p>
        `;

        cartTotal.textContent = "Total: $0.00";

        return;

    }


    // Display cart items
    cartItems.innerHTML = cart.map((item, index) => {

        const extrasText = item.extras.length > 0
            ? item.extras.map(extra => extraLabels[extra]).join(", ")
            : "None";


        return `

            <div class="cart-item">

                <strong>${item.drink.toUpperCase()}</strong>

                <p>Size: ${item.size}</p>

                <p>Milk: ${item.milk}</p>

                <p>Extras: ${extrasText}</p>

                <p>Quantity: ${item.quantity}</p>

                <p>Price: $${item.total.toFixed(2)}</p>

                <button
                    type="button"
                    class="remove-item"
                    data-index="${index}">
                    Remove
                </button>

            </div>

        `;

    }).join("");


    // Calculate cart total
    const total = cart.reduce((sum, item) => {

        return sum + item.total;

    }, 0);


    cartTotal.textContent = `Total: $${total.toFixed(2)}`;

}


/*
   REMOVE CART ITEM
 */

cartItems.addEventListener("click", (event) => {

    if (event.target.classList.contains("remove-item")) {

        const index = Number(event.target.dataset.index);

        cart.splice(index, 1);


        // Save updated cart
        saveCart();


        // Update display
        renderCart();

    }

});


/*
   RESET ORDER
 */

document.getElementById("resetOrder").addEventListener("click", () => {

    // Reset order object
    order.drink = "espresso";

    order.size = "medium";

    order.milk = "regular";

    order.extras = [];

    order.quantity = 1;


    // Reset drink selection
    document.querySelectorAll('input[name="drink"]').forEach((input) => {

        input.checked = input.value === "espresso";

    });


    // Reset size selection
    document.querySelectorAll('input[name="size"]').forEach((input) => {

        input.checked = input.value === "medium";

    });


    // Reset milk selection
    document.querySelectorAll('input[name="milk"]').forEach((input) => {

        input.checked = input.value === "regular";

    });


    // Reset extras
    document.querySelectorAll('input[name="extras"]').forEach((input) => {

        input.checked = false;

    });


    message.textContent = "";


    // Update UI
    updateCup();

    updateSummary();

});


/*
   DRINK EVENT LISTENERS
*/

document.querySelectorAll('input[name="drink"]').forEach((input) => {

    input.addEventListener("change", function () {

        order.drink = this.value;

        updateCup();

        updateSummary();

    });

});


/*
   SIZE EVENT LISTENERS
 */

document.querySelectorAll('input[name="size"]').forEach((input) => {

    input.addEventListener("change", function () {

        order.size = this.value;

        updateCup();

        updateSummary();

    });

});


/*
   MILK EVENT LISTENERS
*/

document.querySelectorAll('input[name="milk"]').forEach((input) => {

    input.addEventListener("change", function () {

        order.milk = this.value;

        updateSummary();

    });

});


/*
   EXTRAS EVENT LISTENERS
 */

document.querySelectorAll('input[name="extras"]').forEach((input) => {

    input.addEventListener("change", function () {

        if (this.checked) {

            order.extras.push(this.value);

        } else {

            const index = order.extras.indexOf(this.value);

            if (index !== -1) {

                order.extras.splice(index, 1);

            }

        }

        updateCup();

        updateSummary();

    });

});


/*
   INITIAL SETUP
*/

updateCup();

updateSummary();

renderCart();

/* 
   CLEAR CART
 */

document.getElementById("clearCart").addEventListener("click", () => {

    cart = [];

    saveCart();

    renderCart();

    document.getElementById("confirmation").textContent = "";

    message.textContent = "Cart cleared successfully!";

});


/*
   CHECKOUT
*/

document.getElementById("checkout").addEventListener("click", () => {

    if (cart.length === 0) {

        document.getElementById("confirmation").textContent =
            "Your cart is empty! Add some coffee first. ☕";

        return;

    }

    const total = cart.reduce((sum, item) => {
        return sum + item.total;
    }, 0);


    document.getElementById("confirmation").innerHTML = `
        <h3>🎉 Order Placed Successfully!</h3>
        <p>Thank you for choosing Coffee Maker.</p>
        <p>Your total amount is $${total.toFixed(2)}</p>
    `;


    // Clear cart after successful checkout
    cart = [];

    saveCart();

    renderCart();

    message.textContent = "";

});