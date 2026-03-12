// ============ DATA ============
const MENU = [
    { id: 1, name: "Jus d'orange", cat: "Boissons", price: 6, img: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&q=80", desc: "Jus d'orange frais pressé", badge: "hot" },
    { id: 2, name: "Jus d'avocat", cat: "Boissons", price: 8, img: "https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=400&q=80", desc: "Jus d'avocat frais et onctueux", badge: "" },
    { id: 3, name: "Sandwich thon", cat: "Sandwichs", price: 10, img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&q=80", desc: "Sandwich au thon, crudités et mayonnaise", badge: "" },
    { id: 4, name: "Sandwich omelette", cat: "Sandwichs", price: 8, img: "https://images.unsplash.com/photo-1628198759083-d5d852028686?w=400&q=80", desc: "Sandwich omelette nature et fromage", badge: "new" },
    { id: 5, name: "Frites", cat: "Accompagnements", price: 7, img: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400&q=80", desc: "Portion de frites dorées", badge: "" },
    { id: 6, name: "Eau", cat: "Boissons", price: 2, img: "https://images.unsplash.com/photo-1548839140-29a749e1bc4e?w=400&q=80", desc: "Bouteille d'eau fraîche", badge: "" },
];

const ORDERS_DATA = [
    { id: "#1099", name: "imane chennoufi", items: "Burger + Frites", total: "35", status: "completed", time: "14:32" },
    { id: "#1098", name: "nadia dahoune", items: "Pizza Pepperoni", total: "25", status: "pending", time: "14:28" },
    { id: "#1097", name: "Ibrahim lotfi", items: "Poulet Frit x2", total: "30", status: "completed", time: "14:10" },
    { id: "#1096", name: "amine karim", items: "Brochettes + Jus", total: "32", status: "cancelled", time: "13:55" },
    { id: "#1095", name: "Ousmane berrada", items: "Burger Spécial", total: "40", status: "completed", time: "13:40" },
    { id: "#1094", name: "Mariama Chami", items: "Tiramisu + Coca", total: "20", status: "pending", time: "13:22" },
];

const POPULAR = [
    { name: "Burger Classique", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=96&q=80", sold: 145, pct: 90, price: "40 DH" },
    { name: "Pizza Pepperoni", img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=96&q=80", sold: 98, pct: 65, price: "25 DH" },
    { name: "Poulet Frit", img: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=96&q=80", sold: 87, pct: 55, price: "20 DH" },
    { name: "Frites Classiques", img: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=96&q=80", sold: 76, pct: 48, price: "5 DH" },
];

// ============ STATE ============
let cart = [];
let currentUser = "Admin";
let orderCount = 1099;
let allOrders = [...ORDERS_DATA];
let currentOrderFilter = "all";
let salesTickets = [];

// ============ HELPERS ============
function formatDH(value) {
    return `${Number(value || 0).toLocaleString('fr-FR')} DH`;
}

function parseOrderTotal(total) {
    if (typeof total === "number") return total;
    return Number(String(total).replace(/\s/g, "").replace(",", ".")) || 0;
}

function getItemsCountFromText(itemsText) {
    if (!itemsText) return 0;
    return itemsText.split(",").length;
}

function computeDashboardMetrics() {
    const completedOrders = allOrders.filter(o => o.status === "completed");
    const revenue = completedOrders.reduce((sum, order) => sum + parseOrderTotal(order.total), 0);
    const clients = completedOrders.length;
    const soldItems = completedOrders.reduce((sum, order) => sum + getItemsCountFromText(order.items), 0);

    return {
        revenue,
        tickets: salesTickets.length,
        clients,
        soldItems
    };
}

function computeCategorySales() {
    const categories = {};

    salesTickets.forEach(ticket => {
        ticket.lines.forEach(line => {
            if (!categories[line.cat]) {
                categories[line.cat] = { qty: 0, revenue: 0 };
            }
            categories[line.cat].qty += line.qty;
            categories[line.cat].revenue += line.price * line.qty;
        });
    });

    return categories;
}

function initializeTicketsFromOrders() {
    const baseTime = "08:00";
    salesTickets = allOrders
        .filter(order => order.status === "completed")
        .map(order => ({
            id: order.id,
            customer: order.name,
            time: order.time || baseTime,
            total: parseOrderTotal(order.total),
            lines: (order.items || "").split(/,\s*|\s+\+\s+/).filter(Boolean).map(label => ({
                name: label.trim(),
                qty: 1,
                cat: "Autres",
                price: 0
            }))
        }));
}

// ============ LOGIN ============
function switchTab(tab) {
    document.querySelectorAll('.tab-btn').forEach((b, i) => b.classList.toggle('active', i === (tab === 'login' ? 0 : 1)));
    document.getElementById('loginForm').style.display = tab === 'login' ? 'block' : 'none';
    document.getElementById('registerForm').style.display = tab === 'register' ? 'block' : 'none';
}

function doLogin() {
    const u = document.getElementById('loginUser').value.trim();
    const p = document.getElementById('loginPass').value.trim();
    const err = document.getElementById('loginError');
    if (!u || !p) {
        err.style.display = 'block';
        err.innerHTML = '<i class="fas fa-exclamation-circle"></i> Veuillez remplir tous les champs';
        return;
    }

    fetch('login.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: u, password: p })
    })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                err.style.display = 'none';
                currentUser = data.user.username;
                document.getElementById('userName').textContent = currentUser;
                document.getElementById('userAvatar').textContent = currentUser.charAt(0).toUpperCase();
                showApp();
            } else {
                err.style.display = 'block';
                err.innerHTML = '<i class="fas fa-exclamation-circle"></i> ' + data.message;
            }
        })
        .catch(() => {
            err.style.display = 'block';
            err.innerHTML = '<i class="fas fa-exclamation-circle"></i> Erreur de connexion';
        });
}

function doRegister() {
    const u = document.getElementById('regUser').value.trim();
    const e = document.getElementById('regEmail').value.trim();
    const p = document.getElementById('regPass').value.trim();
    if (!u || !e || !p) {
        showToast('Remplissez tous les champs!');
        return;
    }

    fetch('register.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: u, email: e, password: p })
    })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                currentUser = data.user.username;
                document.getElementById('userName').textContent = currentUser;
                document.getElementById('userAvatar').textContent = currentUser.charAt(0).toUpperCase();
                showApp();
            } else {
                showToast(data.message);
            }
        })
        .catch(() => {
            showToast('Erreur lors de la création du compte');
        });
}

