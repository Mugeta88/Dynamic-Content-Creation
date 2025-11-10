let cartArray = [];
const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const addProductButton = document.getElementById('add-product');
const cart = document.getElementById('cart');
const totalPriceSpan = document.getElementById('total-price');
 
let totalPrice = 0;
 
// Function to update the total price
function updateTotalPrice(amount) {
  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}
 
// Function to remove an item
function removeItem(event) {
  const item = event.target.closest('li');
  const price = parseFloat(item.dataset.price);
  updateTotalPrice(-price);
  item.remove();
}



addProductButton.addEventListener("click", () => {
    let name = productNameInput.value;
    let price = productPriceInput.value;

    cartArray.push(name);
    cartArray.push(price);
    renderList();
})


function renderList() {
    for (let i = 0; i < cartArray.length; i++) {
        let listItem = document.createElement("li");
        listItem.innerText = cartArray[i];
        cart.appendChild(listItem);
        
    }
}

