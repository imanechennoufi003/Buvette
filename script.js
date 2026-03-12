// ============ DATA ============
const PRODUCTS = [
    { id: 1, name: "Beefy Bliss Burger", desc: "Juicy beef patty with fresh lettuce and tomato", rating: 5, reviews: 2540, price: 55.00, unit: "1 pc", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80", category: "burger" },
    { id: 2, name: "Meat Burger", desc: "Double meat patty with cheddar and pickles", rating: 5, reviews: 2540, price: 45.00, unit: "1 pc", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=80", category: "burger" },
    { id: 3, name: "Cheese Burger", desc: "Classic cheeseburger with special sauce", rating: 4, reviews: 2540, price: 35.00, unit: "1 pc", img: "https://images.unsplash.com/photo-1628198759083-d5d852028686?w=400&q=80", category: "burger" },
    { id: 4, name: "Veggie Burger", desc: "Plant-based patty with avocado and greens", rating: 5, reviews: 2540, price: 25.00, unit: "1 pc", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80", category: "burger" },
    { id: 5, name: "Chicken Mcnuggets", desc: "Crispy golden nuggets with dipping sauce", rating: 5, reviews: 1810, price: 30.00, unit: "6 pcs", img: "https://images.unsplash.com/photo-1562967914-608f82629710?w=400&q=80", category: "chicken" },
    { id: 6, name: "Spicy Chicken Box", desc: "Spiced chicken strips with coleslaw", rating: 4, reviews: 1200, price: 38.00, unit: "1 box", img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&q=80", category: "chicken" },
    { id: 7, name: "Pepperoni Pizza", desc: "Crispy crust loaded with pepperoni and mozzarella", rating: 5, reviews: 3000, price: 65.00, unit: "8 slices", img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80", category: "pizza" },
    { id: 8, name: "Cheese Pizza Slice", desc: "Golden cheesy slice fresh from the oven", rating: 4, reviews: 850, price: 15.00, unit: "1 slice", img: "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?w=400&q=80", category: "pizza" },
    { id: 9, name: "Classic Fries", desc: "Golden crispy fries with sea salt", rating: 4, reviews: 1400, price: 12.00, unit: "1 box", img: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400&q=80", category: "fries" },
    { id: 10, name: "Garlic Fries", desc: "Fries tossed in garlic butter and herbs", rating: 5, reviews: 900, price: 15.00, unit: "1 box", img: "https://images.unsplash.com/photo-1562802378-063ec186a863?w=400&q=80", category: "fries" },
    { id: 11, name: "Coca-Cola", desc: "Ice cold refreshing classic cola", rating: 5, reviews: 5000, price: 8.00, unit: "1 can", img: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&q=80", category: "drink" },
    { id: 12, name: "Orange Juice", desc: "Freshly squeezed natural orange juice", rating: 4, reviews: 780, price: 10.00, unit: "1 glass", img: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&q=80", category: "drink" },
    { id: 13, name: "Donut Glazed", desc: "Soft glazed donut with sugar coating", rating: 5, reviews: 2100, price: 10.00, unit: "2 pcs", img: "https://images.unsplash.com/photo-1527515862127-a4fc05baf7a5?w=400&q=80", category: "donut" },
    { id: 14, name: "Bean Burger", desc: "Hearty bean patty with smoky BBQ sauce", rating: 5, reviews: 1900, price: 40.00, unit: "1 pc", img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&q=80", category: "burger" },
    { id: 15, name: "Wild Salmon Roll", desc: "Fresh salmon with avocado and sesame", rating: 4, reviews: 750, price: 70.00, unit: "3 pcs", img: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=400&q=80", category: "burger" },
    { id: 16, name: "Hot Dog", desc: "Classic frankfurter in a toasted brioche bun", rating: 4, reviews: 1350, price: 22.00, unit: "1 pc", img: "https://images.unsplash.com/photo-1612392062631-94ec06c3c78d?w=400&q=80", category: "burger" }
];

// ============ STATE ============
let cart = [];
let discount = 0;
let clientName = "IMANE";
let ticketCounter = 2763;
let currentCategory = 'all';

// ============ LOGIN TABS ============
function switchTab(tab) {
    const tabConnex = document.getElementById('tabConnex');
    const tabCreate = document.getElementById('tabCreate');
    const formConnex = document.getElementById('formConnex');
    const formCreate = document.getElementById('formCreate');

    if (tab === 'connexion') {
        tabConnex.classList.add('active');
        tabCreate.classList.remove('active');
        formConnex.style.display = 'flex';
        formCreate.style.display = 'none';
    } else {
        tabCreate.classList.add('active');
        tabConnex.classList.remove('active');
        formCreate.style.display = 'flex';
        formConnex.style.display = 'none';
    }
}

function doRegister() {
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const pass = document.getElementById('regPass').value.trim();
    if (!name || !email || !pass) { showToast('Veuillez remplir tous les champs'); return;
    }
    fetch('register.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: name, email, password: pass })
    })
    .then(r => r.json())
    .then(data => {
        if (data.success) {
            clientName = name.toUpperCase();
            sessionStorage.setItem('buvette_user', JSON.stringify({ username: name, id: data.user_id || 1 }));
            launchApp();
        } else {
            showToast(data.message || 'Erreur inscription');
        }
    })
    .catch(() => {
        // Offline/dev fallback
        clientName = name.toUpperCase();
        launchApp();
    });
}

function doLogin() {
    const user = document.getElementById('loginUser').value.trim();
    const pass = document.getElementById('loginPass').value.trim();
    if (!user || !pass) { showToast('Veuillez remplir vos identifiants'); return; }
    fetch('login.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: user, password: pass })
    })
    .then(r => r.json())
    .then(data => {
        if (data.success) {
            clientName = (data.user?.username || user).toUpperCase();
            sessionStorage.setItem('buvette_user', JSON.stringify(data.user || { username: user, id: 1 }));
            launchApp();
        } else {
            showToast(data.message || 'Identifiants incorrects');
        }
    })
    .catch(() => {
        // Offline/dev fallback
        clientName = user.toUpperCase();
        launchApp();
    });
}

function launchApp() {
    document.getElementById('loginPage').classList.remove('active');
    document.getElementById('appPage').classList.add('active');
    // Update all username display spots
    document.querySelectorAll('#sidebarUser').forEach(el => el.textContent = clientName);
    showToast('Welcome, ' + clientName + '!');
    renderProducts(PRODUCTS);
}

function doLogout() {
    document.getElementById('appPage').classList.remove('active');
    document.getElementById('loginPage').classList.add('active');
    cart = [];
    discount = 0;
    updateInvoice();
}


// ============ PRODUCTS ============
function renderProducts(products) {
    const grid = document.getElementById('productsGrid');
    if (!products || products.length === 0) {
        grid.innerHTML = '<p style="color:#aaa;text-align:center;padding:40px">Aucun produit trouvé</p>';
        return;
    }
    grid.innerHTML = products.map(p => `
        <div class="product-card" id="prod-${p.id}">
            <div class="prod-img-wrap">
                <img src="${p.img}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/400x180?text=${encodeURIComponent(p.name)}'">
                <button class="prod-cart-btn" onclick="addToCart(${p.id})" title="Add to order">
                    <i class="fas fa-shopping-cart"></i>
                </button>
            </div>
            <div class="prod-info">
                <div class="prod-name">${p.name}</div>
                <div class="prod-desc">${p.desc || ''}</div>
                <div class="prod-price-row">
                    <span class="prod-price">$${p.price.toFixed(2)}</span>
                    <span class="prod-unit">/ ${p.unit || '1 pc'}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// ============ NAVIGATION ============
function setNav(btn, sectionId) {
    // Update active nav button
    document.querySelectorAll('.sidebar-nav .nav-item').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    // Switch view
    document.querySelectorAll('.app-view').forEach(view => {
        view.classList.add('hidden-view');
        view.classList.remove('active');
    });

    const targetView = document.getElementById('view-' + sectionId);
    if (targetView) {
        targetView.classList.remove('hidden-view');
        targetView.classList.add('active');
    }

    // Set body class for layout adjustments (e.g. hiding invoice panel)
    document.body.className = '';
    document.body.classList.add('view-mode-' + sectionId);

    // Load dynamic data for each view
    if (sectionId === 'orders')   loadOrders('pending', 'ordersGrid');
    if (sectionId === 'history')  loadOrders('completed', 'historyGrid');
    if (sectionId === 'feedback') loadFeedback();

    // Sync username in customization view
    const cu = document.getElementById('customUsername');
    const su = document.getElementById('sidebarUser');
    if (cu && su) cu.textContent = su.textContent;
}

function filterCategory(btn, cat) {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCategory = cat;
    applyFilters();
}

function filterProducts() {
    applyFilters();
}

function applyFilters() {
    const query = (document.getElementById('searchInput').value || '').toLowerCase();
    let filtered = PRODUCTS.filter(p => {
        const matchCat = currentCategory === 'all' || p.category === currentCategory;
        const matchSearch = !query || p.name.toLowerCase().includes(query);
        return matchCat && matchSearch;
    });
    renderProducts(filtered);
}

// ============ CART / INVOICE ============
function addToCart(id) {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return;
    const existing = cart.find(c => c.id === id);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    updateInvoice();
    showToast(product.name + ' ajouté !');
}

function changeQty(id, delta) {
    const item = cart.find(c => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
    updateInvoice();
}

function updateInvoice() {
    const container = document.getElementById('invoiceItems');
    const sub = document.getElementById('invSub');
    const disc = document.getElementById('invDisc');
    const total = document.getElementById('invTotal');

    if (cart.length === 0) {
        container.innerHTML = '<p class="empty-invoice">No items yet</p>';
    } else {
        container.innerHTML = cart.map(item => `
            <div class="inv-item">
                <img src="${item.img}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/52'">
                <div class="inv-item-info">
                    <div class="inv-item-name">${item.name}</div>
                    <div class="inv-item-price">$${(item.price * item.qty).toFixed(2)}</div>
                </div>
                <div class="inv-item-qty">
                    <button class="inv-qty-btn plus" onclick="changeQty(${item.id}, 1)">+</button>
                    <span class="inv-qty-num">${item.qty}</span>
                    <button class="inv-qty-btn minus" onclick="changeQty(${item.id}, -1)">−</button>
                </div>
            </div>
        `).join('');
    }

    const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const discAmt = subtotal * discount / 100;
    const afterDiscount = subtotal - discAmt;
    const taxAmt = afterDiscount * 0.10;
    const totalAmt = afterDiscount + taxAmt;

    sub.textContent = subtotal.toFixed(2) + ' MAD';
    disc.textContent = '-' + discAmt.toFixed(2) + ' MAD';
    const taxEl = document.getElementById('invTax');
    if (taxEl) taxEl.textContent = taxAmt.toFixed(2) + ' MAD';
    total.textContent = totalAmt.toFixed(2) + ' MAD';
}

function applyPromo() {
    const code = (document.getElementById('promoCodeInput').value || '').trim().toUpperCase();
    if (code === 'ESTSB10') { discount = 10; showToast('Code promo 10% appliqué !'); }
    else if (code === 'IMANE') { discount = 20; showToast('Code promo 20% appliqué !'); }
    else if (code === 'ESTSB20') { discount = 20; showToast('Code promo 20% appliqué !'); }
    else { showToast('Code promo invalide'); return; }
    updateInvoice();
}

// ============ PAYMENT ============
function openPaymentModal() {
    if (cart.length === 0) { showToast('Le panier est vide !'); return; }
    document.getElementById('paymentModal').classList.add('open');
}

function closePaymentModal() {
    document.getElementById('paymentModal').classList.remove('open');
}

function updateVisualizer() {
    const num = document.getElementById('ccNum').value;
    const name = document.getElementById('ccName').value;
    const month = document.getElementById('ccMonth').value;
    const year = document.getElementById('ccYear').value;
    document.getElementById('visCardNum').textContent = num || '•••• •••• •••• ••••';
    document.getElementById('visCardName').textContent = name || 'VOTRE NOM';
    document.getElementById('visCardExp').textContent = (month || '00') + '/' + (year || '00');
}

function processPayment() {
    closePaymentModal();
    generateReceipt();
}

// ============ RECEIPT ============
function generateReceipt() {
    ticketCounter++;
    const now = new Date();
    const dateStr = now.toLocaleDateString('fr-FR') + ' ' + now.toLocaleTimeString('fr-FR');
    const ticketNum = `V-${now.getFullYear()}${String(now.getMonth()+1).padStart(2,'0')}${String(now.getDate()).padStart(2,'0')}-${ticketCounter}`;

    document.getElementById('rTicketNum').textContent = ticketNum;
    document.getElementById('rDate').textContent = dateStr;
    document.getElementById('rClient').textContent = clientName;

    const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const discAmt = subtotal * discount / 100;
    const total = subtotal - discAmt;
    const ht = total / 1.20;
    const tva = total - ht;

    // Items
    document.getElementById('rItemsBody').innerHTML = cart.map(item => `
        <tr>
            <td>${item.qty}</td>
            <td>${item.name}</td>
            <td style="text-align:right">${item.price.toFixed(2)}</td>
            <td style="text-align:right">${(item.price * item.qty).toFixed(2)}</td>
        </tr>
    `).join('');

    document.getElementById('rSub').textContent = subtotal.toFixed(2) + ' MAD';
    document.getElementById('rDisc').textContent = discAmt.toFixed(2) + ' MAD';
    document.getElementById('rTotal').textContent = total.toFixed(2) + ' MAD';
    document.getElementById('rRecu').textContent = total.toFixed(2) + ' MAD';
    document.getElementById('rHt').textContent = ht.toFixed(2);
    document.getElementById('rTva').textContent = tva.toFixed(2);
    document.getElementById('rTtc').textContent = total.toFixed(2);
    document.getElementById('rNewSolde').textContent = (28.13 + total * 0.01).toFixed(2);

    const barcodeNum = now.getFullYear().toString() +
        String(now.getMonth()+1).padStart(2,'0') +
        String(now.getDate()).padStart(2,'0') +
        Math.floor(Math.random() * 1e14).toString().padStart(14, '0');
    document.getElementById('rBarcodeNum').textContent = barcodeNum;

    document.getElementById('receiptModal').classList.add('open');

    // Clear cart after purchase
    cart = [];
    discount = 0;
    updateInvoice();
}

function downloadPDF() {
    window.print();
}

// ============ TOAST ============
function showToast(msg) {
    const toast = document.getElementById('toast');
    document.getElementById('toastMsg').textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ============ CLOSE MODALS ============
document.addEventListener('click', function(e) {
    if (e.target.id === 'paymentModal') closePaymentModal();
    if (e.target.id === 'receiptModal') document.getElementById('receiptModal').classList.remove('open');
});

// ============ INIT ============
document.addEventListener('DOMContentLoaded', function() {
    // If appPage is already active (e.g. from back-navigation), render products
    if (document.getElementById('appPage').classList.contains('active')) {
        renderProducts(PRODUCTS);
    }
    // Fix payment method card click to toggle active
    document.querySelectorAll('.pm-card').forEach(function(btn) {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.pm-card').forEach(function(b) { b.classList.remove('active'); });
            this.classList.add('active');
        });
    });
});

// ============ CHAT LOGIC ============
function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const msgText = input.value.trim();
    if (!msgText) return;

    const chatHistory = document.getElementById('chatHistory');
    
    // Create new outgoing message block
    const msgDiv = document.createElement('div');
    msgDiv.className = 'chat-msg right';
    
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    msgDiv.innerHTML = `
        <div class="chat-bubble">${msgText}</div>
        <div class="chat-time">${timeNow}</div>
    `;

    chatHistory.appendChild(msgDiv);
    chatHistory.scrollTop = chatHistory.scrollHeight; // Scroll to bottom
    input.value = ''; // Clear input

    // Simulate reply after 1.5 seconds
    const buvetteReplies = [
        "Pas de problème, je t'amène ça dans 10 minutes !",
        "Je suis devant la buvette, il y a trop de monde 😭",
        "Tu veux une sauce avec ton plat ?",
        "D'accord, je te prends aussi un café ?",
        "C'est commandé ! J'arrive bientôt en salle de TP."
    ];
    const randomReply = buvetteReplies[Math.floor(Math.random() * buvetteReplies.length)];

    setTimeout(() => {
        receiveMessage(randomReply);
    }, 1500);
}

function receiveMessage(text) {
    const chatHistory = document.getElementById('chatHistory');
    
    const msgDiv = document.createElement('div');
    msgDiv.className = 'chat-msg left';
    
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    msgDiv.innerHTML = `
        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&q=80" alt="Santosh" class="chat-msg-avatar">
        <div class="chat-msg-content">
            <div class="chat-bubble">${text}</div>
            <div class="chat-time">${timeNow}</div>
        </div>
    `;

    chatHistory.appendChild(msgDiv);
    chatHistory.scrollTop = chatHistory.scrollHeight; // Scroll to bottom
}

// ============ ORDERS VIEW ============
function loadOrders(status, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '<div class="orders-loading"><i class="fas fa-spinner fa-spin"></i></div>';

    fetch(`api/get-orders.php?status=${status}`)
        .then(r => r.json())
        .then(data => {
            if (!data.success || !data.orders.length) {
                container.innerHTML = `
                    <div class="no-orders-msg">
                        <i class="fas fa-receipt"></i>
                        <p>${t('no_orders')}</p>
                    </div>`;
                return;
            }
            container.innerHTML = data.orders.map(order => {
                const chips = (order.items || []).map(i =>
                    `<span class="order-item-chip">${i.quantity}x ${i.name}</span>`
                ).join('');
                const date = new Date(order.created_at).toLocaleDateString('fr-FR');
                const statusLabel = t('order_status_' + order.status) || order.status;
                const cancelBtn = order.status === 'pending'
                    ? `<button class="btn-cancel-order" onclick="cancelOrder(${order.id},'${containerId}','${status}')">${t('cancel')}</button>`
                    : '';
                return `
                    <div class="order-card" id="order-${order.id}">
                        <div class="order-card-left">
                            <h4>Commande #${order.id} — ${date}</h4>
                            <p>${order.promo_code ? `Promo: ${order.promo_code}` : ''}</p>
                            <div class="order-items-preview">${chips || '<span class="order-item-chip">—</span>'}</div>
                        </div>
                        <div class="order-card-right">
                            <span class="order-total">${order.total_price} MAD</span>
                            <span class="status-badge ${order.status}">${statusLabel}</span>
                            ${cancelBtn}
                        </div>
                    </div>`;
            }).join('');
        })
        .catch(() => {
            container.innerHTML = '<div class="no-orders-msg"><i class="fas fa-exclamation-circle"></i><p>Erreur de chargement</p></div>';
        });
}

function cancelOrder(orderId, containerId, status) {
    if (!confirm('Annuler cette commande ?')) return;
    fetch('api/cancel-order.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order_id: orderId })
    })
    .then(r => r.json())
    .then(data => {
        if (data.success) {
            showToast('Commande annulée');
            loadOrders(status, containerId);
        } else {
            showToast(data.message || 'Erreur');
        }
    });
}

// ============ FEEDBACK VIEW ============
let currentStarRating = 0;

function setStarRating(val) {
    currentStarRating = val;
    document.querySelectorAll('#starRating i').forEach((star, idx) => {
        star.className = idx < val ? 'fas fa-star active' : 'far fa-star';
    });
}

function loadFeedback() {
    const list = document.getElementById('feedbackList');
    if (!list) return;
    list.innerHTML = '<div class="orders-loading"><i class="fas fa-spinner fa-spin"></i></div>';
    fetch('api/get-feedback.php')
        .then(r => r.json())
        .then(data => {
            if (!data.success || !data.feedback.length) {
                list.innerHTML = `<p style="color:var(--gray);padding:20px">${t('feedback_empty')}</p>`;
                return;
            }
            list.innerHTML = data.feedback.map(fb => {
                const stars = Array.from({length: 5}, (_, i) =>
                    `<i class="${i < fb.rating ? 'fas' : 'far'} fa-star"></i>`
                ).join('');
                const initial = (fb.username || 'A')[0].toUpperCase();
                const date = new Date(fb.created_at).toLocaleDateString('fr-FR');
                return `
                    <div class="feedback-card">
                        <div class="feedback-card-header">
                            <div class="feedback-avatar">${initial}</div>
                            <div>
                                <div class="feedback-user">${fb.username || 'Anonyme'}</div>
                                <div class="feedback-date">${date} — ${fb.product_name || 'Général'}</div>
                            </div>
                            <div class="feedback-stars" style="margin-left:auto">${stars}</div>
                        </div>
                        <div class="feedback-comment">${fb.comment || ''}</div>
                    </div>`;
            }).join('');
        });
}

function submitFeedback() {
    if (currentStarRating === 0) {
        showToast('Veuillez choisir une note');
        return;
    }
    const comment = document.getElementById('feedbackComment').value.trim();
    fetch('api/submit-feedback.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating: currentStarRating, comment })
    })
    .then(r => r.json())
    .then(data => {
        if (data.success) {
            showToast('Avis envoyé ! Merci 🎉');
            document.getElementById('feedbackComment').value = '';
            setStarRating(0);
            loadFeedback();
        } else {
            showToast(data.message || 'Erreur');
        }
    });
}

// ============ AUDIO RECORDING ============
let mediaRecorder = null;
let audioChunks = [];
let isRecording = false;

function toggleRecording() {
    if (!isRecording) {
        startRecording();
    } else {
        stopRecording();
    }
}

function startRecording() {
    navigator.mediaDevices.getUserMedia({ audio: true })
        .then(stream => {
            mediaRecorder = new MediaRecorder(stream);
            audioChunks = [];
            mediaRecorder.ondataavailable = e => { if (e.data.size > 0) audioChunks.push(e.data); };
            mediaRecorder.onstop = sendAudioMessage;
            mediaRecorder.start();
            isRecording = true;
            const btn = document.getElementById('btnRecord');
            const icon = document.getElementById('micIcon');
            if (btn) btn.classList.add('recording');
            if (icon) { icon.className = 'fas fa-stop-circle'; }
            showToast('🎙 Enregistrement…');
        })
        .catch(() => showToast('Microphone non autorisé'));
}

function stopRecording() {
    if (mediaRecorder && isRecording) {
        mediaRecorder.stop();
        mediaRecorder.stream.getTracks().forEach(t => t.stop());
        isRecording = false;
        const btn = document.getElementById('btnRecord');
        const icon = document.getElementById('micIcon');
        if (btn) btn.classList.remove('recording');
        if (icon) { icon.className = 'fas fa-microphone'; }
    }
}

function sendAudioMessage() {
    const blob = new Blob(audioChunks, { type: 'audio/webm' });
    const url  = URL.createObjectURL(blob);

    // Show preview
    const preview = document.getElementById('voicePreview');
    if (preview) {
        preview.src = url;
        preview.style.display = 'block';
    }

    // Append to chat immediately (local)
    const chatHistory = document.getElementById('chatHistory');
    if (chatHistory) {
        const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const msgDiv = document.createElement('div');
        msgDiv.className = 'chat-msg right';
        msgDiv.innerHTML = `
            <audio controls src="${url}" style="max-width:260px;border-radius:20px"></audio>
            <div class="chat-time">${timeNow}</div>
        `;
        chatHistory.appendChild(msgDiv);
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }

    // Upload to server
    const formData = new FormData();
    formData.append('audio', blob, 'voice.webm');
    fetch('api/upload-audio.php', { method: 'POST', body: formData })
        .then(r => r.json())
        .then(data => {
            if (data.success) {
                return fetch('api/send-message.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ receiver_id: 2, type: 'audio', audio_url: data.audio_url, content: '[Audio]' })
                });
            }
        })
        .catch(() => {});
}

// (setNav is fully defined above, no override needed)