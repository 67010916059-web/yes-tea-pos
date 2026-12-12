/* Yes Tea POS - application logic (vanilla JS, no build step) */
'use strict';

// ==========================================
// 1. MASTER DATA
// ==========================================
const CATEGORIES = [
    { id: 'all', name: 'ทั้งหมด', icon: 'layout-grid' },
    { id: 'milk-tea', name: 'ชานม', icon: 'cup-soda' },
    { id: 'fruit-tea', name: 'ชาผลไม้', icon: 'citrus' },
    { id: 'matcha-coffee', name: 'มัทฉะ & กาแฟ', icon: 'leaf' },
    { id: 'snacks', name: 'ท็อปปิ้ง & ของทานเล่น', icon: 'croissant' }
];

const MENU_ITEMS = [
    { id: 1, name: 'ชานมไต้หวันต้นตำรับ', en: 'Original Taiwan Milk Tea', price: 55, category: 'milk-tea', isDrink: true, icon: 'cup-soda', badge: 'ขายดี' },
    { id: 2, name: 'ชานมบราวน์ชูการ์พ่นไฟ', en: 'Brown Sugar Brulee Milk Tea', price: 75, category: 'milk-tea', isDrink: true, icon: 'flame', badge: 'แนะนำ' },
    { id: 3, name: 'ชานมอัสสัมคั่วหอม', en: 'Roasted Assam Milk Tea', price: 60, category: 'milk-tea', isDrink: true, icon: 'cup-soda' },
    { id: 4, name: 'ชานมเผือกหอมครีมสด', en: 'Taro Cream Milk Tea', price: 65, category: 'milk-tea', isDrink: true, icon: 'cup-soda' },
    { id: 5, name: 'ชาไทยโบราณสูตรเข้มข้น', en: 'Signature Thai Milk Tea', price: 55, category: 'milk-tea', isDrink: true, icon: 'cup-soda' },
    { id: 6, name: 'ชาพีชอู่หลงหอมหมื่นลี้', en: 'Osmanthus Peach Oolong', price: 65, category: 'fruit-tea', isDrink: true, icon: 'citrus', badge: 'สดชื่น' },
    { id: 7, name: 'ชาส้มยูซุน้ำผึ้งป่า', en: 'Yuzu Honey Green Tea', price: 75, category: 'fruit-tea', isDrink: true, icon: 'citrus', badge: 'ขายดี' },
    { id: 8, name: 'ชามะลิเสาวรสสด', en: 'Passion Fruit Jasmine Tea', price: 60, category: 'fruit-tea', isDrink: true, icon: 'citrus' },
    { id: 9, name: 'ชาลิ้นจี่กุหลาบ', en: 'Lychee Rose Fruit Tea', price: 65, category: 'fruit-tea', isDrink: true, icon: 'flower-2' },
    { id: 10, name: 'อูจิมัทฉะลาเต้พรีเมียม', en: 'Uji Ceremonial Matcha Latte', price: 85, category: 'matcha-coffee', isDrink: true, icon: 'leaf', badge: 'Signature' },
    { id: 11, name: 'เพียวมัทฉะน้ำมะพร้าว', en: 'Pure Matcha Coconut Cloud', price: 90, category: 'matcha-coffee', isDrink: true, icon: 'leaf' },
    { id: 12, name: 'โฮจิฉะคั่วถ่านลาเต้', en: 'Roasted Hojicha Latte', price: 75, category: 'matcha-coffee', isDrink: true, icon: 'leaf' },
    { id: 13, name: 'เอสเปรสโซ่มัทฉะฟิวชัน', en: 'Dirty Matcha Espresso', price: 85, category: 'matcha-coffee', isDrink: true, icon: 'coffee' },
    { id: 14, name: 'อเมริกาโน่คั่วกลาง', en: 'Iced Americano', price: 60, category: 'matcha-coffee', isDrink: true, icon: 'coffee' },
    { id: 15, name: 'ครัวซองต์เนยสดฝรั่งเศส', en: 'French Butter Croissant', price: 65, category: 'snacks', isDrink: false, icon: 'croissant' },
    { id: 16, name: 'ครอฟเฟิลคาราเมลอัลมอนด์', en: 'Caramel Almond Croffle', price: 75, category: 'snacks', isDrink: false, icon: 'croissant', badge: 'ขายดี' },
    { id: 17, name: 'มัทฉะชีสเค้กหน้าไหม้', en: 'Matcha Basque Burnt Cheesecake', price: 95, category: 'snacks', isDrink: false, icon: 'cake-slice' },
    { id: 18, name: 'เซ็ตไข่มุกบราวน์ชูการ์แยกถ้วย', en: 'Extra Brown Sugar Pearl Cup', price: 20, category: 'snacks', isDrink: false, icon: 'circle-dot' }
];

