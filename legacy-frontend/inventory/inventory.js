const InvApp = (function() {
  'use strict';

  let lang = 'en';
  let cur = 'dash';
  let extractedItems = [];
  let isEditingMap = {};

  const T = {
    ar: { 'tagline-side':'ذكاء المخزون', tagline:'ذكاء المخزون',welcome:'أهلاً بعودتك','welcome-sub':'سجّل دخولك للمتابعة',email:'البريد الإلكتروني','email-inp':'manager@flowera.store',pass:'كلمة المرور',signin:'تسجيل الدخول','no-acc':'ما عندكش حساب؟ ','register':'سجّل الآن',greeting:'صباح الخير،','user-name':'مروان','ai-badge':'توقع AI · 72 ساعة القادمة','forecast-title':'أصناف متوقع نفاذها','forecast-sub':'بناءً على معدل المبيعات والمخزون الحالي',fi1:'الحقائب الكلاسيكية',fi1d:'~يوم',fi2:'عطر رود رووز 50مل',fi2d:'~يومان',fi3:'سيت روج مات',fi3d:'~3 أيام',qs1:'إجمالي الأصناف',qs1t:'↑ 14 هذا الشهر',qs2:'متوفر',qs2t:'77% بصحة كويسة',qs3:'مخزون منخفض',qs3t:'يحتاج إعادة طلب',qs4:'نفذ تماماً',qs4t:'تصرف عاجل','top-prod':'أكثر المنتجات مبيعاً اليوم','see-all':'الكل',tp1:'شنطة توت كلاسيك',tp1c:'شنط',tp1u:'18 قطعة',tp2:'رود رووز 50مل',tp2c:'عطور',tp2u:'9 قطع','orders-title':'مركز الطلبات','orders-sub':'إدارة الطلبات والاقتراحات الذكية','tab-active':'قيد التنفيذ','tab-ai':'مقترح من AI','order-items':'الأصناف','confirm-items':'تأكيد الأصناف','scan-title':'مسح ورفع','scan-sub':'امسح باركود أو ارفع صورة المنتج','cam-text':'وجّه على الباركود','scan-cta':'ركّز الباركود في الإطار','scan-or':'أو اختار طريقة تانية',m1:'مسح بالكاميرا',m2:'رفع ملف',m3:'إدخال يدوي','inv-title':'المخزون','inv-sub':'312 صنف · آخر تحديث: الآن','search-inp':'ابحث عن منتج...','bot-name':'مساعد Flowera','bot-status':'متصل الآن','chat-intro':'أهلاً مروان! أنا مساعدك لإدارة مخزون Flowera.',qr1:'اطلب كل الأصناف المنخفضة',qr2:'تقرير اليوم',qr3:'قيمة المخزون؟','nt-dash':'الرئيسية','nt-orders':'الطلبات','nt-scan':'مسح','nt-inv':'المخزون','nt-chat':'AI' },
    en: { 'tagline-side':'Inventory Intelligence', tagline:'Inventory Intelligence',welcome:'Welcome back','welcome-sub':'Sign in to continue',email:'Email','email-inp':'manager@flowera.store',pass:'Password',signin:'Sign In','no-acc':'No account? ','register':'Register',greeting:'Good morning,','user-name':'Marwan','ai-badge':'AI Forecast · Next 72h','forecast-title':'Items expected to run out','forecast-sub':'Based on current sales velocity & stock levels',fi1:'Handbags — Classic Collection',fi1d:'~1 day',fi2:'Rose Oud Perfume 50ml',fi2d:'~2 days',fi3:'Matte Lipstick Set',fi3d:'~3 days',qs1:'Total SKUs',qs1t:'↑ 14 this month',qs2:'In Stock',qs2t:'77% healthy',qs3:'Low Stock',qs3t:'needs reorder',qs4:'Out of Stock',qs4t:'urgent action','top-prod':'Top Selling Today','see-all':'See all',tp1:'Classic Tote Bag',tp1c:'Bags',tp1u:'18 units',tp2:'Rose Oud 50ml',tp2c:'Perfumes',tp2u:'9 units','orders-title':'Order Hub','orders-sub':'Manage & AI-suggested orders','order-items':'Items','confirm-items':'Confirm Items','scan-title':'Scan & Upload','scan-sub':'Scan barcode or upload product image','cam-text':'Point at barcode','scan-cta':'Align barcode in frame','scan-or':'or choose another method below',m1:'Camera Scan',m2:'Upload File',m3:'Manual Entry','inv-title':'Inventory','inv-sub':'312 SKUs · Last updated: now','search-inp':'Search product...','bot-name':'Flowera Assistant','bot-status':'Online now','chat-intro':'Hi Marwan! I\'m your inventory assistant for Flowera.','qr1':'Reorder all low items',qr2:"Today's report",qr3:'Stock value?','nt-dash':'Home','nt-orders':'Orders','nt-scan':'Scan','nt-inv':'Stock','nt-chat':'AI'}
  };

  const inventoryData = [
    { name: { en: 'Classic Tote Bag', ar: 'شنطة توت كلاسيك' }, sku: 'SKU-BG-1041', cat: {en:'Bags', ar:'شنط'}, qty: { main: 150, br1: 18, br2: 5, br3: 0 }, unit: {en:'pcs', ar:'قطعة'} },
    { name: { en: 'Rose Oud 50ml', ar: 'رود رووز 50مل' }, sku: 'SKU-PF-0821', cat: {en:'Perfumes', ar:'عطور'}, qty: { main: 80, br1: 24, br2: 10, br3: 5 }, unit: {en:'btl', ar:'زجاجة'} },
    { name: { en: 'Matte Lipstick Set', ar: 'سيت روج مات' }, sku: 'SKU-MK-0055', cat: {en:'Makeup', ar:'ميكب'}, qty: { main: 20, br1: 0, br2: 0, br3: 0 }, unit: {en:'set', ar:'سيت'} },
    { name: { en: 'Pashmina Shawl', ar: 'شال باشميناً' }, sku: 'SKU-SC-0330', cat: {en:'Scarves', ar:'طرح'}, qty: { main: 200, br1: 38, br2: 40, br3: 15 }, unit: {en:'pcs', ar:'قطعة'} },
    { name: { en: 'Kids Plush Toy Set', ar: 'سيت العاب أطفال' }, sku: 'SKU-TY-0812', cat: {en:'Toys', ar:'ألعاب'}, qty: { main: 100, br1: 27, br2: 12, br3: 8 }, unit: {en:'set', ar:'سيت'} },
    { name: { en: 'Scented Candle — Oud', ar: 'شمعة معطرة - عود' }, sku: 'SKU-HM-0119', cat: {en:'Home', ar:'منزلية'}, qty: { main: 40, br1: 11, br2: 2, br3: 0 }, unit: {en:'pcs', ar:'قطعة'} },
    { name: { en: 'Leather Wallet', ar: 'محفظة جلد' }, sku: 'SKU-BG-2001', cat: {en:'Bags', ar:'شنط'}, qty: { main: 300, br1: 50, br2: 45, br3: 30 }, unit: {en:'pcs', ar:'قطعة'} },
    { name: { en: 'Silver Watch', ar: 'ساعة فضة' }, sku: 'SKU-AC-1022', cat: {en:'Accessories', ar:'إكسسوارات'}, qty: { main: 50, br1: 15, br2: 5, br3: 2 }, unit: {en:'pcs', ar:'قطعة'} },
    { name: { en: 'Sunglasses - Aviator', ar: 'نظارة شمس' }, sku: 'SKU-AC-3040', cat: {en:'Accessories', ar:'إكسسوارات'}, qty: { main: 120, br1: 20, br2: 25, br3: 10 }, unit: {en:'pcs', ar:'قطعة'} },
    { name: { en: 'Evening Clutch', ar: 'شنطة سهرة' }, sku: 'SKU-BG-1055', cat: {en:'Bags', ar:'شنط'}, qty: { main: 85, br1: 10, br2: 8, br3: 4 }, unit: {en:'pcs', ar:'قطعة'} },
    { name: { en: 'Musk Perfume 100ml', ar: 'عطر مسك 100مل' }, sku: 'SKU-PF-0900', cat: {en:'Perfumes', ar:'عطور'}, qty: { main: 210, br1: 40, br2: 30, br3: 20 }, unit: {en:'btl', ar:'زجاجة'} },
    { name: { en: 'Liquid Foundation', ar: 'فاونديشن' }, sku: 'SKU-MK-0060', cat: {en:'Makeup', ar:'ميكب'}, qty: { main: 15, br1: 2, br2: 0, br3: 1 }, unit: {en:'pcs', ar:'قطعة'} },
    { name: { en: 'Oud Al-Ward 100ml', ar: 'عود الورد 100مل' }, sku: 'SKU-PF-0850', cat: {en:'Perfumes', ar:'عطور'}, qty: { main: 60, br1: 15, br2: 20, br3: 5 }, unit: {en:'btl', ar:'زجاجة'} }
  ];

  const orderData = {};
  const branches = ['Assiut','October','Abbassia','Tagamoa','Toy Tagamoa','Toy Maadi','Sheraton','Moharam','Madinaty','Maadi','Mini Store Moharam'];
  for (let i = 1; i <= 11; i++) {
    orderData['ord' + i] = {
      id: '#ORD-' + (2940 + i),
      branch: { en: branches[i-1], ar: branches[i-1] },
      items: [ { name: { en: 'Handbags', ar: 'حقائب' }, qty: 2 }, { name: { en: 'Toys', ar: 'ألعاب' }, qty: 3 } ]
    };
  }

  // --- Auth & Tabs ---
  function toggleAuth(mode) {
    document.getElementById('inv-view-login').style.display = (mode === 'login' ? 'block' : 'none');
    document.getElementById('inv-view-signup').style.display = (mode === 'signup' ? 'block' : 'none');
  }

  function handleSignUp() {
    alert("Account Created Successfully!");
    toggleAuth('login');
  }

  function goMain() {
    const email = document.getElementById('login-email').value;
    if(email) document.getElementById('user-avatar-main').textContent = email[0].toUpperCase();
    document.getElementById('auth-wrapper').style.display = 'none';
    const app = document.getElementById('app-layout');
    app.style.display = 'flex';
    setTimeout(() => app.style.opacity = '1', 10);
    goTab('dash');
    renderInventory();
    renderOrders();
  }

  function goTab(tab) {
    document.querySelectorAll('.app-screen').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const next = document.getElementById('screen-' + tab);
    if(next) next.classList.add('active');
    const nav = document.getElementById('nav-' + tab);
    if(nav) nav.classList.add('active');
    cur = tab;
  }

  function setLang(l) {
    lang = l;
    document.documentElement.lang = l;
    document.documentElement.dir = (l === 'ar' ? 'rtl' : 'ltr');
    const d = T[l];
    Object.keys(d).forEach(k => {
      const el = document.getElementById('t-' + k) || document.getElementById('nt-' + k);
      if (el) el.innerHTML = d[k];
    });
    renderInventory();
  }

  // --- Rendering ---
  function renderInventory() {
    const list = document.getElementById('inventory-list');
    if (!list) return;
    const branch = document.getElementById('branchSelect').value;
    list.innerHTML = '';
    inventoryData.forEach(item => {
      const q = item.qty[branch];
      const color = q === 0 ? 'var(--red)' : (q < 15 ? 'var(--rose)' : 'var(--mint)');
      const el = document.createElement('div'); el.className = 'prod-item';
      el.innerHTML = `<div class="prod-icon ${q===0?'out':(q<15?'low':'ok')}"></div><div class="prod-details"><div class="prod-name">${item.name[lang]}</div><div class="prod-cat">${item.cat[lang]} · ${item.sku}</div><div class="bar-bg"><div class="bar-fill" style="width:${Math.min(q,100)}%;background:${color}"></div></div></div><div class="prod-right"><div class="prod-qty" style="color:${color}">${q}</div><div class="prod-unit">${item.unit[lang]}</div></div>`;
      list.appendChild(el);
    });
  }

  function renderOrders() {
    const container = document.getElementById('order-panel-active');
    container.innerHTML = Object.keys(orderData).map(k => `
      <div class="order-card" onclick="InvApp.showOrderDetails('${k}')">
        <div class="order-top"><div><div class="order-num">${orderData[k].id}</div><div class="order-name">${orderData[k].branch[lang]}</div></div><div class="pill pill-gold">In Transit</div></div>
        <div class="order-progress"><div class="progress-bar-bg"><div class="progress-bar-fill" style="width:70%"></div></div></div>
      </div>`).join('');
  }

  function showOrderDetails(id) {
    const ord = orderData[id];
    document.getElementById('order-detail-title').textContent = ord.id;
    document.getElementById('order-detail-sub').textContent = ord.branch[lang];
    document.getElementById('order-items-container').innerHTML = ord.items.map(i => `<div class="order-item-row"><div class="oi-info"><div>${i.name[lang]}</div><div>Qty: ${i.qty}</div></div></div>`).join('');
    goTab('order-details');
  }

  function hideOrderDetails() { goTab('orders'); }

  // --- Panels & Chat ---
  function openInvoicePanel(m) {
    document.getElementById('invoice-backdrop').style.display='block';
    document.getElementById('invoice-panel').classList.add('show');
  }
  function closeInvoicePanel() {
    document.getElementById('invoice-backdrop').style.display='none';
    document.getElementById('invoice-panel').classList.remove('show');
  }
  function confirmInvoiceItems() { alert("Confirmed!"); closeInvoicePanel(); }

  function sendChat() {
    const inp = document.getElementById('chatIn'); if(!inp.value) return;
    const body = document.getElementById('chatBody');
    body.innerHTML += `<div class="msg user"><div class="msg-bbl">${inp.value}</div></div>`;
    inp.value = '';
    setTimeout(() => body.innerHTML += `<div class="msg bot"><div class="msg-bbl">Analyzing data...</div></div>`, 800);
  }

  return { toggleAuth, handleSignUp, goMain, goTab, setLang, renderInventory, showOrderDetails, hideOrderDetails, openInvoicePanel, closeInvoicePanel, confirmInvoiceItems, sendChat };

})();

window.onload = () => InvApp.setLang('en');