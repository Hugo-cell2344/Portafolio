const CART_KEY='bitforge-cart';
const DEMO_CART=[
 {id:'ryzen-8700',name:'Ryzen-X 7 8700 · 8 nuclis',brand:'NovaCore',type:'CPU',price:289,quantity:1},
 {id:'ddr5-32',name:'DDR5 32 GB (2x16) 6000 MHz',brand:'MemoPro',type:'RAM',price:119,quantity:1},
 {id:'ssd-nvme-1tb',name:'SSD NVMe 1 TB · 7000 MB/s',brand:'FlashDrive',type:'SSD',price:158,quantity:1}
];
function getCart(){try{const saved=JSON.parse(localStorage.getItem(CART_KEY));return saved===null?DEMO_CART:saved}catch(_){return DEMO_CART}}
function saveCart(cart){localStorage.setItem(CART_KEY,JSON.stringify(cart));updateCartCount()}
function updateCartCount(){const cart=getCart();const count=cart.length;document.querySelectorAll('#cart-count').forEach(el=>el.textContent=count);const subtitle=document.querySelector('#cart-subtitle');if(subtitle)subtitle.textContent=`Tens ${count} productes al cistell.`}
document.querySelectorAll('[data-id]').forEach(button=>button.addEventListener('click',()=>{const cart=getCart();const existing=cart.find(item=>item.id===button.dataset.id);if(existing)existing.quantity+=1;else cart.push({id:button.dataset.id,name:button.dataset.name,brand:button.dataset.brand,type:button.dataset.type,price:Number(button.dataset.price),quantity:1});saveCart(cart);button.textContent='Afegit al cistell ✓'}));
updateCartCount();
const cartItems=document.querySelector('#cart-items');
if(cartItems)renderCart();
function renderCart(){const cart=getCart();if(!cart.length){cartItems.innerHTML='<p class="empty-cart">El teu cistell està buit.</p>'}else{cartItems.innerHTML=cart.map(item=>`<article class="cart-item"><div class="cart-thumb">${item.type}</div><div class="cart-name"><span class="brand-label">${item.brand}</span><strong>${item.name}</strong></div><div class="qty-box">${item.quantity}</div><strong class="cart-price">${item.price*item.quantity} €</strong><button class="remove-item" data-remove="${item.id}" aria-label="Eliminar ${item.name}">✕</button></article>`).join('')}const total=cart.reduce((sum,item)=>sum+item.price*item.quantity,0);const subtotal=document.querySelector('#cart-subtotal');if(subtotal)subtotal.textContent=`${total} €`;const totalEl=document.querySelector('#cart-total');if(totalEl)totalEl.textContent=`${total} €`;document.querySelectorAll('[data-remove]').forEach(button=>button.addEventListener('click',()=>{saveCart(getCart().filter(item=>item.id!==button.dataset.remove));renderCart()}))}
const checkout=document.querySelector('#checkout');if(checkout)checkout.addEventListener('click',()=>{if(!getCart().length)return;alert('La comanda ha estat registrada correctament.');saveCart([]);renderCart()});
const contactForm=document.querySelector('#contact-form');if(contactForm)contactForm.addEventListener('submit',event=>{event.preventDefault();document.querySelector('#form-status').textContent='Missatge enviat correctament.';contactForm.reset()});
