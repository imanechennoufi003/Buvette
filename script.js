// ============ DATA ============
const PRODUCTS = [
    { id: 1, name: "Beefy Bliss", rating: 5, desc: "Delectus facere exercitationem dolor perspiciatis nulla...", price: 6.90, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80", highlight: true },
    { id: 2, name: "Bliss Burger", rating: 5, desc: "Delectus facere exercitationem dolor perspiciatis nulla...", price: 62.01, img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=80" },
    { id: 3, name: "Roll Rocket", rating: 5, desc: "Delectus facere exercitationem dolor perspiciatis nulla...", price: 5.90, img: "https://images.unsplash.com/photo-1628198759083-d5d852028686?w=400&q=80" },
    { id: 4, name: "Veggie Voyage", rating: 4, desc: "Delectus facere exercitationem dolor perspiciatis nulla...", price: 2.90, img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80" },
    { id: 5, name: "Chicken Mcnuggets", rating: 5, desc: "Delectus facere exercitationem dolor perspiciatis nulla...", price: 25.90, img: "https://images.unsplash.com/photo-1562967914-608f82629710?w=400&q=80" },
    { id: 6, name: "Supreme Symphony", rating: 5, desc: "Delectus facere exercitationem dolor perspiciatis nulla...", price: 12.01, img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&q=80" },
    { id: 7, name: "Pepperoni Paradise", rating: 5, desc: "Delectus facere exercitationem dolor perspiciatis nulla...", price: 32.90, img: "https://images.unsplash.com/photo-1588144211603-9a3b2a59f5b6?w=400&q=80" },
    { id: 8, name: "Pepperoni", rating: 4, desc: "Delectus facere exercitationem dolor perspiciatis nulla...", price: 22.68, img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80" },
    { id: 9, name: "Classic Combo", rating: 5, desc: "Burger, fries, and a refreshing drink.", price: 15.50, img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=80" },
    { id: 10, name: "Spicy Chicken Box", rating: 4, desc: "Spicy fried chicken strips with dipping.", price: 18.00, img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&q=80" },
    { id: 11, name: "Cheese Pizza Slice", rating: 5, desc: "Extra cheese and a crispy crust.", price: 5.00, img: "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?w=400&q=80" },
    { id: 12, name: "French Fries", rating: 4, desc: "Golden crinkle cut french fries.", price: 4.50, img: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400&q=80" }
];

// ============ LOGIN ============
function doLogin() {
    const emailStr = document.getElementById('loginEmail').value.trim();
    const pass = document.getElementById('loginPass').value.trim();
    const passConfirm = document.getElementById('loginPassConfirm').value.trim();
    
    if(!emailStr || !pass || !passConfirm) {
        showToast('Veuillez remplir tous les champs');
        return;
    }
    
    if(pass !== passConfirm) {
        showToast('Les mots de passe ne correspondent pas');
        return;
    }
    
    // Switch to app
    document.getElementById('loginPage').classList.remove('active');
    document.getElementById('appPage').classList.add('active');
    
    // Simple mock to extract name if email
    clientName = emailStr.includes('@') ? emailStr.split('@')[0].toUpperCase() : emailStr.toUpperCase();
    showToast('Bienvenue, ' + clientName + '!');
}

// ============ STATE ============
let cart = [];
let discount = 0; // Discount percentage
let clientName = "IMANE";
let ticketCounter = 2763;

// ============ INIT ============
document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
});

function renderProducts() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = PRODUCTS.map(p => `
        <div class="product-card ${p.highlight ? 'highlight' : ''}">
            <button class="like-btn"><i class="far fa-heart"></i></button>
            <img class="prod-img" src="${p.img}" alt="${p.name}" loading="lazy">
            <h3 class="prod-title">${p.name}</h3>
            <div class="prod-rating">
                ${'<i class="fas fa-star"></i>'.repeat(Math.floor(p.rating))}
                <span>(${p.rating})</span>
            </div>
            <p class="prod-desc">${p.desc}</p>
            <div class="prod-footer">
                <span class="prod-price">${p.price.toFixed(2)}$</span>
                <button class="add-cart-btn" onclick="addToCart(${p.id})">
                    <i class="fas fa-shopping-cart"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// ============ CART ============
function addToCart(id) {
    const item = PRODUCTS.find(p => p.id === id);
    const ex = cart.find(c => c.id === id);
    if (ex) ex.qty++;
    else cart.push({ ...item, qty: 1 });
    updateCartBadge();
    showToast(item.name + ' ajouté au panier!');
}

function updateCartBadge() {
    const total = cart.reduce((a, c) => a + c.qty, 0);
    document.getElementById('cartCount').textContent = total;
}

function openCart() {
    document.getElementById('cartPanel').classList.add('open');
    renderCart();
}

function closeCart() {
    document.getElementById('cartPanel').classList.remove('open');
}

function renderCart() {
    const ci = document.getElementById('cartItems');
    const cs = document.getElementById('cartSummary');
    
    if (!cart.length) {
        ci.innerHTML = '<div style="text-align:center; padding:40px; color:#aaa;">Votre panier est vide</div>';
        cs.innerHTML = ''; 
        return;
    }
    
    ci.innerHTML = cart.map(c => `
    <div class="cart-item">
      <div class="cart-item-img"><img src="${c.img}" alt="${c.name}"></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${c.name}</div>
        <div class="cart-item-price">${(c.price * c.qty).toFixed(2)}$</div>
      </div>
      <div class="qty-ctrl">
        <button class="qty-btn" onclick="changeQty(${c.id},-1)"><i class="fas fa-minus"></i></button>
        <span class="qty-num">${c.qty}</span>
        <button class="qty-btn" onclick="changeQty(${c.id},1)"><i class="fas fa-plus"></i></button>
      </div>
    </div>`).join('');
    
    updateSummary();
}

function changeQty(id, delta) {
    const idx = cart.findIndex(c => c.id === id);
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    updateCartBadge();
    renderCart();
}

function applyPromo() {
    const code = document.getElementById('promoCodeInput').value.trim().toUpperCase();
    if (code === 'ESTSB10') {
        discount = 0.10;
        showToast('Code Promo appliqué (-10%)');
    } else if (code === 'IMANE') {
        discount = 0.20;
        showToast('Code Promo appliqué (-20%)');
    } else {
        discount = 0;
        showToast('Code Promo invalide');
    }
    updateSummary();
}

function updateSummary() {
    const cs = document.getElementById('cartSummary');
    if (!cart.length) { cs.innerHTML = ''; return; }
    
    const sub = cart.reduce((a, c) => a + c.price * c.qty, 0);
    const discountAmt = sub * discount;
    const total = sub - discountAmt;
    
    cs.innerHTML = `
    <div class="summary-row"><span>Sous-total</span><span>${sub.toFixed(2)}$</span></div>
    ${discountAmt > 0 ? `<div class="summary-row" style="color:var(--red)"><span>Remise</span><span>-${discountAmt.toFixed(2)}$</span></div>` : ''}
    <div class="summary-row total"><span>TOTAL</span><span>${total.toFixed(2)}$</span></div>
    <button class="btn-order" onclick="openPaymentModal()"><i class="fas fa-credit-card"></i> Payer maintenant</button>`;
}

// ============ PAYMENT MODAL ============
function openPaymentModal() {
    if(!cart.length) return;
    closeCart();
    document.getElementById('paymentModal').classList.add('open');
    updateVisualizer();
}

function closePaymentModal() {
    document.getElementById('paymentModal').classList.remove('open');
}

function updateVisualizer() {
    let num = document.getElementById('ccNum').value || '1111 1111 1111 1111';
    let name = document.getElementById('ccName').value || 'IMANE';
    let month = document.getElementById('ccMonth').value || '04';
    let year = document.getElementById('ccYear').value || '30';
    
    document.getElementById('visCardNum').textContent = num;
    document.getElementById('visCardName').textContent = name.toUpperCase();
    document.getElementById('visCardExp').textContent = month + '/' + year.substring(0, 2);
    
    clientName = name.toUpperCase();
}

function processPayment() {
    // Validate quickly
    const num = document.getElementById('ccNum').value;
    if(num.length < 16) {
        showToast('Veuillez entrer un numéro de carte valide');
        return;
    }
    
    showToast('Paiement traité avec succès!');
    closePaymentModal();
    
    setTimeout(() => {
        generateReceipt();
    }, 500);
}

// ============ RECEIPT MODAL ============
function generateReceipt() {
    ticketCounter++;
    
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB') + ' ' + now.toLocaleTimeString('en-GB');
    
    document.getElementById('rTicketNum').textContent = 'V-' + now.getFullYear() + (now.getMonth()+1).toString().padStart(2, '0') + now.getDate().toString().padStart(2, '0') + '-' + ticketCounter;
    document.getElementById('rDate').textContent = dateStr;
    document.getElementById('rClient').textContent = clientName;
    
    const itemsBody = document.getElementById('rItemsBody');
    itemsBody.innerHTML = cart.map(c => `
        <tr>
            <td>${c.qty}</td>
            <td>${c.name}</td>
            <td style="text-align: right">${c.price.toFixed(2)}</td>
            <td style="text-align: right">${(c.price * c.qty).toFixed(2)}</td>
        </tr>
    `).join('');
    
    const sub = cart.reduce((a, c) => a + c.price * c.qty, 0);
    const discountAmt = sub * discount;
    const total = sub - discountAmt;
    
    // Convert to MAD just for styling matching the client's photo (5.90$ -> MAD equivalent)
    // Let's assume 1$ = 10 MAD for display, or just display as MAD
    const subMad = sub * 10;
    const discMad = discountAmt * 10;
    const totalMad = total * 10;
    
    document.getElementById('rSub').textContent = subMad.toFixed(2) + ' MAD';
    document.getElementById('rDisc').textContent = discMad.toFixed(2) + ' MAD';
    document.getElementById('rTotal').textContent = totalMad.toFixed(2) + ' MAD';
    document.getElementById('rRecu').textContent = totalMad.toFixed(2) + ' MAD';
    
    // TVA Logic (Assume 20% TVA of HT meaning TTC = HT * 1.2 => HT = TTC / 1.2)
    const ht = totalMad / 1.2;
    const tva = totalMad - ht;
    
    document.getElementById('rHt').textContent = ht.toFixed(2);
    document.getElementById('rTva').textContent = tva.toFixed(2);
    
    // Loyalty
    document.getElementById('rNewSolde').textContent = (28.13 + (totalMad / 100)).toFixed(2);
    
    // Random Barcode
    document.getElementById('rBarcodeNum').textContent = now.getFullYear() + Math.random().toString().slice(2, 18);
    
    // Show Modal
    document.getElementById('receiptModal').classList.add('open');
    
    // Clear Cart
    cart = [];
    discount = 0;
    updateCartBadge();
}

function downloadPDF() {
    // Hide buttons, print, show buttons
    const btn = document.querySelector('.btn-download');
    const closeBtns = document.querySelectorAll('.close-modal-btn, .close-btn');
    
    btn.style.display = 'none';
    closeBtns.forEach(b => b.style.display = 'none');
    
    // To only print the receipt we inject a class print-mode
    document.body.classList.add('print-receipt');
    
    window.print();
    
    // Restore
    btn.style.display = 'flex';
    closeBtns.forEach(b => b.style.display = 'flex');
    document.body.classList.remove('print-receipt');
    
    showToast('Téléchargement PDF...');
    
    // Close modal after
    setTimeout(() => {
        document.getElementById('receiptModal').classList.remove('open');
    }, 1500);
}

// ============ TOAST ============
let toastTimer;
function showToast(msg) {
    const t = document.getElementById('toast');
    document.getElementById('toastMsg').textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}