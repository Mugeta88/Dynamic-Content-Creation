let cartArray = [];
const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const addProductButton = document.getElementById('add-product');
const cart = document.getElementById('cart');
const totalPriceSpan = document.getElementById('total-price');
 
 
// Function to update the total price
// function updateTotalPrice(amount) {
//   totalPrice += amount;
//   totalPriceSpan.textContent = totalPrice.toFixed(2);
// }
 
// Function to remove an item
function removeItem(event) {
  const item = event.target.closest('li');
  const price = parseFloat(item.dataset.price);
  updateTotalPrice(-price);
  item.remove();
}



addProductButton.addEventListener("click", () => {
    let productObj = {
        name: productNameInput.value,
        price: parseFloat(productPriceInput.value)
    };

    if (!name || isNaN(price)) {
        alert("Please enter a valid product name and price!");        
    }

    cartArray.push(productObj);

    renderList();

    productNameInput.value = "";
    productPriceInput.value = "";
})




function renderList() {
    cart.innerHTML = "";

    let totalPrice = 0;

    cartArray.forEach((product, index)  => {
        let listItem = document.createElement("li");
        listItem.textContent = `${product.name} - $${product.price.toFixed(2)}`;
        listItem.dataset.index = index;

        cart.appendChild(listItem);

        totalPrice = totalPrice + product.price;
    });

    totalPriceSpan.textContent = totalPrice.toFixed(2);
}




cart.addEventListener("click", (event) => {
    if (event.target.tagName === "LI") {
        let index = event.target.dataset.index;
        cartArray.splice(index, 1);
        renderList();
    }
})