function showApp() {
    document.getElementById('loginPage').classList.remove('active');
    document.getElementById('appPage').classList.add('active');
    const now = new Date();
    document.getElementById('sectionDate').textContent = now.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    renderAll();
    setTimeout(() => showToast('Bienvenue, ' + currentUser), 600);
}

// ============ NAVIGATION ============
function showSection(name, el) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById('sec-' + name).classList.add('active');
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    if (el) el.classList.add('active');
    const titles = { dashboard: 'Tableau de bord', menu: 'Menu', orders: 'Commandes', stats: 'Statistiques', settings: 'Paramètres' };
    document.getElementById('sectionTitle').textContent = titles[name] || name;
}

// ============ RENDER DASHBOARD ============
function renderDashboard() {
    const ol = document.getElementById('orderList');
    ol.innerHTML = allOrders.slice(0, 5).map(o => `
    <div class="order-row">
      <div class="order-num">${o.id}</div>
      <div class="order-info">
        <div class="order-name">${o.name}</div>
        <div class="order-items">${o.items}</div>
      </div>
      <div class="order-price">${o.total} DH</div>
      <span class="status ${o.status}">${o.status === 'completed' ? 'Complétée' : o.status === 'pending' ? 'En attente' : 'Annulée'}</span>
    </div>`).join('');

    const pl = document.getElementById('popularList');
    pl.innerHTML = POPULAR.map(p => `
    <div class="pop-item">
      <div class="pop-img"><img src="${p.img}" alt="${p.name}" loading="lazy"></div>
      <div class="pop-info">
        <div class="pop-name">${p.name}</div>
        <div class="pop-sold">${p.sold} vendus</div>
        <div class="bar-wrap"><div class="bar" style="width:${p.pct}%"></div></div>
      </div>
      <div class="pop-price">${p.price}</div>
    </div>`).join('');

    renderSummaryStats();
}

function renderSummaryStats() {
    const metrics = computeDashboardMetrics();
    document.getElementById('statRevenue').textContent = formatDH(metrics.revenue);
    document.getElementById('statOrders').textContent = metrics.tickets;
    document.getElementById('statClients').textContent = metrics.clients;
    document.getElementById('statItems').textContent = metrics.soldItems;
    document.getElementById('heroRevenue').textContent = formatDH(metrics.revenue);
    document.getElementById('heroOrders').textContent = `${metrics.tickets} ticket${metrics.tickets > 1 ? 's' : ''} validé${metrics.tickets > 1 ? 's' : ''}`;
}