const SIZE_OPTIONS = [
    { id: 'S', label: 'S (16 oz)', price: 0 },
    { id: 'M', label: 'M (20 oz)', price: 10 },
    { id: 'L', label: 'L (22 oz)', price: 20 }
];
const SWEETNESS_OPTIONS = ['0%', '25%', '50%', '75%', '100%'];
const ICE_OPTIONS = ['ไม่ใส่น้ำแข็ง', 'น้ำแข็งน้อย', 'ปกติ', 'แยกน้ำแข็ง'];
const TOPPING_OPTIONS = [
    { id: 'pearl', name: 'ไข่มุกบราวน์ชูการ์', price: 10 },
    { id: 'konjac', name: 'บุกบราวน์ชูการ์', price: 15 },
    { id: 'cheese', name: 'ครีมชีส', price: 20 },
    { id: 'grassjelly', name: 'เฉาก๊วย', price: 10 },
    { id: 'pudding', name: 'พุดดิ้งไข่', price: 15 }
];
const PAYMENT_METHODS = ['Cash', 'PromptPay QR', 'Credit/Debit Card'];
const VAT_RATE = 0.07;

// ==========================================
// 2. HELPERS & PERSISTENCE
// ==========================================
const STORAGE_KEY = 'yestea.pos.v1';

function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => (
        { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
    ));
}
const $ = id => document.getElementById(id);
const money = n => Number(n || 0).toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function dateKey(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}

function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return { history: [], cart: [] };
        const data = JSON.parse(raw);
        return {
            history: Array.isArray(data.history) ? data.history : [],
            cart: Array.isArray(data.cart) ? data.cart : []
        };
    } catch (e) {
        console.warn('ไม่สามารถอ่านข้อมูลที่บันทึกไว้ได้', e);
        return { history: [], cart: [] };
    }
}

function saveState() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ history: salesHistory, cart }));
    } catch (e) {
        console.warn('ไม่สามารถบันทึกข้อมูลได้', e);
    }
}

// ==========================================
// 3. APPLICATION STATE
// ==========================================
const saved = loadState();
let salesHistory = saved.history;
let cart = saved.cart;

let currentCategory = 'all';
let searchQuery = '';
let orderType = 'Dine-in';
let historyDate = dateKey();

let activeMenuItem = null;
let customState = null;

let currentPaymentMethod = 'Cash';
let currentTotals = { subtotal: 0, discount: 0, vat: 0, grandTotal: 0 };

function resetCustomState() {
    customState = { size: SIZE_OPTIONS[0], sweetness: '100%', ice: 'ปกติ', toppings: [], qty: 1 };
}
resetCustomState();

function nextOrderNo() {
    const today = dateKey();
    const count = salesHistory.filter(o => o.dateKey === today).length;
    return String(count + 1).padStart(3, '0');
}

// ==========================================
// 4. INIT & CLOCK
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    updateClock();
    setInterval(updateClock, 1000);

    renderCategories();
    renderMenuGrid();
    renderCart();
    $('history-date').value = historyDate;

    const searchInput = $('search-input');
    searchInput.addEventListener('input', e => {
        searchQuery = e.target.value.trim().toLowerCase();
        $('clear-search-btn').classList.toggle('hidden', searchQuery === '');
        renderMenuGrid();
    });

    document.addEventListener('keydown', handleShortcuts);
    lucide.createIcons();
});

