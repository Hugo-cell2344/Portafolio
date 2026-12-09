const CART_KEY = 'bitforge-cart';

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch (_) { return []; }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('#cart-count').forEach(el => el.textContent = count);
}

document.querySelectorAll('[data-id]').forEach(button => {
  button.addEventListener('click', () => {
    const cart = getCart();
    const existing = cart.find(item => item.id === button.dataset.id);
    if (existing) existing.quantity += 1;
    else cart.push({ id: button.dataset.id, name: button.dataset.name, price: Number(button.dataset.price), quantity: 1 });
    saveCart(cart);
    button.textContent = 'Afegit al cistell ✓';
  });
});

updateCartCount();

const cartItems = document.querySelector('#cart-items');
if (cartItems) renderCart();

function renderCart() {
  const cart = getCart();
  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">El teu cistell està buit.</p>';
  } else {
    cartItems.innerHTML = cart.map(item => `
      <article class="cart-item">
        <div><strong>${item.name}</strong><br><small>Quantitat: ${item.quantity}</small></div>
        <strong>${item.price * item.quantity} €</strong>
        <button class="remove-item" data-remove="${item.id}" aria-label="Eliminar ${item.name}">✕</button>
      </article>`).join('');
  }
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.querySelector('#cart-total').textContent = `${total} €`;
  document.querySelectorAll('[data-remove]').forEach(button => {
    button.addEventListener('click', () => {
      saveCart(getCart().filter(item => item.id !== button.dataset.remove));
      renderCart();
    });
  });
}

const checkout = document.querySelector('#checkout');
if (checkout) checkout.addEventListener('click', () => {
  if (!getCart().length) return;
  alert('La comanda ha estat registrada correctament.');
  saveCart([]);
  renderCart();
});

const contactForm = document.querySelector('#contact-form');
if (contactForm) contactForm.addEventListener('submit', event => {
  event.preventEvent;
  event.preventDefault();
  document.querySelector('#form-status').textContent = 'Consulta enviada correctament.';
  contactForm.reset();
});