// ============ RENDER MENU ============
function renderMenu(cat = 'Tous') {
    const cats = ['Tous', ...new Set(MENU.map(m => m.cat))];
    document.getElementById('catTabs').innerHTML = cats.map(c => `
    <button class="cat-tab ${c === cat ? 'active' : ''}" onclick="renderMenu('${c}')">${c}</button>`).join('');
    const items = cat === 'Tous' ? MENU : MENU.filter(m => m.cat === cat);
    document.getElementById('menuGrid').innerHTML = items.map(m => `
    <div class="menu-card" onclick="addToCart(${m.id})">
      <div class="menu-img">
        <img src="${m.img}" alt="${m.name}" loading="lazy">
        ${m.badge ? `<span class="menu-badge badge-${m.badge}">${m.badge === 'hot' ? 'Hot' : 'Nouveau'}</span>` : ''}
      </div>
      <div class="menu-body">
        <div class="menu-name">${m.name}</div>
        <div class="menu-desc">${m.desc}</div>
        <div class="menu-footer">
          <div class="menu-price">${m.price.toLocaleString('fr-FR')} DH</div>
          <button class="add-btn" onclick="event.stopPropagation();addToCart(${m.id})"><i class="fas fa-plus"></i></button>
        </div>
      </div>
    </div>`).join('');
}

// ============ RENDER ORDERS ============
function renderOrders(filter = currentOrderFilter) {
    currentOrderFilter = filter;
    const rows = filter === 'all' ? allOrders : allOrders.filter(o => o.status === filter);
    document.getElementById('ordersTable').innerHTML = rows.map(o => `
    <div class="table-row">
      <span style="color:var(--accent);font-weight:700">${o.id}</span>
      <div class="customer">
        <div class="cust-avatar">${o.name.charAt(0)}</div>
        <span>${o.name}</span>
      </div>
      <span>${o.items}</span>
      <span style="color:var(--gold);font-weight:700">${o.total} DH</span>
      <span class="status ${o.status}">${o.status === 'completed' ? 'Complétée' : o.status === 'pending' ? 'En attente' : 'Annulée'}</span>
      <span style="color:var(--sub)">${o.time}</span>
    </div>`).join('') || `<div style="text-align:center;padding:40px;color:var(--sub)">Aucune commande trouvée</div>`;
}

function filterOrders(f, el) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    el.classList.add('active');
    renderOrders(f);
}

// ============ STATS & TICKETS ============
function renderStats() {
    const categorySales = computeCategorySales();
    const bars = document.getElementById('statsBars');
    const entries = Object.entries(categorySales).sort((a, b) => b[1].revenue - a[1].revenue);

    if (!entries.length) {
        bars.innerHTML = `
        <div class="empty-state-card">
            <i class="fas fa-chart-pie"></i>
            <p>Aucune vente confirmée pour l’instant.</p>
        </div>`;
    } else {
        const maxRevenue = entries[0][1].revenue || 1;
        bars.innerHTML = entries.map(([cat, data]) => `
        <div class="stats-bar-row">
            <div class="stats-bar-head">
                <span>${cat}</span>
                <strong>${formatDH(data.revenue)}</strong>
            </div>
            <div class="stats-bar-track">
                <div class="stats-bar-fill" style="width:${(data.revenue / maxRevenue) * 100}%"></div>
            </div>
            <small>${data.qty} article(s) vendu(s)</small>
        </div>`).join('');
    }

    document.getElementById('miniDrinks').textContent = formatDH(categorySales["Boissons"]?.revenue || 0);
    document.getElementById('miniSandwich').textContent = formatDH(categorySales["Sandwichs"]?.revenue || 0);
    document.getElementById('miniSides').textContent = formatDH(categorySales["Accompagnements"]?.revenue || 0);

    const metrics = computeDashboardMetrics();
    const average = metrics.tickets ? metrics.revenue / metrics.tickets : 0;
    document.getElementById('miniAverage').textContent = formatDH(Math.round(average));
}

function renderTickets() {
    const container = document.getElementById('ticketsList');

    if (!salesTickets.length) {
        container.innerHTML = `
        <div class="empty-state-card">
            <i class="fas fa-receipt"></i>
            <p>Aucun ticket disponible pour le moment.</p>
        </div>`;
        return;
    }

    container.innerHTML = salesTickets.slice(0, 8).map(ticket => `
    <div class="ticket-card">
        <div class="ticket-card-top">
            <div>
                <span class="ticket-id">${ticket.id}</span>
                <h4>${ticket.customer}</h4>
            </div>
            <div class="ticket-amount">${formatDH(ticket.total)}</div>
        </div>
        <div class="ticket-meta">
            <span><i class="fas fa-clock"></i> ${ticket.time}</span>
            <span><i class="fas fa-bag-shopping"></i> ${ticket.lines.reduce((sum, line) => sum + line.qty, 0)} article(s)</span>
        </div>
        <div class="ticket-lines">
            ${ticket.lines.map(line => `<span>${line.name} × ${line.qty}</span>`).join('')}
        </div>
    </div>`).join('');
}

