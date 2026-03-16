// ============ DATA ============
const PRODUCTS = [
    { id: 2, name: "Sandwitch Thon", desc: "Thon, crudites et mayonnaise", rating: 5, reviews: 340, price: 8, unit: "1 pc", img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&q=80", category: "plat" },
    { id: 3, name: "Sandwitch Poulet", desc: "Poulet marine grille avec sauce", rating: 5, reviews: 410, price: 10, unit: "1 pc", img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&q=80", category: "plat" },
    { id: 4, name: "Mini Pizza", desc: "Petite pizza margarita fondante", rating: 4, reviews: 150, price: 5, unit: "1 pc", img: "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?w=400&q=80", category: "plat" },
    { id: 5, name: "Pizza Thon", desc: "Pizza au thon, olives et fromage", rating: 5, reviews: 290, price: 15, unit: "1 pc", img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80", category: "plat" },
    { id: 6, name: "Pizza Poulet", desc: "Pizza au poulet, champignons et fromage", rating: 4, reviews: 180, price: 17, unit: "1 pc", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80", category: "plat" },
    { id: 7, name: "Pizza Viande Hachee", desc: "Pizza classique a la viande hachee", rating: 5, reviews: 450, price: 20, unit: "1 pc", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80", category: "plat" },
    { id: 8, name: "Pizza Morceaux", desc: "Part de pizza fondante et gouteuse", rating: 4, reviews: 110, price: 5, unit: "1 slice", img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80", category: "plat" },
    { id: 9, name: "Hamburger Simplet", desc: "Steak hache, salade, tomate et sauce", rating: 5, reviews: 520, price: 15, unit: "1 pc", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80", category: "plat" },
    { id: 10, name: "Hamburger Extras", desc: "Double steak, fromage et supplements", rating: 5, reviews: 630, price: 20, unit: "1 pc", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=80", category: "plat" },
    { id: 11, name: "Frites", desc: "Frites dorees et croustillantes", rating: 4, reviews: 890, price: 5, unit: "1 portion", img: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400&q=80", category: "plat" },
    { id: 12, name: "Sauces", desc: "Assortiment de sauces au choix", rating: 5, reviews: 100, price: 2, unit: "1 portion", img: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=400&q=80", category: "plat" },
    { id: 13, name: "Cake Morceaux", desc: "Delicieuse part de cake fait maison", rating: 5, reviews: 320, price: 5, unit: "1 pc", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80", category: "desert" },
    { id: 14, name: "Pomme", desc: "Pomme fraiche et croquante", rating: 5, reviews: 120, price: 3, unit: "1 pc", img: "https://images.unsplash.com/photo-1560806887-1e4cd0b6bcc6?w=400&q=80", category: "fruits" },
    { id: 15, name: "Orange", desc: "Orange juteuse et sucree", rating: 4, reviews: 80, price: 3, unit: "1 pc", img: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=400&q=80", category: "fruits" },
    { id: 16, name: "Banane", desc: "Banane douce pleine d'energie", rating: 5, reviews: 150, price: 3, unit: "1 pc", img: "https://images.unsplash.com/photo-1571501679680-a971d73d8bc2?w=400&q=80", category: "fruits" },
    { id: 17, name: "Ice Coffee", desc: "Cafe glace rafraichissant", rating: 5, reviews: 540, price: 8, unit: "1 verre", img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400&q=80", category: "boissons" },
    { id: 18, name: "Cafe Normal", desc: "Cafe noir classique", rating: 4, reviews: 820, price: 7, unit: "1 tasse", img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80", category: "boissons" },
    { id: 19, name: "Cappochino", desc: "Cafe mousseux au lait", rating: 5, reviews: 490, price: 10, unit: "1 tasse", img: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&q=80", category: "boissons" },
    { id: 20, name: "Cafe Italiano", desc: "Expresso intense a l'italienne", rating: 5, reviews: 310, price: 7, unit: "1 tasse", img: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=400&q=80", category: "boissons" },
    { id: 21, name: "Milk Shake", desc: "Boisson cremeuse et onctueuse", rating: 4, reviews: 430, price: 10, unit: "1 verre", img: "https://images.unsplash.com/photo-1572490122747-3968b75bb8fc?w=400&q=80", category: "boissons" },
    { id: 22, name: "Jus panache", desc: "Melange fruite rafraichissant", rating: 5, reviews: 250, price: 10, unit: "1 verre", img: "https://images.unsplash.com/photo-1622597467836-f38240662c89?w=400&q=80", category: "boissons" },
    { id: 23, name: "Jus d'avocat", desc: "Jus d'avocat riche et veloute", rating: 5, reviews: 670, price: 10, unit: "1 verre", img: "https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=400&q=80", category: "boissons" },
    { id: 24, name: "Jus d'orange", desc: "Pur jus presse d'oranges", rating: 4, reviews: 590, price: 8, unit: "1 verre", img: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&q=80", category: "boissons" },
    { id: 25, name: "Eau Minerale", desc: "Bouteille d'eau fraiche", rating: 5, reviews: 900, price: 2, unit: "1 bt", img: "https://images.unsplash.com/photo-1548839140-29a749e1bc4e?w=400&q=80", category: "boissons" },
    { id: 26, name: "Hotchocolate", desc: "Chocolat chaud reconfortant", rating: 5, reviews: 380, price: 8, unit: "1 tasse", img: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&q=80", category: "boissons" },
    { id: 27, name: "Couscous", desc: "Couscous traditionnel aux legumes", rating: 5, reviews: 1050, price: 20, unit: "1 plat", img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80", category: "special" },
    { id: 28, name: "Laben", desc: "Lait fermente frais", rating: 4, reviews: 880, price: 5, unit: "1 verre", img: "https://images.unsplash.com/photo-1556881286-fc6915169721?w=400&q=80", category: "special" }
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
                    <span class="prod-price">${p.price.toFixed(2)} DH</span>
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
                    <div class="inv-item-price">${(item.price * item.qty).toFixed(2)} DH</div>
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

    sub.textContent = subtotal.toFixed(2) + ' DH';
    disc.textContent = '-' + discAmt.toFixed(2) + ' DH';
    const taxEl = document.getElementById('invTax');
    if (taxEl) taxEl.textContent = taxAmt.toFixed(2) + ' DH';
    total.textContent = totalAmt.toFixed(2) + ' DH';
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

    document.getElementById('rSub').textContent = subtotal.toFixed(2) + ' DH';
    document.getElementById('rDisc').textContent = discAmt.toFixed(2) + ' DH';
    document.getElementById('rTotal').textContent = total.toFixed(2) + ' DH';
    document.getElementById('rRecu').textContent = total.toFixed(2) + ' DH';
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
                            <span class="order-total">${order.total_price} DH</span>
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