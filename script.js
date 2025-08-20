const cartCountElem = document.getElementById('cart-count');
const addToCartBtns = document.querySelectorAll('.add-to-cart');

let cartCount = 0;
addToCartBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    cartCount++;
    cartCountElem.textContent = cartCount;
    btn.textContent = 'Added!';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'Add to Cart';
      btn.disabled = false;
    }, 1000);
  });
});