function updateClock() {
    const now = new Date();
    $('live-time').textContent = now.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    $('live-date').textContent = now.toLocaleDateString('th-TH', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

function clearSearch() {
    $('search-input').value = '';
    searchQuery = '';
    $('clear-search-btn').classList.add('hidden');
    renderMenuGrid();
}

function isOpen(id) { return !$(id).classList.contains('hidden'); }

function handleShortcuts(e) {
    const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);

    if (e.key === 'Escape') {
        if (isOpen('receipt-modal')) closeReceiptModal();
        else if (isOpen('payment-modal')) closePaymentModal();
        else if (isOpen('custom-modal')) closeCustomModal();
        return;
    }
    if (e.key === 'F2') {
        e.preventDefault();
        if (!$('view-pos').classList.contains('hidden') && cart.length && !isOpen('payment-modal')) openPaymentModal();
        return;
    }
    if (e.key === '/' && !typing) {
        e.preventDefault();
        switchView('pos');
        $('search-input').focus();
        return;
    }
    if (e.key === 'Enter' && isOpen('payment-modal') && !$('confirm-payment-btn').disabled) {
        e.preventDefault();
        processPayment();
    }
}

// ==========================================
// 5. VIEW SWITCHING
// ==========================================
const TAB_ACTIVE = 'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all bg-tea-matcha text-white shadow-sm cursor-pointer';
const TAB_IDLE = 'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all text-tea-brownLight hover:text-tea-brown cursor-pointer';

function switchView(view) {
    const isPos = view === 'pos';
    $('view-pos').classList.toggle('hidden', !isPos);
    $('view-history').classList.toggle('hidden', isPos);
    $('tab-pos').className = isPos ? TAB_ACTIVE : TAB_IDLE;
    $('tab-history').className = isPos ? TAB_IDLE : TAB_ACTIVE;
    if (!isPos) renderSalesHistory();
    lucide.createIcons();
}

// ==========================================
// 6. MENU RENDERING
// ==========================================
function renderCategories() {
    $('category-bar').innerHTML = CATEGORIES.map(cat => {
        const active = cat.id === currentCategory;
        return `
            <button type="button" onclick="selectCategory('${cat.id}')"
                class="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active ? 'bg-tea-matcha text-white shadow-sm' : 'bg-white text-tea-brown border border-tea-sand hover:border-tea-matcha/50'}">
                <i data-lucide="${cat.icon}" class="w-3.5 h-3.5"></i><span>${cat.name}</span>
            </button>`;
    }).join('');
    lucide.createIcons();
}

function selectCategory(catId) {
    currentCategory = catId;
    renderCategories();
    renderMenuGrid();
}

function renderMenuGrid() {
    const grid = $('menu-grid');
    const filtered = MENU_ITEMS.filter(item => {
        const matchCat = currentCategory === 'all' || item.category === currentCategory;
        const matchSearch = item.name.toLowerCase().includes(searchQuery) || item.en.toLowerCase().includes(searchQuery);
        return matchCat && matchSearch;
    });

    if (!filtered.length) {
        grid.innerHTML = `
            <div class="col-span-full flex flex-col items-center justify-center py-16 text-tea-brownLight">
                <div class="w-14 h-14 rounded-2xl bg-tea-sand/60 flex items-center justify-center mb-3"><i data-lucide="search-x" class="w-7 h-7"></i></div>
                <p class="text-sm font-semibold">ไม่พบเมนูที่ค้นหา</p>
                <p class="text-xs mt-1">ลองเปลี่ยนคำค้นหาหรือเลือกหมวดหมู่อื่น</p>
            </div>`;
        lucide.createIcons();
        return;
    }

    grid.innerHTML = filtered.map(item => `
        <div onclick="openCustomModal(${item.id})"
            class="group bg-white rounded-2xl border border-tea-sand hover:border-tea-matcha p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-all cursor-pointer relative overflow-hidden">
            ${item.badge ? `<span class="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-tea-caramel/15 text-tea-caramel">${esc(item.badge)}</span>` : ''}
            <div>
                <div class="w-12 h-12 rounded-2xl bg-tea-matchaLight group-hover:bg-tea-matcha text-tea-matcha group-hover:text-white flex items-center justify-center mb-3.5 transition-colors">
                    <i data-lucide="${item.icon}" class="w-6 h-6"></i>
                </div>
                <h3 class="font-bold text-sm text-tea-brown leading-snug group-hover:text-tea-matcha transition-colors">${esc(item.name)}</h3>
                <p class="text-[11px] text-tea-brownLight mt-0.5 line-clamp-1">${esc(item.en)}</p>
            </div>
            <div class="mt-4 pt-3 border-t border-tea-cream flex items-center justify-between">
                <span class="font-mono font-bold text-base text-tea-matcha">${item.price} ฿</span>
                <span class="w-8 h-8 rounded-xl bg-tea-cream group-hover:bg-tea-matcha text-tea-brown group-hover:text-white flex items-center justify-center transition-colors">
                    <i data-lucide="plus" class="w-4 h-4"></i>
                </span>
            </div>
        </div>`).join('');
    lucide.createIcons();
}

// ==========================================
// 7. CUSTOMIZATION MODAL
// ==========================================
function openCustomModal(itemId) {
    activeMenuItem = MENU_ITEMS.find(m => m.id === itemId);
    if (!activeMenuItem) return;
    resetCustomState();

    $('custom-modal-title').textContent = activeMenuItem.name;
    $('custom-modal-baseprice').textContent = `ราคาเริ่มต้น ${activeMenuItem.price} ฿`;
    $('custom-note').value = '';
    $('custom-qty').textContent = '1';
    $('custom-modal-icon').innerHTML = `<i data-lucide="${activeMenuItem.icon}" class="w-6 h-6"></i>`;

    const drinkOptions = $('drink-options-container');
    drinkOptions.classList.toggle('hidden', !activeMenuItem.isDrink);
    if (activeMenuItem.isDrink) renderCustomOptions();

    updateCustomModalPrice();
    $('custom-modal').classList.remove('hidden');
    lucide.createIcons();
}

function closeCustomModal() {
    $('custom-modal').classList.add('hidden');
    activeMenuItem = null;
}

const OPT_ON = 'border-tea-matcha bg-tea-matchaLight text-tea-matcha font-bold';
const OPT_OFF = 'border-tea-sand bg-white text-tea-brown hover:border-tea-matcha/40';

function renderCustomOptions() {
    $('size-options').innerHTML = SIZE_OPTIONS.map(s => {
        const on = customState.size.id === s.id;
        return `
            <button type="button" onclick="selectSize('${s.id}')" class="p-2.5 rounded-xl border text-center transition-all cursor-pointer ${on ? OPT_ON : OPT_OFF}">
                <div class="text-xs">${s.label}</div>
                <div class="text-[11px] font-mono mt-0.5 ${on ? 'text-tea-matcha' : 'text-tea-brownLight'}">+${s.price} ฿</div>
            </button>`;
    }).join('');

    $('sweetness-options').innerHTML = SWEETNESS_OPTIONS.map(sw => {
        const on = customState.sweetness === sw;
        return `<button type="button" onclick="selectSweetness('${sw}')" class="py-2 px-1 rounded-xl border text-xs font-mono transition-all cursor-pointer ${
            on ? 'border-tea-matcha bg-tea-matcha text-white font-bold' : OPT_OFF}">${sw}</button>`;
    }).join('');

    $('ice-options').innerHTML = ICE_OPTIONS.map(ice => {
        const on = customState.ice === ice;
        return `<button type="button" onclick="selectIce('${ice}')" class="py-2 px-2 rounded-xl border text-xs transition-all cursor-pointer ${on ? OPT_ON : OPT_OFF}">${ice}</button>`;
    }).join('');

    $('topping-options').innerHTML = TOPPING_OPTIONS.map(top => {
        const on = customState.toppings.some(t => t.id === top.id);
        return `
            <button type="button" onclick="toggleTopping('${top.id}')" class="flex items-center justify-between px-3 py-2.5 rounded-xl border text-xs transition-all cursor-pointer ${on ? OPT_ON : OPT_OFF}">
                <span class="flex items-center gap-2">
                    <i data-lucide="${on ? 'check-square' : 'square'}" class="w-4 h-4 ${on ? 'text-tea-matcha' : 'text-tea-brownLight'}"></i>
                    <span>${top.name}</span>
                </span>
                <span class="font-mono font-semibold">+${top.price} ฿</span>
            </button>`;
    }).join('');
    lucide.createIcons();
}

function selectSize(id) { customState.size = SIZE_OPTIONS.find(s => s.id === id); renderCustomOptions(); updateCustomModalPrice(); }
function selectSweetness(sw) { customState.sweetness = sw; renderCustomOptions(); }
function selectIce(ice) { customState.ice = ice; renderCustomOptions(); }

function toggleTopping(topId) {
    const exists = customState.toppings.some(t => t.id === topId);
    customState.toppings = exists
        ? customState.toppings.filter(t => t.id !== topId)
        : [...customState.toppings, TOPPING_OPTIONS.find(t => t.id === topId)];
    renderCustomOptions();
    updateCustomModalPrice();
}

function changeCustomQty(delta) {
    const q = customState.qty + delta;
    if (q >= 1 && q <= 50) {
        customState.qty = q;
        $('custom-qty').textContent = q;
        updateCustomModalPrice();
    }
}

function getCustomUnitPrice() {
    if (!activeMenuItem) return 0;
    let unit = activeMenuItem.price;
    if (activeMenuItem.isDrink) {
        unit += customState.size.price + customState.toppings.reduce((s, t) => s + t.price, 0);
    }
    return unit;
}

function updateCustomModalPrice() {
    $('custom-total-price').textContent = `${(getCustomUnitPrice() * customState.qty).toLocaleString()} ฿`;
}

function confirmAddToCart() {
    if (!activeMenuItem) return;
    const note = $('custom-note').value.trim();
    const unitPrice = getCustomUnitPrice();
    const toppingNames = customState.toppings.map(t => t.name).sort();
    const drink = activeMenuItem.isDrink;

    // Identical customizations merge into one cart line
    const signature = drink
        ? `${activeMenuItem.id}|${customState.size.id}|${customState.sweetness}|${customState.ice}|${toppingNames.join(',')}|${note}`
        : `${activeMenuItem.id}|${note}`;

    const existing = cart.find(c => c.signature === signature);
    if (existing) {
        existing.qty += customState.qty;
    } else {
        cart.push({
            uid: Date.now() + Math.random(),
            signature,
            menuId: activeMenuItem.id,
            name: activeMenuItem.name,
            isDrink: drink,
            size: drink ? customState.size.label : null,
            sweetness: drink ? customState.sweetness : null,
            ice: drink ? customState.ice : null,
            toppings: drink ? toppingNames : [],
            note,
            unitPrice,
            qty: customState.qty
        });
    }

    showToast(`เพิ่ม "${activeMenuItem.name}" ลงรายการแล้ว`);
    closeCustomModal();
    renderCart();
}

// ==========================================
// 8. CART & TOTALS
// ==========================================
function setOrderType(type) {
    orderType = type;
    const on = 'flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold bg-white text-tea-matcha shadow-sm transition-all cursor-pointer';
    const off = 'flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold text-tea-brownLight hover:text-tea-brown transition-all cursor-pointer';
    $('type-dinein').className = type === 'Dine-in' ? on : off;
    $('type-takeaway').className = type === 'Takeaway' ? on : off;
}

function renderCart() {
    const container = $('cart-items-container');
    $('order-number-badge').textContent = `Order #${nextOrderNo()}`;

    if (!cart.length) {
        container.innerHTML = `
            <div class="h-full flex flex-col items-center justify-center text-center py-10 text-tea-brownLight">
                <div class="w-14 h-14 rounded-2xl bg-tea-cream flex items-center justify-center mb-3"><i data-lucide="cup-soda" class="w-7 h-7 text-tea-brownLight/60"></i></div>
                <p class="text-sm font-semibold text-tea-brown">ยังไม่มีรายการสินค้า</p>
                <p class="text-xs mt-1 max-w-[200px]">เลือกเมนูเครื่องดื่มหรือขนมทางด้านซ้ายเพื่อเริ่มสร้างออเดอร์</p>
            </div>`;
    } else {
        container.innerHTML = cart.map((item, idx) => `
            <div class="bg-tea-cream/50 border border-tea-sand rounded-xl p-3 space-y-2">
                <div class="flex items-start justify-between gap-2">
                    <div class="min-w-0">
                        <h4 class="text-sm font-bold text-tea-brown leading-tight">${esc(item.name)}</h4>
                        ${item.isDrink ? `<p class="text-[11px] text-tea-brownLight mt-1">ขนาด ${esc(item.size)} • หวาน ${esc(item.sweetness)} • ${esc(item.ice)}</p>` : ''}
                        ${item.toppings.length ? `<p class="text-[11px] text-tea-matcha font-medium mt-0.5">+ ${item.toppings.map(esc).join(', ')}</p>` : ''}
                        ${item.note ? `<p class="text-[11px] text-tea-caramel italic mt-0.5">หมายเหตุ: ${esc(item.note)}</p>` : ''}
                    </div>
                    <button type="button" onclick="removeCartItem(${idx})" class="text-tea-brownLight hover:text-red-600 p-1 rounded-lg transition-colors shrink-0 cursor-pointer" title="ลบรายการ">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                    </button>
                </div>
                <div class="flex items-center justify-between pt-1">
                    <span class="font-mono font-bold text-sm text-tea-matcha">${(item.unitPrice * item.qty).toLocaleString()} ฿</span>
                    <div class="flex items-center gap-2 bg-white border border-tea-sand rounded-lg px-1.5 py-0.5">
                        <button type="button" onclick="updateCartQty(${idx}, -1)" class="w-6 h-6 flex items-center justify-center text-tea-brown hover:text-tea-matcha cursor-pointer"><i data-lucide="minus" class="w-3.5 h-3.5"></i></button>
                        <span class="font-mono font-bold text-xs w-5 text-center">${item.qty}</span>
                        <button type="button" onclick="updateCartQty(${idx}, 1)" class="w-6 h-6 flex items-center justify-center text-tea-brown hover:text-tea-matcha cursor-pointer"><i data-lucide="plus" class="w-3.5 h-3.5"></i></button>
                    </div>
                </div>
            </div>`).join('');
    }
    calculateTotals();
    saveState();
    lucide.createIcons();
}

function updateCartQty(index, delta) {
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    renderCart();
}

function removeCartItem(index) { cart.splice(index, 1); renderCart(); }

function clearCart() {
    if (!cart.length) return;
    cart = [];
    $('discount-input').value = '';
    renderCart();
    showToast('ล้างรายการสั่งซื้อทั้งหมดแล้ว');
}

function calculateTotals() {
    const subtotal = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    const discountInput = Math.max(0, parseFloat($('discount-input').value) || 0);
    const discountType = $('discount-type').value;

    let discount = 0;
    if (discountInput > 0 && subtotal > 0) {
        discount = discountType === 'percent'
            ? (subtotal * Math.min(discountInput, 100)) / 100
            : Math.min(discountInput, subtotal);
    }
    const afterDiscount = Math.max(0, subtotal - discount);
    const vat = $('vat-toggle').checked ? afterDiscount * VAT_RATE : 0;
    const grandTotal = afterDiscount + vat;

    currentTotals = { subtotal, discount, vat, grandTotal };

    $('summary-subtotal').textContent = `${money(subtotal)} ฿`;
    $('summary-discount').textContent = `-${money(discount)} ฿`;
    $('summary-vat').textContent = `${money(vat)} ฿`;
    $('summary-total').textContent = `${money(grandTotal)} ฿`;
    $('summary-count').textContent = `${totalQty} รายการ`;
    $('checkout-btn').disabled = cart.length === 0;
}

// ==========================================
// 9. PAYMENT & RECEIPT
// ==========================================
function openPaymentModal() {
    if (!cart.length) return;
    $('pay-grand-total').textContent = `${money(currentTotals.grandTotal)} ฿`;
    $('cash-received').value = '';
    selectPaymentMethod('Cash');
    $('payment-modal').classList.remove('hidden');
    lucide.createIcons();
    setTimeout(() => $('cash-received').focus(), 50);
}

function closePaymentModal() { $('payment-modal').classList.add('hidden'); }

function selectPaymentMethod(method) {
    currentPaymentMethod = method;
    const on = 'flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl border-2 border-tea-matcha bg-tea-matchaLight/50 text-tea-matcha font-semibold text-xs transition-all cursor-pointer';
    const off = 'flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl border border-tea-sand bg-white text-tea-brownLight hover:text-tea-brown font-semibold text-xs transition-all cursor-pointer';
    $('pay-method-cash').className = method === 'Cash' ? on : off;
    $('pay-method-qr').className = method === 'PromptPay QR' ? on : off;
    $('pay-method-card').className = method === 'Credit/Debit Card' ? on : off;

    $('pay-section-cash').classList.toggle('hidden', method !== 'Cash');
    $('pay-section-qr').classList.toggle('hidden', method !== 'PromptPay QR');
    $('pay-section-card').classList.toggle('hidden', method !== 'Credit/Debit Card');

    if (method === 'Cash') calculateChange();
    else $('confirm-payment-btn').disabled = false;
}

function setExactCash() { $('cash-received').value = currentTotals.grandTotal.toFixed(2); calculateChange(); }

// Quick-cash buttons add to the amount already typed (e.g. 500 + 100 + 20)
function addQuickCash(amount) {
    const current = parseFloat($('cash-received').value) || 0;
    $('cash-received').value = current + amount;
    calculateChange();
}

function calculateChange() {
    const received = parseFloat($('cash-received').value) || 0;
    const total = currentTotals.grandTotal;
    const changeEl = $('cash-change');
    const btn = $('confirm-payment-btn');

    if (received >= total - 0.001 && total > 0) {
        changeEl.textContent = `${money(Math.max(0, received - total))} ฿`;
        changeEl.className = 'text-xl font-bold font-mono text-tea-matcha';
        btn.disabled = false;
    } else {
        changeEl.textContent = 'ยอดเงินไม่พอ';
        changeEl.className = 'text-base font-bold font-sans text-red-500';
        btn.disabled = true;
    }
}

function processPayment() {
    if (!cart.length || $('confirm-payment-btn').disabled) return;
    const now = new Date();
    const isCash = currentPaymentMethod === 'Cash';
    const received = isCash ? (parseFloat($('cash-received').value) || currentTotals.grandTotal) : currentTotals.grandTotal;

    const order = {
        id: `${now.getTime()}`,
        orderNo: nextOrderNo(),
        ts: now.toISOString(),
        dateKey: dateKey(now),
        orderType,
        paymentMethod: currentPaymentMethod,
        items: JSON.parse(JSON.stringify(cart)),
        subtotal: currentTotals.subtotal,
        discount: currentTotals.discount,
        vat: currentTotals.vat,
        grandTotal: currentTotals.grandTotal,
        cashReceived: received,
        change: isCash ? Math.max(0, received - currentTotals.grandTotal) : 0,
        status: 'paid'
    };

    salesHistory.unshift(order);
    cart = [];
    $('discount-input').value = '';
    renderCart(); // also persists
    closePaymentModal();
    showReceipt(order);
}

function formatDateTime(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString('th-TH', { day: '2-digit', month: '2-digit', year: 'numeric' }) + ' ' +
           d.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
}

function showReceipt(order) {
    $('rec-order-no').textContent = `#${order.orderNo}`;
    $('rec-datetime').textContent = formatDateTime(order.ts);
    $('rec-type').textContent = order.orderType;
    $('rec-void-banner').classList.toggle('hidden', order.status !== 'void');

    $('rec-items').innerHTML = order.items.map(item => `
        <div class="space-y-0.5">
            <div class="flex justify-between font-semibold text-slate-900"><span>${item.qty}x ${esc(item.name)}</span><span>${money(item.unitPrice * item.qty)}</span></div>
            ${item.isDrink ? `<p class="text-[10px] text-slate-500 pl-3">${esc(item.size)}, หวาน ${esc(item.sweetness)}, ${esc(item.ice)}</p>` : ''}
            ${item.toppings.length ? `<p class="text-[10px] text-slate-500 pl-3">+ ${item.toppings.map(esc).join(', ')}</p>` : ''}
            ${item.note ? `<p class="text-[10px] text-slate-500 pl-3">หมายเหตุ: ${esc(item.note)}</p>` : ''}
        </div>`).join('');

    $('rec-subtotal').textContent = money(order.subtotal);
    $('rec-discount').textContent = `-${money(order.discount)}`;
    $('rec-vat').textContent = money(order.vat);
    $('rec-total').textContent = `${money(order.grandTotal)} ฿`;
    $('rec-method').textContent = order.paymentMethod;

    const isCash = order.paymentMethod === 'Cash';
    $('rec-cash-rows').classList.toggle('hidden', !isCash);
    if (isCash) {
        $('rec-received').textContent = money(order.cashReceived);
        $('rec-change').textContent = money(order.change);
    }

    $('receipt-modal').classList.remove('hidden');
    lucide.createIcons();
}

function closeReceiptModal() { $('receipt-modal').classList.add('hidden'); }

// ==========================================
// 10. SALES HISTORY, VOID, EXPORT
// ==========================================
function onHistoryDateChange(value) {
    historyDate = value || dateKey();
    renderSalesHistory();
}

function ordersOfSelectedDay() {
    return salesHistory.filter(o => o.dateKey === historyDate);
}

function renderSalesHistory() {
    const orders = ordersOfSelectedDay();
    const valid = orders.filter(o => o.status !== 'void');
    const voided = orders.length - valid.length;

    const revenue = valid.reduce((s, o) => s + o.grandTotal, 0);
    $('kpi-revenue').textContent = `${money(revenue)} ฿`;
    $('kpi-orders').textContent = `${valid.length} บิล`;
    $('kpi-void').textContent = voided ? `(ยกเลิก ${voided})` : '';

    // Item counts
    const counts = {};
    valid.forEach(o => o.items.forEach(i => { counts[i.name] = (counts[i.name] || 0) + i.qty; }));
    const ranked = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    $('kpi-bestseller').textContent = ranked.length ? `${ranked[0][0]} (${ranked[0][1]})` : '-';

    // Payment breakdown
    $('payment-breakdown').innerHTML = PAYMENT_METHODS.map(m => {
        const rows = valid.filter(o => o.paymentMethod === m);
        const sum = rows.reduce((s, o) => s + o.grandTotal, 0);
        const pct = revenue > 0 ? (sum / revenue) * 100 : 0;
        return `
            <div>
                <div class="flex justify-between mb-1"><span class="font-medium text-tea-brown">${m} <span class="text-xs text-tea-brownLight">(${rows.length} บิล)</span></span><span class="font-mono font-semibold">${money(sum)} ฿</span></div>
                <div class="h-2 rounded-full bg-tea-sand overflow-hidden"><div class="h-full bg-tea-matcha rounded-full" style="width:${pct.toFixed(1)}%"></div></div>
            </div>`;
    }).join('');

    // Top 5
    const top = ranked.slice(0, 5);
    const max = top.length ? top[0][1] : 1;
    $('top-items').innerHTML = top.length ? top.map(([name, qty], i) => `
        <div>
            <div class="flex justify-between mb-1"><span class="font-medium text-tea-brown truncate pr-2">${i + 1}. ${esc(name)}</span><span class="font-mono font-semibold shrink-0">${qty}</span></div>
            <div class="h-2 rounded-full bg-tea-sand overflow-hidden"><div class="h-full bg-tea-caramel rounded-full" style="width:${(qty / max) * 100}%"></div></div>
        </div>`).join('')
        : '<p class="text-tea-brownLight text-sm">ยังไม่มีข้อมูลการขาย</p>';

    // Table
    const tbody = $('history-table-body');
    if (!orders.length) {
        tbody.innerHTML = `<tr><td colspan="7" class="py-12 text-center text-tea-brownLight text-sm">ไม่มีบิลในวันที่เลือก</td></tr>`;
        return;
    }
    tbody.innerHTML = orders.map(order => {
        const qty = order.items.reduce((s, i) => s + i.qty, 0);
        const isVoid = order.status === 'void';
        return `
            <tr onclick="viewPastReceipt('${order.id}')" class="hover:bg-tea-cream/60 transition-colors cursor-pointer ${isVoid ? 'opacity-60' : ''}">
                <td class="py-3.5 px-6 font-mono font-bold text-tea-brown ${isVoid ? 'line-through' : ''}">#${order.orderNo}${isVoid ? ' <span class="no-underline text-[10px] font-sans font-semibold text-red-600 bg-red-50 px-1.5 py-0.5 rounded">VOID</span>' : ''}</td>
                <td class="py-3.5 px-4 text-tea-brownLight font-mono text-xs">${new Date(order.ts).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })}</td>
                <td class="py-3.5 px-4"><span class="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${order.orderType === 'Dine-in' ? 'bg-tea-matchaLight text-tea-matcha' : 'bg-amber-50 text-tea-caramel'}">${order.orderType}</span></td>
                <td class="py-3.5 px-4 text-tea-brown">${qty} รายการ</td>
                <td class="py-3.5 px-4 text-xs font-semibold text-tea-brown">${order.paymentMethod}</td>
                <td class="py-3.5 px-4 text-right font-mono font-bold text-tea-matcha ${isVoid ? 'line-through' : ''}">${money(order.grandTotal)} ฿</td>
                <td class="py-3.5 px-6 text-center whitespace-nowrap">
                    <button type="button" class="inline-flex items-center gap-1 text-xs font-semibold text-tea-matcha hover:underline cursor-pointer"><i data-lucide="file-text" class="w-4 h-4"></i><span>ดูสลิป</span></button>
                    ${isVoid ? '' : `<button type="button" onclick="event.stopPropagation(); voidOrder('${order.id}')" class="ml-3 inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline cursor-pointer"><i data-lucide="ban" class="w-4 h-4"></i><span>ยกเลิกบิล</span></button>`}
                </td>
            </tr>`;
    }).join('');
    lucide.createIcons();
}

function viewPastReceipt(id) {
    const order = salesHistory.find(o => o.id === id);
    if (order) showReceipt(order);
}

function voidOrder(id) {
    const order = salesHistory.find(o => o.id === id);
    if (!order || order.status === 'void') return;
    if (!confirm(`ยืนยันยกเลิกบิล #${order.orderNo} ยอด ${money(order.grandTotal)} ฿ ?\n(บิลจะไม่ถูกนับในยอดขาย แต่ยังเก็บไว้เป็นหลักฐาน)`)) return;
    order.status = 'void';
    order.voidedAt = new Date().toISOString();
    saveState();
    renderSalesHistory();
    showToast(`ยกเลิกบิล #${order.orderNo} แล้ว`);
}

function exportCSV() {
    const orders = ordersOfSelectedDay();
    if (!orders.length) { showToast('ไม่มีข้อมูลให้ส่งออกในวันที่เลือก'); return; }

    const cell = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const header = ['เลขที่บิล', 'วันที่', 'เวลา', 'ประเภท', 'ชำระโดย', 'รายการสินค้า', 'ยอดรวมย่อย', 'ส่วนลด', 'VAT', 'ยอดสุทธิ', 'สถานะ'];
    const rows = orders.map(o => {
        const d = new Date(o.ts);
        const items = o.items.map(i => `${i.qty}x ${i.name}${i.isDrink ? ` (${i.size}, ${i.sweetness}, ${i.ice}${i.toppings.length ? ', +' + i.toppings.join('/') : ''})` : ''}`).join(' | ');
        return [
            o.orderNo, o.dateKey, d.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }),
            o.orderType, o.paymentMethod, items,
            o.subtotal.toFixed(2), o.discount.toFixed(2), o.vat.toFixed(2), o.grandTotal.toFixed(2),
            o.status === 'void' ? 'VOID' : 'PAID'
        ].map(cell).join(',');
    });

    // BOM so Excel opens Thai text correctly
    const blob = new Blob(['\uFEFF' + [header.map(cell).join(','), ...rows].join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `yestea-sales-${historyDate}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(a.href);
    showToast('ส่งออกไฟล์ CSV เรียบร้อย');
}

// ==========================================
// 11. TOAST
// ==========================================
let toastTimeout;
function showToast(msg) {
    const toast = $('toast');
    $('toast-message').textContent = msg;
    toast.classList.remove('hidden');
    toast.classList.add('flex');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.add('hidden');
        toast.classList.remove('flex');
    }, 2200);
}