// ============ CART ============
function addToCart(id) {
    const item = MENU.find(m => m.id === id);
    const ex = cart.find(c => c.id === id);
    if (ex) ex.qty++;
    else cart.push({ ...item, qty: 1 });
    updateCartBadge();
    showToast(item.name + ' ajouté au panier');
}

function updateCartBadge() {
    const total = cart.reduce((a, c) => a + c.qty, 0);
    document.getElementById('cartCount').textContent = total;
    document.getElementById('cartBadge').textContent = total;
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
        ci.innerHTML = '<div class="empty-cart"><i class="fas fa-shopping-cart"></i><br>Votre panier est vide<br><small>Parcourez le menu pour ajouter des articles</small></div>';
        cs.innerHTML = '';
        return;
    }

    ci.innerHTML = cart.map(c => `
    <div class="cart-item">
      <div class="cart-item-img"><img src="${c.img}" alt="${c.name}"></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${c.name}</div>
        <div class="cart-item-price">${formatDH(c.price * c.qty)}</div>
      </div>
      <div class="qty-ctrl">
        <button class="qty-btn" onclick="changeQty(${c.id},-1)"><i class="fas fa-minus"></i></button>
        <span class="qty-num">${c.qty}</span>
        <button class="qty-btn" onclick="changeQty(${c.id},1)"><i class="fas fa-plus"></i></button>
      </div>
    </div>`).join('');

    const sub = cart.reduce((a, c) => a + c.price * c.qty, 0);
    const delivery = 0;
    const total = sub + delivery;
    cs.innerHTML = `
    <div class="summary-row"><span>Sous-total</span><span>${formatDH(sub)}</span></div>
    <div class="summary-row"><span>Frais de service</span><span>${formatDH(delivery)}</span></div>
    <div class="summary-row total"><span>TOTAL</span><span>${formatDH(total)}</span></div>
    <button class="btn-order" onclick="confirmOrder()"><i class="fas fa-check-circle"></i> Confirmer la commande</button>`;
}

function changeQty(id, delta) {
    const idx = cart.findIndex(c => c.id === id);
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    updateCartBadge();
    renderCart();
}

function confirmOrder() {
    if (!cart.length) {
        showToast('Le panier est vide');
        return;
    }

    orderCount++;
    const now = new Date();
    const h = now.getHours().toString().padStart(2, '0');
    const m = now.getMinutes().toString().padStart(2, '0');
    const items = cart.map(c => `${c.name} x${c.qty}`).join(', ');
    const total = cart.reduce((a, c) => a + c.price * c.qty, 0);
    const newOrder = {
        id: '#' + orderCount,
        name: currentUser,
        items,
        total: total.toLocaleString('fr-FR'),
        status: 'completed',
        time: h + ':' + m
    };

    allOrders.unshift(newOrder);
    salesTickets.unshift({
        id: newOrder.id,
        customer: currentUser,
        time: newOrder.time,
        total,
        lines: cart.map(c => ({
            name: c.name,
            qty: c.qty,
            cat: c.cat,
            price: c.price
        }))
    });

    cart = [];
    updateCartBadge();
    closeCart();
    document.getElementById('orderNum').textContent = newOrder.id;
    document.getElementById('orderModal').classList.add('open');
    renderAll();
    showSection('stats', document.querySelectorAll('.nav-item')[4]);
    showToast('Vente enregistrée et ticket généré');
}

function closeOrderModal() {
    document.getElementById('orderModal').classList.remove('open');
    showSection('stats', document.querySelectorAll('.nav-item')[4]);
}

// ============ LOGOUT ============
function confirmLogout() {
    document.getElementById('logoutModal').classList.add('open');
}

function closeModal() {
    document.getElementById('logoutModal').classList.remove('open');
}

function doLogout() {
    closeModal();
    cart = [];
    updateCartBadge();
    document.getElementById('appPage').classList.remove('active');
    document.getElementById('loginPage').classList.add('active');
    document.getElementById('loginUser').value = '';
    document.getElementById('loginPass').value = '';
    document.getElementById('loginError').style.display = 'none';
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

// ============ INIT ============
function renderAll() {
    renderDashboard();
    renderMenu();
    renderOrders(currentOrderFilter);
    renderStats();
    renderTickets();
}

initializeTicketsFromOrders();

// Enter key on login
document.addEventListener('keypress', e => {
    if (e.key === 'Enter' && document.getElementById('loginPage').classList.contains('active')) {
        const tab = document.getElementById('loginForm').style.display !== 'none';
        if (tab) doLogin();
        else doRegister();
    }
});
