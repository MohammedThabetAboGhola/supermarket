<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="سوبرماركت">
<meta name="mobile-web-app-capable" content="yes">
<meta name="theme-color" content="#0f3d26">
<title>سوبرماركت بلس</title>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;900&display=swap" rel="stylesheet">
<style>
  :root {
    --primary: #1a5f3c;--primary-light: #2d8a58;--primary-dark: #0f3d26;
    --accent: #f0a500;--accent-light: #ffc233;
    --danger: #dc2626;--danger-light: #fee2e2;
    --success: #16a34a;--success-light: #dcfce7;
    --warning: #d97706;--warning-light: #fef3c7;
    --info: #2563eb;--info-light: #dbeafe;
    --bg: #f8faf8;--card: #ffffff;--border: #e5ede8;
    --text: #1a2e1f;--text-muted: #6b8a74;
    --sidebar-w: 240px;--header-h: 64px;
    --shadow: 0 2px 8px rgba(0,0,0,0.08);--radius: 12px;--radius-sm: 8px;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Cairo', sans-serif; background: var(--bg); color: var(--text); min-height: 100vh; font-size: 14px; }
  #app { display: flex; min-height: 100vh; }
  #sidebar { width: var(--sidebar-w); background: var(--primary-dark); color: white; position: fixed; top: 0; right: 0; height: 100vh; z-index: 100; display: flex; flex-direction: column; transition: transform 0.3s; overflow-y: auto; }
  .sidebar-logo { padding: 20px 16px; border-bottom: 1px solid rgba(255,255,255,0.1); }
  .sidebar-logo h2 { font-size: 16px; font-weight: 700; color: var(--accent); }
  .sidebar-logo p { font-size: 11px; color: rgba(255,255,255,0.5); margin-top: 2px; }
  .sidebar-nav { flex: 1; padding: 12px 0; }
  .nav-section { padding: 8px 16px 4px; font-size: 10px; color: rgba(255,255,255,0.35); text-transform: uppercase; letter-spacing: 1px; }
  .nav-item { display: flex; align-items: center; gap: 10px; padding: 10px 16px; cursor: pointer; color: rgba(255,255,255,0.7); font-size: 13px; font-weight: 500; transition: all 0.2s; border-right: 3px solid transparent; }
  .nav-item:hover { background: rgba(255,255,255,0.07); color: white; }
  .nav-item.active { background: rgba(240,165,0,0.15); color: var(--accent); border-right-color: var(--accent); }
  .nav-item svg { width: 18px; height: 18px; flex-shrink: 0; }
  #main { margin-right: var(--sidebar-w); flex: 1; display: flex; flex-direction: column; min-height: 100vh; }
  #header { height: var(--header-h); background: var(--card); border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; padding: 0 24px; position: sticky; top: 0; z-index: 50; }
  #header h1 { font-size: 18px; font-weight: 700; }
  .header-actions { display: flex; align-items: center; gap: 12px; }
  #content { flex: 1; padding: 24px; }
  .page { display: none; }
  .page.active { display: block; }
  .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; margin-bottom: 24px; }
  .stat-card { background: var(--card); border-radius: var(--radius); padding: 20px; border: 1px solid var(--border); }
  .stat-card .label { font-size: 12px; color: var(--text-muted); margin-bottom: 8px; }
  .stat-card .value { font-size: 26px; font-weight: 700; }
  .stat-card .sub { font-size: 11px; color: var(--text-muted); margin-top: 4px; }
  .stat-card.green .value { color: var(--success); }
  .stat-card.orange .value { color: var(--warning); }
  .stat-card.blue .value { color: var(--info); }
  .stat-card.red .value { color: var(--danger); }
  .card { background: var(--card); border-radius: var(--radius); border: 1px solid var(--border); padding: 20px; margin-bottom: 20px; }
  .card-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
  .card-title { font-size: 16px; font-weight: 700; }
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  .btn { display: inline-flex; align-items: center; gap: 6px; padding: 8px 16px; border-radius: var(--radius-sm); border: none; cursor: pointer; font-family: 'Cairo', sans-serif; font-size: 13px; font-weight: 600; transition: all 0.2s; }
  .btn-primary { background: var(--primary); color: white; }
  .btn-primary:hover { background: var(--primary-light); }
  .btn-accent { background: var(--accent); color: #1a0a00; }
  .btn-accent:hover { background: var(--accent-light); }
  .btn-danger { background: var(--danger); color: white; }
  .btn-danger:hover { background: #b91c1c; }
  .btn-ghost { background: transparent; color: var(--text); border: 1px solid var(--border); }
  .btn-ghost:hover { background: var(--bg); }
  .btn-sm { padding: 5px 10px; font-size: 12px; }
  .btn-icon { padding: 6px; }
  .form-group { margin-bottom: 16px; }
  .form-group label { display: block; font-size: 12px; font-weight: 600; color: var(--text-muted); margin-bottom: 6px; }
  .form-group input, .form-group select, .form-group textarea { width: 100%; padding: 9px 12px; border: 1px solid var(--border); border-radius: var(--radius-sm); font-family: 'Cairo', sans-serif; font-size: 13px; background: white; color: var(--text); transition: border-color 0.2s; }
  .form-group input:focus, .form-group select:focus, .form-group textarea:focus { outline: none; border-color: var(--primary); }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .form-row-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; }
  .table-wrap { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  table th { background: var(--bg); padding: 10px 12px; text-align: right; font-weight: 700; color: var(--text-muted); border-bottom: 2px solid var(--border); font-size: 12px; }
  table td { padding: 10px 12px; border-bottom: 1px solid var(--border); vertical-align: middle; }
  table tr:hover td { background: #f9fbf9; }
  .badge { display: inline-flex; padding: 3px 8px; border-radius: 20px; font-size: 11px; font-weight: 700; }
  .badge-green { background: var(--success-light); color: var(--success); }
  .badge-red { background: var(--danger-light); color: var(--danger); }
  .badge-orange { background: var(--warning-light); color: var(--warning); }
  .badge-blue { background: var(--info-light); color: var(--info); }
  .badge-gray { background: #f3f4f6; color: #6b7280; }
  .badge-purple { background: #ede9fe; color: #7c3aed; }
  .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 200; display: none; align-items: center; justify-content: center; }
  .modal-overlay.open { display: flex; }
  .modal { background: white; border-radius: var(--radius); padding: 24px; width: 90%; max-width: 600px; max-height: 90vh; overflow-y: auto; }
  .modal-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
  .modal-title { font-size: 18px; font-weight: 700; }
  .modal-footer { display: flex; gap: 8px; justify-content: flex-end; margin-top: 20px; padding-top: 16px; border-top: 1px solid var(--border); }
  .search-bar { display: flex; gap: 8px; margin-bottom: 16px; flex-wrap: wrap; }
  .search-bar input { flex: 1; min-width: 200px; }
  .search-bar input, .search-bar select { padding: 8px 12px; border: 1px solid var(--border); border-radius: var(--radius-sm); font-family: 'Cairo', sans-serif; font-size: 13px; }
  .invoice-items { border: 1px solid var(--border); border-radius: var(--radius-sm); overflow: hidden; }
  .invoice-item { display: flex; align-items: center; gap: 8px; padding: 10px 12px; border-bottom: 1px solid var(--border); }
  .invoice-item:last-child { border-bottom: none; }
  .invoice-item .name { flex: 1; font-weight: 600; }
  .invoice-item .qty { width: 60px; text-align: center; }
  .invoice-item .price { width: 80px; text-align: left; color: var(--text-muted); }
  .invoice-item .total { width: 90px; text-align: left; font-weight: 700; }
  .invoice-totals { margin-top: 12px; }
  .invoice-totals .line { display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px solid var(--border); font-size: 13px; }
  .invoice-totals .grand { display: flex; justify-content: space-between; padding: 10px 0; font-size: 16px; font-weight: 700; color: var(--primary); }
  .barcode-hint { font-size: 11px; color: var(--text-muted); margin-top: 4px; }
  .pay-tabs { display: flex; gap: 8px; margin-bottom: 16px; }
  .pay-tab { flex: 1; padding: 10px; border: 2px solid var(--border); border-radius: var(--radius-sm); cursor: pointer; text-align: center; font-weight: 600; font-size: 13px; transition: all 0.2s; }
  .pay-tab.active.cash { border-color: var(--success); background: var(--success-light); color: var(--success); }
  .pay-tab.active.debt { border-color: var(--danger); background: var(--danger-light); color: var(--danger); }
  .pay-tab.active.bank { border-color: var(--info); background: var(--info-light); color: var(--info); }
  .pay-tab:not(.active):hover { border-color: var(--primary); }
  .customer-avatar { width: 42px; height: 42px; border-radius: 50%; background: var(--primary); color: white; display: flex; align-items: center; justify-content: center; font-size: 16px; font-weight: 700; flex-shrink: 0; }
  .qty-control { display: flex; align-items: center; gap: 6px; }
  .qty-control button { width: 24px; height: 24px; border: 1px solid var(--border); background: var(--bg); border-radius: 4px; cursor: pointer; font-weight: 700; font-size: 14px; line-height: 1; }
  .qty-control span { min-width: 28px; text-align: center; font-weight: 700; }
  .empty-state { text-align: center; padding: 40px; color: var(--text-muted); }
  .page-tabs { display: flex; gap: 0; border-bottom: 2px solid var(--border); margin-bottom: 20px; }
  .page-tab { padding: 10px 20px; cursor: pointer; font-weight: 600; font-size: 13px; border-bottom: 2px solid transparent; margin-bottom: -2px; color: var(--text-muted); }
  .page-tab.active { color: var(--primary); border-bottom-color: var(--primary); }
  #toast { position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%); background: var(--primary-dark); color: white; padding: 12px 24px; border-radius: 8px; font-size: 14px; font-weight: 600; z-index: 999; opacity: 0; transition: opacity 0.3s; pointer-events: none; }
  #toast.show { opacity: 1; }
  /* ===== MOBILE RESPONSIVE ===== */
  @media(max-width:768px){
    :root { --header-h: 56px; }

    /* Sidebar — drawer من اليمين */
    #sidebar {
      transform: translateX(110%);
      box-shadow: -4px 0 24px rgba(0,0,0,0.25);
      width: 280px;
      z-index: 200;
    }
    #sidebar.open { transform: translateX(0); }
    #sidebar-overlay {
      display: none;
      position: fixed; inset: 0;
      background: rgba(0,0,0,0.5);
      z-index: 199;
    }
    #sidebar-overlay.show { display: block; }

    #main { margin-right: 0; }

    /* Header */
    #header { padding: 0 12px; }
    #header h1 { font-size: 15px; }
    #menuBtn { display: flex !important; }

    /* Content padding */
    #content { padding: 12px; }

    /* Grids */
    .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 16px; }
    .stat-card { padding: 14px 12px; }
    .stat-card .value { font-size: 20px; }
    .form-row, .form-row-3, .grid-2 { grid-template-columns: 1fr; gap: 10px; }

    /* Cards */
    .card { padding: 14px; margin-bottom: 14px; }
    .card-title { font-size: 14px; }

    /* Tables — scroll horizontal */
    .table-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; }
    table { min-width: 480px; font-size: 12px; }
    th, td { padding: 8px 10px; }

    /* POS layout — عمود واحد */
    #pos-layout { grid-template-columns: 1fr !important; gap: 0; }
    #pos-products-panel { order: 2; }
    #pos-cart-panel {
      order: 1;
      position: sticky;
      top: var(--header-h);
      z-index: 40;
      background: var(--card);
      border-bottom: 2px solid var(--border);
      max-height: 45vh;
      overflow-y: auto;
      border-radius: 0;
      border-left: none;
      border-right: none;
      margin: 0 -12px;
      padding: 10px 12px;
    }
    #pos-products-panel { padding-top: 12px; }

    /* Buttons */
    .btn { font-size: 13px; padding: 9px 14px; }
    .btn-sm { font-size: 12px; padding: 6px 10px; }

    /* Modals */
    .modal {
      width: 100% !important;
      max-width: 100% !important;
      max-height: 92vh;
      border-radius: 20px 20px 0 0 !important;
      position: fixed !important;
      bottom: 0 !important;
      left: 0 !important;
      right: 0 !important;
      top: auto !important;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
    }
    .modal-overlay { align-items: flex-end !important; padding: 0 !important; }

    /* Customer cards grid */
    #customers-grid { grid-template-columns: 1fr !important; }

    /* Products grid */
    #products-grid { grid-template-columns: repeat(2, 1fr) !important; }

    /* POS product grid */
    #pos-products-grid { grid-template-columns: repeat(2, 1fr) !important; }

    /* Bottom nav bar للجوال */
    #mobile-bottom-nav {
      display: flex !important;
      position: fixed;
      bottom: 0; left: 0; right: 0;
      background: var(--primary-dark);
      z-index: 150;
      padding: 6px 0 max(6px, env(safe-area-inset-bottom));
      border-top: 1px solid rgba(255,255,255,0.1);
    }
    #content { padding-bottom: 80px; }

    /* Safe area للـ iPhone notch */
    #header {
      padding-top: env(safe-area-inset-top);
      height: calc(var(--header-h) + env(safe-area-inset-top));
    }

    /* Font size adjustments */
    body { font-size: 13px; }
    .form-group label { font-size: 13px; }
    input, select, textarea { font-size: 16px !important; } /* منع zoom على الـ iOS */
  }

  @media(max-width:380px){
    .stats-grid { grid-template-columns: 1fr; }
    #products-grid { grid-template-columns: 1fr !important; }
    #pos-products-grid { grid-template-columns: repeat(2,1fr) !important; }
  }

  /* ===== MOBILE REFINEMENTS (تبويبات، هيدر، جداول، نوافذ) ===== */
  @media(max-width:768px){
    /* Header مضغوط: نخفي التاريخ ونصغّر المؤشر والزر */
    #todayDate { display: none; }
    .header-actions { gap: 6px; }
    .header-actions .btn { padding: 7px 10px; font-size: 12px; white-space: nowrap; }
    #conn-indicator { padding: 4px 8px !important; font-size: 10px !important; }
    #header h1 { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 42vw; }

    /* التبويبات: سحب أفقي بدل التكسير */
    .page-tabs { overflow-x: auto; -webkit-overflow-scrolling: touch; scrollbar-width: none; flex-wrap: nowrap; margin-bottom: 14px; }
    .page-tabs::-webkit-scrollbar { display: none; }
    .page-tab { padding: 10px 14px; white-space: nowrap; flex-shrink: 0; }

    /* الشبكات المكتوبة inline */
    .stats-grid[style*="grid-template-columns"] { grid-template-columns: repeat(2, 1fr) !important; }
    div[style*="grid-template-columns:1fr 1fr 1fr 1fr"] { grid-template-columns: repeat(2, 1fr) !important; }

    /* الجداول: سطر واحد لكل صف + سحب أفقي */
    .table-wrap { margin: 0 -4px; border-radius: 8px; }
    table { min-width: 100%; }
    .table-wrap th, .table-wrap td { white-space: nowrap; }

    /* بطاقات وبحث */
    .search-bar input { min-width: 100%; }
    .search-bar .btn { flex: 1; }
    .card-header { flex-wrap: wrap; gap: 8px; }

    /* أزرار لمس مريحة */
    .btn-sm { min-height: 36px; }
    .nav-item { padding: 13px 16px; font-size: 14px; }
    .modal-footer { position: sticky; bottom: 0; background: #fff; padding-top: 10px; gap: 8px; }
    .modal-footer .btn { flex: 1; }

    /* مقبض النافذة السفلية */
    .modal::before { content: ""; display: block; width: 40px; height: 4px; border-radius: 2px; background: #cbd5d1; margin: -10px auto 12px; }
    .modal-header { margin-bottom: 14px; }

    /* الإشعار فوق الشريط السفلي */
    #toast { bottom: 90px; max-width: 92vw; text-align: center; font-size: 13px; padding: 10px 16px; }
  }
  @media(min-width:769px) and (max-width:1024px){
    :root { --sidebar-w: 200px; }
    #content { padding: 16px; }
    .grid-2 { grid-template-columns: 1fr; }
    .stats-grid { grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); }
  }

  /* Bottom Nav */
  #mobile-bottom-nav { display: none; }
  .mob-nav-item {
    flex: 1; display: flex; flex-direction: column; align-items: center;
    gap: 2px; color: rgba(255,255,255,0.55); cursor: pointer;
    font-size: 10px; font-family: 'Cairo', sans-serif; padding: 4px 2px;
    transition: color 0.2s; border: none; background: none;
  }
  .mob-nav-item.active { color: var(--accent); }
  .mob-nav-item svg { width: 22px; height: 22px; }
  .mob-nav-item span { font-size: 10px; }
  /* Scanner */
  .scanner-container { display: none; border-radius: 10px; overflow: hidden; background: #000; margin-top: 10px; position: relative; }
  .scanner-container video { width: 100%; height: 260px; object-fit: cover; display: block; }
  .scanner-container::after { content:""; position:absolute; left:10%; right:10%; top:22.5%; bottom:22.5%; border:2px solid rgba(255,255,255,.85); border-radius:10px; box-shadow:0 0 0 999px rgba(0,0,0,.38); pointer-events:none; }
  .scanner-container .scanner-line { left:10%; right:10%; z-index:2; }
  .scan-controls { position:absolute; top:8px; left:8px; display:flex; gap:6px; z-index:5; }
  .scan-controls button { background:rgba(0,0,0,.6); color:#fff; border:1px solid rgba(255,255,255,.4); border-radius:18px; min-width:36px; height:36px; padding:0 10px; font-size:14px; cursor:pointer; font-family:inherit; }
  .scan-controls button.on { background:#f0a500; color:#000; border-color:#f0a500; }
  .scanner-line { position: absolute; left: 0; right: 0; top: 50%; height: 2px; background: rgba(240,165,0,0.85); box-shadow: 0 0 8px rgba(240,165,0,0.6); }
  /* Reset danger zone */
  .danger-zone { border: 2px solid var(--danger); border-radius: var(--radius); padding: 20px; margin-top: 20px; }
  .danger-zone h3 { color: var(--danger); margin-bottom: 12px; }
  /* Balance badge */
  .balance-positive { color: var(--success); font-weight: 700; }
  .balance-negative { color: var(--danger); font-weight: 700; }
</style>
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icon-192.png">
<meta name="theme-color" content="#1a5f3c">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="سوبرماركت">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
</head>
<body>
<div id="db-loading" style="display:flex;position:fixed;inset:0;background:rgba(26,46,31,0.92);z-index:9999;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-family:Cairo,sans-serif">
  <div style="font-size:52px;margin-bottom:16px">☁️</div>
  <div style="font-size:20px;font-weight:700;margin-bottom:8px">جاري تحميل البيانات...</div>
  <div style="font-size:13px;opacity:0.75;margin-bottom:24px">يتصل بـ Firebase</div>
  <div style="width:220px;height:5px;background:rgba(255,255,255,0.15);border-radius:3px;overflow:hidden">
    <div style="height:100%;background:#4ade80;border-radius:3px;animation:loadbar 1.8s ease-in-out infinite"></div>
  </div>
</div>
<style>@keyframes loadbar{0%{width:0%;margin-right:100%}50%{width:60%;margin-right:20%}100%{width:0%;margin-right:0}}</style>
<div id="login-overlay" style="display:none;position:fixed;inset:0;z-index:10000;background:linear-gradient(135deg,#1a5f3c,#2d7a52);align-items:center;justify-content:center;padding:20px;font-family:Cairo,sans-serif">
  <div style="background:#fff;border-radius:16px;padding:28px 24px;width:100%;max-width:360px;box-shadow:0 20px 60px rgba(0,0,0,.3)">
    <div style="text-align:center;font-size:44px">🛒</div>
    <div style="text-align:center;font-size:20px;font-weight:900;color:#1a5f3c;margin:6px 0 4px">سوبرماركت بلس</div>
    <div style="text-align:center;font-size:12px;color:#6b8a74;margin-bottom:18px">سجّل الدخول للمتابعة</div>
    <input id="login-email" type="email" dir="ltr" placeholder="البريد الإلكتروني" autocomplete="username" style="width:100%;padding:12px;border:1px solid #d6e3db;border-radius:10px;font-size:15px;margin-bottom:10px;font-family:inherit">
    <input id="login-pass" type="password" dir="ltr" placeholder="كلمة المرور" autocomplete="current-password" style="width:100%;padding:12px;border:1px solid #d6e3db;border-radius:10px;font-size:15px;font-family:inherit">
    <div id="login-error" style="color:#dc2626;font-size:12px;min-height:18px;margin:8px 0"></div>
    <button id="login-btn" onclick="FBLogin()" style="width:100%;padding:13px;background:#1a5f3c;color:#fff;border:none;border-radius:10px;font-size:16px;font-weight:700;cursor:pointer;font-family:inherit">دخول</button>
  </div>
</div>
<div id="sidebar-overlay" onclick="closeSidebar()"></div>
<div id="app">
  <nav id="sidebar">
    <div class="sidebar-logo">
      <h2>🛒 سوبرماركت بلس</h2>
      <p>نظام إدارة متكامل</p>
    </div>
    <div class="sidebar-nav">
      <div class="nav-section">الرئيسية</div>
      <div class="nav-item active" onclick="showPage('dashboard')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
        لوحة التحكم
      </div>
      <div class="nav-section">المبيعات</div>
      <div class="nav-item" onclick="showPage('pos')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
        نقطة البيع (POS)
      </div>
      <div class="nav-item" onclick="showPage('invoices')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
        الفواتير
      </div>
      <div class="nav-section">الإدارة</div>
      <div class="nav-item" onclick="showPage('customers')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
        العملاء
      </div>
      <div class="nav-item" onclick="showPage('products')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 002 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg>
        المنتجات
      </div>
      <div class="nav-item" onclick="showPage('inventory')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>
        المخزون
      </div>
      <div class="nav-item" onclick="showPage('services')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
        شحن الجوالات
      </div>
      <div class="nav-section">المالية</div>
      <div class="nav-item" onclick="showPage('debts')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>
        الديون والأرصدة
      </div>
      <div class="nav-item" onclick="showPage('expenses')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/></svg>
        المصاريف
      </div>
      <div class="nav-item" onclick="showPage('profits')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23,6 13.5,15.5 8.5,10.5 1,18"/><polyline points="17,6 23,6 23,12"/></svg>
        الأرباح والتقارير
      </div>
      <div class="nav-section">النظام</div>
      <div class="nav-item" onclick="showPage('settings')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>
        الإعدادات
      </div>
    </div>
      <div class="nav-item" id="logout-nav" onclick="FBLogout()" style="margin-top:12px;border-top:1px solid rgba(255,255,255,.1);padding-top:14px">
        <span style="font-size:16px">🚪</span> تسجيل خروج
      </div>
  </nav>

  <div id="main">
    <header id="header">
      <div style="display:flex;align-items:center;gap:12px">
        <button class="btn btn-ghost btn-icon" onclick="toggleSidebar()" style="display:none" id="menuBtn">☰</button>
        <h1 id="pageTitle">لوحة التحكم</h1>
      </div>
      <div class="header-actions">
        <span id="todayDate" style="font-size:12px;color:var(--text-muted)"></span>
        <!-- مؤشر الاتصال -->
        <div id="conn-indicator" title="حالة الاتصال بـ Firebase" style="display:flex;align-items:center;gap:5px;padding:4px 10px;border-radius:20px;font-size:11px;font-weight:700;cursor:default;background:var(--surface);border:1px solid var(--border);transition:all 0.3s">
          <span id="conn-dot" style="width:8px;height:8px;border-radius:50%;background:#94a3b8;display:inline-block;transition:background 0.3s"></span>
          <span id="conn-text">جاري الاتصال...</span>
        </div>
        <button class="btn btn-accent btn-sm" onclick="showPage('pos')">+ فاتورة جديدة</button>
      </div>
    </header>

    <div id="content">
      <!-- DASHBOARD -->
      <div class="page active" id="page-dashboard">
        <div class="stats-grid">
          <div class="stat-card green"><div class="label">مبيعات اليوم</div><div class="value" id="stat-today-sales">0 ₪</div><div class="sub" id="stat-today-count">0 فاتورة</div></div>
          <div class="stat-card blue"><div class="label">إجمالي الديون</div><div class="value" id="stat-total-debt">0 ₪</div><div class="sub" id="stat-debt-count">0 عميل</div></div>
          <div class="stat-card orange"><div class="label">المنتجات منخفضة</div><div class="value" id="stat-low-stock">0</div><div class="sub">منتج تحت الحد</div></div>
          <div class="stat-card red"><div class="label">ربح الشهر</div><div class="value" id="stat-month-profit">0 ₪</div><div class="sub">صافي الربح</div></div>
        </div>
        <div class="grid-2">
          <div class="card">
            <div class="card-header"><span class="card-title">آخر الفواتير</span><button class="btn btn-ghost btn-sm" onclick="showPage('invoices')">عرض الكل</button></div>
            <div class="table-wrap"><table id="dash-invoices"><thead><tr><th>العميل</th><th>المبلغ</th><th>النوع</th><th>التاريخ</th></tr></thead><tbody></tbody></table></div>
          </div>
          <div class="card">
            <div class="card-header"><span class="card-title">الديون الكبيرة</span><button class="btn btn-ghost btn-sm" onclick="showPage('debts')">عرض الكل</button></div>
            <div class="table-wrap"><table id="dash-debts"><thead><tr><th>العميل</th><th>المبلغ</th></tr></thead><tbody></tbody></table></div>
          </div>
        </div>
      </div>

      <!-- POS -->
      <div class="page" id="page-pos">
        <div class="grid-2">
          <div>
            <div class="card" style="padding:16px">
              <div style="display:flex;gap:8px;margin-bottom:12px;position:relative">
                <div style="flex:1;position:relative">
                  <input type="text" id="pos-customer-search" placeholder="👤 اسم العميل..."
                    oninput="filterCustomerDropdown()" onfocus="showCustomerDropdown()" onblur="setTimeout(hideCustomerDropdown,200)"
                    style="width:100%;padding:8px 12px;border:1px solid var(--border);border-radius:8px;font-family:Cairo,sans-serif">
                  <input type="hidden" id="pos-customer" value="">
                  <div id="customer-dropdown" style="display:none;position:absolute;top:100%;right:0;left:0;z-index:200;background:white;border:1px solid var(--border);border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,0.12);max-height:200px;overflow-y:auto;margin-top:4px"></div>
                </div>
                <button class="btn btn-ghost btn-sm" onclick="openModal('modal-add-customer')">+ عميل</button>
              </div>
              <div class="form-group" style="margin-bottom:8px">
                <div style="display:flex;gap:6px">
                  <input type="text" id="pos-barcode" placeholder="🔍 ابحث أو امسح الباركود..."
                    onkeydown="if(event.key==='Enter')addProductToCart()" oninput="filterPosProducts()" style="flex:1">
                  <button class="btn btn-primary" onclick="openBarcodeScanner('pos')" title="مسح بالكاميرا" style="padding:8px 12px;font-size:18px">📷</button>
                </div>
                <div class="barcode-hint">اضغط 📷 للكاميرا أو اكتب واضغط Enter</div>
                <div class="scanner-container" id="pos-scanner-box">
                  <video id="pos-scanner-video" autoplay muted playsinline></video>
                  <div class="scanner-line"></div>
                </div>
                <div id="pos-scanner-status" style="font-size:12px;color:var(--text-muted);margin-top:4px;display:none"></div>
              </div>
              <div id="pos-product-list" style="border:1px solid var(--border);border-radius:8px;max-height:220px;overflow-y:auto;margin-bottom:12px"></div>
              <button class="btn btn-ghost" style="width:100%;justify-content:center;border-style:dashed;color:var(--info)" onclick="openQuickCharge()">
                📱 إضافة شحن جوال كخدمة
              </button>
            </div>
            <div class="card" style="padding:16px">
              <div class="card-title" style="margin-bottom:12px">طريقة الدفع</div>
              <div class="pay-tabs">
                <div class="pay-tab active cash" onclick="setPayType('cash',this)">💵 نقدي</div>
                <div class="pay-tab" onclick="setPayType('debt',this)">📋 دين</div>
                <div class="pay-tab" onclick="setPayType('bank',this)">🏦 بنكي</div>
              </div>
              <div id="customer-balance-info" style="display:none;background:var(--success-light);border-radius:8px;padding:10px;margin-bottom:12px;font-size:13px"></div>
              <!-- Bank transfer detail (shown when bank tab active) -->
              <div id="bank-detail" style="display:none">
                <div class="form-group">
                  <label>نوع التحويل البنكي</label>
                  <select id="bank-type" onchange="toggleBankRef()">
                    <option value="instant_bank">تحويل بنكي فوري ✅🏦</option>
                    <option value="instant_wallet">تحويل محفظة فوري ✅👛</option>
                    <option value="pending_bank">حوالة بنكية آجلة ⏳🏦</option>
                    <option value="pending_wallet">حوالة محفظة آجلة ⏳👛</option>
                  </select>
                </div>
                <div id="pending-ref-wrap" style="display:none">
                  <div style="background:var(--warning-light);border-radius:8px;padding:10px;margin-bottom:10px;font-size:12px;color:var(--warning)">
                    ⚠️ الحوالة الآجلة تُسجَّل كـ"انتظار تأكيد" ولا تُحتسب في الأرباح حتى تؤكدها
                  </div>
                  <div class="form-group">
                    <label>رقم مرجع الحوالة (اختياري)</label>
                    <input type="text" id="bank-ref" placeholder="رقم الحوالة أو اسم المُحوِّل">
                  </div>
                </div>
              </div>
              <div class="form-group">
                <label>ملاحظات</label>
                <input type="text" id="pos-note" placeholder="ملاحظة اختيارية...">
              </div>
            </div>
          </div>
          <div class="card" style="padding:16px">
            <div class="card-header">
              <span class="card-title">🛒 سلة المشتريات</span>
              <button class="btn btn-ghost btn-sm" onclick="clearCart()">مسح</button>
            </div>
            <div id="cart-items" style="min-height:200px;max-height:320px;overflow-y:auto">
              <div class="empty-state"><p>السلة فارغة</p></div>
            </div>
            <div class="invoice-totals" id="cart-totals">
              <div class="line"><span>المجموع</span><span id="cart-subtotal">0.00 ₪</span></div>
              <div class="line"><span>خصم</span><span><input type="number" id="cart-discount" value="0" min="0" style="width:60px;padding:2px 6px;border:1px solid var(--border);border-radius:4px;text-align:center" oninput="updateCartTotals()"> ₪</span></div>
              <div class="grand"><span>الإجمالي</span><span id="cart-total">0.00 ₪</span></div>
            </div>
            <button class="btn btn-primary" style="width:100%;margin-top:12px;padding:12px;font-size:15px" onclick="submitInvoice()">✅ إتمام البيع</button>
          </div>
        </div>
      </div>

      <!-- INVOICES -->
      <div class="page" id="page-invoices">
        <div class="card">
          <div class="card-header"><span class="card-title">سجل الفواتير</span></div>
          <div class="search-bar">
            <input type="text" id="inv-search" placeholder="بحث بالعميل أو رقم الفاتورة..." oninput="renderInvoices()">
            <select id="inv-filter-type" onchange="renderInvoices()">
              <option value="">كل أنواع الدفع</option>
              <option value="cash">نقدي</option>
              <option value="debt">دين</option>
              <option value="bank">بنكي</option>
            </select>
            <select id="inv-filter-status" onchange="renderInvoices()">
              <option value="">كل الحالات</option>
              <option value="paid">مدفوع</option>
              <option value="debt">دين</option>
              <option value="pending">حوالة معلقة</option>
            </select>
            <input type="date" id="inv-filter-date" onchange="renderInvoices()">
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>#</th><th>العميل</th><th>المبلغ</th><th>الدفع</th><th>التاريخ</th><th>إجراء</th></tr></thead>
              <tbody id="invoices-tbody"></tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- CUSTOMERS -->
      <div class="page" id="page-customers">
        <div class="search-bar">
          <input type="text" id="cust-search" placeholder="بحث بالاسم أو الهاتف..." oninput="renderCustomers()">
          <button class="btn btn-primary" onclick="openAddCustomerModal()">+ إضافة عميل</button>
        </div>
        <div style="display:flex;gap:6px;margin-bottom:12px;flex-wrap:wrap">
          <button class="btn btn-sm btn-ghost active" id="cf-all" onclick="setCustFilter('all')">الكل</button>
          <button class="btn btn-sm btn-ghost" id="cf-debt" onclick="setCustFilter('debt')">🔴 مدينون</button>
          <button class="btn btn-sm btn-ghost" id="cf-credit" onclick="setCustFilter('credit')">🟢 أصحاب رصيد</button>
          <button class="btn btn-sm btn-ghost" id="cf-limit" onclick="setCustFilter('limit')">🚨 تجاوزوا الحد</button>
          <button class="btn btn-sm btn-ghost" id="cf-reminder" onclick="setCustFilter('reminder')">📌 لهم تعليق</button>
        </div>
        <div id="customers-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px"></div>
      </div>

      <!-- PRODUCTS -->
      <div class="page" id="page-products">
        <div class="search-bar">
          <input type="text" id="prod-search" placeholder="بحث بالاسم أو الباركود..." oninput="renderProducts()">
          <select id="prod-filter-type" onchange="renderProducts()">
            <option value="">كل الأنواع</option>
            <option value="box">كرتون</option>
            <option value="single">مفرد</option>
            <option value="weight">بالوزن</option>
            <option value="card">بطاقة</option>
          </select>
          <select id="prod-filter-category" onchange="renderProducts()">
            <option value="">كل التصنيفات</option>
          </select>
          <button class="btn btn-ghost btn-sm" onclick="openManageCategories()">🗂️ الفئات</button>
          <button class="btn btn-primary" onclick="openAddProduct()">+ إضافة منتج</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>الباركود</th><th>المنتج</th><th>النوع</th><th>سعر الشراء</th><th>سعر البيع</th><th>المخزون</th><th>إجراء</th></tr></thead>
            <tbody id="products-tbody"></tbody>
          </table>
        </div>
      </div>

      <!-- INVENTORY -->
      <div class="page" id="page-inventory">
        <div class="page-tabs">
          <div class="page-tab active" onclick="switchInventoryTab('overview',this)">نظرة عامة</div>
          <div class="page-tab" onclick="switchInventoryTab('adjust',this)">تعديل المخزون</div>
          <div class="page-tab" onclick="switchInventoryTab('purchases',this)">المشتريات</div>
          <div class="page-tab" onclick="switchInventoryTab('capital',this)">💰 رأس المال</div>
        </div>
        <div id="inv-tab-overview">
          <div class="stats-grid">
            <div class="stat-card"><div class="label">إجمالي المنتجات</div><div class="value" id="inv-total-products">0</div></div>
            <div class="stat-card red"><div class="label">نفد المخزون</div><div class="value" id="inv-out">0</div></div>
            <div class="stat-card orange"><div class="label">مخزون منخفض</div><div class="value" id="inv-low">0</div></div>
            <div class="stat-card green"><div class="label">قيمة المخزون (تكلفة)</div><div class="value" id="inv-value">0 ₪</div></div>
            <div class="stat-card blue"><div class="label">💰 الربح المتوقع</div><div class="value" id="inv-expected-profit">0 ₪</div><div class="sub" id="inv-profit-margin">هامش: 0%</div></div>
            <div class="stat-card"><div class="label">قيمة البيع المتوقعة</div><div class="value" id="inv-sell-value">0 ₪</div></div>
          </div>
          <div class="card" id="inv-fridge-elec-card" style="margin-bottom:16px"></div>
          <div class="card" style="margin-bottom:16px">
            <div class="card-header">
              <span class="card-title">📦 الربح المتوقع من كل منتج</span>
              <span style="font-size:12px;color:var(--text-muted)">لو بعت كل المخزون</span>
            </div>
            <div class="table-wrap"><table>
              <thead><tr><th>المنتج</th><th>الفئة</th><th>🧊</th><th>المخزون</th><th>تكلفة المخزون</th><th>قيمة البيع</th><th>الربح المتوقع</th><th>الهامش</th></tr></thead>
              <tbody id="inv-profit-tbody"></tbody>
            </table></div>
          </div>
          <div class="card">
            <div class="card-title" style="margin-bottom:12px">منتجات بحاجة للتزويد</div>
            <div class="table-wrap"><table><thead><tr><th>المنتج</th><th>المخزون الحالي</th><th>الحد الأدنى</th><th>الحالة</th></tr></thead><tbody id="low-stock-tbody"></tbody></table></div>
          </div>
        </div>
        <div id="inv-tab-adjust" style="display:none">
          <div class="card">
            <div class="card-title" style="margin-bottom:12px">تعديل كميات المخزون</div>
            <div class="form-row">
              <div class="form-group"><label>المنتج</label><select id="adj-product"><option value="">-- اختر منتج --</option></select></div>
              <div class="form-group"><label>الكمية (+ إضافة / - خصم)</label><input type="number" id="adj-qty" placeholder="مثال: 24 أو -5"></div>
            </div>
            <div class="form-group"><label>سبب التعديل</label><input type="text" id="adj-reason" placeholder="مثال: استلام بضاعة جديدة..."></div>
            <button class="btn btn-primary" onclick="adjustInventory()">تطبيق التعديل</button>
          </div>
          <div class="card">
            <div class="card-title" style="margin-bottom:12px">سجل التعديلات</div>
            <div class="table-wrap"><table><thead><tr><th>المنتج</th><th>الكمية</th><th>السبب</th><th>التاريخ</th></tr></thead><tbody id="adj-log-tbody"></tbody></table></div>
          </div>
        </div>
        <div id="inv-tab-purchases" style="display:none">
          <!-- إحصاء المشتريات -->
          <div class="stats-grid" style="margin-bottom:16px">
            <div class="stat-card red"><div class="label">إجمالي المشتريات</div><div class="value" id="pur-total">0 ₪</div></div>
            <div class="stat-card"><div class="label">هذا الشهر</div><div class="value" id="pur-month">0 ₪</div></div>
            <div class="stat-card orange"><div class="label">مدفوع نقدي</div><div class="value" id="pur-cash">0 ₪</div></div>
            <div class="stat-card blue"><div class="label">مدفوع بنك/محفظة</div><div class="value" id="pur-bank">0 ₪</div></div>
            <div class="stat-card red"><div class="label">دين عند موردين</div><div class="value" id="pur-debt">0 ₪</div></div>
          </div>
          <div class="card">
            <div class="card-title" style="margin-bottom:12px">🛒 تسجيل مشتريات جديدة</div>
            <div class="form-row">
              <div class="form-group"><label>المنتج</label><select id="pur-product"><option value="">-- اختر منتج --</option></select></div>
              <div class="form-group"><label>الكمية</label><input type="number" id="pur-qty" min="1" placeholder="الكمية" oninput="calcPurchaseUnit()"></div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>سعر الشراء الإجمالي ₪</label>
                <input type="number" id="pur-cost" min="0" step="0.01" placeholder="0.00" oninput="calcPurchaseUnit()">
              </div>
              <div class="form-group">
                <label>سعر الوحدة (تلقائي) ₪</label>
                <input type="number" id="pur-unit-cost" min="0" step="0.0001" placeholder="يُحسب تلقائياً" readonly style="background:var(--surface);color:var(--success);font-weight:700">
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>طريقة الدفع</label>
                <select id="pur-paytype" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border);font-family:inherit" onchange="togglePurDebt()">
                  <option value="cash">💵 نقدي من الدرج</option>
                  <option value="bank">🏦 تحويل بنكي</option>
                  <option value="wallet">👛 محفظة إلكترونية</option>
                  <option value="debt">📋 دين عند المورد</option>
                </select>
              </div>
              <div class="form-group"><label>المورد</label><input type="text" id="pur-supplier" placeholder="اسم المورد"></div>
            </div>
            <div id="pur-debt-note" style="display:none;background:var(--warning-light);border-radius:8px;padding:8px 12px;margin-bottom:12px;font-size:12px;color:var(--warning)">
              ⚠️ هذا المبلغ سيُسجَّل ديناً عند المورد — تأكد من تسجيل السداد لاحقاً
            </div>
            <button class="btn btn-primary" onclick="addPurchase()">✅ تسجيل المشتريات</button>
          </div>
          <div class="card">
            <div class="card-header">
              <span class="card-title">📋 سجل المشتريات</span>
              <div style="display:flex;gap:6px">
                <select id="pur-filter-month" onchange="renderPurchases()" style="font-size:12px;padding:5px 8px;border-radius:6px;border:1px solid var(--border);font-family:inherit">
                  <option value="">كل الأشهر</option>
                </select>
                <select id="pur-filter-pay" onchange="renderPurchases()" style="font-size:12px;padding:5px 8px;border-radius:6px;border:1px solid var(--border);font-family:inherit">
                  <option value="">كل الطرق</option>
                  <option value="cash">نقدي</option>
                  <option value="bank">بنكي</option>
                  <option value="wallet">محفظة</option>
                  <option value="debt">دين مورد</option>
                </select>
              </div>
            </div>
            <div class="table-wrap"><table>
              <thead><tr><th>المنتج</th><th>الكمية</th><th>الإجمالي</th><th>سعر الوحدة</th><th>طريقة الدفع</th><th>المورد</th><th>التاريخ</th></tr></thead>
              <tbody id="purchases-tbody"></tbody>
            </table></div>
          </div>
        </div>

        <!-- تبويب رأس المال -->
        <div id="inv-tab-capital" style="display:none">
          <div class="stats-grid">
            <div class="stat-card green"><div class="label">💵 نقدي في الدرج</div><div class="value" id="cap-cash">0 ₪</div><div class="sub">مبيعات نقدية − مشتريات نقدية − مصاريف نقدية</div></div>
            <div class="stat-card blue"><div class="label">🏦 رصيد البنك</div><div class="value" id="cap-bank">0 ₪</div><div class="sub">تحويلات واردة − تحويلات صادرة</div></div>
            <div class="stat-card blue"><div class="label">👛 رصيد المحفظة</div><div class="value" id="cap-wallet">0 ₪</div><div class="sub">واردة − صادرة</div></div>
            <div class="stat-card"><div class="label">📦 قيمة المخزون</div><div class="value" id="cap-stock">0 ₪</div><div class="sub">تكلفة ما في المستودع</div></div>
            <div class="stat-card orange"><div class="label">📋 ديون الموردين</div><div class="value" id="cap-supplier-debt">0 ₪</div><div class="sub">مشتريات بالدين لم تُسدَّد</div></div>
            <div class="stat-card green"><div class="label">💰 إجمالي رأس المال</div><div class="value" id="cap-total">0 ₪</div><div class="sub">نقدي + بنك + محفظة + مخزون − ديون موردين</div></div>
          </div>
          <div class="card" style="margin-bottom:16px">
            <div class="card-title" style="margin-bottom:14px">📊 حركة الأموال</div>
            <div class="table-wrap"><table>
              <thead><tr><th>البيان</th><th>الوارد (+)</th><th>الصادر (−)</th><th>الصافي</th></tr></thead>
              <tbody id="cap-movements-tbody"></tbody>
            </table></div>
          </div>
          <div class="card">
            <div class="card-header">
              <span class="card-title">📋 آخر المعاملات</span>
              <span id="cap-txn-count" class="badge badge-gray">0</span>
            </div>
            <div class="table-wrap"><table>
              <thead><tr><th>التاريخ</th><th>البيان</th><th>المبلغ</th><th>الوسيلة</th><th>الاتجاه</th></tr></thead>
              <tbody id="cap-txn-tbody"></tbody>
            </table></div>
          </div>
        </div>
      </div>

      <!-- SERVICES -->
      <div class="page" id="page-services">
        <div class="stats-grid">
          <div class="stat-card blue"><div class="label">عدد عمليات الشحن</div><div class="value" id="srv-charge-count">0</div></div>
          <div class="stat-card green"><div class="label">إجمالي رسوم الشحن</div><div class="value" id="srv-charge-rev">0 ₪</div></div>
          <div class="stat-card orange"><div class="label">ربح الشحن (هذا الشهر)</div><div class="value" id="srv-net-profit">0 ₪</div></div>
        </div>
        <div class="card">
          <div class="card-title" style="margin-bottom:4px">📱 تسجيل شحن جوال يدوي</div>
          <div style="font-size:12px;color:var(--text-muted);margin-bottom:14px">سجّل رسوم خدمة شحن مباشرة بدون فاتورة</div>
          <div class="form-row">
            <div class="form-group"><label>اسم الزبون (اختياري)</label><input type="text" id="chg-customer-name" placeholder="اسم الزبون أو رقمه"></div>
            <div class="form-group"><label>رسوم الخدمة ₪ (ربحك الصافي)</label><input type="number" id="chg-fee" min="0" step="0.01" placeholder="مثال: 3"></div>
            <div class="form-group"><label>طريقة الدفع</label>
              <select id="chg-paytype" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border);font-family:inherit">
                <option value="cash">نقدي</option>
                <option value="bank">بنكي</option>
                <option value="debt">دين</option>
              </select>
            </div>
          </div>
          <button class="btn btn-primary" onclick="addManualCharge()">✅ تسجيل الشحن</button>
        </div>
        <div class="card">
          <div class="card-header">
            <span class="card-title">📱 سجل شحن الجوالات</span>
            <span id="charge-count-badge" class="badge badge-blue">0 عملية</span>
          </div>
          <div class="table-wrap"><table>
            <thead><tr><th>العميل</th><th>الرسوم / الربح</th><th>طريقة الدفع</th><th>المصدر</th><th>التاريخ</th><th>إجراء</th></tr></thead>
            <tbody id="charge-sales-tbody"></tbody>
          </table></div>
        </div>
      </div>

      <!-- DEBTS -->
      <div class="page" id="page-debts">
        <div class="stats-grid">
          <div class="stat-card red"><div class="label">إجمالي ديون العملاء</div><div class="value" id="debts-total">0 ₪</div></div>
          <div class="stat-card orange"><div class="label">عدد المديونين</div><div class="value" id="debts-count">0</div></div>
          <div class="stat-card green" style="cursor:pointer" onclick="showCreditsCustomers()" title="اضغط لعرض العملاء أصحاب الرصيد"><div class="label">إجمالي الأرصدة 👆</div><div class="value" id="credits-total">0 ₪</div><div class="sub">اضغط لعرض العملاء</div></div>
          <div class="stat-card blue">
            <div class="label">حوالات بانتظار التأكيد</div>
            <div style="display:flex;align-items:flex-end;gap:12px;margin-top:4px">
              <div>
                <div style="font-size:11px;color:var(--text-muted);margin-bottom:2px">العدد</div>
                <div class="value" id="debts-pending-count">0</div>
              </div>
              <div style="width:1px;height:36px;background:var(--border)"></div>
              <div>
                <div style="font-size:11px;color:var(--text-muted);margin-bottom:2px">الإجمالي</div>
                <div class="value" id="debts-pending-total">0 ₪</div>
              </div>
            </div>
          </div>
        </div>
        <!-- توزيع الأموال -->
        <div class="card" style="margin-bottom:20px">
          <div class="card-title" style="margin-bottom:16px">💰 توزيع الأموال المتوقعة</div>
          <div class="stats-grid" style="grid-template-columns:repeat(auto-fit,minmax(180px,1fr))">
            <div class="stat-card green">
              <div class="label">💵 نقدي في الدرج</div>
              <div class="value" id="balance-cash">0 ₪</div>
              <div class="sub">فواتير نقدية مكتملة</div>
            </div>
            <div class="stat-card blue">
              <div class="label">🏦 تحويلات بنكية مؤكدة</div>
              <div class="value" id="balance-bank">0 ₪</div>
              <div class="sub">وصلت للبنك</div>
            </div>
            <div class="stat-card blue">
              <div class="label">👛 محفظة إلكترونية مؤكدة</div>
              <div class="value" id="balance-wallet">0 ₪</div>
              <div class="sub">وصلت للمحفظة</div>
            </div>
            <div class="stat-card orange">
              <div class="label">⏳ حوالات بنكية آجلة</div>
              <div class="value" id="balance-pending-bank">0 ₪</div>
              <div class="sub">لم تصل للبنك بعد</div>
            </div>
            <div class="stat-card orange">
              <div class="label">⏳ حوالات محفظة آجلة</div>
              <div class="value" id="balance-pending-wallet">0 ₪</div>
              <div class="sub">لم تصل للمحفظة بعد</div>
            </div>
            <div class="stat-card red">
              <div class="label">📋 مديونيات لم تُسدَّد</div>
              <div class="value" id="balance-debt-unpaid">0 ₪</div>
              <div class="sub">ديون عند العملاء</div>
            </div>
          </div>
        </div>
        <div class="card">
          <div class="card-header"><span class="card-title">قائمة الديون والأرصدة</span></div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>العميل</th><th>الهاتف</th><th>المديونية</th><th>الرصيد المدفوع</th><th>الصافي</th><th>إجراء</th></tr></thead>
              <tbody id="debts-tbody"></tbody>
            </table>
          </div>
        </div>
        <!-- Pending Bank Transfers -->
        <div class="card">
          <div class="card-header">
            <span class="card-title">🏦 الحوالات البنكية الآجلة</span>
            <button class="btn btn-primary btn-sm" onclick="openBankReconciliation()">🔍 مطابقة كشف البنك</button>
          </div>
          <div id="pending-transfers-empty" style="display:none;padding:20px;text-align:center;color:var(--text-muted)">لا توجد حوالات معلقة ✅</div>
          <div class="table-wrap">
            <table id="pending-transfers-table">
              <thead><tr><th>العميل</th><th>المبلغ</th><th>رقم الحوالة</th><th>التاريخ</th><th>ملاحظة</th><th>إجراء</th></tr></thead>
              <tbody id="pending-transfers-tbody"></tbody>
            </table>
          </div>
        </div>
      </div><!-- end page-debts -->
      <div class="page" id="page-expenses">
        <div class="page-tabs">
          <div class="page-tab active" onclick="showExpTab('general')">📋 المصاريف العامة</div>
          <div class="page-tab" onclick="showExpTab('electricity')">⚡ الكهرباء</div>
          <div class="page-tab" onclick="showExpTab('internet')">🌐 الإنترنت</div>
        </div>
        <div id="exp-tab-general">
        <div class="stats-grid">
          <div class="stat-card red"><div class="label">مصاريف هذا الشهر</div><div class="value" id="exp-month-total">0 ₪</div></div>
          <div class="stat-card orange"><div class="label">مصاريف هذا العام</div><div class="value" id="exp-year-total">0 ₪</div></div>
          <div class="stat-card"><div class="label">عدد الإدخالات</div><div class="value" id="exp-count">0</div></div>
          <div class="stat-card blue"><div class="label">أكبر مصروف هذا الشهر</div><div class="value" id="exp-biggest">—</div></div>
        </div>
        <div class="card" style="margin-bottom:16px">
          <div class="card-title" style="margin-bottom:14px">➕ إضافة مصروف جديد</div>
          <div class="form-row">
            <div class="form-group">
              <label>نوع المصروف</label>
              <select id="exp-category" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border);font-family:inherit;font-size:13px">
                <option value="أجار المحل">أجار المحل</option>
                <option value="أجار العمال">أجار العمال</option>
                <option value="أجار نقل بضائع">أجار نقل بضائع</option>
                <option value="فاتورة كهرباء">فاتورة كهرباء</option>
                <option value="فاتورة مياه">فاتورة مياه</option>
                <option value="فاتورة إنترنت">فاتورة إنترنت</option>
                <option value="صيانة">صيانة</option>
                <option value="مشتريات متفرقة">مشتريات متفرقة</option>
                <option value="أخرى">أخرى</option>
              </select>
            </div>
            <div class="form-group"><label>المبلغ ₪</label><input type="number" id="exp-amount" min="0" step="0.01" placeholder="0.00"></div>
          </div>
          <div class="form-row">
            <div class="form-group"><label>التاريخ</label><input type="date" id="exp-date"></div>
            <div class="form-group"><label>ملاحظة (اختياري)</label><input type="text" id="exp-note" placeholder="مثال: أجار شهر يناير..."></div>
          </div>
          <button class="btn btn-primary" onclick="addExpense()">✅ تسجيل المصروف</button>
        </div>
        <!-- فلتر -->
        <div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap">
          <select id="exp-filter-month" onchange="renderExpenses()" style="padding:7px 12px;border-radius:8px;border:1px solid var(--border);font-family:inherit;font-size:12px">
            <option value="">كل الأشهر</option>
          </select>
          <select id="exp-filter-cat" onchange="renderExpenses()" style="padding:7px 12px;border-radius:8px;border:1px solid var(--border);font-family:inherit;font-size:12px">
            <option value="">كل الأنواع</option>
            <option value="أجار المحل">أجار المحل</option>
            <option value="أجار العمال">أجار العمال</option>
            <option value="أجار نقل بضائع">أجار نقل بضائع</option>
            <option value="فاتورة كهرباء">فاتورة كهرباء</option>
            <option value="فاتورة مياه">فاتورة مياه</option>
            <option value="فاتورة إنترنت">فاتورة إنترنت</option>
            <option value="صيانة">صيانة</option>
            <option value="مشتريات متفرقة">مشتريات متفرقة</option>
            <option value="أخرى">أخرى</option>
          </select>
        </div>
        <div class="card">
          <div class="card-header">
            <span class="card-title">📋 سجل المصاريف</span>
            <span id="exp-list-count" class="badge badge-gray">0 إدخال</span>
          </div>
          <div class="table-wrap"><table>
            <thead><tr><th>النوع</th><th>المبلغ</th><th>ملاحظة</th><th>التاريخ</th><th>إجراء</th></tr></thead>
            <tbody id="exp-tbody"></tbody>
          </table></div>
        </div>

      </div><!-- end exp-tab-general -->

        <!-- تبويب الكهرباء -->
        <div id="exp-tab-electricity" style="display:none">
          <div class="stats-grid">
            <div class="stat-card blue"><div class="label">⚡ إجمالي كهرباء هذا الشهر</div><div class="value" id="elec-month-total">0 ₪</div></div>
            <div class="stat-card orange"><div class="label">إجمالي الاستهلاك (كيلوواط)</div><div class="value" id="elec-month-kwh">0 kWh</div></div>
            <div class="stat-card green"><div class="label">آخر قراءة مسجّلة</div><div class="value" id="elec-last-reading">—</div></div>
            <div class="stat-card"><div class="label">عدد الفواتير</div><div class="value" id="elec-count">0</div></div>
          </div>

          <div class="card" style="margin-bottom:16px">
            <div class="card-title" style="margin-bottom:4px">⚡ تسجيل فاتورة كهرباء أسبوعية</div>
            <div style="font-size:12px;color:var(--text-muted);margin-bottom:14px">النظام أسبوعي — كل أسبوع قراءة منفصلة</div>

            <!-- اسم الفاتورة -->
            <div class="form-row">
              <div class="form-group">
                <label>اسم الفاتورة <span style="color:var(--text-muted);font-size:11px">(اختياري — للتمييز)</span></label>
                <input type="text" id="elec-label" placeholder="مثال: أسبوع 1 يناير / كهرباء الثلاجة...">
              </div>
              <div class="form-group">
                <label>الأسبوع</label>
                <select id="elec-week" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--border);font-family:inherit;font-size:13px">
                  <option value="1">الأسبوع الأول</option>
                  <option value="2">الأسبوع الثاني</option>
                  <option value="3">الأسبوع الثالث</option>
                  <option value="4">الأسبوع الرابع</option>
                  <option value="5">الأسبوع الخامس</option>
                </select>
              </div>
            </div>

            <!-- طريقة الإدخال -->
            <div style="display:flex;gap:8px;margin-bottom:16px">
              <button id="elec-btn-meter" class="btn btn-primary btn-sm" onclick="setElecMode('meter')">📟 قراءة العداد</button>
              <button id="elec-btn-manual" class="btn btn-ghost btn-sm" onclick="setElecMode('manual')">✏️ إدخال المبلغ مباشرة</button>
            </div>

            <!-- وضع قراءة العداد -->
            <div id="elec-mode-meter">
              <div class="form-row">
                <div class="form-group">
                  <label>آخر قراءة (kWh)</label>
                  <input type="number" id="elec-prev" min="0" step="0.01" placeholder="مثال: 125.5" oninput="calcElecBill()">
                  <div style="font-size:11px;color:var(--info);margin-top:4px" id="elec-last-hint"></div>
                </div>
                <div class="form-group">
                  <label>القراءة الحالية (kWh)</label>
                  <input type="number" id="elec-curr" min="0" step="0.01" placeholder="مثال: 126.3" oninput="calcElecBill()">
                </div>
                <div class="form-group">
                  <label>سعر الكيلوواط ₪</label>
                  <input type="number" id="elec-rate" min="0" step="0.001" placeholder="مثال: 0.55" oninput="calcElecBill()">
                </div>
              </div>
              <div id="elec-calc-preview" style="display:none;background:var(--success-light);border-radius:10px;padding:14px;margin-bottom:14px">
                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;text-align:center">
                  <div><div style="font-size:11px;color:var(--text-muted)">الاستهلاك</div><div style="font-size:18px;font-weight:900;color:var(--primary)" id="elec-kwh-result">—</div></div>
                  <div><div style="font-size:11px;color:var(--text-muted)">التكلفة</div><div style="font-size:18px;font-weight:900;color:var(--danger)" id="elec-cost-result">—</div></div>
                  <div><div style="font-size:11px;color:var(--text-muted)">الفترة</div><div style="font-size:13px;font-weight:700;color:var(--text-muted)" id="elec-period-result">—</div></div>
                </div>
              </div>
            </div>

            <!-- وضع المبلغ المباشر -->
            <div id="elec-mode-manual" style="display:none">
              <div class="form-row">
                <div class="form-group"><label>المبلغ ₪</label><input type="number" id="elec-manual-amount" min="0" step="0.01" placeholder="0.00"></div>
                <div class="form-group"><label>الاستهلاك kWh (اختياري)</label><input type="number" id="elec-manual-kwh" min="0" step="0.01" placeholder="0"></div>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group"><label>التاريخ</label><input type="date" id="elec-date"></div>
              <div class="form-group"><label>ملاحظة (اختياري)</label><input type="text" id="elec-note" placeholder="مثال: أسبوع 1 يناير..."></div>
            </div>
            <button class="btn btn-primary" onclick="saveElecBill()">✅ حفظ فاتورة الكهرباء</button>
          </div>

          <div class="card">
            <div class="card-header">
              <span class="card-title">⚡ سجل فواتير الكهرباء</span>
              <select id="elec-filter-month" onchange="renderElectricity()" style="padding:6px 10px;border-radius:8px;border:1px solid var(--border);font-family:inherit;font-size:12px">
                <option value="">كل الأشهر</option>
              </select>
            </div>
            <div class="table-wrap"><table>
              <thead><tr><th>الاسم / التسمية</th><th>الأسبوع</th><th>التاريخ</th><th>آخر قراءة</th><th>القراءة الحالية</th><th>الاستهلاك</th><th>سعر الكيلو</th><th>التكلفة</th><th></th></tr></thead>
              <tbody id="elec-tbody"></tbody>
            </table></div>
          </div>
        </div><!-- end exp-tab-electricity -->

        <!-- تبويب الإنترنت -->
        <div id="exp-tab-internet" style="display:none">
          <div class="stats-grid">
            <div class="stat-card blue"><div class="label">🌐 إجمالي إنترنت هذا الشهر</div><div class="value" id="inet-month-total">0 ₪</div></div>
            <div class="stat-card orange"><div class="label">إجمالي هذا العام</div><div class="value" id="inet-year-total">0 ₪</div></div>
            <div class="stat-card"><div class="label">عدد الفواتير</div><div class="value" id="inet-count">0</div></div>
            <div class="stat-card green"><div class="label">متوسط الفاتورة الشهرية</div><div class="value" id="inet-avg">0 ₪</div></div>
          </div>
          <div class="card" style="margin-bottom:16px">
            <div class="card-title" style="margin-bottom:14px">🌐 تسجيل فاتورة إنترنت شهرية</div>
            <div class="form-row">
              <div class="form-group">
                <label>اسم الفاتورة / الباقة <span style="color:var(--text-muted);font-size:11px">(اختياري)</span></label>
                <input type="text" id="inet-label" placeholder="مثال: باقة 100GB / شهر يناير...">
              </div>
              <div class="form-group"><label>المبلغ الشهري ₪</label><input type="number" id="inet-amount" min="0" step="0.01" placeholder="0.00"></div>
            </div>
            <div class="form-row">
              <div class="form-group"><label>الشهر</label><input type="month" id="inet-month-input"></div>
              <div class="form-group"><label>ملاحظة (اختياري)</label><input type="text" id="inet-note" placeholder="أي ملاحظات..."></div>
            </div>
            <button class="btn btn-primary" onclick="saveInetBill()">✅ حفظ فاتورة الإنترنت</button>
          </div>
          <div class="card">
            <div class="card-header">
              <span class="card-title">🌐 سجل فواتير الإنترنت</span>
              <select id="inet-filter-year" onchange="renderInternet()" style="padding:6px 10px;border-radius:8px;border:1px solid var(--border);font-family:inherit;font-size:12px">
                <option value="">كل السنوات</option>
              </select>
            </div>
            <div class="table-wrap"><table>
              <thead><tr><th>الاسم / الباقة</th><th>الشهر</th><th>المبلغ</th><th>ملاحظة</th><th></th></tr></thead>
              <tbody id="inet-tbody"></tbody>
            </table></div>
          </div>
        </div><!-- end exp-tab-internet -->

      </div><!-- end page-expenses -->

      <!-- PROFITS -->
      <div class="page" id="page-profits">
        <div class="page-tabs">
          <div class="page-tab active" onclick="switchProfitTab('summary',this)">ملخص</div>
          <div class="page-tab" onclick="switchProfitTab('daily',this)">يومي</div>
          <div class="page-tab" onclick="switchProfitTab('monthly',this)">شهري</div>
        </div>
        <div id="profit-tab-summary">
          <div class="stats-grid">
            <div class="stat-card green"><div class="label">إجمالي المبيعات</div><div class="value" id="pf-total-sales">0 ₪</div></div>
            <div class="stat-card red"><div class="label">إجمالي التكاليف</div><div class="value" id="pf-total-cost">0 ₪</div></div>
            <div class="stat-card blue"><div class="label">صافي الربح</div><div class="value" id="pf-net">0 ₪</div></div>
            <div class="stat-card orange"><div class="label">هامش الربح</div><div class="value" id="pf-margin">0%</div></div>
          </div>
          <div id="pf-expenses-card" style="margin-bottom:16px"></div>
          <div class="card">
            <div class="table-wrap"><table><thead><tr><th>الفئة</th><th>المبيعات</th><th>التكلفة</th><th>الربح</th></tr></thead><tbody id="profit-breakdown-tbody"></tbody></table></div>
          </div>
        </div>
        <div id="profit-tab-daily" style="display:none">
          <div class="card">
            <div class="card-header"><span class="card-title">التقرير اليومي</span><input type="date" id="profit-date" onchange="renderDailyProfit()"></div>
            <div id="daily-profit-content"></div>
          </div>
        </div>
        <div id="profit-tab-monthly" style="display:none">
          <div class="card">
            <div class="card-header"><span class="card-title">التقرير الشهري</span><input type="month" id="profit-month" onchange="renderMonthlyProfit()"></div>
            <div id="monthly-profit-content"></div>
          </div>
        </div>
      </div>

      <!-- SETTINGS -->
      <div class="page" id="page-settings">
        <div class="card">
          <div class="card-title" style="margin-bottom:16px">⚙️ إعدادات النظام</div>
          <div class="form-group">
            <label>اسم المتجر</label>
            <input type="text" id="store-name-input" placeholder="سوبرماركت بلس">
          </div>
          <button class="btn btn-primary" onclick="saveSettings()">حفظ الإعدادات</button>
        </div>
        <div class="card" id="notif-card" style="margin-top:16px">
          <div class="card-title" style="margin-bottom:6px">🔔 إشعارات الجهاز</div>
          <div id="notif-status" style="font-size:12px;margin-bottom:12px;line-height:1.7"></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
            <button class="btn btn-primary btn-sm" id="notif-toggle-btn" onclick="toggleNotifications()">تفعيل الإشعارات</button>
            <button class="btn btn-ghost btn-sm" onclick="testNotification()">🔔 إشعار تجريبي</button>
          </div>
          <div id="notif-options" style="display:none;font-size:13px">
            <label style="display:flex;gap:8px;align-items:center;margin-bottom:8px"><input type="checkbox" id="np-lowStock" onchange="saveNotifPrefs()"> مخزون منخفض / نفد</label>
            <label style="display:flex;gap:8px;align-items:center;margin-bottom:8px"><input type="checkbox" id="np-debtLimit" onchange="saveNotifPrefs()"> عميل تجاوز حد الدين</label>
            <label style="display:flex;gap:8px;align-items:center;margin-bottom:8px"><input type="checkbox" id="np-pending" onchange="saveNotifPrefs()"> حوالات آجلة متأخرة (أكثر من 3 أيام)</label>
            <label style="display:flex;gap:8px;align-items:center;margin-bottom:8px"><input type="checkbox" id="np-remoteInvoice" onchange="saveNotifPrefs()"> فاتورة جديدة من جهاز آخر</label>
          </div>
          <div style="font-size:11px;color:var(--text-muted);line-height:1.7;margin-top:8px">الإشعارات تصل والتطبيق مفتوح أو شغّال بالخلفية. إذا أُغلق التطبيق كلياً لا تصل. الإعداد خاص بهذا الجهاز فقط.</div>
        </div>
        <div class="danger-zone">
          <h3>⚠️ منطقة الخطر — تنظيف البيانات</h3>
          <p style="font-size:13px;color:var(--text-muted);margin-bottom:16px">سيتم حذف كل البيانات نهائياً ولا يمكن التراجع عن هذه العملية.</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button class="btn btn-danger" onclick="resetData('invoices')">🗑️ مسح كل الفواتير</button>
            <button class="btn btn-danger" onclick="resetData('products')">🗑️ مسح كل المنتجات</button>
            <button class="btn btn-danger" onclick="resetData('customers')">🗑️ مسح كل العملاء</button>
            <button class="btn btn-danger" onclick="resetData('all')" style="background:#7f1d1d">🔥 مسح كل شيء (بداية جديدة)</button>
          </div>
        </div>
      </div>

    </div>
  </div>
</div>

<!-- MODALS -->

<!-- Firebase SDK -->

<div class="modal-overlay" id="modal-add-customer">
  <div class="modal">
    <div class="modal-header"><div class="modal-title" id="customer-modal-title">إضافة عميل جديد</div><button class="btn btn-ghost btn-sm btn-icon" onclick="closeModal('modal-add-customer')">✕</button></div>
    <input type="hidden" id="c-editing-id" value="">
    <div class="form-row">
      <div class="form-group"><label>الاسم *</label><input type="text" id="c-name" placeholder="اسم العميل"></div>
      <div class="form-group"><label>رقم الهاتف</label><input type="text" id="c-phone" placeholder="05xxxxxxxx"></div>
    </div>
    <div class="form-group"><label>العنوان</label><input type="text" id="c-address" placeholder="المنطقة / الحي"></div>
    <div class="form-group"><label>رصيد مبدئي (دفعة تحت الحساب) ₪</label><input type="number" id="c-credit" value="0" min="0" step="0.01" placeholder="0.00"></div>
    <div class="form-group">
      <label>ديون سابقة ₪ <span style="color:var(--danger);font-size:11px">(دين قديم قبل النظام)</span></label>
      <input type="number" id="c-prev-debt" value="0" min="0" step="0.01" placeholder="0.00">
    </div>
    <div class="form-group">
      <label>حد الدين الأقصى ₪ <span style="color:var(--warning);font-size:11px">(0 = بدون حد)</span></label>
      <input type="number" id="c-debt-limit" value="0" min="0" step="0.01" placeholder="0 = بدون حد">
    </div>
    <div class="form-group"><label>ملاحظات</label><input type="text" id="c-notes" placeholder="أي ملاحظات..."></div>
    <div class="modal-footer">
      <button class="btn btn-ghost" onclick="closeModal('modal-add-customer')">إلغاء</button>
      <button class="btn btn-primary" id="save-customer-btn" onclick="saveCustomer()">حفظ العميل</button>
    </div>
  </div>
</div>

<!-- Add Product Modal -->
<div class="modal-overlay" id="modal-add-product">
  <div class="modal">
    <div class="modal-header"><div class="modal-title" id="prod-modal-title">إضافة منتج جديد</div><button class="btn btn-ghost btn-sm btn-icon" onclick="closeModal('modal-add-product')">✕</button></div>
    <div class="form-row">
      <div class="form-group">
        <label>نوع المنتج *</label>
        <select id="p-type" onchange="handleProductTypeChange()">
          <option value="single">منتج مفرد</option>
          <option value="box">كرتون كبير</option>
          <option value="weight">بيع بالوزن</option>
          <option value="card">بطاقة إنترنت</option>
        </select>
      </div>
      <div class="form-group">
        <label>الباركود</label>
        <div style="display:flex;gap:6px">
          <input type="text" id="p-barcode" placeholder="امسح أو اكتب الباركود" style="flex:1">
          <button class="btn btn-primary" type="button" onclick="openBarcodeScanner('product')" style="padding:8px 12px;font-size:18px">📷</button>
        </div>
        <div class="scanner-container" id="product-scanner-box">
          <video id="product-scanner-video" autoplay muted playsinline></video>
          <div class="scanner-line"></div>
        </div>
        <div id="product-scanner-status" style="font-size:12px;color:var(--text-muted);margin-top:4px;display:none"></div>
      </div>
    </div>
    <div class="form-group"><label>اسم المنتج *</label><input type="text" id="p-name" placeholder="اسم المنتج"></div>
    <div id="box-fields">
      <div style="background:var(--info-light);border-radius:8px;padding:12px;margin-bottom:12px;font-size:13px;color:var(--info)">🎁 الكرتون يحتوي كراتين صغيرة، وكل كرتون صغير يحتوي حبات</div>
      <div class="form-row-3">
        <div class="form-group"><label>كراتين في الكبير</label><input type="number" id="p-boxes-per-big" value="6" min="1" oninput="calcBoxPrices()"></div>
        <div class="form-group"><label>حبات في الصغير</label><input type="number" id="p-units-per-small" value="24" min="1" oninput="calcBoxPrices()"></div>
        <div class="form-group"><label>المخزون (حبات)</label><input type="number" id="p-stock-box" value="0" min="0"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>سعر شراء الكرتون الكبير ₪</label><input type="number" id="p-buy-big" min="0" step="0.01" placeholder="مثال: 200" oninput="calcBoxPrices()"></div>
        <div class="form-group"><label>سعر بيع الحبة ₪</label><input type="number" id="p-sell-unit" min="0" step="0.01" placeholder="0.00"></div>
      </div>
      <div style="background:var(--success-light);border-radius:8px;padding:10px;font-size:12px;color:var(--success)" id="box-price-info"></div>
    </div>
    <div id="single-fields">
      <!-- حاسبة السعر الكلي -->
      <div style="background:var(--info-light);border-radius:8px;padding:10px 14px;margin-bottom:12px">
        <div style="font-size:12px;font-weight:700;color:var(--info);margin-bottom:8px">🧮 احسب سعر الشراء تلقائياً</div>
        <div class="form-row">
          <div class="form-group"><label style="font-size:11px">السعر الكلي للمجموعة ₪</label><input type="number" id="p-bulk-total" min="0" step="0.01" placeholder="مثال: 180" oninput="calcSingleBulkPrice()"></div>
          <div class="form-group"><label style="font-size:11px">عدد الحبات</label><input type="number" id="p-bulk-qty" min="1" placeholder="مثال: 19" oninput="calcSingleBulkPrice()"></div>
        </div>
        <div id="single-bulk-info" style="font-size:12px;color:var(--info);display:none"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>سعر الشراء / حبة ₪</label><input type="number" id="p-buy-price" min="0" step="0.01" placeholder="0.00"></div>
        <div class="form-group"><label>سعر البيع / حبة ₪</label><input type="number" id="p-sell-price" min="0" step="0.01" placeholder="0.00"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>الكمية المتوفرة</label><input type="number" id="p-stock" value="0" min="0"></div>
        <div class="form-group"><label>الحد الأدنى للتنبيه</label><input type="number" id="p-min-stock" value="5" min="0"></div>
      </div>
    </div>
    <div id="weight-fields" style="display:none">
      <div style="background:var(--warning-light);border-radius:8px;padding:12px;margin-bottom:12px;font-size:13px;color:var(--warning)">⚖️ منتج بالوزن: أدخل سعر الكيلو</div>
      <!-- حاسبة الوزن -->
      <div style="background:var(--info-light);border-radius:8px;padding:10px 14px;margin-bottom:12px">
        <div style="font-size:12px;font-weight:700;color:var(--info);margin-bottom:8px">🧮 احسب سعر الكيلو تلقائياً</div>
        <div class="form-row">
          <div class="form-group"><label style="font-size:11px">السعر الكلي ₪</label><input type="number" id="p-bulk-kg-total" min="0" step="0.01" placeholder="مثال: 50" oninput="calcKgBulkPrice()"></div>
          <div class="form-group"><label style="font-size:11px">الوزن الكلي (كيلو)</label><input type="number" id="p-bulk-kg-weight" min="0" step="0.001" placeholder="مثال: 5" oninput="calcKgBulkPrice()"></div>
        </div>
        <div id="kg-bulk-info" style="font-size:12px;color:var(--info);display:none"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>سعر الشراء / كيلو ₪</label><input type="number" id="p-buy-kg" min="0" step="0.01" placeholder="0.00"></div>
        <div class="form-group"><label>سعر البيع / كيلو ₪</label><input type="number" id="p-sell-kg" min="0" step="0.01" placeholder="0.00"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>المخزون الحالي (كيلو)</label><input type="number" id="p-stock-kg" value="0" min="0" step="0.001"></div>
        <div class="form-group"><label>تنبيه عند (كيلو)</label><input type="number" id="p-min-kg" value="0.5" min="0" step="0.001"></div>
      </div>
    </div>
          <div class="form-row">
      <div class="form-group"><label>الوحدة</label><select id="p-unit"><option value="حبة">حبة</option><option value="كرتون">كرتون</option><option value="كيلو">كيلو</option><option value="لتر">لتر</option><option value="بطاقة">بطاقة</option></select></div>
      <div class="form-group">
        <label>الفئة / القسم</label>
        <div style="display:flex;gap:6px">
          <select id="p-category-select" onchange="onCategorySelect()" style="flex:1;padding:9px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);font-family:Cairo,sans-serif;font-size:13px;background:white;color:var(--text)">
            <option value="">-- اختر فئة --</option>
          </select>
          <button type="button" class="btn btn-ghost btn-sm" onclick="showNewCategoryInput()" title="إضافة فئة جديدة">+</button>
        </div>
        <div id="new-category-wrap" style="display:none;margin-top:6px;display:none">
          <div style="display:flex;gap:6px">
            <input type="text" id="p-category-new" placeholder="اسم الفئة الجديدة..." style="flex:1">
            <button type="button" class="btn btn-primary btn-sm" onclick="addNewCategory()">إضافة</button>
            <button type="button" class="btn btn-ghost btn-sm" onclick="hideNewCategoryInput()">إلغاء</button>
          </div>
        </div>
        <input type="hidden" id="p-category">
      </div>
    </div>
    <div style="background:#e0f2fe;border-radius:8px;padding:10px 14px;margin-bottom:12px;display:flex;align-items:center;gap:10px">
      <input type="checkbox" id="p-is-fridge" style="width:18px;height:18px;cursor:pointer">
      <label for="p-is-fridge" style="cursor:pointer;font-size:13px;font-weight:700;color:#0369a1">🧊 منتج ثلاجة — ربحه يُحسب لتغطية الكهرباء</label>
    </div>
    <div class="modal-footer">
      <button class="btn btn-ghost" onclick="closeModal('modal-add-product')">إلغاء</button>
      <button class="btn btn-primary" onclick="saveProduct()">حفظ المنتج</button>
    </div>
  </div>
</div>

<!-- Add Category Modal -->
<div class="modal-overlay" id="modal-manage-categories">
  <div class="modal" style="max-width:480px">
    <div class="modal-header"><div class="modal-title">🗂️ إدارة الفئات / الأصناف</div><button class="btn btn-ghost btn-sm btn-icon" onclick="closeModal('modal-manage-categories')">✕</button></div>
    <div style="display:flex;gap:8px;margin-bottom:14px">
      <input type="text" id="new-cat-input" placeholder="اسم الفئة الجديدة..." style="flex:1" onkeydown="if(event.key==='Enter')addCategoryFromModal()">
      <button class="btn btn-primary" onclick="addCategoryFromModal()">+ إضافة</button>
    </div>
    <div id="categories-list-modal" style="display:flex;flex-wrap:wrap;gap:8px;min-height:60px"></div>
    <div class="modal-footer"><button class="btn btn-ghost" onclick="closeModal('modal-manage-categories')">إغلاق</button></div>
  </div>
</div>
<div class="modal-overlay" id="modal-customer-detail">
  <div class="modal" style="max-width:720px">
    <div class="modal-header">
      <div style="display:flex;align-items:center;gap:12px">
        <div class="customer-avatar" id="cust-detail-avatar"></div>
        <div>
          <div class="modal-title" id="cust-detail-name"></div>
          <div style="font-size:12px;color:var(--text-muted)" id="cust-detail-phone"></div>
        </div>
      </div>
      <button class="btn btn-ghost btn-sm btn-icon" onclick="closeModal('modal-customer-detail')">✕</button>
    </div>
    <div class="stats-grid" style="grid-template-columns:1fr 1fr 1fr 1fr">
      <div class="stat-card"><div class="label">إجمالي المشتريات</div><div class="value" id="cd-total" style="font-size:18px"></div></div>
      <div class="stat-card" id="cd-balance-card"><div class="label" id="cd-balance-label">الرصيد الصافي</div><div class="value" id="cd-balance" style="font-size:20px;font-weight:900"></div><div class="sub" id="cd-balance-sub"></div></div>
      <div class="stat-card" id="cd-limit-card" style="display:none"><div class="label">🚨 حد الدين</div><div class="value" id="cd-limit" style="font-size:18px"></div><div class="sub" id="cd-limit-sub"></div></div>
      <div class="stat-card"><div class="label">عدد الفواتير</div><div class="value" id="cd-count" style="font-size:18px"></div></div>
    </div>
    <!-- نظام التعليق / التذكير -->
    <div id="cd-reminder-section" style="margin-bottom:12px">
      <div id="cd-reminder-display" style="display:none;background:var(--warning-light);border-radius:8px;padding:10px 14px;margin-bottom:8px;border-right:3px solid var(--warning)">
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <div>
            <div style="font-size:11px;color:var(--warning);font-weight:700;margin-bottom:2px">📌 تعليق مسجّل</div>
            <div id="cd-reminder-text" style="font-size:13px;color:var(--text)"></div>
            <div id="cd-reminder-date" style="font-size:11px;color:var(--text-muted);margin-top:2px"></div>
          </div>
          <button onclick="deleteCustomerReminder()" style="background:none;border:none;cursor:pointer;color:var(--danger);font-size:16px" title="حذف التعليق">✕</button>
        </div>
      </div>
      <div id="cd-reminder-form" style="display:none;background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:10px 14px;margin-bottom:8px">
        <div style="font-size:12px;font-weight:700;margin-bottom:8px;color:var(--text-muted)">✏️ تعليق جديد</div>
        <textarea id="cd-reminder-input" rows="2" placeholder="مثال: يسدد نهاية الأسبوع / اتصل به يوم الجمعة..." style="width:100%;border:1px solid var(--border);border-radius:6px;padding:8px;font-family:inherit;font-size:13px;resize:none"></textarea>
        <div style="display:flex;gap:6px;margin-top:8px">
          <button class="btn btn-primary btn-sm" onclick="saveCustomerReminder()">✅ حفظ التعليق</button>
          <button class="btn btn-ghost btn-sm" onclick="document.getElementById('cd-reminder-form').style.display='none'">إلغاء</button>
        </div>
      </div>
    </div>
    <div style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap">
      <button class="btn btn-primary btn-sm" onclick="showPayDebtModal()">💰 تسديد دين</button>
      <button class="btn btn-ghost btn-sm" style="color:var(--success);border-color:var(--success)" onclick="showAddCreditModal()">➕ إضافة رصيد</button>
      <button class="btn btn-ghost btn-sm" style="color:var(--danger);border-color:var(--danger)" onclick="showAddManualDebtModal()">➕ إضافة دين يدوي</button>
      <button class="btn btn-ghost btn-sm" style="color:var(--warning);border-color:var(--warning)" onclick="toggleReminderForm()">📌 تعليق</button>
      <button class="btn btn-ghost btn-sm" onclick="printCustomerStatement()">🖨️ كشف حساب</button>
    </div>
    <div class="card-title" style="margin-bottom:10px">فواتير العميل</div>
    <div class="table-wrap" style="max-height:300px;overflow-y:auto">
      <table>
        <thead><tr><th>النوع</th><th>الرقم</th><th>المبلغ</th><th>الدفع</th><th>ملاحظة</th><th>التاريخ</th><th></th></tr></thead>
        <tbody id="cust-invoices-tbody"></tbody>
      </table>
    </div>
  </div>
</div>

<!-- Quick Charge Modal -->
<div class="modal-overlay" id="modal-quick-charge">
  <div class="modal" style="max-width:360px">
    <div class="modal-header"><div class="modal-title">📱 رسوم شحن جوال</div><button class="btn btn-ghost btn-sm btn-icon" onclick="closeModal('modal-quick-charge')">✕</button></div>
    <div style="background:var(--info-light);border-radius:8px;padding:10px 14px;margin-bottom:16px;font-size:12px;color:var(--info)">
      💡 أدخل المبلغ الذي تأخذه من الزبون مقابل خدمة الشحن — وهو ربحك الصافي
    </div>
    <div class="form-group">
      <label style="font-size:15px;font-weight:700">رسوم خدمة الشحن ₪</label>
      <input type="number" id="qc-fee" min="0" step="0.01" placeholder="مثال: 3" style="font-size:22px;padding:12px;text-align:center;font-weight:700" onkeydown="if(event.key==='Enter')addChargeToCart()">
    </div>
    <div class="modal-footer">
      <button class="btn btn-ghost" onclick="closeModal('modal-quick-charge')">إلغاء</button>
      <button class="btn btn-primary" onclick="addChargeToCart()">✅ إضافة للفاتورة</button>
    </div>
  </div>
</div>

<!-- Weight Sale Modal -->
<div class="modal-overlay" id="modal-weight-sale">
  <div class="modal" style="max-width:400px">
    <div class="modal-header"><div class="modal-title">⚖️ بيع بالوزن — <span id="ws-product-name"></span></div><button class="btn btn-ghost btn-sm btn-icon" onclick="closeModal('modal-weight-sale')">✕</button></div>
    <div style="background:var(--info-light);border-radius:8px;padding:10px 14px;margin-bottom:16px;font-size:12px;color:var(--info)" id="ws-price-info"></div>
    <div class="form-group">
      <label style="font-size:15px;font-weight:700">المبلغ المطلوب ₪</label>
      <input type="number" id="ws-amount" min="0" step="0.01" placeholder="مثال: 5.00" style="font-size:26px;padding:12px;text-align:center;font-weight:700" oninput="calcWeightFromAmount()" onkeydown="if(event.key==='Enter')addWeightToCart()">
      <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">
        <button class="btn btn-ghost btn-sm" onclick="setAmount(1)">1 ₪</button>
        <button class="btn btn-ghost btn-sm" onclick="setAmount(2)">2 ₪</button>
        <button class="btn btn-ghost btn-sm" onclick="setAmount(5)">5 ₪</button>
        <button class="btn btn-ghost btn-sm" onclick="setAmount(10)">10 ₪</button>
      </div>
    </div>
    <div id="ws-total-preview" style="display:none;background:var(--success-light);border-radius:10px;padding:14px;text-align:center;margin-bottom:8px">
      <div style="font-size:12px;color:var(--text-muted);margin-bottom:4px">الوزن المطابق</div>
      <div id="ws-weight-result" style="font-size:28px;font-weight:900;color:var(--primary)"></div>
      <div id="ws-gram-result" style="font-size:13px;color:var(--text-muted);margin-top:2px"></div>
    </div>
    <input type="hidden" id="ws-product-id">
    <div class="modal-footer">
      <button class="btn btn-ghost" onclick="closeModal('modal-weight-sale')">إلغاء</button>
      <button class="btn btn-primary" onclick="addWeightToCart()">✅ إضافة للسلة</button>
    </div>
  </div>
</div>

<!-- Invoice Detail Modal -->
<div class="modal-overlay" id="modal-invoice-detail">
  <div class="modal">
    <div class="modal-header"><div class="modal-title" id="inv-detail-title"></div><button class="btn btn-ghost btn-sm btn-icon" onclick="closeModal('modal-invoice-detail')">✕</button></div>
    <div id="inv-detail-content"></div>
    <div class="modal-footer">
      <button class="btn btn-ghost" onclick="closeModal('modal-invoice-detail')">إغلاق</button>
      <button class="btn btn-danger btn-sm" onclick="deleteInvoice(currentInvId)">🗑️ حذف نهائي</button>
      <button class="btn btn-primary" onclick="printInvoiceModal()">🖨️ طباعة</button>
    </div>
  </div>
</div>

<!-- Pay Debt Modal -->
<div class="modal-overlay" id="modal-pay-debt">
  <div class="modal" style="max-width:400px">
    <div class="modal-header"><div class="modal-title">تسديد دين</div><button class="btn btn-ghost btn-sm btn-icon" onclick="closeModal('modal-pay-debt')">✕</button></div>
    <div class="form-group"><label>المبلغ المسدد ₪</label><input type="number" id="pay-debt-amount" min="0" step="0.01" placeholder="0.00"></div>
    <div class="form-group"><label>طريقة السداد</label><select id="pay-debt-method"><option value="cash">نقدي</option><option value="bank">بنكي</option></select></div>
    <div class="form-group"><label>ملاحظة</label><input type="text" id="pay-debt-note" placeholder="ملاحظة..."></div>
    <div class="modal-footer">
      <button class="btn btn-ghost" onclick="closeModal('modal-pay-debt')">إلغاء</button>
      <button class="btn btn-primary" onclick="submitPayDebt()">تأكيد السداد</button>
    </div>
  </div>
</div>

<!-- Add Credit Modal -->
<div class="modal-overlay" id="modal-add-credit">
  <div class="modal" style="max-width:400px">
    <div class="modal-header"><div class="modal-title">➕ إضافة رصيد (تحت الحساب)</div><button class="btn btn-ghost btn-sm btn-icon" onclick="closeModal('modal-add-credit')">✕</button></div>
    <div style="background:var(--success-light);border-radius:8px;padding:10px 14px;margin-bottom:16px;font-size:13px;color:var(--success)">
      💡 الرصيد يُخصم تلقائياً من الفواتير القادمة للعميل
    </div>
    <div class="form-group"><label>المبلغ ₪</label><input type="number" id="add-credit-amount" min="0" step="0.01" placeholder="0.00"></div>
    <div class="form-group"><label>ملاحظة</label><input type="text" id="add-credit-note" placeholder="مثال: دفعة مقدمة..."></div>
    <div class="modal-footer">
      <button class="btn btn-ghost" onclick="closeModal('modal-add-credit')">إلغاء</button>
      <button class="btn btn-primary" onclick="submitAddCredit()">✅ تأكيد إضافة الرصيد</button>
    </div>
  </div>
</div>

<!-- Edit Charge Modal -->
<div class="modal-overlay" id="modal-edit-charge">
  <div class="modal" style="max-width:400px">
    <div class="modal-header"><div class="modal-title">✏️ تعديل عملية الشحن</div><button class="btn btn-ghost btn-sm btn-icon" onclick="closeModal('modal-edit-charge')">✕</button></div>
    <input type="hidden" id="edit-charge-id">
    <div class="form-group"><label>اسم الزبون</label><input type="text" id="edit-charge-customer" placeholder="اسم الزبون"></div>
    <div class="form-group"><label>رسوم الخدمة ₪</label><input type="number" id="edit-charge-fee" min="0" step="0.01" placeholder="0.00"></div>
    <div class="modal-footer">
      <button class="btn btn-ghost" onclick="closeModal('modal-edit-charge')">إلغاء</button>
      <button class="btn btn-primary" onclick="submitEditCharge()">✅ حفظ التعديل</button>
    </div>
  </div>
</div>

<div id="toast"></div>

<!-- Bank Reconciliation Modal -->
<div class="modal-overlay" id="modal-bank-reconcile" style="z-index:1100">
  <div class="modal" style="max-width:820px;max-height:90vh;overflow-y:auto">
    <div class="modal-header">
      <div class="modal-title">🔍 مطابقة كشف البنك مع الحوالات الآجلة</div>
      <button class="btn btn-ghost btn-sm btn-icon" onclick="closeModal('modal-bank-reconcile')">✕</button>
    </div>

    <!-- خطوة 1: رفع الملف -->
    <div id="reconcile-step1">
      <div style="background:var(--info-light);border-radius:8px;padding:12px 16px;margin-bottom:16px;font-size:13px;color:var(--info)">
        📋 <b>ارفع كشف البنك</b> — يدعم PDF وExcel (.xlsx/.xls/.csv). النظام يستخرج الأسماء والمبالغ والتواريخ تلقائياً ويطابقها مع الحوالات الآجلة.
      </div>
      <div style="border:2px dashed var(--border);border-radius:12px;padding:32px;text-align:center;cursor:pointer;margin-bottom:16px" onclick="document.getElementById('bank-file-input').click()" id="bank-drop-zone">
        <div style="font-size:36px;margin-bottom:8px">📂</div>
        <div style="font-size:15px;font-weight:700;margin-bottom:4px">اضغط لرفع الملف</div>
        <div style="font-size:12px;color:var(--text-muted)">PDF • Excel (.xlsx/.xls) • CSV</div>
        <div id="bank-file-name" style="margin-top:10px;font-size:12px;color:var(--success);font-weight:700"></div>
      </div>
      <input type="file" id="bank-file-input" accept=".pdf,.xlsx,.xls,.csv" style="display:none" onchange="handleBankFile(this)">
      <div id="bank-parse-status" style="display:none;background:var(--surface);border-radius:8px;padding:10px 14px;margin-bottom:12px;font-size:13px"></div>
      <div style="display:flex;gap:8px">
        <button class="btn btn-primary" id="bank-analyze-btn" onclick="parseBankStatement()" disabled style="opacity:0.5">⚙️ تحليل الكشف</button>
        <button class="btn btn-ghost" onclick="closeModal('modal-bank-reconcile')">إلغاء</button>
      </div>
    </div>

    <!-- خطوة 2: نتائج المطابقة -->
    <div id="reconcile-step2" style="display:none">
      <div id="reconcile-summary" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-bottom:16px"></div>
      <div class="card-title" style="margin-bottom:10px">نتائج المطابقة</div>
      <div id="reconcile-results"></div>
      <div style="display:flex;gap:8px;margin-top:16px">
        <button class="btn btn-primary" onclick="confirmMatchedTransfers()">✅ تأكيد المطابقات المحددة</button>
        <button class="btn btn-ghost" onclick="document.getElementById('reconcile-step2').style.display='none';document.getElementById('reconcile-step1').style.display='block'">◀ رجوع</button>
      </div>
    </div>
  </div>
</div>

<!-- Credits Customers Modal -->
<div class="modal-overlay" id="modal-credits-customers">
  <div class="modal" style="max-width:520px">
    <div class="modal-header"><div class="modal-title">🟢 العملاء أصحاب الرصيد</div><button class="btn btn-ghost btn-sm btn-icon" onclick="closeModal('modal-credits-customers')">✕</button></div>
    <div style="font-size:12px;color:var(--text-muted);margin-bottom:12px">هؤلاء دفعوا أكثر مما عليهم — الرصيد يُخصم من فواتيرهم القادمة</div>
    <div class="table-wrap"><table>
      <thead><tr><th>العميل</th><th>الهاتف</th><th>الرصيد له عندك</th><th></th></tr></thead>
      <tbody id="credits-customers-tbody"></tbody>
    </table></div>
    <div class="modal-footer"><button class="btn btn-ghost" onclick="closeModal('modal-credits-customers')">إغلاق</button></div>
  </div>
</div>

<!-- Add Manual Debt Modal -->
<div class="modal-overlay" id="modal-add-manual-debt">
  <div class="modal" style="max-width:400px">
    <div class="modal-header"><div class="modal-title">➕ إضافة دين يدوي</div><button class="btn btn-ghost btn-sm btn-icon" onclick="closeModal('modal-add-manual-debt')">✕</button></div>
    <div style="background:var(--danger-light);border-radius:8px;padding:10px 14px;margin-bottom:16px;font-size:13px;color:var(--danger)">
      💡 استخدم هذا لإضافة دين نقدي مباشر (مثال: أخذ بضاعة بالكتاب)
    </div>
    <div class="form-group"><label>المبلغ ₪</label><input type="number" id="add-manual-debt-amount" min="0" step="0.01" placeholder="0.00"></div>
    <div class="form-group"><label>ملاحظة</label><input type="text" id="add-manual-debt-note" placeholder="مثال: أخذ علبة سجائر بالدين..."></div>
    <div class="modal-footer">
      <button class="btn btn-ghost" onclick="closeModal('modal-add-manual-debt')">إلغاء</button>
      <button class="btn btn-danger" onclick="submitAddManualDebt()">✅ تأكيد إضافة الدين</button>
    </div>
  </div>
</div>

<!-- Mobile Bottom Navigation -->
<nav id="mobile-bottom-nav">
  <button class="mob-nav-item active" id="mob-nav-dashboard" onclick="showPage('dashboard');setMobNav('dashboard')">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
    <span>الرئيسية</span>
  </button>
  <button class="mob-nav-item" id="mob-nav-pos" onclick="showPage('pos');setMobNav('pos')">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
    <span>البيع</span>
  </button>
  <button class="mob-nav-item" id="mob-nav-customers" onclick="showPage('customers');setMobNav('customers')">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
    <span>العملاء</span>
  </button>
  <button class="mob-nav-item" id="mob-nav-debts" onclick="showPage('debts');setMobNav('debts')">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>
    <span>الديون</span>
  </button>
  <button class="mob-nav-item" id="mob-nav-menu" onclick="openSidebar()">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
    <span>القائمة</span>
  </button>
</nav>

<script src="vendor.js"></script>
<script>
// ==================== DATA LAYER: Firestore (سجل لكل وثيقة) + أوفلاين + مزامنة ====================
(function () {
  'use strict';
  const REQUIRE_LOGIN = false;           // دخول مباشر للوحة التحكم مؤقتاً
  const STORE_ID = 'store1';
  const firebaseConfig = {
    apiKey: "AIzaSyBrT9PYM89d1UaBIRG8tf1g-q1wAqtDn2w",
    authDomain: "supermarket-c255b.firebaseapp.com",
    projectId: "supermarket-c255b",
    storageBucket: "supermarket-c255b.firebasestorage.app",
    messagingSenderId: "276812133542",
    appId: "1:276812133542:web:385d830ea6137058b07067"
  };
  const RECORD_KEYS = ['invoices','products','customers','adjLog','purchases','chargeServices','serviceSales','debtPayments','returns','expenses','electricityBills','internetBills','capitalMovements'];
  const SINGLE_KEYS = ['categories','settings'];
  const ALL_KEYS = RECORD_KEYS.concat(SINGLE_KEYS);
  const F = window.FB;

  const lsGet = (k) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* التخزين المحلي ممتلئ — Firestore يحتفظ بنسخته */ } };
  const safeId = (id) => String(id).replace(/[\/\s]/g, '_');
  let _idc = 0;
  const newLocalId = () => Date.now() + Math.random().toString(36).substr(2, 5) + (_idc++);
  const isRecord = (k) => RECORD_KEYS.indexOf(k) !== -1;
  const toast = (m, d) => { try { if (window.showToast) window.showToast(m, d); } catch (e) {} };

  // ---------- الكاش المتزامن (الواجهة تقرأ منه فوراً) ----------
  const _cache = {}, _sig = {}, _pend = {}, _loaded = {}, legacyLocal = {};
  function rebuildSig(k) {
    const m = new Map();
    (_cache[k] || []).forEach(x => { if (x && x.id != null) m.set(safeId(x.id), JSON.stringify(x)); });
    _sig[k] = m;
  }
  ALL_KEYS.forEach(k => {
    const v = lsGet(k);
    legacyLocal[k] = v;
    if (isRecord(k)) { _cache[k] = Array.isArray(v) ? v : []; rebuildSig(k); }
    else if (k === 'settings') _cache[k] = (v && typeof v === 'object' && !Array.isArray(v)) ? v : {};
    else _cache[k] = Array.isArray(v) ? v : [];
  });

  let _db = null, _auth = null, _started = false, _ready = false, _lastStatus = '';

  // ---------- مؤشر الحالة ----------
  function setConnStatus(st) {
    const dot = document.getElementById('conn-dot'), txt = document.getElementById('conn-text'), ind = document.getElementById('conn-indicator');
    if (!dot || !txt || !ind) return;
    const S = {
      online:            ['#22c55e', '☁️ متصل',               '#86efac', '#f0fdf4', 'متصل — كل البيانات متزامنة مع السحابة'],
      syncing:           ['#f59e0b', '🔄 يزامن...',           '#fcd34d', '#fffbeb', 'جاري رفع التغييرات للسحابة'],
      offline:           ['#ef4444', '📴 أوفلاين',            '#fca5a5', '#fef2f2', 'لا يوجد إنترنت — تكمل الشغل عادي، وتتزامن البيانات لما يرجع الاتصال'],
      'offline-pending': ['#ef4444', '📴 أوفلاين • بانتظار المزامنة', '#fca5a5', '#fef2f2', 'تغييرات محفوظة على الجهاز وستُرفع تلقائياً عند عودة الإنترنت'],
      connecting:        ['#94a3b8', 'جاري الاتصال...',       '', '', 'جاري الاتصال']
    }[st] || [];
    dot.style.background = S[0] || '#94a3b8';
    dot.style.boxShadow = S[2] ? '0 0 6px ' + S[0] : 'none';
    txt.textContent = S[1] || '';
    ind.style.borderColor = S[2] || 'var(--border)';
    ind.style.background = S[3] || 'var(--surface)';
    ind.title = S[4] || '';
  }
  function updateStatus() {
    const pend = Object.keys(_pend).some(k => _pend[k]);
    let st;
    if (!_ready) st = 'connecting';
    else if (!navigator.onLine) st = pend ? 'offline-pending' : 'offline';
    else st = pend ? 'syncing' : 'online';
    if (_ready && st !== _lastStatus) {
      const wasOff = _lastStatus.indexOf('offline') === 0, isOff = st.indexOf('offline') === 0;
      if (isOff && !wasOff && _lastStatus) toast('📴 انقطع الإنترنت — كمّل شغلك عادي والبيانات تتحفظ على الجهاز', 4000);
      if (wasOff && st === 'online') toast('✅ رجع الاتصال وتمت مزامنة كل التغييرات', 3500);
    }
    _lastStatus = st;
    setConnStatus(st);
  }
  window.addEventListener('online', updateStatus);
  window.addEventListener('offline', updateStatus);

  // ---------- تحديث الشاشة عند وصول تغيير من جهاز آخر ----------
  let _rt = null;
  function scheduleRefresh() {
    clearTimeout(_rt);
    _rt = setTimeout(() => { try { if (window.refreshActivePage) window.refreshActivePage(); } catch (e) { console.warn(e); } }, 400);
  }

  // ---------- الكتابة ----------
  function onWriteError(e) {
    console.warn('Firestore write failed:', e);
    if (e && e.code === 'permission-denied') toast('⚠️ رفض السيرفر الحفظ: تأكد من تسجيل الدخول وقواعد Firestore', 6000);
  }
  function commit(k, upserts, deletes) {
    const ops = [];
    upserts.forEach(u => ops.push({ t: 's', id: u[0], data: JSON.parse(u[1]) }));
    deletes.forEach(id => ops.push({ t: 'd', id }));
    for (let i = 0; i < ops.length; i += 400) {
      try {
        const batch = F.writeBatch(_db);
        ops.slice(i, i + 400).forEach(o => {
          const ref = F.doc(_db, 'stores', STORE_ID, k, o.id);
          if (o.t === 's') batch.set(ref, o.data); else batch.delete(ref);
        });
        batch.commit().catch(onWriteError);   // أوفلاين: تبقى معلّقة ومحفوظة ثم تُرفع تلقائياً
      } catch (e) { onWriteError(e); }
    }
  }
  function pushSingle(k, v) {
    try { F.setDoc(F.doc(_db, 'stores', STORE_ID, 'meta', k), { value: JSON.parse(JSON.stringify(v)) }).catch(onWriteError); }
    catch (e) { onWriteError(e); }
  }

  // ---------- واجهة DB (نفس الدوال القديمة) ----------
  window.DB = {
    get(k) { const v = _cache[k]; return Array.isArray(v) ? v.slice() : (v == null ? [] : v); },
    set(k, v) {
      if (!isRecord(k)) { _cache[k] = v; lsSet(k, v); if (_db && _started) pushSingle(k, v); return; }
      if (!Array.isArray(v)) v = [];
      const oldSig = _sig[k] || new Map(), newSig = new Map(), upserts = [], deletes = [];
      v.forEach(item => {
        if (item == null || typeof item !== 'object') return;
        if (item.id == null) item.id = newLocalId();
        const id = safeId(item.id), json = JSON.stringify(item);
        newSig.set(id, json);
        if (oldSig.get(id) !== json) upserts.push([id, json]);
      });
      oldSig.forEach((_, id) => { if (!newSig.has(id)) deletes.push(id); });
      _cache[k] = v; _sig[k] = newSig; lsSet(k, v);
      if (_db && _started && (upserts.length || deletes.length)) commit(k, upserts, deletes);
    },
    getSingle(k) { const v = _cache[k]; return (v && typeof v === 'object' && !Array.isArray(v)) ? Object.assign({}, v) : {}; },
    setSingle(k, v) { _cache[k] = v; lsSet(k, v); if (_db && _started) pushSingle(k, v); }
  };

  // ---------- القراءة والمزامنة ----------
  function markLoaded(k) { _loaded[k] = true; if (ALL_KEYS.every(x => _loaded[x])) finishLoad(); }
  function finishLoad() {
    if (_ready) return;
    _ready = true;
    const ov = document.getElementById('db-loading'); if (ov) ov.style.display = 'none';
    window._firebaseReady = true;
    updateStatus();
    if (window.initApp) window.initApp();
  }

  function applyRemote(k, type, data, docId) {
    const arr = _cache[k] || (_cache[k] = []);
    const i = arr.findIndex(x => x && x.id != null && safeId(x.id) === docId);
    if (type === 'removed') { if (i >= 0) arr.splice(i, 1); _sig[k].delete(docId); }
    else { if (i >= 0) arr[i] = data; else arr.push(data); _sig[k].set(docId, JSON.stringify(data)); }
  }

  function listenRecords(k) {
    let first = true;
    F.onSnapshot(F.collection(_db, 'stores', STORE_ID, k), { includeMetadataChanges: true }, snap => {
      _pend[k] = snap.metadata.hasPendingWrites;
      const seeded = !!lsGet('sm_seeded_' + k);
      if (first) {
        first = false;
        const remote = snap.docs.map(d => d.data());
        let base = remote;
        if (!seeded || (snap.empty && snap.metadata.fromCache)) {
          // أول تشغيل: ندمج بيانات هذا الجهاز المحلية القديمة مع ما في السحابة (بدون حذف أي شيء)
          const ids = new Set(snap.docs.map(d => d.id));
          const src = !seeded ? legacyLocal[k] : lsGet(k);
          const extra = (Array.isArray(src) ? src : []).filter(x => x && typeof x === 'object' && x.id != null && !ids.has(safeId(x.id)));
          base = remote.concat(extra);
        }
        _cache[k] = base; rebuildSig(k); lsSet(k, base);
        markLoaded(k);
        scheduleRefresh();
      } else {
        let changed = false;
        snap.docChanges().forEach(ch => {
          if (ch.doc.metadata.hasPendingWrites) return;       // صدى تعديل محلي
          applyRemote(k, ch.type, ch.doc.data(), ch.doc.id); changed = true;
          if (k === 'invoices' && ch.type === 'added' && window.onRemoteInvoice) { try { window.onRemoteInvoice(ch.doc.data()); } catch (e) {} }
        });
        if (changed) { lsSet(k, _cache[k]); scheduleRefresh(); }
      }
      // رفع بيانات هذا الجهاز القديمة مرة واحدة، بعد تأكيد السيرفر (وليس من الكاش)
      if (!seeded && snap.metadata.fromCache === false) {
        const ids = new Set(snap.docs.map(d => d.id)), ups = [];
        (Array.isArray(legacyLocal[k]) ? legacyLocal[k] : []).forEach(x => {
          if (!x || typeof x !== 'object') return;
          if (x.id == null) x.id = newLocalId();
          const id = safeId(x.id);
          if (!ids.has(id)) ups.push([id, JSON.stringify(x)]);
        });
        if (ups.length) commit(k, ups, []);
        lsSet('sm_seeded_' + k, '1');
      }
      updateStatus();
    }, err => { console.warn('listen error', k, err); if (err && err.code === 'permission-denied') toast('⚠️ لا توجد صلاحية قراءة — تأكد من تسجيل الدخول', 6000); markLoaded(k); });
  }

  function listenSingle(k) {
    F.onSnapshot(F.doc(_db, 'stores', STORE_ID, 'meta', k), { includeMetadataChanges: true }, snap => {
      _pend['meta:' + k] = snap.metadata.hasPendingWrites;
      const seeded = !!lsGet('sm_seeded_' + k);
      if (snap.exists()) {
        if (!snap.metadata.hasPendingWrites) {
          let v = snap.data().value;
          if (k !== 'settings' && !Array.isArray(v)) v = [];
          if (JSON.stringify(v) !== JSON.stringify(_cache[k])) { _cache[k] = v; lsSet(k, v); if (_loaded[k]) scheduleRefresh(); }
        }
        if (snap.metadata.fromCache === false) lsSet('sm_seeded_' + k, '1');
      } else if (snap.metadata.fromCache === false && !seeded) {
        const v = legacyLocal[k];
        if (v != null && (Array.isArray(v) ? v.length : Object.keys(v).length)) { _cache[k] = v; pushSingle(k, v); }
        lsSet('sm_seeded_' + k, '1');
      }
      markLoaded(k);
      updateStatus();
    }, err => { console.warn('listen error', k, err); markLoaded(k); });
  }

  function startSync() {
    if (_started) return;
    _started = true;
    const ov = document.getElementById('db-loading'); if (ov) ov.style.display = 'flex';
    RECORD_KEYS.forEach(listenRecords);
    SINGLE_KEYS.forEach(listenSingle);
    setTimeout(finishLoad, 7000);        // شبكة بطيئة: نكمل من الكاش المحلي
  }

  // ---------- تسجيل الدخول ----------
  function loginOverlay(show, msg) {
    const o = document.getElementById('login-overlay'); if (!o) return;
    o.style.display = show ? 'flex' : 'none';
    const e = document.getElementById('login-error'); if (e) e.textContent = msg || '';
    if (show) { const l = document.getElementById('db-loading'); if (l) l.style.display = 'none'; }
  }
  const AUTH_MSG = {
    'auth/invalid-credential': 'البريد أو كلمة المرور غير صحيحة',
    'auth/wrong-password': 'كلمة المرور غير صحيحة',
    'auth/user-not-found': 'هذا الحساب غير موجود',
    'auth/invalid-email': 'صيغة البريد غير صحيحة',
    'auth/too-many-requests': 'محاولات كثيرة — انتظر قليلاً ثم أعد المحاولة',
    'auth/network-request-failed': 'لا يوجد إنترنت — أول تسجيل دخول على الجهاز يحتاج اتصالاً',
    'auth/operation-not-allowed': 'فعّل Email/Password من Firebase Console ← Authentication ← Sign-in method'
  };
  window.FBLogin = async function () {
    const email = (document.getElementById('login-email').value || '').trim();
    const pass = document.getElementById('login-pass').value || '';
    const btn = document.getElementById('login-btn');
    if (!email || !pass) { loginOverlay(true, 'أدخل البريد وكلمة المرور'); return; }
    btn.disabled = true; btn.textContent = 'جاري الدخول...';
    try { await F.signInWithEmailAndPassword(_auth, email, pass); }
    catch (e) { loginOverlay(true, AUTH_MSG[e && e.code] || ('تعذر الدخول: ' + ((e && e.code) || e))); }
    btn.disabled = false; btn.textContent = 'دخول';
  };
  window.FBLogout = async function () {
    if (!confirm('تسجيل الخروج من هذا الجهاز؟')) return;
    try { if (_auth) await F.signOut(_auth); } catch (e) {}
    location.reload();
  };

  // ---------- التشغيل ----------
  if (!F) {                                           // vendor.js لم يُحمَّل: نعمل محلياً فقط
    console.warn('Firebase bundle missing — local-only mode');
    setTimeout(finishLoad, 0);
    return;
  }
  const app = F.initializeApp(firebaseConfig);
  try {
    _db = F.initializeFirestore(app, { localCache: F.persistentLocalCache({ tabManager: F.persistentMultipleTabManager() }) });
  } catch (e1) {
    try { _db = F.initializeFirestore(app, { localCache: F.persistentLocalCache({ tabManager: F.persistentSingleTabManager() }) }); }
    catch (e2) { console.warn('IndexedDB persistence unavailable, memory cache only', e2); _db = F.getFirestore(app); }
  }
  if (REQUIRE_LOGIN) {
    _auth = F.getAuth(app);
    const pw = document.getElementById('login-pass');
    if (pw) pw.addEventListener('keydown', ev => { if (ev.key === 'Enter') window.FBLogin(); });
    F.onAuthStateChanged(_auth, user => { if (user) { loginOverlay(false); startSync(); } else loginOverlay(true, ''); });
  } else {
    const nav = document.getElementById('logout-nav'); if (nav) nav.style.display = 'none';
    startSync();
  }
})();

</script>
<script>
// ==================== DATABASE ====================

// ==================== ELECTRICITY ====================
let elecMode = 'meter';
function showExpTab(tab) {
  const tabs = ['general','electricity','internet'];
  document.querySelectorAll('#page-expenses .page-tab').forEach((t,i)=>t.classList.toggle('active', tabs[i]===tab));
  document.getElementById('exp-tab-general').style.display      = tab==='general'?'block':'none';
  document.getElementById('exp-tab-electricity').style.display  = tab==='electricity'?'block':'none';
  document.getElementById('exp-tab-internet').style.display     = tab==='internet'?'block':'none';
  if (tab==='general') renderExpenses();
  if (tab==='electricity') renderElectricity();
  if (tab==='internet') renderInternet();
}
function setElecMode(mode) {
  elecMode = mode;
  document.getElementById('elec-mode-meter').style.display  = mode==='meter'?'':'none';
  document.getElementById('elec-mode-manual').style.display = mode==='manual'?'':'none';
  document.getElementById('elec-btn-meter').className  = mode==='meter'?'btn btn-primary btn-sm':'btn btn-ghost btn-sm';
  document.getElementById('elec-btn-manual').className = mode==='manual'?'btn btn-primary btn-sm':'btn btn-ghost btn-sm';
}
function calcElecBill() {
  const prev = parseFloat(document.getElementById('elec-prev').value||0);
  const curr = parseFloat(document.getElementById('elec-curr').value||0);
  const rate = parseFloat(document.getElementById('elec-rate').value||0);
  const preview = document.getElementById('elec-calc-preview');
  if (curr > prev && rate > 0) {
    const kwh = curr - prev;
    const cost = kwh * rate;
    preview.style.display = 'block';
    document.getElementById('elec-kwh-result').textContent  = kwh.toFixed(2)+' kWh';
    document.getElementById('elec-cost-result').textContent = fmt(cost)+' ₪';
    document.getElementById('elec-period-result').textContent = document.getElementById('elec-date').value || today();
  } else preview.style.display = 'none';
}
const weekNames = {1:'الأسبوع الأول',2:'الأسبوع الثاني',3:'الأسبوع الثالث',4:'الأسبوع الرابع',5:'الأسبوع الخامس'};
function saveElecBill() {
  const date   = document.getElementById('elec-date').value || today();
  const label  = document.getElementById('elec-label').value.trim();
  const week   = parseInt(document.getElementById('elec-week').value);
  let amount=0, kwh=0, prevReading=null, currReading=null, rate=null;
  if (elecMode==='meter') {
    const prev = parseFloat(document.getElementById('elec-prev').value||0);
    const curr = parseFloat(document.getElementById('elec-curr').value||0);
    rate = parseFloat(document.getElementById('elec-rate').value||0);
    if (!curr||curr<=prev) { showToast('⚠️ القراءة الحالية يجب أن تكون أكبر من آخر قراءة'); return; }
    if (!rate) { showToast('⚠️ أدخل سعر الكيلوواط'); return; }
    kwh = parseFloat((curr-prev).toFixed(4));
    amount = parseFloat((kwh*rate).toFixed(2));
    prevReading=prev; currReading=curr;
  } else {
    amount = parseFloat(document.getElementById('elec-manual-amount').value||0);
    kwh    = parseFloat(document.getElementById('elec-manual-kwh').value||0);
    if (!amount) { showToast('⚠️ أدخل المبلغ'); return; }
  }
  const bills = DB.get('electricityBills');
  const displayLabel = label || weekNames[week] || ('أسبوع '+week);
  bills.push({ id:genId(), date, label:displayLabel, week, amount, kwh, prevReading, currReading, rate, mode:elecMode });
  DB.set('electricityBills', bills);
  // أضف للمصاريف العامة
  const expenses = DB.get('expenses');
  expenses.push({ id:genId(), category:'فاتورة كهرباء', amount, date, note: displayLabel + (kwh?` — ${kwh.toFixed(2)} kWh`:'') });
  DB.set('expenses', expenses);
  ['elec-prev','elec-curr','elec-rate','elec-manual-amount','elec-manual-kwh','elec-label'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
  document.getElementById('elec-calc-preview').style.display='none';
  document.getElementById('elec-date').value=today();
  showToast(`✅ تم حفظ فاتورة الكهرباء: ${fmt(amount)} ₪`);
  renderElectricity(); renderExpenses();
}
function deleteElecBill(id) {
  if (!confirm('حذف هذه الفاتورة؟')) return;
  DB.set('electricityBills', DB.get('electricityBills').filter(b=>b.id!==id));
  showToast('✅ تم الحذف'); renderElectricity();
}
function renderElectricity() {
  const bills = DB.get('electricityBills');
  const thisMonth = today().substr(0,7);
  const filterMonth = document.getElementById('elec-filter-month')?.value||'';
  const months = [...new Set(bills.map(b=>b.date.substr(0,7)))].sort().reverse();
  const sel = document.getElementById('elec-filter-month');
  if (sel) { const cur=sel.value; sel.innerHTML='<option value="">كل الأشهر</option>'+months.map(m=>`<option value="${m}" ${m===cur?'selected':''}>${m}</option>`).join(''); }
  const monthBills = bills.filter(b=>b.date.startsWith(thisMonth));
  const monthTotal = monthBills.reduce((s,b)=>s+parseFloat(b.amount||0),0);
  const monthKwh   = monthBills.reduce((s,b)=>s+parseFloat(b.kwh||0),0);
  const lastBill   = bills.slice().sort((a,b)=>b.date.localeCompare(a.date))[0];
  document.getElementById('elec-month-total').textContent   = fmt(monthTotal)+' ₪';
  document.getElementById('elec-month-kwh').textContent     = monthKwh.toFixed(2)+' kWh';
  document.getElementById('elec-last-reading').textContent  = lastBill?.currReading!=null?lastBill.currReading+' kWh':'—';
  document.getElementById('elec-count').textContent         = bills.length;
  const hint = document.getElementById('elec-last-hint');
  if (hint&&lastBill?.currReading) hint.textContent=`آخر قراءة: ${lastBill.currReading} kWh (${lastBill.date})`;
  let filtered = filterMonth?bills.filter(b=>b.date.startsWith(filterMonth)):[...bills];
  filtered.sort((a,b)=>b.date.localeCompare(a.date));
  document.getElementById('elec-tbody').innerHTML = filtered.map(b=>`
    <tr>
      <td><b>${b.label||'—'}</b></td>
      <td><span class="badge badge-blue">${weekNames[b.week]||'—'}</span></td>
      <td>${b.date}</td>
      <td style="color:var(--text-muted)">${b.prevReading!=null?b.prevReading+' kWh':'—'}</td>
      <td style="font-weight:700">${b.currReading!=null?b.currReading+' kWh':'—'}</td>
      <td style="color:var(--info);font-weight:700">${b.kwh?b.kwh.toFixed(2)+' kWh':'—'}</td>
      <td style="color:var(--text-muted)">${b.rate?b.rate+' ₪/kWh':'—'}</td>
      <td style="font-weight:700;color:var(--danger)">${fmt(b.amount)} ₪</td>
      <td><button class="btn btn-danger btn-sm" onclick="deleteElecBill('${b.id}')">🗑️</button></td>
    </tr>`).join('')||'<tr><td colspan="9" class="empty-state" style="padding:20px">لا توجد فواتير كهرباء</td></tr>';
}
// ==================== INTERNET ====================
function saveInetBill() {
  const amount = parseFloat(document.getElementById('inet-amount').value||0);
  if (!amount) { showToast('⚠️ أدخل المبلغ'); return; }
  const month = document.getElementById('inet-month-input').value || today().substr(0,7);
  const label = document.getElementById('inet-label').value.trim();
  const note  = document.getElementById('inet-note').value.trim();
  const bills = DB.get('internetBills');
  const displayLabel = label || ('إنترنت '+month);
  bills.push({ id:genId(), month, label:displayLabel, amount, note });
  DB.set('internetBills', bills);
  // أضف للمصاريف العامة
  const expenses = DB.get('expenses');
  expenses.push({ id:genId(), category:'فاتورة إنترنت', amount, date:month+'-01', note:displayLabel });
  DB.set('expenses', expenses);
  document.getElementById('inet-amount').value='';
  document.getElementById('inet-label').value='';
  document.getElementById('inet-note').value='';
  showToast(`✅ تم حفظ فاتورة الإنترنت: ${fmt(amount)} ₪`);
  renderInternet(); renderExpenses();
}
function deleteInetBill(id) {
  if (!confirm('حذف هذه الفاتورة؟')) return;
  DB.set('internetBills', DB.get('internetBills').filter(b=>b.id!==id));
  showToast('✅ تم الحذف'); renderInternet();
}
function renderInternet() {
  const bills = DB.get('internetBills');
  const thisYear  = today().substr(0,4);
  const thisMonth = today().substr(0,7);
  const filterYear = document.getElementById('inet-filter-year')?.value||'';
  const years = [...new Set(bills.map(b=>b.month.substr(0,4)))].sort().reverse();
  const sel = document.getElementById('inet-filter-year');
  if (sel) { const cur=sel.value; sel.innerHTML='<option value="">كل السنوات</option>'+years.map(y=>`<option value="${y}" ${y===cur?'selected':''}>${y}</option>`).join(''); }
  // تهيئة input الشهر
  const mInput = document.getElementById('inet-month-input');
  if (mInput&&!mInput.value) mInput.value = thisMonth;
  const monthBills = bills.filter(b=>b.month.startsWith(thisMonth));
  const yearBills  = bills.filter(b=>b.month.startsWith(thisYear));
  const monthTotal = monthBills.reduce((s,b)=>s+parseFloat(b.amount||0),0);
  const yearTotal  = yearBills.reduce((s,b)=>s+parseFloat(b.amount||0),0);
  const avg = bills.length ? bills.reduce((s,b)=>s+parseFloat(b.amount||0),0)/bills.length : 0;
  document.getElementById('inet-month-total').textContent = fmt(monthTotal)+' ₪';
  document.getElementById('inet-year-total').textContent  = fmt(yearTotal)+' ₪';
  document.getElementById('inet-count').textContent = bills.length;
  document.getElementById('inet-avg').textContent   = fmt(avg)+' ₪';
  let filtered = filterYear?bills.filter(b=>b.month.startsWith(filterYear)):[...bills];
  filtered.sort((a,b)=>b.month.localeCompare(a.month));
  document.getElementById('inet-tbody').innerHTML = filtered.map(b=>`
    <tr>
      <td><b>${b.label}</b></td>
      <td><span class="badge badge-blue">${b.month}</span></td>
      <td style="font-weight:700;color:var(--danger)">${fmt(b.amount)} ₪</td>
      <td style="font-size:12px;color:var(--text-muted)">${b.note||'—'}</td>
      <td><button class="btn btn-danger btn-sm" onclick="deleteInetBill('${b.id}')">🗑️</button></td>
    </tr>`).join('')||'<tr><td colspan="5" class="empty-state" style="padding:20px">لا توجد فواتير إنترنت</td></tr>';
}

// ==================== EXPENSES ====================
function addExpense() {
  const category = document.getElementById('exp-category').value;
  const amount = parseFloat(document.getElementById('exp-amount').value||0);
  const date = document.getElementById('exp-date').value || today();
  const note = document.getElementById('exp-note').value.trim();
  if (!amount || amount<=0) { showToast('أدخل المبلغ'); return; }
  const expenses = DB.get('expenses');
  expenses.push({ id:genId(), category, amount, date, note });
  DB.set('expenses', expenses);
  document.getElementById('exp-amount').value = '';
  document.getElementById('exp-note').value = '';
  showToast('✅ تم تسجيل المصروف: ' + fmt(amount) + ' ₪');
  renderExpenses();
  renderDashboard();
}
function deleteExpense(id) {
  if (!confirm('حذف هذا المصروف؟')) return;
  DB.set('expenses', DB.get('expenses').filter(e=>e.id!==id));
  showToast('✅ تم الحذف');
  renderExpenses();
  renderDashboard();
}
function renderExpenses() {
  const expenses = DB.get('expenses');
  const thisMonth = today().substr(0,7);
  const thisYear = today().substr(0,4);
  const filterMonth = document.getElementById('exp-filter-month')?.value || '';
  const filterCat = document.getElementById('exp-filter-cat')?.value || '';

  // تحديث قائمة الأشهر في الفلتر
  const months = [...new Set(expenses.map(e=>e.date.substr(0,7)))].sort().reverse();
  const monthSel = document.getElementById('exp-filter-month');
  if (monthSel) {
    const cur = monthSel.value;
    monthSel.innerHTML = '<option value="">كل الأشهر</option>' + months.map(m=>`<option value="${m}" ${m===cur?'selected':''}>${m}</option>`).join('');
  }

  // إحصاء
  const monthExp = expenses.filter(e=>e.date.startsWith(thisMonth));
  const yearExp  = expenses.filter(e=>e.date.startsWith(thisYear));
  const monthTotal = monthExp.reduce((s,e)=>s+parseFloat(e.amount),0);
  const yearTotal  = yearExp.reduce((s,e)=>s+parseFloat(e.amount),0);
  const biggest = monthExp.sort((a,b)=>b.amount-a.amount)[0];

  document.getElementById('exp-month-total').textContent = fmt(monthTotal)+' ₪';
  document.getElementById('exp-year-total').textContent  = fmt(yearTotal)+' ₪';
  document.getElementById('exp-count').textContent = expenses.length;
  document.getElementById('exp-biggest').textContent = biggest ? biggest.category : '—';

  // الفلترة
  let filtered = [...expenses];
  if (filterMonth) filtered = filtered.filter(e=>e.date.startsWith(filterMonth));
  if (filterCat)   filtered = filtered.filter(e=>e.category===filterCat);
  filtered.sort((a,b)=>b.date.localeCompare(a.date));

  const catColors = {
    'أجار المحل':'badge-blue','أجار العمال':'badge-blue','أجار نقل بضائع':'badge-orange',
    'فاتورة كهرباء':'badge-yellow','فاتورة مياه':'badge-blue','فاتورة إنترنت':'badge-blue',
    'صيانة':'badge-orange','مشتريات متفرقة':'badge-gray','أخرى':'badge-gray'
  };

  document.getElementById('exp-list-count').textContent = filtered.length + ' إدخال';
  document.getElementById('exp-tbody').innerHTML = filtered.map(e=>`
    <tr>
      <td><span class="badge ${catColors[e.category]||'badge-gray'}">${e.category}</span></td>
      <td style="font-weight:700;color:var(--danger)">${fmt(e.amount)} ₪</td>
      <td style="font-size:12px;color:var(--text-muted)">${e.note||'—'}</td>
      <td>${e.date}</td>
      <td><button class="btn btn-danger btn-sm" onclick="deleteExpense('${e.id}')">🗑️</button></td>
    </tr>`).join('') || '<tr><td colspan="5" class="empty-state" style="padding:20px">لا توجد مصاريف مسجّلة</td></tr>';
}


// ==================== STATE ====================
let cart = [];
let currentPayType = 'cash';
let currentCustomerForDebt = null;
let editingProductId = null;
let currentInvId = null;
let activeScannerStream = null;
let activeZxing = null;
let scannerMode = null; // 'pos' or 'product'

// ==================== UTILITIES ====================
function genId() { return Date.now() + Math.random().toString(36).substr(2,5); }
function genInvoiceNumber() {
  const settings = DB.getSingle('settings');
  const year = new Date().getFullYear();
  const lastNum = parseInt(settings.lastInvoiceNum || 0);
  const newNum = lastNum + 1;
  settings.lastInvoiceNum = newNum;
  settings.lastInvoiceYear = year;
  DB.setSingle('settings', settings);
  return year + '-' + String(newNum).padStart(4, '0');
}
function fmt(n) { return parseFloat(n||0).toFixed(2); }
function today() { return new Date().toISOString().split('T')[0]; }
function showToast(msg, dur=2500) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), dur);
}
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  if (id === 'modal-add-product') stopScanner();
}
function showPage(id) {
  if (id!=='pos' && typeof scannerMode!=='undefined' && scannerMode==='pos') stopScanner();
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  const titles = {dashboard:'لوحة التحكم',pos:'نقطة البيع',invoices:'الفواتير',customers:'العملاء',products:'المنتجات',inventory:'المخزون',debts:'الديون والأرصدة',profits:'الأرباح والتقارير',settings:'الإعدادات',services:'شحن الجوالات',expenses:'المصاريف'};
  document.getElementById('pageTitle').textContent = titles[id]||id;
  document.querySelectorAll('.nav-item').forEach(n => { if(n.getAttribute('onclick')&&n.getAttribute('onclick').includes("'"+id+"'")) n.classList.add('active'); });
  if(id==='dashboard') renderDashboard();
  if(id==='invoices') renderInvoices();
  if(id==='customers') renderCustomers();
  if(id==='products') renderProducts();
  if(id==='inventory') renderInventory();
  if(id==='services') renderServices();
  if(id==='expenses') {
    const expDate = document.getElementById('exp-date');
    const elecDate = document.getElementById('elec-date');
    const inetMonth = document.getElementById('inet-month-input');
    if(expDate) expDate.value = today();
    if(elecDate) elecDate.value = today();
    if(inetMonth) inetMonth.value = today().substr(0,7);
    renderExpenses();
  }
  if(id==='debts') { renderDebts(); }
  if(id==='profits') renderProfits();
  if(id==='settings') { loadSettings(); renderNotifSettings(); }
  if(window.innerWidth<=768) closeSidebar();
}
function toggleSidebar() { document.getElementById('sidebar').classList.toggle('open'); document.getElementById('sidebar-overlay').classList.toggle('show'); }
function openSidebar() { document.getElementById('sidebar').classList.add('open'); document.getElementById('sidebar-overlay').classList.add('show'); }
function closeSidebar() { document.getElementById('sidebar').classList.remove('open'); document.getElementById('sidebar-overlay').classList.remove('show'); }
function setMobNav(page) {
  document.querySelectorAll('.mob-nav-item').forEach(b=>b.classList.remove('active'));
  const el = document.getElementById('mob-nav-'+page);
  if(el) el.classList.add('active');
}

// ==================== CATEGORIES ====================
const DEFAULT_CATEGORIES = ['مشروبات','معلبات','مواد غذائية','ألبان وأجبان','مخبوزات','حلويات وسناكس','منظفات ومستلزمات','خضار وفواكه','لحوم ودواجن','بهارات وتوابل','بطاقات إنترنت','إلكترونيات','أخرى'];

function getCategories() {
  const saved = DB.get('categories');
  if (!saved || !saved.length) {
    DB.set('categories', DEFAULT_CATEGORIES);
    return DEFAULT_CATEGORIES;
  }
  return saved;
}
function saveCategories(cats) { DB.set('categories', cats); }

function populateCategorySelect(selectedVal) {
  const cats = getCategories();
  const sel = document.getElementById('p-category-select');
  if (!sel) return;
  sel.innerHTML = '<option value="">-- اختر فئة --</option>' + cats.map(c => `<option value="${c}" ${c===selectedVal?'selected':''}>${c}</option>`).join('');
  document.getElementById('p-category').value = selectedVal || '';
}
function onCategorySelect() {
  const val = document.getElementById('p-category-select').value;
  document.getElementById('p-category').value = val;
}
function showNewCategoryInput() {
  document.getElementById('new-category-wrap').style.display = 'block';
  document.getElementById('p-category-new').focus();
}
function hideNewCategoryInput() {
  document.getElementById('new-category-wrap').style.display = 'none';
  document.getElementById('p-category-new').value = '';
}
function addNewCategory() {
  const name = document.getElementById('p-category-new').value.trim();
  if (!name) { showToast('أدخل اسم الفئة'); return; }
  const cats = getCategories();
  if (cats.includes(name)) { showToast('هذه الفئة موجودة مسبقاً'); return; }
  cats.push(name);
  saveCategories(cats);
  populateCategorySelect(name);
  hideNewCategoryInput();
  showToast('✅ تمت إضافة الفئة: ' + name);
}
// ==================== BARCODE SCANNER (سريع ودقيق) ====================
// 1) BarcodeDetector الأصلي (سريع جداً على أندرويد/كروم) ← 2) ZXing مع قص منطقة الإطار وأنواع محددة فقط
let scanRunning = false, scanTrack = null, scanToken = 0, scanStartTime = 0;
let scanLast = { code:'', n:0, t:0 }, scanLastAccepted = { code:'', t:0 }, scanCooldownUntil = 0;
const SCAN_FORMATS_NATIVE = ['ean_13','ean_8','upc_a','upc_e','code_128','code_39','itf'];

function isValidEAN(code) {
  if (!/^\d+$/.test(code) || ![8,12,13].includes(code.length)) return true; // ليس EAN/UPC: لا فحص
  const d = code.split('').map(Number);
  const chk = d.pop();
  let s = 0;
  d.reverse().forEach((x,i) => { s += x * (i % 2 === 0 ? 3 : 1); });
  return (10 - (s % 10)) % 10 === chk;
}
function normBarcode(s) { return String(s||'').trim().replace(/^0+/, ''); }
let scanAudioCtx = null;
function primeScanAudio() {            // يُستدعى من ضغطة المستخدم (شرط iOS)
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!scanAudioCtx && AC) scanAudioCtx = new AC();
    if (scanAudioCtx && scanAudioCtx.state === 'suspended') scanAudioCtx.resume();
  } catch(e) {}
}
function scanBeep() {
  try {
    if (scanAudioCtx) {
      const ac = scanAudioCtx, o = ac.createOscillator(), g = ac.createGain();
      o.connect(g); g.connect(ac.destination); o.frequency.value = 1200;
      g.gain.setValueAtTime(0.3, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.15);
      o.start(); o.stop(ac.currentTime + 0.15);
    }
  } catch(e){}
  try { if (navigator.vibrate) navigator.vibrate(80); } catch(e){}
}

function stopScanner() {
  scanRunning = false; scanToken++;
  if (scanTrack) { try { scanTrack.applyConstraints({ advanced:[{ torch:false }] }).catch(()=>{}); } catch(e){} scanTrack = null; }
  if (activeScannerStream) { activeScannerStream.getTracks().forEach(t => t.stop()); activeScannerStream = null; }
  activeZxing = null;
  document.querySelectorAll('.scan-controls').forEach(e => e.remove());
  ['pos-scanner-box','product-scanner-box'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });
  ['pos-scanner-status','product-scanner-status'].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.style.display = 'none'; el.textContent = ''; el.dataset.hint = ''; }
  });
  scannerMode = null;
}

// يرجع true إذا يجب إيقاف الماسح (وضع إضافة منتج). في وضع الكاشير تبقى الكاميرا شغّالة لمسح المنتج التالي.
function handleScanResult(rawCode, mode, statusEl) {
  const code = String(rawCode || '').trim();
  const now = Date.now();
  if (!code || now < scanCooldownUntil) return false;
  if (code === scanLastAccepted.code && now - scanLastAccepted.t < 3000) return false;
  if (!isValidEAN(code)) return false;                       // يرفض القراءات الخاطئة
  const isRetail = /^\d+$/.test(code) && [8,12,13].includes(code.length);
  if (!isRetail) {                                           // Code128/39: لازم قراءتين متتاليتين
    if (scanLast.code === code && now - scanLast.t < 1500) scanLast.n++; else scanLast = { code, n:1, t:now };
    scanLast.t = now;
    if (scanLast.n < 2) return false;
  }
  scanLastAccepted = { code, t: now };
  scanBeep();
  if (statusEl) statusEl.dataset.hint = '';
  if (mode === 'pos') {
    const p = DB.get('products').find(x => x.barcode && normBarcode(x.barcode) === normBarcode(code));
    if (p) {
      addToCart(p.id);
      showToast('✅ تم إضافة: ' + p.name);
      if (statusEl) statusEl.textContent = '✅ ' + p.name + ' — امسح المنتج التالي أو أغلق الكاميرا';
    } else {
      document.getElementById('pos-barcode').value = code; filterPosProducts();
      showToast('⚠️ باركود غير مسجّل: ' + code);
      if (statusEl) statusEl.textContent = '⚠️ باركود غير مسجّل: ' + code;
    }
    scanCooldownUntil = now + 1200;
    return false;
  }
  document.getElementById('p-barcode').value = code;
  showToast('✅ تم قراءة الباركود: ' + code);
  stopScanner();
  return true;
}

async function setupScannerControls(box, video) {
  const track = scanTrack;
  let caps = {};
  try { caps = track.getCapabilities ? track.getCapabilities() : {}; } catch(e){}
  const refocus = () => {
    const adv = {};
    if (caps.focusMode && caps.focusMode.includes('continuous')) adv.focusMode = 'continuous';
    if (caps.exposureMode && caps.exposureMode.includes('continuous')) adv.exposureMode = 'continuous';
    if (Object.keys(adv).length) return track.applyConstraints({ advanced:[adv] }).catch(()=>{});
  };
  try { await refocus(); } catch(e){}
  video.onclick = refocus;                                   // لمسة على الصورة = إعادة تركيز

  const ctr = document.createElement('div');
  ctr.className = 'scan-controls';
  const mk = (txt, title, fn) => { const b = document.createElement('button'); b.type='button'; b.textContent = txt; b.title = title; b.onclick = (e)=>{ e.stopPropagation(); fn(b); }; ctr.appendChild(b); return b; };
  mk('✕', 'إغلاق الكاميرا', () => stopScanner());
  if (caps.torch) {
    let on = false;
    mk('🔦', 'الفلاش', (b) => { on = !on; track.applyConstraints({ advanced:[{ torch:on }] }).catch(()=>{}); b.classList.toggle('on', on); });
  }
  if (caps.zoom && caps.zoom.max > caps.zoom.min) {
    const steps = [1,2,3].filter(z => z >= caps.zoom.min && z <= caps.zoom.max);
    if (steps.length > 1) {
      let i = 0;
      mk('🔍 1x', 'زوم', (b) => { i = (i + 1) % steps.length; track.applyConstraints({ advanced:[{ zoom:steps[i] }] }).catch(()=>{}); b.textContent = '🔍 ' + steps[i] + 'x'; });
    }
  }
  box.appendChild(ctr);
}

function decodeWithZXing(video, canvas, ctx, zx) {
  const vw = video.videoWidth, vh = video.videoHeight;
  const bw = video.clientWidth || vw, bh = video.clientHeight || vh;
  const scale = Math.max(bw / vw, bh / vh);                  // object-fit: cover
  const visW = bw / scale, visH = bh / scale;
  const cw = visW * 0.8, ch = visH * 0.55;                   // = الإطار الظاهر للمستخدم
  const cx = (vw - cw) / 2, cy = (vh - ch) / 2;
  const outW = Math.min(/iP(hone|ad|od)/.test(navigator.userAgent) ? 1024 : 1280, Math.round(cw)), k = outW / cw, outH = Math.max(1, Math.round(ch * k));
  canvas.width = outW; canvas.height = outH;
  ctx.drawImage(video, cx, cy, cw, ch, 0, 0, outW, outH);
  try {
    const bmp = new ZXing.BinaryBitmap(new ZXing.HybridBinarizer(new ZXing.HTMLCanvasElementLuminanceSource(canvas)));
    return zx.decode(bmp).getText();
  } catch(e) { return null; }
}

async function openBarcodeScanner(mode) {
  primeScanAudio();
  stopScanner();
  scannerMode = mode;
  const token = scanToken;
  const box = document.getElementById(mode === 'pos' ? 'pos-scanner-box' : 'product-scanner-box');
  const video = document.getElementById(mode === 'pos' ? 'pos-scanner-video' : 'product-scanner-video');
  const statusEl = document.getElementById(mode === 'pos' ? 'pos-scanner-status' : 'product-scanner-status');
  box.style.display = 'block';
  statusEl.style.display = 'block';
  statusEl.textContent = 'جاري تشغيل الكاميرا...';
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    statusEl.textContent = '❌ الكاميرا غير مدعومة — افتح الصفحة عبر رابط https';
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 }, frameRate: { ideal: 30 } }
    });
    if (token !== scanToken) { stream.getTracks().forEach(t => t.stop()); return; }   // أُغلق أثناء الانتظار
    activeScannerStream = stream;
    scanTrack = stream.getVideoTracks()[0];
    video.srcObject = stream;
    await video.play();
    await setupScannerControls(box, video);

    let detector = null, zx = null;
    if ('BarcodeDetector' in window) {
      try {
        const sup = await BarcodeDetector.getSupportedFormats();
        const fmts = SCAN_FORMATS_NATIVE.filter(f => sup.includes(f));
        if (fmts.length) detector = new BarcodeDetector({ formats: fmts });
      } catch(e) { detector = null; }
    }
    if (!detector) {
      if (typeof ZXing === 'undefined') { statusEl.textContent = '❌ مكتبة الباركود لم تُحمَّل'; return; }
      const F = ZXing.BarcodeFormat, hints = new Map();
      hints.set(ZXing.DecodeHintType.POSSIBLE_FORMATS, [F.EAN_13, F.EAN_8, F.UPC_A, F.UPC_E, F.CODE_128, F.CODE_39, F.ITF]);
      hints.set(ZXing.DecodeHintType.TRY_HARDER, true);
      zx = new ZXing.MultiFormatReader(); zx.setHints(hints);
    }

    scanRunning = true; scanStartTime = Date.now();
    statusEl.textContent = '🔍 ضع الباركود داخل الإطار (10–15 سم عن الكاميرا)';
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const tick = async () => {
      if (!scanRunning || token !== scanToken) return;
      const t0 = performance.now();
      try {
        if (video.readyState >= 2 && video.videoWidth) {
          let code = null;
          if (detector) { const r = await detector.detect(video); if (r && r.length) code = r[0].rawValue; }
          else code = decodeWithZXing(video, canvas, ctx, zx);
          if (code && handleScanResult(code, mode, statusEl)) return;
        }
      } catch(e) {}
      if (statusEl.dataset.hint !== '1' && Date.now() - Math.max(scanStartTime, scanLastAccepted.t) > 8000) {
        statusEl.textContent = '💡 لم يُقرأ بعد: حسّن الإضاءة، جرّب الفلاش 🔦 أو الزوم 🔍، وابعد/قرّب قليلاً حتى تتضح الخطوط';
        statusEl.dataset.hint = '1';
      }
      setTimeout(tick, Math.max(30, 90 - (performance.now() - t0)));
    };
    tick();
  } catch(e) {
    const msg = e && e.name === 'NotAllowedError' ? 'اسمح للمتصفح باستخدام الكاميرا من إعدادات الموقع'
      : e && e.name === 'NotFoundError' ? 'لا توجد كاميرا في الجهاز'
      : e && e.name === 'NotReadableError' ? 'الكاميرا مستخدمة من تطبيق آخر'
      : (e && e.message) || '';
    statusEl.textContent = '❌ تعذر تشغيل الكاميرا: ' + msg;
  }
}

// ==================== CUSTOMERS ====================
function openAddCustomerModal() {
  document.getElementById('customer-modal-title').textContent = 'إضافة عميل جديد';
  document.getElementById('save-customer-btn').textContent = 'حفظ العميل';
  document.getElementById('c-editing-id').value = '';
  ['c-name','c-phone','c-address','c-notes'].forEach(x => document.getElementById(x).value='');
  document.getElementById('c-credit').value = 0;
  document.getElementById('c-prev-debt').value = 0;
  openModal('modal-add-customer');
}
function saveCustomer() {
  const name = document.getElementById('c-name').value.trim();
  if (!name) { showToast('أدخل اسم العميل'); return; }
  const customers = DB.get('customers');
  const editingId = document.getElementById('c-editing-id').value;
  const credit = parseFloat(document.getElementById('c-credit').value||0);
  const prevDebt = parseFloat(document.getElementById('c-prev-debt').value||0);
  const debtLimit = parseFloat(document.getElementById('c-debt-limit').value||0);
  if (editingId) {
    const idx = customers.findIndex(c=>c.id===editingId);
    if (idx===-1) return;
    customers[idx].name = name;
    customers[idx].phone = document.getElementById('c-phone').value.trim();
    customers[idx].address = document.getElementById('c-address').value.trim();
    customers[idx].notes = document.getElementById('c-notes').value.trim();
    customers[idx].credit = credit;
    customers[idx].debtLimit = debtLimit;
    const oldPrevDebt = parseFloat(customers[idx].prevDebt||0);
    const debtFromInvoices = parseFloat(customers[idx].debt||0) - oldPrevDebt;
    customers[idx].prevDebt = prevDebt;
    customers[idx].debt = Math.max(0, debtFromInvoices) + prevDebt;
    DB.set('customers', customers);
    showToast('✅ تم تحديث بيانات العميل');
  } else {
    const id = genId();
    customers.push({ id, name, phone: document.getElementById('c-phone').value.trim(), address: document.getElementById('c-address').value.trim(), notes: document.getElementById('c-notes').value.trim(), debt: prevDebt, prevDebt, credit, debtLimit, createdAt: today() });
    DB.set('customers', customers);
    showToast('✅ تم حفظ العميل');
  }
  ['c-name','c-phone','c-address','c-notes'].forEach(x => document.getElementById(x).value='');
  document.getElementById('c-credit').value = 0;
  document.getElementById('c-prev-debt').value = 0;
  document.getElementById('c-debt-limit').value = 0;
  document.getElementById('c-editing-id').value = '';
  document.getElementById('customer-modal-title').textContent = 'إضافة عميل جديد';
  document.getElementById('save-customer-btn').textContent = 'حفظ العميل';
  closeModal('modal-add-customer');
  renderCustomers(); renderDebts(); renderDashboard();
}
function editCustomer(id) {
  const customers = DB.get('customers');
  const c = customers.find(x=>x.id===id);
  if (!c) return;
  document.getElementById('customer-modal-title').textContent = 'تعديل بيانات العميل';
  document.getElementById('save-customer-btn').textContent = 'حفظ التعديلات';
  document.getElementById('c-editing-id').value = id;
  document.getElementById('c-name').value = c.name;
  document.getElementById('c-phone').value = c.phone||'';
  document.getElementById('c-address').value = c.address||'';
  document.getElementById('c-notes').value = c.notes||'';
  document.getElementById('c-credit').value = fmt(c.credit||0);
  document.getElementById('c-prev-debt').value = fmt(c.prevDebt||0);
  document.getElementById('c-debt-limit').value = fmt(c.debtLimit||0);
  openModal('modal-add-customer');
}
function deleteCustomer(id) {
  if (!confirm('⚠️ حذف هذا العميل نهائياً؟ لن تُحذف فواتيره من السجل.')) return;
  const customers = DB.get('customers');
  DB.set('customers', customers.filter(c=>c.id!==id));
  showToast('✅ تم حذف العميل');
  renderCustomers(); renderDebts(); renderDashboard();
}
let custFilter = 'all';
function setCustFilter(f) {
  custFilter = f;
  ['all','debt','credit','limit','reminder'].forEach(x => {
    const b = document.getElementById('cf-'+x);
    if (b) b.classList.toggle('active', x===f);
  });
  renderCustomers();
}
function renderCustomers() {
  const q = (document.getElementById('cust-search')||{value:''}).value.toLowerCase();
  let customers = DB.get('customers').filter(c => !q || c.name.toLowerCase().includes(q) || (c.phone||'').includes(q));
  if (custFilter==='debt') customers = customers.filter(c=>parseFloat(c.debt||0)>parseFloat(c.credit||0));
  else if (custFilter==='credit') customers = customers.filter(c=>parseFloat(c.credit||0)>parseFloat(c.debt||0));
  else if (custFilter==='limit') customers = customers.filter(c=>parseFloat(c.debtLimit||0)>0&&parseFloat(c.debt||0)>=parseFloat(c.debtLimit||0));
  else if (custFilter==='reminder') customers = customers.filter(c=>c.reminder&&c.reminder.text);
  const grid = document.getElementById('customers-grid');
  if (!grid) return;
  if (!customers.length) { grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><p>لا يوجد عملاء</p></div>'; return; }
  grid.innerHTML = customers.map(c => {
    const initials = c.name.split(' ').map(w=>w[0]).join('').substring(0,2).toUpperCase();
    const debt = parseFloat(c.debt||0);
    const credit = parseFloat(c.credit||0);
    const netBalance = credit - debt;
    return `<div class="card" style="padding:16px">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;cursor:pointer" onclick="showCustomerDetail('${c.id}')">
        <div class="customer-avatar">${initials}</div>
        <div style="flex:1">
          <div style="font-weight:700;font-size:15px">${c.name} ${c.reminder?'<span title="'+c.reminder.text+'" style="font-size:13px">📌</span>':''}</div>
          <div style="font-size:12px;color:var(--text-muted)">${c.phone||'—'}</div>
          ${c.reminder?`<div style="font-size:11px;color:var(--warning);margin-top:2px">📌 ${c.reminder.text.substring(0,40)}${c.reminder.text.length>40?'...':''}</div>`:''}
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px" onclick="showCustomerDetail('${c.id}')" style="cursor:pointer">
        <span style="color:var(--text-muted)">الرصيد الصافي:</span>
        <span style="font-weight:700;color:${netBalance<0?'var(--danger)':netBalance>0?'var(--success)':'var(--text-muted)'}">
          ${netBalance<0?'دين '+fmt(Math.abs(netBalance)):netBalance>0?'رصيد '+fmt(netBalance):'صفر'} ₪
        </span>
      </div>
      <div style="display:flex;gap:6px;border-top:1px solid var(--border);padding-top:10px">
        <button class="btn btn-ghost btn-sm" style="flex:1" onclick="showCustomerDetail('${c.id}')">📋 التفاصيل</button>
        <button class="btn btn-ghost btn-sm" onclick="editCustomer('${c.id}')" title="تعديل">✏️</button>
        <button class="btn btn-danger btn-sm" onclick="deleteCustomer('${c.id}')" title="حذف">🗑️</button>
      </div>
    </div>`;
  }).join('');
}
function filterCustomerDropdown() { showCustomerDropdown(); document.getElementById('pos-customer').value = ''; }
function showCustomerDropdown() {
  const q = document.getElementById('pos-customer-search').value.toLowerCase().trim();
  const customers = DB.get('customers');
  const filtered = q ? customers.filter(c => c.name.toLowerCase().includes(q) || (c.phone||'').includes(q)) : customers;
  const dd = document.getElementById('customer-dropdown');
  let html = '';
  if (!q) html += `<div style="padding:10px 12px;cursor:pointer;color:var(--text-muted);font-size:13px;border-bottom:1px solid var(--border)" onclick="selectCustomer('','زبون زائر')">👤 زبون زائر</div>`;
  html += filtered.slice(0,10).map(c => {
    const debt = parseFloat(c.debt||0);
    const credit = parseFloat(c.credit||0);
    const net = credit - debt;
    return `<div style="display:flex;align-items:center;gap:10px;padding:10px 12px;cursor:pointer;border-bottom:1px solid var(--border)"
      onclick="selectCustomer('${c.id}','${c.name.replace(/'/g,"\\'")}','${c.phone||''}')"
      onmouseover="this.style.background='#f9fbf9'" onmouseout="this.style.background=''">
      <div style="flex:1">
        <div style="font-weight:700;font-size:13px">${c.name}</div>
        <div style="font-size:11px;color:var(--text-muted)">${c.phone||'—'}</div>
      </div>
      ${net<0?`<span class="badge badge-red">${fmt(Math.abs(net))} ₪ دين</span>`:net>0?`<span class="badge badge-green">${fmt(net)} ₪ رصيد</span>`:''}
    </div>`;
  }).join('');
  if (!html) html = '<div style="padding:12px;text-align:center;color:var(--text-muted);font-size:13px">لا يوجد عملاء مطابقون</div>';
  dd.innerHTML = html;
  dd.style.display = 'block';
}
function hideCustomerDropdown() { document.getElementById('customer-dropdown').style.display = 'none'; }
function selectCustomer(id, name, phone) {
  document.getElementById('pos-customer').value = id;
  document.getElementById('pos-customer-search').value = id ? name : '';
  hideCustomerDropdown();
  // Show balance info if customer has credit
  const balInfo = document.getElementById('customer-balance-info');
  if (id) {
    const customers = DB.get('customers');
    const c = customers.find(x=>x.id===id);
    if (c) {
      const net = parseFloat(c.credit||0) - parseFloat(c.debt||0);
      balInfo.style.display = 'block';
      if (net > 0) {
        balInfo.style.background = 'var(--success-light)';
        balInfo.style.color = 'var(--success)';
        balInfo.innerHTML = `🟢 رصيد للعميل: <b>${fmt(net)} ₪</b> — سيُخصم تلقائياً`;
      } else if (net < 0) {
        balInfo.style.background = 'var(--danger-light)';
        balInfo.style.color = 'var(--danger)';
        balInfo.innerHTML = `🔴 دين على العميل: <b>${fmt(Math.abs(net))} ₪</b>`;
      } else { balInfo.style.display = 'none'; }
    } else { balInfo.style.display = 'none'; }
  } else { balInfo.style.display = 'none'; }
  if (currentPayType==='debt' && !id) showToast('⚠️ اختر عميلاً للدين');
}
function toggleReminderForm() {
  const form = document.getElementById('cd-reminder-form');
  form.style.display = form.style.display==='none' ? 'block' : 'none';
  if (form.style.display==='block') document.getElementById('cd-reminder-input').focus();
}
function saveCustomerReminder() {
  if (!currentCustomerForDebt) return;
  const text = document.getElementById('cd-reminder-input').value.trim();
  if (!text) { showToast('اكتب تعليقاً'); return; }
  const customers = DB.get('customers');
  const idx = customers.findIndex(c=>c.id===currentCustomerForDebt.id);
  if (idx===-1) return;
  customers[idx].reminder = { text, date: today() };
  DB.set('customers', customers);
  currentCustomerForDebt = customers[idx];
  document.getElementById('cd-reminder-form').style.display = 'none';
  document.getElementById('cd-reminder-display').style.display = 'block';
  document.getElementById('cd-reminder-text').textContent = text;
  document.getElementById('cd-reminder-date').textContent = 'تاريخ التعليق: ' + today();
  showToast('✅ تم حفظ التعليق');
  renderCustomers();
}
function deleteCustomerReminder() {
  if (!currentCustomerForDebt) return;
  if (!confirm('حذف هذا التعليق؟')) return;
  const customers = DB.get('customers');
  const idx = customers.findIndex(c=>c.id===currentCustomerForDebt.id);
  if (idx===-1) return;
  delete customers[idx].reminder;
  DB.set('customers', customers);
  currentCustomerForDebt = customers[idx];
  document.getElementById('cd-reminder-display').style.display = 'none';
  showToast('✅ تم حذف التعليق');
  renderCustomers();
}
function showCustomerDetail(id) {
  const customers = DB.get('customers');
  const c = customers.find(x=>x.id===id);
  if (!c) return;
  currentCustomerForDebt = c;
  const initials = c.name.split(' ').map(w=>w[0]).join('').substring(0,2).toUpperCase();
  document.getElementById('cust-detail-avatar').textContent = initials;
  document.getElementById('cust-detail-name').textContent = c.name;
  document.getElementById('cust-detail-phone').textContent = c.phone||'لا يوجد رقم';
  const invoices = DB.get('invoices').filter(i=>i.customerId===id);
  const totalBuy = invoices.reduce((s,i)=>s+parseFloat(i.total||0),0);
  document.getElementById('cd-total').textContent = fmt(totalBuy)+' ₪';
  // رصيد صافي = رصيد - دين (موجب = فلوس عندي، سالب = دين عليه)
  const debt = parseFloat(c.debt||0);
  const credit = parseFloat(c.credit||0);
  const netBalance = credit - debt;
  const balCard = document.getElementById('cd-balance-card');
  const balEl = document.getElementById('cd-balance');
  const balLabel = document.getElementById('cd-balance-label');
  const balSub = document.getElementById('cd-balance-sub');
  balEl.textContent = fmt(Math.abs(netBalance)) + ' ₪';
  if (netBalance > 0) {
    balCard.className = 'stat-card green';
    balEl.style.color = 'var(--success)';
    balLabel.textContent = '🟢 رصيد له عندي';
    balSub.textContent = 'فلوس عندك';
  } else if (netBalance < 0) {
    balCard.className = 'stat-card red';
    balEl.style.color = 'var(--danger)';
    balLabel.textContent = '🔴 دين عليه';
    balSub.textContent = 'مدين بهاد المبلغ';
  } else {
    balCard.className = 'stat-card';
    balEl.style.color = 'var(--text-muted)';
    balLabel.textContent = 'الرصيد الصافي';
    balSub.textContent = 'لا دين ولا رصيد';
  }
  document.getElementById('cd-count').textContent = invoices.length;

  // حد الدين
  const limitCard = document.getElementById('cd-limit-card');
  const limitEl = document.getElementById('cd-limit');
  const limitSub = document.getElementById('cd-limit-sub');
  const debtLimit = parseFloat(c.debtLimit||0);
  if (debtLimit > 0) {
    limitCard.style.display = '';
    limitEl.textContent = fmt(debtLimit)+' ₪';
    const currentDebt = parseFloat(c.debt||0);
    const used = Math.min(currentDebt, debtLimit);
    const pct = (used/debtLimit*100).toFixed(0);
    if (currentDebt >= debtLimit) {
      limitCard.className = 'stat-card red';
      limitSub.innerHTML = `<span style="color:var(--danger)">⚠️ تجاوز الحد! (${pct}%)</span>`;
    } else {
      limitCard.className = 'stat-card orange';
      limitSub.textContent = `مُستخدَم: ${pct}%`;
    }
  } else {
    limitCard.style.display = 'none';
  }

  // التعليق
  const reminder = c.reminder;
  const reminderDisplay = document.getElementById('cd-reminder-display');
  const reminderForm = document.getElementById('cd-reminder-form');
  reminderForm.style.display = 'none';
  document.getElementById('cd-reminder-input').value = '';
  if (reminder && reminder.text) {
    reminderDisplay.style.display = 'block';
    document.getElementById('cd-reminder-text').textContent = reminder.text;
    document.getElementById('cd-reminder-date').textContent = 'تاريخ التعليق: ' + reminder.date;
  } else {
    reminderDisplay.style.display = 'none';
  }

  // دمج الفواتير + الدفعات + الديون اليدوية في timeline
  const payments = DB.get('debtPayments').filter(p=>p.customerId===id);
  const payBadge = {cash:'<span class="badge badge-green">نقدي</span>',bank:'<span class="badge badge-blue">بنكي</span>',debt:'<span class="badge badge-red">دين</span>'};
  const allEntries = [
    ...invoices.map(inv=>({ _type:'invoice', id:inv.id, date:inv.date, amount:inv.total, payType:inv.payType, note:inv.note, items:inv.items })),
    ...payments.map(p=>({ _type: p.type, id:p.id, date:p.date, amount:p.amount, payType:p.method, note:p.note, overpay:p.overpay }))
  ].sort((a,b)=> b.date.localeCompare(a.date));

  document.getElementById('cust-invoices-tbody').innerHTML = allEntries.map(e=>{
    if (e._type==='invoice') {
      return `<tr>
        <td><span style="font-size:10px;background:#e8f4f0;color:#1a5f3c;padding:2px 6px;border-radius:4px">فاتورة</span></td>
        <td style="font-weight:700">#${e.id}</td>
        <td style="color:var(--danger);font-weight:700">${fmt(e.amount)} ₪</td>
        <td>${payBadge[e.payType]||e.payType}</td>
        <td style="font-size:11px;color:var(--text-muted)">${e.note||'—'}</td>
        <td>${e.date}</td>
        <td><button class="btn btn-ghost btn-sm" onclick="viewInvoiceDetail('${e.id}')">عرض</button></td>
      </tr>`;
    } else if (e._type==='payment') {
      return `<tr style="background:#f0fdf4">
        <td><span style="font-size:10px;background:#dcfce7;color:#166534;padding:2px 6px;border-radius:4px">دفعة</span></td>
        <td style="color:var(--text-muted);font-size:11px">—</td>
        <td style="color:var(--success);font-weight:700">+ ${fmt(e.amount)} ₪${e.overpay>0?`<br><small style="color:var(--info)">زيادة: ${fmt(e.overpay)} ₪ → رصيد</small>`:''}</td>
        <td>${payBadge[e.payType]||e.payType}</td>
        <td style="font-size:11px;color:var(--text-muted)">${e.note||'—'}</td>
        <td>${e.date}</td>
        <td>—</td>
      </tr>`;
    } else if (e._type==='credit_deposit') {
      return `<tr style="background:#f0fdf4">
        <td><span style="font-size:10px;background:#dcfce7;color:#166534;padding:2px 6px;border-radius:4px">إيداع رصيد</span></td>
        <td style="color:var(--text-muted);font-size:11px">—</td>
        <td style="color:var(--success);font-weight:700;font-size:15px">+ ${fmt(e.amount)} ₪</td>
        <td><span class="badge badge-green">نقدي</span></td>
        <td style="font-size:11px;color:var(--text-muted)">${e.note||'—'}</td>
        <td>${e.date}</td>
        <td>—</td>
      </tr>`;
    } else {
      return `<tr style="background:#fff7ed">
        <td><span style="font-size:10px;background:#fed7aa;color:#9a3412;padding:2px 6px;border-radius:4px">دين يدوي</span></td>
        <td style="color:var(--text-muted);font-size:11px">—</td>
        <td style="color:var(--danger);font-weight:700">${fmt(e.amount)} ₪</td>
        <td><span class="badge badge-red">دين</span></td>
        <td style="font-size:11px;color:var(--text-muted)">${e.note||'—'}</td>
        <td>${e.date}</td>
        <td>—</td>
      </tr>`;
    }
  }).join('') || '<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:20px">لا توجد سجلات</td></tr>';
  openModal('modal-customer-detail');
}
function showPayDebtModal() {
  if (!currentCustomerForDebt) return;
  document.getElementById('pay-debt-amount').value = fmt(currentCustomerForDebt.debt||0);
  openModal('modal-pay-debt');
}
function submitPayDebt() {
  if (!currentCustomerForDebt) return;
  const amount = parseFloat(document.getElementById('pay-debt-amount').value||0);
  if (amount<=0) { showToast('أدخل مبلغاً صحيحاً'); return; }
  const method = document.getElementById('pay-debt-method').value;
  const note = document.getElementById('pay-debt-note').value.trim();
  const customers = DB.get('customers');
  const idx = customers.findIndex(c=>c.id===currentCustomerForDebt.id);
  if (idx===-1) return;
  const currentDebt = parseFloat(customers[idx].debt||0);
  const currentCredit = parseFloat(customers[idx].credit||0);
  // الرصيد الصافي الجديد بعد الدفعة
  // netBalance قبل = credit - debt
  // netBalance بعد = (credit - debt) + amount
  const newNet = (currentCredit - currentDebt) + amount;
  if (newNet >= 0) {
    customers[idx].debt = 0;
    customers[idx].credit = newNet;
  } else {
    customers[idx].debt = Math.abs(newNet);
    customers[idx].credit = 0;
  }
  DB.set('customers', customers);
  // سجّل الدفعة
  const payments = DB.get('debtPayments');
  const overpay = newNet > 0 ? newNet : 0;
  payments.push({ id:genId(), customerId:currentCustomerForDebt.id, customerName:currentCustomerForDebt.name, amount, method, note:note||'تسديد دين', date:today(), type:'payment', overpay });
  DB.set('debtPayments', payments);
  closeModal('modal-pay-debt');
  let msg = `✅ تم تسجيل الدفعة: ${fmt(amount)} ₪`;
  if (newNet > 0) msg += ` | رصيد متبقي: ${fmt(newNet)} ₪ 🟢`;
  else if (newNet === 0) msg += ` | تم تصفية الحساب ✅`;
  showToast(msg, 3000);
  showCustomerDetail(currentCustomerForDebt.id);
  renderDebts(); renderDashboard();
}
function showAddManualDebtModal() {
  if (!currentCustomerForDebt) return;
  document.getElementById('add-manual-debt-amount').value = '';
  document.getElementById('add-manual-debt-note').value = '';
  openModal('modal-add-manual-debt');
}
function submitAddManualDebt() {
  if (!currentCustomerForDebt) return;
  const amount = parseFloat(document.getElementById('add-manual-debt-amount').value||0);
  if (amount<=0) { showToast('أدخل مبلغاً صحيحاً'); return; }
  const note = document.getElementById('add-manual-debt-note').value.trim();
  const customers = DB.get('customers');
  const idx = customers.findIndex(c=>c.id===currentCustomerForDebt.id);
  if (idx===-1) return;
  customers[idx].debt = parseFloat(customers[idx].debt||0) + amount;
  DB.set('customers', customers);
  // سجّله كإدخال يظهر في الفواتير وكشف الحساب
  const payments = DB.get('debtPayments');
  payments.push({
    id: genId(),
    customerId: currentCustomerForDebt.id,
    customerName: currentCustomerForDebt.name,
    amount,
    method: 'debt',
    note: note || 'دين يدوي',
    date: today(),
    type: 'manual_debt'
  });
  DB.set('debtPayments', payments);
  closeModal('modal-add-manual-debt');
  showToast('✅ تم إضافة الدين: ' + fmt(amount) + ' ₪');
  showCustomerDetail(currentCustomerForDebt.id);
  renderDebts(); renderDashboard();
}
function showAddCreditModal() {
  if (!currentCustomerForDebt) return;
  document.getElementById('add-credit-amount').value = '';
  document.getElementById('add-credit-note').value = '';
  openModal('modal-add-credit');
}
function submitAddCredit() {
  if (!currentCustomerForDebt) return;
  const amount = parseFloat(document.getElementById('add-credit-amount').value||0);
  if (amount<=0) { showToast('أدخل مبلغاً صحيحاً'); return; }
  const note = document.getElementById('add-credit-note').value.trim();
  const customers = DB.get('customers');
  const idx = customers.findIndex(c=>c.id===currentCustomerForDebt.id);
  if (idx===-1) return;
  customers[idx].credit = parseFloat(customers[idx].credit||0) + amount;
  DB.set('customers', customers);
  // سجّل في debtPayments ليظهر في كشف الحساب والفواتير
  const payments = DB.get('debtPayments');
  payments.push({ id:genId(), customerId:currentCustomerForDebt.id, customerName:currentCustomerForDebt.name, amount, method:'cash', note:note||'دفعة تحت الحساب', date:today(), type:'credit_deposit' });
  DB.set('debtPayments', payments);
  closeModal('modal-add-credit');
  showToast('✅ تم إضافة الرصيد: ' + fmt(amount) + ' ₪');
  showCustomerDetail(currentCustomerForDebt.id);
  renderDebts(); renderDashboard();
}

// ==================== PDF UTILITIES ====================
function loadJsPDF(cb) {
  if (window.jspdf) { cb(); return; }
  const s = document.createElement('script');
  s.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
  s.onload = () => {
    const s2 = document.createElement('script');
    s2.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js';
    s2.onload = cb;
    document.head.appendChild(s2);
  };
  document.head.appendChild(s);
}

function arabicText(t) { return t || ''; }

function pdfHeader(doc, storeName, title, subtitle) {
  doc.setFillColor(26, 95, 60);
  doc.rect(0, 0, 210, 28, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text(storeName, 105, 11, { align: 'center' });
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text(title, 105, 19, { align: 'center' });
  if (subtitle) {
    doc.setFontSize(9);
    doc.text(subtitle, 105, 25, { align: 'center' });
  }
  doc.setTextColor(0, 0, 0);
  return 35;
}

function pdfFooter(doc, storeName) {
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.setDrawColor(200, 200, 200);
    doc.line(10, 285, 200, 285);
    doc.text(storeName + '  |  ' + new Date().toLocaleDateString('en-GB'), 105, 290, { align: 'center' });
    if (pageCount > 1) doc.text('Page ' + i + ' / ' + pageCount, 195, 290, { align: 'right' });
  }
}

function infoBox(doc, y, items) {
  doc.setFillColor(248, 250, 248);
  doc.setDrawColor(229, 237, 232);
  doc.roundedRect(10, y, 190, items.length * 8 + 6, 3, 3, 'FD');
  doc.setFontSize(9);
  items.forEach((item, i) => {
    doc.setTextColor(107, 138, 116);
    doc.setFont('helvetica', 'normal');
    doc.text(item.label + ':', 15, y + 8 + i * 8);
    doc.setTextColor(26, 46, 31);
    doc.setFont('helvetica', 'bold');
    doc.text(String(item.value), 55, y + 8 + i * 8);
  });
  return y + items.length * 8 + 12;
}

// ==================== PDF: كشف حساب عميل ====================
function printCustomerStatement() {
  if (!currentCustomerForDebt) return;
  const c = currentCustomerForDebt;
  const settings = DB.getSingle('settings');
  const storeName = settings.storeName || 'سوبرماركت بلس';
  const invoices = DB.get('invoices').filter(i => i.customerId === c.id);
  const payments = DB.get('debtPayments').filter(p => p.customerId === c.id);
  const totalBuy = invoices.reduce((s,i)=>s+parseFloat(i.total||0),0);
  const netBalance = parseFloat(c.credit||0) - parseFloat(c.debt||0);
  const payNames = { cash:'نقدي', debt:'دين', bank:'بنكي' };

  // timeline موحد
  const allEntries = [
    ...invoices.map(inv=>({ _type:'invoice', id:'#'+inv.id, date:inv.date, amount:fmt(inv.total)+' ₪', method:payNames[inv.payType]||inv.payType, note:inv.note||'—', items:(inv.items||[]).map(x=>x.name+'×'+x.qty).join('، ') })),
    ...payments.map(p=>({
      _type: p.type==='payment'?'دفعة': p.type==='credit_deposit'?'إيداع رصيد':'دين يدوي',
      id:'—', date:p.date,
      amount:(p.type==='payment'||p.type==='credit_deposit'?'+ ':'')+fmt(p.amount)+' ₪'+(p.overpay>0?' (زيادة '+fmt(p.overpay)+'₪→رصيد)':''),
      color: (p.type==='payment'||p.type==='credit_deposit') ? '#16a34a' : '#dc2626',
      method:payNames[p.method]||p.method, note:p.note||'—', items:'—'
    }))
  ].sort((a,b)=>b.date.localeCompare(a.date));

  const rows = allEntries.map((e,i)=>`
    <tr style="background:${e._type==='دفعة'?'#f0fdf4':e._type==='دين يدوي'?'#fff7ed':'#fff'}">
      <td>${i+1}</td>
      <td style="font-weight:700;font-size:11px">${e._type==='invoice'?'فاتورة':e._type}</td>
      <td style="font-weight:700">${e.id}</td>
      <td>${e.date}</td>
      <td style="text-align:right;font-size:11px">${e._type==='invoice'?e.items:'—'}</td>
      <td style="font-weight:700;color:${e.color||(e._type==='دفعة'||e._type==='إيداع رصيد'?'#16a34a':'#dc2626')}">${e.amount}</td>
      <td>${e.method}</td>
      <td style="font-size:11px;color:#6b8a74">${e.note}</td>
    </tr>`).join('');

  const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<title>كشف حساب - ${c.name}</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap');
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family:'Cairo',Arial,sans-serif; direction:rtl; color:#1a2e1f; background:#fff; padding:20px; font-size:13px; }
  .header { background:linear-gradient(135deg,#1a5f3c,#2d7a52); color:#fff; padding:18px 24px; border-radius:12px; margin-bottom:16px; display:flex; justify-content:space-between; align-items:center; }
  .store-name { font-size:20px; font-weight:900; }
  .title { font-size:13px; opacity:.8; margin-top:4px; }
  .summary { display:grid; grid-template-columns:repeat(3,1fr); gap:10px; margin-bottom:16px; }
  .sum-box { border-radius:8px; padding:12px 14px; text-align:center; }
  .sum-box .label { font-size:10px; margin-bottom:4px; opacity:.8; }
  .sum-box .val { font-size:17px; font-weight:900; }
  .info-box { background:#f8faf8; border:1px solid #e5ede8; border-radius:8px; padding:10px 14px; margin-bottom:14px; display:grid; grid-template-columns:1fr 1fr 1fr; gap:8px; }
  .info-item .label { font-size:10px; color:#6b8a74; }
  .info-item .value { font-size:13px; font-weight:700; }
  table { width:100%; border-collapse:collapse; }
  thead tr { background:#1a5f3c; color:#fff; }
  thead th { padding:9px 10px; font-size:11px; font-weight:700; }
  tbody tr:nth-child(even) { background:#f8faf8; }
  tbody td { padding:7px 10px; border-bottom:1px solid #e5ede8; text-align:center; font-size:12px; }
  .footer { text-align:center; color:#6b8a74; font-size:11px; margin-top:20px; padding-top:12px; border-top:1px dashed #cde0d4; }
  @media print { button { display:none !important; } }
</style>
</head>
<body>
<div class="header">
  <div>
    <div class="store-name">${storeName}</div>
    <div class="title">كشف حساب عميل</div>
  </div>
  <div style="text-align:left;font-size:12px;opacity:.85">تاريخ الطباعة: ${today()}</div>
</div>

<div class="info-box">
  <div class="info-item"><div class="label">الاسم</div><div class="value">${c.name}</div></div>
  <div class="info-item"><div class="label">الهاتف</div><div class="value">${c.phone||'—'}</div></div>
  <div class="info-item"><div class="label">العنوان</div><div class="value">${c.address||'—'}</div></div>
</div>

<div class="summary">
  <div class="sum-box" style="background:#1a5f3c;color:#fff">
    <div class="label">إجمالي المشتريات</div>
    <div class="val">${fmt(totalBuy)} ₪</div>
  </div>
  <div class="sum-box" style="${netBalance>=0?'background:#f0fdf4;border:1px solid #bbf7d0':'background:#fef2f2;border:1px solid #fecaca'}">
    <div class="label" style="color:${netBalance>=0?'#166534':'#991b1b'}">${netBalance>=0?'🟢 رصيد له عندي':'🔴 دين عليه'}</div>
    <div class="val" style="color:${netBalance>=0?'#16a34a':'#dc2626'}">${fmt(Math.abs(netBalance))} ₪</div>
  </div>
  <div class="sum-box" style="background:#f8faf8;border:1px solid #e5ede8">
    <div class="label" style="color:#6b8a74">عدد الفواتير</div>
    <div class="val" style="color:#1a2e1f">${invoices.length}</div>
  </div>
</div>

<table>
  <thead><tr><th>#</th><th>النوع</th><th>الرقم</th><th>التاريخ</th><th style="text-align:right">الأصناف / الكميات</th><th>المبلغ</th><th>طريقة الدفع</th><th>ملاحظة</th></tr></thead>
  <tbody>${rows||`<tr><td colspan="8" style="text-align:center;padding:20px;color:#6b8a74">لا توجد سجلات</td></tr>`}</tbody>
</table>

<div class="footer">${storeName} | تاريخ الطباعة: ${today()}</div>
<script>window.onload=()=>{window.print();}<\/script>
</body></html>`;

  const w = window.open('','_blank','width=900,height=950');
  w.document.write(html);
  w.document.close();
}

// ==================== PRODUCTS ====================
function handleProductTypeChange() {
  const t = document.getElementById('p-type').value;
  document.getElementById('box-fields').style.display = t==='box'?'block':'none';
  document.getElementById('single-fields').style.display = (t==='single'||t==='card')?'block':'none';
  document.getElementById('weight-fields').style.display = t==='weight'?'block':'none';
  const unitSel = document.getElementById('p-unit');
  if(t==='card') unitSel.value='بطاقة';
  else if(t==='box') unitSel.value='حبة';
  else if(t==='weight') unitSel.value='كيلو';
  else unitSel.value='حبة';
}
function calcSingleBulkPrice() {
  const total = parseFloat(document.getElementById('p-bulk-total').value||0);
  const qty = parseFloat(document.getElementById('p-bulk-qty').value||0);
  const info = document.getElementById('single-bulk-info');
  if (total > 0 && qty > 0) {
    const unitPrice = total / qty;
    document.getElementById('p-buy-price').value = unitPrice.toFixed(4);
    if (parseInt(document.getElementById('p-stock').value||0) === 0)
      document.getElementById('p-stock').value = Math.round(qty);
    info.style.display = 'block';
    info.innerHTML = `✅ سعر الشراء / حبة: <b>${fmt(unitPrice)} ₪</b> | ${Math.round(qty)} حبة`;
  } else info.style.display = 'none';
}
function calcKgBulkPrice() {
  const total = parseFloat(document.getElementById('p-bulk-kg-total').value||0);
  const kg = parseFloat(document.getElementById('p-bulk-kg-weight').value||0);
  const info = document.getElementById('kg-bulk-info');
  if (total > 0 && kg > 0) {
    const pricePerKg = total / kg;
    document.getElementById('p-buy-kg').value = pricePerKg.toFixed(4);
    if (parseFloat(document.getElementById('p-stock-kg').value||0) === 0)
      document.getElementById('p-stock-kg').value = kg.toFixed(3);
    info.style.display = 'block';
    info.innerHTML = `✅ سعر الشراء / كيلو: <b>${fmt(pricePerKg)} ₪</b>`;
  } else info.style.display = 'none';
}
function openManageCategories() {
  renderCategoriesModal();
  openModal('modal-manage-categories');
}
function renderCategoriesModal() {
  const cats = getCategories();
  document.getElementById('categories-list-modal').innerHTML = cats.map((c,i) => `
    <div style="display:flex;align-items:center;gap:4px;background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:4px 10px 4px 6px">
      <span style="font-size:13px">${c}</span>
      <button onclick="deleteCategory(${i})" style="background:none;border:none;cursor:pointer;color:var(--danger);font-size:14px;line-height:1;padding:0 2px" title="حذف">✕</button>
    </div>`).join('');
}
function addCategoryFromModal() {
  const name = document.getElementById('new-cat-input').value.trim();
  if (!name) return;
  const cats = getCategories();
  if (cats.includes(name)) { showToast('الفئة موجودة مسبقاً'); return; }
  cats.push(name);
  saveCategories(cats);
  document.getElementById('new-cat-input').value = '';
  renderCategoriesModal();
  populateCategorySelect(name);
  showToast('✅ تمت إضافة: ' + name);
}
function deleteCategory(idx) {
  const cats = getCategories();
  const name = cats[idx];
  if (!confirm(`حذف الفئة "${name}"؟`)) return;
  cats.splice(idx, 1);
  saveCategories(cats);
  renderCategoriesModal();
  populateCategorySelect('');
  showToast('✅ تم حذف الفئة');
}
function calcBoxPrices() {
  const bigBuy = parseFloat(document.getElementById('p-buy-big').value||0);
  const boxesPerBig = parseInt(document.getElementById('p-boxes-per-big').value||6);
  const unitsPerSmall = parseInt(document.getElementById('p-units-per-small').value||24);
  const totalUnits = boxesPerBig * unitsPerSmall;
  const costPerUnit = totalUnits > 0 ? bigBuy / totalUnits : 0;
  document.getElementById('box-price-info').innerHTML = `إجمالي الحبات: <b>${totalUnits}</b> | تكلفة الحبة: <b>${fmt(costPerUnit)} ₪</b>`;
}
function openAddProduct() {
  editingProductId = null;
  document.getElementById('prod-modal-title').textContent = 'إضافة منتج جديد';
  ['p-barcode','p-name','p-buy-price','p-sell-price','p-buy-big','p-sell-unit','p-buy-kg','p-sell-kg','p-bulk-total','p-bulk-qty','p-bulk-kg-total','p-bulk-kg-weight'].forEach(id => { const el=document.getElementById(id); if(el) el.value=''; });
  const bi = document.getElementById('single-bulk-info'); if(bi) bi.style.display='none';
  const ki = document.getElementById('kg-bulk-info'); if(ki) ki.style.display='none';
  document.getElementById('p-type').value = 'single';
  document.getElementById('p-stock').value = 0;
  document.getElementById('p-stock-box').value = 0;
  document.getElementById('p-min-stock').value = 5;
  document.getElementById('p-boxes-per-big').value = 6;
  document.getElementById('p-units-per-small').value = 24;
  populateCategorySelect('');
  hideNewCategoryInput();
  handleProductTypeChange();
  openModal('modal-add-product');
}
function saveProduct() {
  const name = document.getElementById('p-name').value.trim();
  if (!name) { showToast('أدخل اسم المنتج'); return; }
  const type = document.getElementById('p-type').value;
  const products = DB.get('products');
  let product = { id: editingProductId || genId(), name, type, barcode: document.getElementById('p-barcode').value.trim(), unit: document.getElementById('p-unit').value, category: document.getElementById('p-category').value.trim(), isFridge: document.getElementById('p-is-fridge').checked, createdAt: today() };
  if (type==='box') {
    const boxesPerBig = parseInt(document.getElementById('p-boxes-per-big').value||6);
    const unitsPerSmall = parseInt(document.getElementById('p-units-per-small').value||24);
    const totalUnits = boxesPerBig * unitsPerSmall;
    const bigBuy = parseFloat(document.getElementById('p-buy-big').value||0);
    product.boxesPerBig=boxesPerBig; product.unitsPerSmall=unitsPerSmall; product.totalUnitsPerBig=totalUnits;
    product.buyPriceBig=bigBuy; product.buyPriceUnit=totalUnits>0?bigBuy/totalUnits:0;
    product.sellPrice=parseFloat(document.getElementById('p-sell-unit').value||0);
    product.stock=parseInt(document.getElementById('p-stock-box').value||0);
    product.minStock=unitsPerSmall;
  } else if (type==='weight') {
    product.buyPrice=parseFloat(document.getElementById('p-buy-kg').value||0);
    product.sellPrice=parseFloat(document.getElementById('p-sell-kg').value||0);
    product.stock=parseFloat(document.getElementById('p-stock-kg').value||0);
    product.minStock=parseFloat(document.getElementById('p-min-kg').value||0.5);
    product.unit='كيلو';
  } else {
    product.buyPrice=parseFloat(document.getElementById('p-buy-price').value||0);
    product.sellPrice=parseFloat(document.getElementById('p-sell-price').value||0);
    product.stock=parseInt(document.getElementById('p-stock').value||0);
    product.minStock=parseInt(document.getElementById('p-min-stock').value||5);
  }
  if (editingProductId) { const idx=products.findIndex(p=>p.id===editingProductId); if(idx!==-1) products[idx]=product; }
  else products.push(product);
  DB.set('products', products);
  closeModal('modal-add-product');
  showToast('✅ تم حفظ المنتج');
  renderProducts(); renderPosProducts(); populateProductSelects();
}
function renderProducts() {
  const q = (document.getElementById('prod-search')||{value:''}).value.toLowerCase();
  const ft = (document.getElementById('prod-filter-type')||{value:''}).value;
  const products = DB.get('products').filter(p => (!q||p.name.toLowerCase().includes(q)||(p.barcode||'').includes(q))&&(!ft||p.type===ft));
  const tbody = document.getElementById('products-tbody');
  if (!tbody) return;
  const typeLabel = {single:'مفرد',box:'كرتون',card:'بطاقة إنترنت',weight:'بالوزن'};
  tbody.innerHTML = products.map(p => {
    const buyP = p.type==='box' ? fmt(p.buyPriceUnit) : fmt(p.buyPrice);
    const stockClass = p.stock<=0?'badge-red':p.stock<=p.minStock?'badge-orange':'badge-green';
    return `<tr>
      <td><code style="font-size:11px">${p.barcode||'—'}</code></td>
      <td>${p.name}${p.isFridge?'<span style="font-size:11px;margin-right:4px">🧊</span>':''}<br><small style="color:var(--text-muted)">${p.category||''}</small></td>
      <td><span class="badge badge-blue">${typeLabel[p.type]||p.type}</span></td>
      <td>${buyP} ₪</td>
      <td>${fmt(p.sellPrice)} ₪</td>
      <td><span class="badge ${stockClass}">${p.stock} ${p.unit}</span></td>
      <td>
        <button class="btn btn-ghost btn-sm" onclick="editProduct('${p.id}')">تعديل</button>
        <button class="btn btn-danger btn-sm" onclick="deleteProduct('${p.id}')">حذف</button>
      </td>
    </tr>`;
  }).join('') || '<tr><td colspan="7" class="empty-state">لا توجد منتجات</td></tr>';
}
function editProduct(id) {
  const products = DB.get('products');
  const p = products.find(x=>x.id===id);
  if (!p) return;
  editingProductId = id;
  document.getElementById('prod-modal-title').textContent = 'تعديل منتج';
  document.getElementById('p-type').value = p.type;
  document.getElementById('p-barcode').value = p.barcode||'';
  document.getElementById('p-name').value = p.name;
  document.getElementById('p-unit').value = p.unit||'حبة';
  populateCategorySelect(p.category||'');
  hideNewCategoryInput();
  handleProductTypeChange();
  if (p.type==='box') {
    document.getElementById('p-boxes-per-big').value = p.boxesPerBig||6;
    document.getElementById('p-units-per-small').value = p.unitsPerSmall||24;
    document.getElementById('p-buy-big').value = p.buyPriceBig||0;
    document.getElementById('p-sell-unit').value = p.sellPrice||0;
    document.getElementById('p-stock-box').value = p.stock||0;
    calcBoxPrices();
  } else if (p.type==='weight') {
    document.getElementById('p-buy-kg').value = p.buyPrice||0;
    document.getElementById('p-sell-kg').value = p.sellPrice||0;
    document.getElementById('p-stock-kg').value = p.stock||0;
    document.getElementById('p-min-kg').value = p.minStock||0.5;
  } else {
    document.getElementById('p-buy-price').value = p.buyPrice||0;
    document.getElementById('p-sell-price').value = p.sellPrice||0;
    document.getElementById('p-stock').value = p.stock||0;
    document.getElementById('p-min-stock').value = p.minStock||5;
  }
  openModal('modal-add-product');
}
function deleteProduct(id) {
  if (!confirm('حذف هذا المنتج؟')) return;
  DB.set('products', DB.get('products').filter(p=>p.id!==id));
  renderProducts(); showToast('تم حذف المنتج');
}
function populateProductSelects() {
  const products = DB.get('products');
  ['adj-product','pur-product'].forEach(selId => {
    const sel = document.getElementById(selId);
    if (sel) sel.innerHTML = '<option value="">-- اختر منتج --</option>' + products.map(p=>`<option value="${p.id}">${p.name}</option>`).join('');
  });
}

// ==================== POS ====================
function renderPosProducts() {
  const q = (document.getElementById('pos-barcode')||{value:''}).value.toLowerCase();
  const products = DB.get('products').filter(p => p.type !== 'charge');
  const list = document.getElementById('pos-product-list');
  if (!list) return;
  const filtered = q ? products.filter(p => p.name.toLowerCase().includes(q)||(p.barcode||'').includes(q)) : products;
  if (!filtered.length) { list.innerHTML = '<div style="padding:16px;color:var(--text-muted);text-align:center">لا توجد نتائج</div>'; return; }
  list.innerHTML = filtered.slice(0,15).map(p => {
    const isWeight = p.type==='weight';
    const stockLabel = isWeight ? `${parseFloat(p.stock||0).toFixed(3)} كيلو` : p.stock;
    const priceLabel = isWeight ? `${fmt(p.sellPrice)} ₪/كيلو` : `${fmt(p.sellPrice)} ₪`;
    const clickFn = isWeight ? `openWeightSale('${p.id}')` : `addToCart('${p.id}')`;
    return `<div style="display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--border);cursor:pointer" onclick="${clickFn}" onmouseover="this.style.background='#f9fbf9'" onmouseout="this.style.background=''">
      <div style="flex:1">
        <div style="font-weight:600;font-size:13px">${isWeight?'⚖️ ':''} ${p.name}</div>
        <div style="font-size:11px;color:var(--text-muted)">${p.barcode||'بدون باركود'} | مخزون: ${stockLabel}</div>
      </div>
      <div style="font-weight:700;color:var(--primary);text-align:left;min-width:70px">${priceLabel}</div>
    </div>`;
  }).join('');
}
function filterPosProducts() { renderPosProducts(); }
function addProductToCart() {
  const q = document.getElementById('pos-barcode').value.trim();
  const products = DB.get('products');
  const p = products.find(x=>x.barcode&&x.barcode===q) || products.find(x=>x.name.toLowerCase().includes(q.toLowerCase()));
  if (p) { addToCart(p.id); document.getElementById('pos-barcode').value=''; renderPosProducts(); }
}
function addToCart(productId) {
  const products = DB.get('products');
  const p = products.find(x=>x.id===productId);
  if (!p) return;
  if (p.stock<=0) { showToast('⚠️ نفد المخزون'); return; }
  const existing = cart.find(x=>x.productId===productId);
  if (existing) {
    if (existing.qty>=p.stock) { showToast('⚠️ لا يوجد مخزون كافٍ'); return; }
    existing.qty++;
  } else {
    cart.push({ productId, name:p.name, qty:1, price:parseFloat(p.sellPrice), buyPrice:p.type==='box'?parseFloat(p.buyPriceUnit||0):parseFloat(p.buyPrice||0), type:p.type, unit:p.unit });
  }
  renderCart();
}
function openWeightSale(productId) {
  const p = DB.get('products').find(x=>x.id===productId);
  if (!p) return;
  if (parseFloat(p.stock||0)<=0) { showToast('⚠️ نفد المخزون'); return; }
  document.getElementById('ws-product-id').value = productId;
  document.getElementById('ws-product-name').textContent = p.name;
  const pricePerKg = parseFloat(p.sellPrice);
  const pricePerGram = pricePerKg / 1000;
  document.getElementById('ws-price-info').innerHTML =
    `سعر الكيلو: <b>${fmt(pricePerKg)} ₪</b> | الغرام: <b>${pricePerGram.toFixed(4)} ₪</b> | المخزون: <b>${(parseFloat(p.stock||0)*1000).toFixed(0)} غرام</b>`;
  document.getElementById('ws-amount').value = '';
  document.getElementById('ws-total-preview').style.display = 'none';
  openModal('modal-weight-sale');
  setTimeout(()=>document.getElementById('ws-amount').focus(),200);
}
function setAmount(val) { document.getElementById('ws-amount').value=val; calcWeightFromAmount(); }
function setWeight(kg) { document.getElementById('ws-amount').value = fmt(kg * parseFloat((DB.get('products').find(x=>x.id===document.getElementById('ws-product-id').value)||{sellPrice:0}).sellPrice)); calcWeightFromAmount(); }
function calcWeightFromAmount() {
  const productId = document.getElementById('ws-product-id').value;
  const p = DB.get('products').find(x=>x.id===productId);
  if (!p) return;
  const amount = parseFloat(document.getElementById('ws-amount').value||0);
  const prev = document.getElementById('ws-total-preview');
  if (amount > 0) {
    const pricePerKg = parseFloat(p.sellPrice);
    const weightKg = amount / pricePerKg;
    const weightGram = weightKg * 1000;
    prev.style.display = 'block';
    document.getElementById('ws-weight-result').textContent =
      weightGram >= 1000
        ? `${weightKg.toFixed(3)} كيلو`
        : `${Math.round(weightGram)} غرام`;
    document.getElementById('ws-gram-result').textContent =
      weightGram >= 1000
        ? `(${Math.round(weightGram)} غرام)`
        : `(${weightKg.toFixed(4)} كيلو)`;
  } else prev.style.display = 'none';
}
function calcWeightTotal() { calcWeightFromAmount(); }
function addWeightToCart() {
  const productId = document.getElementById('ws-product-id').value;
  const amount = parseFloat(document.getElementById('ws-amount').value||0);
  if (!productId || amount<=0) { showToast('أدخل المبلغ'); return; }
  const p = DB.get('products').find(x=>x.id===productId);
  if (!p) return;
  const pricePerKg = parseFloat(p.sellPrice);
  const weightKg = amount / pricePerKg;
  const weightGram = Math.round(weightKg * 1000);
  const stockKg = parseFloat(p.stock||0);
  if (weightKg > stockKg) {
    showToast(`⚠️ المخزون فقط ${Math.round(stockKg*1000)} غرام`);
    return;
  }
  const buyTotal = weightKg * parseFloat(p.buyPrice||0);
  const label = weightGram >= 1000 ? `${weightKg.toFixed(3)} كيلو` : `${weightGram} غرام`;
  const cartKey = `__weight__${productId}__${Date.now()}`;
  cart.push({ productId:cartKey, _realProductId:productId, name:`${p.name} (${label})`, qty:1, price:amount, buyPrice:buyTotal, type:'weight', unit:'وزن', _weight:weightKg });
  closeModal('modal-weight-sale');
  renderCart();
  showToast(`✅ ${p.name} — ${label} = ${fmt(amount)} ₪`);
}
function openQuickCharge() {
  document.getElementById('qc-fee').value='';
  openModal('modal-quick-charge');
  setTimeout(()=>document.getElementById('qc-fee').focus(),200);
}
function calcQuickCharge() {}
function addChargeToCart() {
  const fee = parseFloat(document.getElementById('qc-fee').value||0);
  if (!fee || fee<=0) { showToast('أدخل رسوم الخدمة'); return; }
  cart = cart.filter(x=>x.productId!=='__charge__');
  cart.push({ productId:'__charge__', name:'رسوم شحن جوال', qty:1, price:fee, buyPrice:0, type:'charge_service', unit:'خدمة', _chargeAmount:fee, _chargeCollected:fee });
  closeModal('modal-quick-charge');
  renderCart();
  showToast(`✅ تمت إضافة رسوم الشحن: ${fmt(fee)} ₪`);
}
function removeFromCart(productId) { cart=cart.filter(x=>x.productId!==productId); renderCart(); }
function changeQty(productId, delta) {
  const item = cart.find(x=>x.productId===productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty+delta);
  renderCart();
}
function renderCart() {
  const container = document.getElementById('cart-items');
  if (!cart.length) { container.innerHTML='<div class="empty-state"><p>السلة فارغة</p></div>'; updateCartTotals(); return; }
  container.innerHTML = cart.map(item=>`
    <div class="invoice-item">
      <div class="name">${item.name}<br><small style="color:var(--text-muted)">${fmt(item.price)} ₪ / ${item.unit}</small></div>
      <div class="qty-control">
        <button onclick="changeQty('${item.productId}',-1)">−</button>
        <span>${item.qty}</span>
        <button onclick="changeQty('${item.productId}',+1)">+</button>
      </div>
      <div class="total">${fmt(item.qty*item.price)} ₪</div>
      <button class="btn btn-danger btn-sm btn-icon" onclick="removeFromCart('${item.productId}')">✕</button>
    </div>`).join('');
  updateCartTotals();
}
function updateCartTotals() {
  const subtotal = cart.reduce((s,i)=>s+i.qty*i.price,0);
  const discount = parseFloat(document.getElementById('cart-discount').value||0);
  const total = Math.max(0, subtotal-discount);
  document.getElementById('cart-subtotal').textContent = fmt(subtotal)+' ₪';
  document.getElementById('cart-total').textContent = fmt(total)+' ₪';
}
function clearCart() { if(!cart.length||confirm('مسح السلة؟')) { cart=[]; renderCart(); } }
function setPayType(type, el) {
  currentPayType = type;
  document.querySelectorAll('.pay-tab').forEach(t=>{ t.className='pay-tab'; });
  el.className = 'pay-tab active '+type;
  document.getElementById('bank-detail').style.display = type==='bank' ? 'block' : 'none';
  if (type!=='bank') { document.getElementById('bank-type').value='instant_bank'; document.getElementById('pending-ref-wrap').style.display='none'; }
  if (type==='debt') {
    const custId = document.getElementById('pos-customer').value;
    if (!custId) showToast('⚠️ اختر عميلاً للدين');
  }
}
function toggleBankRef() {
  const t = document.getElementById('bank-type').value;
  document.getElementById('pending-ref-wrap').style.display = t.startsWith('pending') ? 'block' : 'none';
}
function submitInvoice() {
  if (!cart.length) { showToast('السلة فارغة'); return; }
  if (currentPayType==='debt') {
    const custId = document.getElementById('pos-customer').value;
    if (!custId) { showToast('يجب اختيار عميل للدين'); return; }
  }
  const subtotal = cart.reduce((s,i)=>s+i.qty*i.price,0);
  const discount = parseFloat(document.getElementById('cart-discount').value||0);
  let total = Math.max(0, subtotal-discount);
  // costTotal = فقط المنتجات بدون الشحن
  const costTotal = cart.filter(i=>i.type!=='charge_service').reduce((s,i)=>s+i.qty*(i.buyPrice||0),0);
  const custId = document.getElementById('pos-customer').value;
  const customers = DB.get('customers');
  const cust = customers.find(c=>c.id===custId);
  // Apply credit if customer has credit — خصم من الرصيد الصافي
  let creditUsed = 0;
  if (custId) {
    const custIdx = customers.findIndex(c=>c.id===custId);
    if (custIdx!==-1 && parseFloat(customers[custIdx].credit||0)>0) {
      creditUsed = Math.min(parseFloat(customers[custIdx].credit||0), total);
      customers[custIdx].credit = parseFloat(customers[custIdx].credit||0) - creditUsed;
      total = Math.max(0, total - creditUsed);
    }
  }
  let status = 'paid';
  if (currentPayType==='debt') status='debt';
  const bankType = currentPayType==='bank' ? (document.getElementById('bank-type').value||'instant_bank') : null;
  const bankRef  = (currentPayType==='bank' && bankType&&bankType.startsWith('pending')) ? (document.getElementById('bank-ref').value.trim()||'') : null;
  if (currentPayType==='bank' && bankType&&bankType.startsWith('pending')) status='pending';
  const invoice = {
    id: genInvoiceNumber(), date:today(), customerId:custId||null, customerName:cust?cust.name:'زبون زائر',
    items:[...cart], subtotal, discount, total, costTotal, payType:currentPayType,
    bankType, bankRef,
    note:document.getElementById('pos-note').value, status, profit:total-costTotal,
    creditUsed
  };
  // --- فرز الشحن منفصلاً: يأخذ طريقة الدفع من الفاتورة ---
  const chargeItems = cart.filter(i=>i.type==='charge_service');
  if (chargeItems.length > 0) {
    const charges = DB.get('chargeServices');
    chargeItems.forEach(ci => {
      const fee = ci.price * ci.qty;
      charges.push({
        id: genId(),
        customerName: cust ? cust.name : 'زبون زائر',
        customerId: custId||null,
        amount: fee,
        collected: fee,
        profit: fee,
        payType: currentPayType,          // ← من الفاتورة تلقائياً
        date: today(),
        source: 'invoice',
        invoiceId: invoice.id
      });
    });
    DB.set('chargeServices', charges);
  }
  const invoices = DB.get('invoices');
  invoices.push(invoice);
  DB.set('invoices', invoices);
  // Update stock
  const products = DB.get('products');
  cart.forEach(item=>{
    const realId = item._realProductId||item.productId;
    const idx = products.findIndex(p=>p.id===realId);
    if (idx!==-1) {
      if (item.type==='weight') products[idx].stock=Math.max(0,parseFloat(products[idx].stock||0)-parseFloat(item._weight||0));
      else products[idx].stock=Math.max(0,parseInt(products[idx].stock||0)-item.qty);
    }
  });
  DB.set('products', products);
  // Update customer debt — بعد ما خُصم الرصيد، الباقي يُسجَّل ديناً
  if (currentPayType==='debt'&&custId) {
    const cidx = customers.findIndex(c=>c.id===custId);
    if (cidx!==-1) {
      const newDebt = parseFloat(customers[cidx].debt||0) + total;
      const limit = parseFloat(customers[cidx].debtLimit||0);
      if (limit > 0 && newDebt > limit) {
        const over = newDebt - limit;
        showToast(`⚠️ تنبيه: دين ${cust.name} تجاوز الحد! ${fmt(newDebt)} ₪ (الحد: ${fmt(limit)} ₪، زيادة: ${fmt(over)} ₪)`, 5000);
      }
      customers[cidx].debt = newDebt;
    }
  }
  DB.set('customers', customers);
  cart=[];
  renderCart();
  document.getElementById('pos-customer').value='';
  document.getElementById('pos-customer-search').value='';
  document.getElementById('cart-discount').value=0;
  document.getElementById('pos-note').value='';
  document.getElementById('pos-barcode').value='';
  document.getElementById('customer-balance-info').style.display='none';
  if(document.getElementById('bank-ref')) document.getElementById('bank-ref').value='';
  if(document.getElementById('bank-type')) document.getElementById('bank-type').value='instant_bank';
  if(document.getElementById('pending-ref-wrap')) document.getElementById('pending-ref-wrap').style.display='none';
  setPayType('cash',document.querySelectorAll('.pay-tab')[0]);
  renderPosProducts();
  let msg = `✅ تم البيع! فاتورة #${invoice.id}`;
  if (creditUsed>0) msg += ` | خُصم رصيد: ${fmt(creditUsed)} ₪`;
  if (currentPayType==='debt' && total>0) msg += ` | دين مسجّل: ${fmt(total)} ₪`;
  if (currentPayType==='debt' && total===0) msg += ` | غطّاه الرصيد بالكامل ✅`;
  showToast(msg, 3500);
}

// ==================== INVOICES ====================
function renderInvoices() {
  const q = (document.getElementById('inv-search')||{value:''}).value.toLowerCase();
  const ft = (document.getElementById('inv-filter-type')||{value:''}).value;
  const fd = (document.getElementById('inv-filter-date')||{value:''}).value;
  let invoices = DB.get('invoices').slice().reverse();
  if (q) invoices=invoices.filter(i=>(i.customerName||'').toLowerCase().includes(q)||i.id.includes(q));
  if (ft) invoices=invoices.filter(i=>i.payType===ft);
  if (fd) invoices=invoices.filter(i=>i.date===fd);
  const fs = (document.getElementById('inv-filter-status')||{value:''}).value;
  if (fs) invoices=invoices.filter(i=>i.status===fs);
  const payBadge={cash:'<span class="badge badge-green">نقدي</span>',debt:'<span class="badge badge-red">دين</span>',bank:'<span class="badge badge-blue">بنكي</span>'};
  document.getElementById('invoices-tbody').innerHTML = invoices.map(inv=>{
    const isPending = inv.status==='pending';
    const statusTag = isPending ? '<span class="badge badge-orange" style="margin-right:4px">⏳ حوالة معلقة</span>' : '';
    return `<tr style="${isPending?'background:#fffbeb;':''}">
      <td>#${inv.id}</td>
      <td>${inv.customerName||'زبون زائر'}</td>
      <td style="font-weight:700">${fmt(inv.total)} ₪${inv.creditUsed>0?`<br><small style="color:var(--success)">رصيد مخصوم: ${fmt(inv.creditUsed)} ₪</small>`:''}</td>
      <td>${payBadge[inv.payType]||inv.payType} ${statusTag}</td>
      <td>${inv.date}</td>
      <td style="display:flex;gap:4px;flex-wrap:wrap">
        <button class="btn btn-ghost btn-sm" onclick="viewInvoiceDetail('${inv.id}')">عرض</button>
        ${isPending?`<button class="btn btn-sm" style="background:var(--success-light);color:var(--success);border:none;cursor:pointer;font-family:Cairo,sans-serif;font-size:12px;font-weight:700;border-radius:6px;padding:5px 10px" onclick="confirmTransfer('${inv.id}')">✅ تأكيد</button>`:''}
        <button class="btn btn-danger btn-sm" onclick="deleteInvoice('${inv.id}')">🗑️</button>
      </td>
    </tr>`;
  }).join('') || '<tr><td colspan="6" class="empty-state" style="padding:20px">لا توجد فواتير</td></tr>';
}
function viewInvoiceDetail(id) {
  currentInvId = id;
  const inv = DB.get('invoices').find(i=>i.id===id);
  if (!inv) return;
  document.getElementById('inv-detail-title').textContent = 'فاتورة #'+inv.id;
  const payN={cash:'نقدي 💵',debt:'دين 📋',bank:'بنكي 🏦'};
  document.getElementById('inv-detail-content').innerHTML = `
    <div style="display:flex;justify-content:space-between;margin-bottom:16px">
      <div><div style="font-size:13px;color:var(--text-muted)">العميل</div><div style="font-weight:700">${inv.customerName||'زبون زائر'}</div></div>
      <div><div style="font-size:13px;color:var(--text-muted)">التاريخ</div><div style="font-weight:700">${inv.date}</div></div>
      <div><div style="font-size:13px;color:var(--text-muted)">الدفع</div><div style="font-weight:700">${payN[inv.payType]||inv.payType}</div></div>
    </div>
    <div class="invoice-items">${(inv.items||[]).map(item=>`
      <div class="invoice-item">
        <div class="name">${item.name}</div>
        <div class="qty">${item.qty} × ${fmt(item.price)} ₪</div>
        <div class="total">${fmt(item.qty*item.price)} ₪</div>
      </div>`).join('')}</div>
    <div class="invoice-totals">
      <div class="line"><span>المجموع الجزئي</span><span>${fmt(inv.subtotal)} ₪</span></div>
      ${inv.discount>0?`<div class="line"><span>خصم</span><span>- ${fmt(inv.discount)} ₪</span></div>`:''}
      ${inv.creditUsed>0?`<div class="line"><span>رصيد مخصوم</span><span style="color:var(--success)">- ${fmt(inv.creditUsed)} ₪</span></div>`:''}
      <div class="grand"><span>الإجمالي</span><span>${fmt(inv.total)} ₪</span></div>
    </div>
    ${inv.note?`<div style="margin-top:10px;font-size:13px;color:var(--text-muted)">ملاحظة: ${inv.note}</div>`:''}
    ${inv.status==='pending'?`<div style="margin-top:12px;background:var(--warning-light);border-radius:8px;padding:12px">
      <div style="font-weight:700;color:var(--warning);margin-bottom:6px">⏳ حوالة بنكية آجلة — بانتظار التأكيد</div>
      ${inv.bankRef?`<div style="font-size:13px">رقم المرجع: <b>${inv.bankRef}</b></div>`:''}
      <button class="btn btn-primary btn-sm" style="margin-top:8px" onclick="confirmTransfer('${inv.id}')">✅ تأكيد استلام الحوالة</button>
    </div>`:''}`;
  openModal('modal-invoice-detail');
}
function deleteInvoice(id) {
  if (!confirm('⚠️ حذف هذه الفاتورة نهائياً؟ لا يمكن التراجع!')) return;
  const invoices = DB.get('invoices');
  const inv = invoices.find(i=>i.id===id);
  if (!inv) return;
  // Restore stock
  const products = DB.get('products');
  (inv.items||[]).forEach(item=>{
    const realId = item._realProductId||item.productId;
    const idx = products.findIndex(p=>p.id===realId);
    if (idx!==-1) {
      if (item.type==='weight') products[idx].stock=parseFloat(products[idx].stock||0)+parseFloat(item._weight||0);
      else products[idx].stock=parseInt(products[idx].stock||0)+parseInt(item.qty||0);
    }
  });
  DB.set('products',products);
  // Reduce debt if debt invoice
  if (inv.payType==='debt'&&inv.customerId) {
    const customers = DB.get('customers');
    const cidx = customers.findIndex(c=>c.id===inv.customerId);
    if (cidx!==-1) { customers[cidx].debt=Math.max(0,parseFloat(customers[cidx].debt||0)-parseFloat(inv.total||0)); DB.set('customers',customers); }
  }
  DB.set('invoices', invoices.filter(i=>i.id!==id));
  closeModal('modal-invoice-detail');
  showToast('✅ تم حذف الفاتورة نهائياً');
  renderInvoices(); renderDashboard();
}
function printInvoiceModal() {
  const inv = DB.get('invoices').find(i => i.id === currentInvId);
  if (!inv) return;
  const settings = DB.getSingle('settings');
  const storeName = settings.storeName || 'سوبرماركت بلس';
  const storePhone = settings.phone || '';
  const storeAddress = settings.address || '';
  const payNames = { cash:'نقدي 💵', debt:'دين 📋', bank:'تحويل بنكي 🏦' };
  const statusNames = { paid:'مدفوعة ✅', debt:'دين ⏳', pending:'حوالة معلقة ⌛' };

  const itemsRows = (inv.items||[]).map((item,i)=>`
    <tr>
      <td>${i+1}</td>
      <td style="text-align:right">${item.name}</td>
      <td>${item.qty}</td>
      <td>${fmt(item.price)} ₪</td>
      <td style="font-weight:700">${fmt(item.qty*item.price)} ₪</td>
    </tr>`).join('');

  const totalsRows = `
    <tr><td>المجموع الجزئي</td><td>${fmt(inv.subtotal)} ₪</td></tr>
    ${inv.discount>0?`<tr><td>خصم</td><td style="color:#dc2626">- ${fmt(inv.discount)} ₪</td></tr>`:''}
    ${inv.creditUsed>0?`<tr><td>رصيد مخصوم</td><td style="color:#16a34a">- ${fmt(inv.creditUsed)} ₪</td></tr>`:''}
    <tr class="grand-total"><td>الإجمالي النهائي</td><td>${fmt(inv.total)} ₪</td></tr>`;

  const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<title>فاتورة ${inv.id}</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap');
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family:'Cairo',Arial,sans-serif; direction:rtl; color:#1a2e1f; background:#fff; padding:20px; font-size:13px; }
  .header { background:linear-gradient(135deg,#1a5f3c,#2d7a52); color:#fff; padding:20px 24px; border-radius:12px; margin-bottom:16px; display:flex; justify-content:space-between; align-items:center; }
  .store-name { font-size:22px; font-weight:900; }
  .store-info { font-size:11px; opacity:.85; margin-top:4px; }
  .invoice-badge { background:rgba(255,255,255,.2); border-radius:8px; padding:8px 16px; text-align:center; }
  .invoice-badge .num { font-size:18px; font-weight:900; }
  .invoice-badge .label { font-size:10px; opacity:.8; }
  .info-grid { display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:16px; }
  .info-box { background:#f8faf8; border:1px solid #e5ede8; border-radius:8px; padding:10px 14px; }
  .info-box .label { font-size:10px; color:#6b8a74; margin-bottom:4px; }
  .info-box .value { font-size:14px; font-weight:700; }
  table { width:100%; border-collapse:collapse; margin-bottom:12px; }
  thead tr { background:#1a5f3c; color:#fff; }
  thead th { padding:9px 10px; font-size:12px; font-weight:700; }
  tbody tr:nth-child(even) { background:#f8faf8; }
  tbody td { padding:8px 10px; border-bottom:1px solid #e5ede8; text-align:center; }
  .totals-table { width:280px; margin-right:auto; }
  .totals-table td { padding:5px 10px; font-size:13px; }
  .totals-table td:last-child { text-align:left; font-weight:600; }
  .grand-total td { font-size:15px; font-weight:900; color:#1a5f3c; border-top:2px solid #1a5f3c; padding-top:8px; }
  .status-bar { background:#f0fdf4; border:1px solid #86efac; border-radius:8px; padding:10px 16px; display:flex; justify-content:space-between; margin-bottom:16px; }
  .status-bar.debt { background:#fff7ed; border-color:#fed7aa; }
  .status-bar.pending { background:#fffbeb; border-color:#fde68a; }
  .footer { text-align:center; color:#6b8a74; font-size:11px; margin-top:20px; padding-top:12px; border-top:1px dashed #cde0d4; }
  @media print {
    body { padding:10px; }
    button { display:none !important; }
  }
</style>
</head>
<body>
<div class="header">
  <div>
    <div class="store-name">${storeName}</div>
    <div class="store-info">${storePhone ? '📞 ' + storePhone : ''} ${storeAddress ? '| 📍 ' + storeAddress : ''}</div>
  </div>
  <div class="invoice-badge">
    <div class="label">رقم الفاتورة</div>
    <div class="num">#${inv.id}</div>
    <div class="label">${inv.date}</div>
  </div>
</div>

<div class="info-grid">
  <div class="info-box">
    <div class="label">العميل</div>
    <div class="value">${inv.customerName||'زبون زائر'}</div>
  </div>
  <div class="info-box">
    <div class="label">طريقة الدفع</div>
    <div class="value">${payNames[inv.payType]||inv.payType}</div>
  </div>
  <div class="info-box">
    <div class="label">تاريخ الفاتورة</div>
    <div class="value">${inv.date}</div>
  </div>
  <div class="info-box">
    <div class="label">الحالة</div>
    <div class="value">${statusNames[inv.status]||inv.status}</div>
  </div>
</div>

<table>
  <thead><tr><th>#</th><th style="text-align:right">الصنف</th><th>الكمية</th><th>سعر الوحدة</th><th>الإجمالي</th></tr></thead>
  <tbody>${itemsRows}</tbody>
</table>

<table class="totals-table">
  <tbody>${totalsRows}</tbody>
</table>

${inv.note?`<div class="info-box" style="margin-bottom:12px"><div class="label">ملاحظة</div><div class="value">${inv.note}</div></div>`:''}
${inv.bankRef?`<div class="info-box" style="margin-bottom:12px"><div class="label">رقم الحوالة</div><div class="value">${inv.bankRef}</div></div>`:''}

<div class="footer">
  شكراً لتعاملكم معنا 🌿 | ${storeName} | تاريخ الطباعة: ${today()}
</div>

<script>window.onload=()=>{window.print();}<\/script>
</body></html>`;

  const w = window.open('','_blank','width=800,height=900');
  w.document.write(html);
  w.document.close();
}

// ==================== INVENTORY ====================
function switchInventoryTab(tab, el) {
  ['overview','adjust','purchases','capital'].forEach(t=>{ const e=document.getElementById('inv-tab-'+t); if(e) e.style.display='none'; });
  document.getElementById('inv-tab-'+tab).style.display='block';
  document.querySelectorAll('#page-inventory .page-tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  populateProductSelects();
  if (tab==='adjust') renderAdjLog();
  if (tab==='purchases') renderPurchases();
  if (tab==='capital') renderCapital();
}
function renderInventory() {
  const products = DB.get('products');
  document.getElementById('inv-total-products').textContent = products.length;
  const out = products.filter(p=>p.stock<=0).length;
  const low = products.filter(p=>p.stock>0&&p.stock<=p.minStock).length;

  let totalCost = 0, totalSell = 0;
  const rows = products.filter(p=>parseFloat(p.stock||0)>0).map(p=>{
    const stock = parseFloat(p.stock||0);
    const buyP  = p.type==='box' ? parseFloat(p.buyPriceUnit||0) : parseFloat(p.buyPrice||0);
    const sellP = parseFloat(p.sellPrice||0);
    const cost  = stock * buyP;
    const sell  = stock * sellP;
    const profit = sell - cost;
    const margin = sell > 0 ? (profit/sell*100) : 0;
    totalCost += cost;
    totalSell += sell;
    const stockLabel = p.type==='weight'
      ? `${(stock*1000).toFixed(0)} غرام`
      : `${stock} ${p.unit||'حبة'}`;
    return `<tr>
      <td><b>${p.name}</b></td>
      <td><span style="font-size:11px;color:var(--text-muted)">${p.category||'—'}</span></td>
      <td>${stockLabel}</td>
      <td style="color:var(--text-muted)">${fmt(cost)} ₪</td>
      <td>${fmt(sell)} ₪</td>
      <td style="font-weight:700;color:${profit>=0?'var(--success)':'var(--danger)'}">${fmt(profit)} ₪</td>
      <td><span class="badge ${margin>=20?'badge-green':margin>=10?'badge-orange':'badge-red'}">${margin.toFixed(1)}%</span></td>
    </tr>`;
  }).sort((a,b)=>0); // already mapped

  const totalProfit = totalSell - totalCost;
  const totalMargin = totalSell > 0 ? (totalProfit/totalSell*100) : 0;

  document.getElementById('inv-out').textContent = out;
  document.getElementById('inv-low').textContent = low;
  document.getElementById('inv-value').textContent = fmt(totalCost)+' ₪';
  document.getElementById('inv-sell-value').textContent = fmt(totalSell)+' ₪';
  document.getElementById('inv-expected-profit').textContent = fmt(totalProfit)+' ₪';
  document.getElementById('inv-profit-margin').textContent = `هامش: ${totalMargin.toFixed(1)}%`;

  // جدول الربح المتوقع — مرتب تنازلياً حسب الربح
  // بطاقة منتجات الثلاجة مقابل الكهرباء
  const fridgeProducts = products.filter(p=>p.isFridge&&parseFloat(p.stock||0)>0);
  const fridgeProfit = fridgeProducts.reduce((s,p)=>{
    const stock=parseFloat(p.stock||0);
    const buyP=p.type==='box'?parseFloat(p.buyPriceUnit||0):parseFloat(p.buyPrice||0);
    return s+(stock*(parseFloat(p.sellPrice||0)-buyP));
  },0);
  const elecBills = DB.get('electricityBills');
  const thisMonth = today().substr(0,7);
  const monthElec = elecBills.filter(b=>b.date&&b.date.startsWith(thisMonth)).reduce((s,b)=>s+parseFloat(b.amount||0),0);
  const fridgeCard = document.getElementById('inv-fridge-elec-card');
  if (fridgeCard) {
    const covered = monthElec>0 ? Math.min(100,(fridgeProfit/monthElec*100)).toFixed(0) : '—';
    fridgeCard.innerHTML = `
      <div class="card-title" style="margin-bottom:12px">🧊⚡ منتجات الثلاجة vs الكهرباء</div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;text-align:center">
        <div style="background:var(--success-light);border-radius:8px;padding:10px">
          <div style="font-size:11px;color:var(--text-muted)">ربح منتجات الثلاجة المتوقع</div>
          <div style="font-size:17px;font-weight:900;color:var(--success)">${fmt(fridgeProfit)} ₪</div>
        </div>
        <div style="background:var(--danger-light);border-radius:8px;padding:10px">
          <div style="font-size:11px;color:var(--text-muted)">كهرباء هذا الشهر</div>
          <div style="font-size:17px;font-weight:900;color:var(--danger)">${fmt(monthElec)} ₪</div>
        </div>
        <div style="background:${fridgeProfit>=monthElec?'var(--success-light)':'var(--warning-light)'};border-radius:8px;padding:10px">
          <div style="font-size:11px;color:var(--text-muted)">تغطية الكهرباء</div>
          <div style="font-size:17px;font-weight:900;color:${fridgeProfit>=monthElec?'var(--success)':'var(--warning)'}">${covered}%</div>
        </div>
      </div>
      ${fridgeProducts.length===0?'<div style="text-align:center;color:var(--text-muted);font-size:12px;margin-top:10px">لا توجد منتجات ثلاجة مضافة — علّم المنتجات بـ 🧊 عند إضافتها</div>':''}`;
  }

  const sortedRows = products.filter(p=>parseFloat(p.stock||0)>0).map(p=>{
    const stock = parseFloat(p.stock||0);
    const buyP  = p.type==='box' ? parseFloat(p.buyPriceUnit||0) : parseFloat(p.buyPrice||0);
    const sellP = parseFloat(p.sellPrice||0);
    const cost  = stock * buyP;
    const sell  = stock * sellP;
    const profit = sell - cost;
    const margin = sell > 0 ? (profit/sell*100) : 0;
    const stockLabel = p.type==='weight' ? `${(stock*1000).toFixed(0)} غ` : `${stock} ${p.unit||'حبة'}`;
    return { name:p.name, isFridge:p.isFridge||false, category:p.category||'—', stockLabel, cost, sell, profit, margin };
  }).sort((a,b)=>b.profit-a.profit);

  document.getElementById('inv-profit-tbody').innerHTML = sortedRows.map(r=>`
    <tr style="${r.isFridge?'background:#f0f9ff':''}" >
      <td><b>${r.name}</b></td>
      <td style="font-size:11px;color:var(--text-muted)">${r.category}</td>
      <td style="text-align:center">${r.isFridge?'🧊':''}</td>
      <td>${r.stockLabel}</td>
      <td style="color:var(--text-muted)">${fmt(r.cost)} ₪</td>
      <td>${fmt(r.sell)} ₪</td>
      <td style="font-weight:700;color:${r.profit>=0?'var(--success)':'var(--danger)'}">${fmt(r.profit)} ₪</td>
      <td><span class="badge ${r.margin>=20?'badge-green':r.margin>=10?'badge-orange':'badge-red'}">${r.margin.toFixed(1)}%</span></td>
    </tr>`).join('') || '<tr><td colspan="8" class="empty-state" style="padding:16px">لا توجد منتجات في المخزون</td></tr>';

  const lowProds = products.filter(p=>p.stock<=p.minStock);
  document.getElementById('low-stock-tbody').innerHTML = lowProds.map(p=>`
    <tr><td>${p.name}</td><td>${p.stock}</td><td>${p.minStock}</td>
    <td><span class="badge ${p.stock<=0?'badge-red':'badge-orange'}">${p.stock<=0?'نفد':'منخفض'}</span></td></tr>`).join('') || '<tr><td colspan="4" class="empty-state" style="padding:16px">لا توجد منتجات منخفضة 🎉</td></tr>';
}
function adjustInventory() {
  const prodId = document.getElementById('adj-product').value;
  const qty = parseInt(document.getElementById('adj-qty').value||0);
  const reason = document.getElementById('adj-reason').value.trim();
  if (!prodId) { showToast('اختر منتجاً'); return; }
  if (!qty) { showToast('أدخل كمية'); return; }
  const products = DB.get('products');
  const idx = products.findIndex(p=>p.id===prodId);
  if (idx===-1) return;
  products[idx].stock = Math.max(0, parseInt(products[idx].stock||0)+qty);
  DB.set('products', products);
  const logs = DB.get('adjLog');
  logs.push({ id:genId(), productId:prodId, productName:products[idx].name, qty, reason, date:today() });
  DB.set('adjLog', logs);
  document.getElementById('adj-qty').value=''; document.getElementById('adj-reason').value='';
  showToast('✅ تم تعديل المخزون');
  renderAdjLog(); renderInventory();
}
function renderAdjLog() {
  const logs = DB.get('adjLog').slice().reverse();
  document.getElementById('adj-log-tbody').innerHTML = logs.map(l=>`
    <tr><td>${l.productName}</td><td style="color:${l.qty>0?'var(--success)':'var(--danger)'}"><b>${l.qty>0?'+':''}${l.qty}</b></td><td>${l.reason||'—'}</td><td>${l.date}</td></tr>`).join('') || '<tr><td colspan="4" class="empty-state" style="padding:16px">لا توجد تعديلات</td></tr>';
}
function togglePurDebt() {
  const t = document.getElementById('pur-paytype').value;
  document.getElementById('pur-debt-note').style.display = t==='debt'?'block':'none';
}
function calcPurchaseUnit() {
  const qty = parseFloat(document.getElementById('pur-qty').value||0);
  const cost = parseFloat(document.getElementById('pur-cost').value||0);
  const unitEl = document.getElementById('pur-unit-cost');
  if (qty>0 && cost>0) unitEl.value = (cost/qty).toFixed(4);
  else unitEl.value = '';
}
function addPurchase() {
  const prodId = document.getElementById('pur-product').value;
  const qty = parseFloat(document.getElementById('pur-qty').value||0);
  const cost = parseFloat(document.getElementById('pur-cost').value||0);
  const supplier = document.getElementById('pur-supplier').value.trim();
  const payType = document.getElementById('pur-paytype').value;
  if (!prodId||qty<=0) { showToast('اختر منتجاً وأدخل كمية'); return; }
  if (!cost) { showToast('أدخل سعر الشراء'); return; }
  const products = DB.get('products');
  const idx = products.findIndex(p=>p.id===prodId);
  if (idx===-1) return;
  // تحديث المخزون
  if (products[idx].type==='weight') products[idx].stock = parseFloat(products[idx].stock||0)+qty;
  else products[idx].stock = parseInt(products[idx].stock||0)+parseInt(qty);
  // تحديث سعر الشراء للوحدة
  const unitCost = cost/qty;
  products[idx].buyPrice = unitCost;
  if (products[idx].type==='box') products[idx].buyPriceUnit = unitCost;
  DB.set('products', products);
  const purchases = DB.get('purchases');
  purchases.push({ id:genId(), productId:prodId, productName:products[idx].name, qty, cost, unitCost, payType, supplier, date:today() });
  DB.set('purchases', purchases);
  // سجّل حركة رأس المال
  const capital = DB.get('capitalMovements');
  capital.push({ id:genId(), type:'purchase', description:`شراء ${products[idx].name} (${qty} وحدة)`, amount:cost, payType, supplier, date:today(), direction:'out' });
  DB.set('capitalMovements', capital);
  ['pur-qty','pur-cost','pur-supplier'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('pur-unit-cost').value='';
  document.getElementById('pur-paytype').value='cash';
  document.getElementById('pur-debt-note').style.display='none';
  showToast(`✅ تم تسجيل الشراء — ${qty} وحدة | ${fmt(cost)} ₪ (${payType==='cash'?'نقدي':payType==='bank'?'بنكي':payType==='wallet'?'محفظة':'دين مورد'})`);
  renderPurchases(); renderInventory();
}
function renderPurchases() {
  const purchases = DB.get('purchases');
  const thisMonth = today().substr(0,7);
  const filterMonth = document.getElementById('pur-filter-month')?.value||'';
  const filterPay = document.getElementById('pur-filter-pay')?.value||'';

  // تحديث فلتر الأشهر
  const months = [...new Set(purchases.map(p=>p.date.substr(0,7)))].sort().reverse();
  const sel = document.getElementById('pur-filter-month');
  if (sel) {
    const cur = sel.value;
    sel.innerHTML = '<option value="">كل الأشهر</option>' + months.map(m=>`<option value="${m}" ${m===cur?'selected':''}>${m}</option>`).join('');
  }

  const total = purchases.reduce((s,p)=>s+parseFloat(p.cost||0),0);
  const month = purchases.filter(p=>p.date.startsWith(thisMonth)).reduce((s,p)=>s+parseFloat(p.cost||0),0);
  const cash = purchases.filter(p=>p.payType==='cash').reduce((s,p)=>s+parseFloat(p.cost||0),0);
  const bank = purchases.filter(p=>p.payType==='bank'||p.payType==='wallet').reduce((s,p)=>s+parseFloat(p.cost||0),0);
  const debt = purchases.filter(p=>p.payType==='debt').reduce((s,p)=>s+parseFloat(p.cost||0),0);
  const el=id=>document.getElementById(id);
  if(el('pur-total')) el('pur-total').textContent=fmt(total)+' ₪';
  if(el('pur-month')) el('pur-month').textContent=fmt(month)+' ₪';
  if(el('pur-cash'))  el('pur-cash').textContent=fmt(cash)+' ₪';
  if(el('pur-bank'))  el('pur-bank').textContent=fmt(bank)+' ₪';
  if(el('pur-debt'))  el('pur-debt').textContent=fmt(debt)+' ₪';

  let filtered = [...purchases];
  if (filterMonth) filtered=filtered.filter(p=>p.date.startsWith(filterMonth));
  if (filterPay) filtered=filtered.filter(p=>p.payType===filterPay);
  filtered.sort((a,b)=>b.date.localeCompare(a.date));

  const payLabels = {cash:'💵 نقدي',bank:'🏦 بنكي',wallet:'👛 محفظة',debt:'📋 دين مورد'};
  document.getElementById('purchases-tbody').innerHTML = filtered.map(p=>`
    <tr>
      <td><b>${p.productName}</b></td>
      <td>${p.qty}</td>
      <td style="font-weight:700;color:var(--danger)">${fmt(p.cost)} ₪</td>
      <td style="color:var(--text-muted)">${p.unitCost?fmt(p.unitCost)+' ₪':'—'}</td>
      <td>${payLabels[p.payType]||p.payType}</td>
      <td>${p.supplier||'—'}</td>
      <td>${p.date}</td>
    </tr>`).join('') || '<tr><td colspan="7" class="empty-state" style="padding:16px">لا توجد مشتريات</td></tr>';
}
function renderCapital() {
  const invoices = DB.get('invoices').filter(i=>i.status!=='pending');
  const purchases = DB.get('purchases');
  const expenses = DB.get('expenses');
  const products = DB.get('products');

  // الوارد: مبيعات نقدية
  const salesCash = invoices.filter(i=>i.payType==='cash').reduce((s,i)=>s+parseFloat(i.total||0),0);
  const salesBank = invoices.filter(i=>i.payType==='bank'&&i.bankType&&i.bankType.includes('bank')).reduce((s,i)=>s+parseFloat(i.total||0),0);
  const salesWallet = invoices.filter(i=>i.payType==='bank'&&i.bankType&&i.bankType.includes('wallet')).reduce((s,i)=>s+parseFloat(i.total||0),0);
  // الصادر: مشتريات
  const purCash = purchases.filter(p=>p.payType==='cash').reduce((s,p)=>s+parseFloat(p.cost||0),0);
  const purBank = purchases.filter(p=>p.payType==='bank').reduce((s,p)=>s+parseFloat(p.cost||0),0);
  const purWallet = purchases.filter(p=>p.payType==='wallet').reduce((s,p)=>s+parseFloat(p.cost||0),0);
  const purDebt = purchases.filter(p=>p.payType==='debt').reduce((s,p)=>s+parseFloat(p.cost||0),0);
  // مصاريف
  const expCash = expenses.reduce((s,e)=>s+parseFloat(e.amount||0),0);
  // قيمة المخزون
  const stockValue = products.reduce((s,p)=>s+parseFloat(p.stock||0)*(p.type==='box'?parseFloat(p.buyPriceUnit||0):parseFloat(p.buyPrice||0)),0);

  const netCash = salesCash - purCash - expCash;
  const netBank = salesBank - purBank;
  const netWallet = salesWallet - purWallet;
  const total = netCash + netBank + netWallet + stockValue - purDebt;

  const el=id=>document.getElementById(id);
  if(el('cap-cash'))          el('cap-cash').textContent=fmt(netCash)+' ₪';
  if(el('cap-bank'))          el('cap-bank').textContent=fmt(netBank)+' ₪';
  if(el('cap-wallet'))        el('cap-wallet').textContent=fmt(netWallet)+' ₪';
  if(el('cap-stock'))         el('cap-stock').textContent=fmt(stockValue)+' ₪';
  if(el('cap-supplier-debt')) el('cap-supplier-debt').textContent=fmt(purDebt)+' ₪';
  if(el('cap-total')) {
    el('cap-total').textContent=fmt(total)+' ₪';
    el('cap-total').style.color=total>=0?'var(--success)':'var(--danger)';
  }

  // جدول حركة الأموال
  const movements = [
    { label:'مبيعات نقدية', in:salesCash, out:0 },
    { label:'مبيعات بنكية', in:salesBank, out:0 },
    { label:'مبيعات محفظة', in:salesWallet, out:0 },
    { label:'مشتريات نقدية', in:0, out:purCash },
    { label:'مشتريات بنكية', in:0, out:purBank },
    { label:'مشتريات محفظة', in:0, out:purWallet },
    { label:'مشتريات بالدين', in:0, out:purDebt },
    { label:'مصاريف المحل', in:0, out:expCash },
  ].filter(m=>m.in>0||m.out>0);
  if(el('cap-movements-tbody')) el('cap-movements-tbody').innerHTML = movements.map(m=>`
    <tr>
      <td>${m.label}</td>
      <td style="color:var(--success);font-weight:700">${m.in>0?fmt(m.in)+' ₪':'—'}</td>
      <td style="color:var(--danger);font-weight:700">${m.out>0?fmt(m.out)+' ₪':'—'}</td>
      <td style="font-weight:700;color:${m.in-m.out>=0?'var(--success)':'var(--danger)'}">${fmt(m.in-m.out)} ₪</td>
    </tr>`).join('');

  // آخر المعاملات
  const allTxns = [
    ...invoices.map(i=>({ date:i.date, desc:`بيع — ${i.customerName||'زبون'}`, amount:i.total, pay:i.payType==='cash'?'💵 نقدي':i.payType==='bank'?'🏦 بنكي':'📋 دين', dir:'in' })),
    ...purchases.map(p=>({ date:p.date, desc:`شراء — ${p.productName}`, amount:p.cost, pay:p.payType==='cash'?'💵 نقدي':p.payType==='bank'?'🏦 بنكي':p.payType==='wallet'?'👛 محفظة':'📋 دين مورد', dir:'out' })),
    ...expenses.map(e=>({ date:e.date, desc:`مصروف — ${e.category}`, amount:e.amount, pay:'💵 نقدي', dir:'out' })),
  ].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,30);
  if(el('cap-txn-count')) el('cap-txn-count').textContent=allTxns.length+' معاملة';
  if(el('cap-txn-tbody')) el('cap-txn-tbody').innerHTML = allTxns.map(t=>`
    <tr>
      <td>${t.date}</td>
      <td style="font-size:12px">${t.desc}</td>
      <td style="font-weight:700;color:${t.dir==='in'?'var(--success)':'var(--danger)'}">
        ${t.dir==='in'?'+':'−'}${fmt(t.amount)} ₪
      </td>
      <td>${t.pay}</td>
      <td>${t.dir==='in'?'<span class="badge badge-green">وارد</span>':'<span class="badge badge-red">صادر</span>'}</td>
    </tr>`).join('') || '<tr><td colspan="5" class="empty-state" style="padding:16px">لا توجد معاملات</td></tr>';
}

// ==================== SERVICES ====================
function calcChargeProfit() {}
function addManualCharge() {
  const fee = parseFloat(document.getElementById('chg-fee').value||0);
  if(!fee || fee<=0) { showToast('أدخل رسوم الخدمة'); return; }
  const customerName = document.getElementById('chg-customer-name').value.trim();
  const payType = document.getElementById('chg-paytype').value || 'cash';
  const charges = DB.get('chargeServices');
  charges.push({ id:genId(), customerName:customerName||'—', amount:fee, collected:fee, profit:fee, payType, date:today(), source:'manual' });
  DB.set('chargeServices', charges);
  document.getElementById('chg-fee').value='';
  document.getElementById('chg-customer-name').value='';
  document.getElementById('chg-paytype').value='cash';
  showToast('✅ تم تسجيل الشحن');
  renderServices();
}
function editCharge(id) {
  const charges = DB.get('chargeServices');
  const c = charges.find(x=>x.id===id);
  if (!c) return;
  document.getElementById('edit-charge-id').value = id;
  document.getElementById('edit-charge-customer').value = c.customerName||'';
  document.getElementById('edit-charge-fee').value = fmt(c.profit||c.amount||0);
  openModal('modal-edit-charge');
}
function submitEditCharge() {
  const id = document.getElementById('edit-charge-id').value;
  const fee = parseFloat(document.getElementById('edit-charge-fee').value||0);
  if (!fee || fee<=0) { showToast('أدخل رسوم صحيحة'); return; }
  const customerName = document.getElementById('edit-charge-customer').value.trim();
  const charges = DB.get('chargeServices');
  const idx = charges.findIndex(c=>c.id===id);
  if (idx===-1) return;
  charges[idx].customerName = customerName||'—';
  charges[idx].amount = fee;
  charges[idx].collected = fee;
  charges[idx].profit = fee;
  DB.set('chargeServices', charges);
  closeModal('modal-edit-charge');
  showToast('✅ تم تعديل عملية الشحن');
  renderServices();
}
function deleteCharge(id) {
  if (!confirm('حذف هذه العملية نهائياً؟')) return;
  const charges = DB.get('chargeServices');
  DB.set('chargeServices', charges.filter(c=>c.id!==id));
  showToast('✅ تم الحذف');
  renderServices();
}
function renderServices() {
  const charges = DB.get('chargeServices');
  const thisMonth = today().substr(0,7);
  const monthCharges = charges.filter(c=>c.date&&c.date.startsWith(thisMonth));
  const cProfit = charges.reduce((s,x)=>s+parseFloat(x.profit||0),0);
  const monthProfit = monthCharges.reduce((s,x)=>s+parseFloat(x.profit||0),0);
  const cCount = document.getElementById('srv-charge-count');
  const cRev = document.getElementById('srv-charge-rev');
  const cNet = document.getElementById('srv-net-profit');
  if(cCount) cCount.textContent = charges.length;
  if(cRev) cRev.textContent = fmt(cProfit)+' ₪';
  if(cNet) cNet.textContent = fmt(monthProfit)+' ₪';
  const chargeRows = charges.slice().reverse();
  document.getElementById('charge-count-badge').textContent = chargeRows.length + ' عملية';
  const payBadgeCharge = {cash:'<span class="badge badge-green">نقدي</span>',bank:'<span class="badge badge-blue">بنكي</span>',debt:'<span class="badge badge-red">دين</span>'};
  document.getElementById('charge-sales-tbody').innerHTML = chargeRows.map(c=>`
    <tr>
      <td><b>${c.customerName||'—'}</b></td>
      <td style="font-weight:700;color:var(--success)">${fmt(c.profit||c.amount)} ₪</td>
      <td>${payBadgeCharge[c.payType]||'<span class="badge badge-gray">—</span>'}</td>
      <td>${c.source==='invoice'?'<span class="badge badge-blue">فاتورة</span>':'<span class="badge badge-gray">يدوي</span>'}</td>
      <td>${c.date}</td>
      <td style="display:flex;gap:4px">
        <button class="btn btn-ghost btn-sm" onclick="editCharge('${c.id}')">✏️</button>
        <button class="btn btn-danger btn-sm" onclick="deleteCharge('${c.id}')">🗑️</button>
      </td>
    </tr>`).join('') || '<tr><td colspan="6" class="empty-state" style="padding:16px">لا توجد عمليات شحن</td></tr>';
}

// ==================== DEBTS ====================
// ==================== BANK RECONCILIATION ====================
let _bankRawText = '';

function openBankReconciliation() {
  _bankRawText = '';
  document.getElementById('bank-file-name').textContent = '';
  document.getElementById('bank-parse-status').style.display = 'none';
  document.getElementById('bank-analyze-btn').disabled = true;
  document.getElementById('bank-analyze-btn').style.opacity = '0.5';
  document.getElementById('bank-file-input').value = '';
  document.getElementById('reconcile-step1').style.display = 'block';
  document.getElementById('reconcile-step2').style.display = 'none';
  openModal('modal-bank-reconcile');
}

async function handleBankFile(input) {
  const file = input.files[0];
  if (!file) return;
  document.getElementById('bank-file-name').textContent = '⏳ جاري قراءة الملف: ' + file.name;
  const status = document.getElementById('bank-parse-status');
  status.style.display = 'block';
  status.innerHTML = '⏳ جاري قراءة الملف...';

  try {
    const ext = file.name.split('.').pop().toLowerCase();
    if (ext === 'csv') {
      const text = await file.text();
      _bankRawText = text;
    } else if (ext === 'xlsx' || ext === 'xls') {
      // قراءة Excel باستخدام SheetJS من CDN
      const buf = await file.arrayBuffer();
      if (!window.XLSX) {
        await loadScript('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js');
      }
      const wb = XLSX.read(buf, { type:'array' });
      const ws = wb.Sheets[wb.SheetNames[0]];
      _bankRawText = XLSX.utils.sheet_to_csv(ws);
    } else if (ext === 'pdf') {
      // قراءة PDF باستخدام PDF.js
      if (!window.pdfjsLib) {
        await loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
      }
      const buf = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
      let fullText = '';
      for (let p = 1; p <= pdf.numPages; p++) {
        const page = await pdf.getPage(p);
        const content = await page.getTextContent();
        // ترتيب العناصر حسب الموضع (y ثم x) للحصول على أسطر صحيحة
        const items = content.items.sort((a,b) => {
          const dy = Math.abs(b.transform[5] - a.transform[5]);
          if (dy > 5) return b.transform[5] - a.transform[5];
          return a.transform[4] - b.transform[4];
        });
        let lastY = null;
        items.forEach(item => {
          if (lastY !== null && Math.abs(item.transform[5] - lastY) > 5) fullText += '\n';
          fullText += item.str + ' ';
          lastY = item.transform[5];
        });
        fullText += '\n';
      }
      _bankRawText = fullText;
    }

    const lineCount = _bankRawText.split('\n').filter(l=>l.trim()).length;
    status.innerHTML = `✅ تم قراءة الملف — <b>${lineCount}</b> سطر`;
    document.getElementById('bank-file-name').textContent = '✅ ' + file.name;
    document.getElementById('bank-analyze-btn').disabled = false;
    document.getElementById('bank-analyze-btn').style.opacity = '1';
  } catch(e) {
    status.innerHTML = `❌ خطأ في قراءة الملف: ${e.message}`;
    console.error(e);
  }
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src; s.onload = resolve; s.onerror = reject;
    document.head.appendChild(s);
  });
}

function parseBankStatement() {
  const text = _bankRawText;
  if (!text.trim()) { showToast('ارفع ملف الكشف أولاً'); return; }

  // استخراج الأسطر التي تحتوي مبالغ
  const lines = text.split('\n').map(l=>l.trim()).filter(l=>l.length>2);
  const bankEntries = [];

  lines.forEach(line => {
    // استخراج المبالغ — أرقام عشرية بأشكال مختلفة
    const amountMatch = line.match(/[\d,]+\.?\d{0,2}/g);
    if (!amountMatch) return;
    const amounts = amountMatch.map(a=>parseFloat(a.replace(/,/g,''))).filter(a=>a>0&&a<1000000);
    if (!amounts.length) return;
    const amount = amounts.find(a=>a>1) || amounts[0];

    // استخراج التاريخ
    const datePatterns = [
      /\d{4}-\d{2}-\d{2}/,
      /\d{2}\/\d{2}\/\d{4}/,
      /\d{2}\/\d{2}\/\d{2}/,
      /\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{4}/i,
      /(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{1,2}\s+\d{4}/i
    ];
    let date = null;
    for (const p of datePatterns) {
      const m = line.match(p);
      if (m) { date = m[0]; break; }
    }

    // استخراج الاسم — ما تبقى بعد حذف الأرقام والتواريخ
    let name = line
      .replace(/\d{4}-\d{2}-\d{2}/g,'')
      .replace(/\d{2}\/\d{2}\/\d{4}/g,'')
      .replace(/\d{2}\/\d{2}\/\d{2}/g,'')
      .replace(/(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{1,2}\s+\d{4}/gi,'')
      .replace(/[\d,]+\.?\d{0,2}/g,'')
      .replace(/[|،,\-_/\\]/g,' ')
      .replace(/\s+/g,' ').trim();

    if (name.length > 1 && amount > 0) {
      bankEntries.push({ name, amount, date: date||'—', raw: line });
    }
  });

  if (!bankEntries.length) {
    showToast('⚠️ لم يُعثر على معاملات. تأكد من صيغة الكشف');
    return;
  }

  // مطابقة مع الحوالات الآجلة
  const pending = DB.get('invoices').filter(i=>i.status==='pending');
  const matchResults = [];
  const usedPendingIds = new Set();

  bankEntries.forEach(entry => {
    // بحث عن تطابق بالمبلغ والاسم
    let bestMatch = null;
    let bestScore = 0;

    pending.forEach(inv => {
      if (usedPendingIds.has(inv.id)) return;
      const amountMatch = Math.abs(parseFloat(inv.total) - entry.amount) < 0.5;
      if (!amountMatch) return;

      // مطابقة الاسم — عربي وإنجليزي
      const invName = (inv.customerName||'').toLowerCase();
      const entryName = entry.name.toLowerCase();
      const invNameParts = invName.split(/\s+/);
      const entryNameParts = entryName.split(/\s+/);

      let nameScore = 0;
      // تطابق جزئي
      entryNameParts.forEach(ep => {
        invNameParts.forEach(ip => {
          if (ep.length>2 && ip.length>2) {
            if (ep===ip) nameScore += 2;
            else if (ep.includes(ip)||ip.includes(ep)) nameScore += 1;
          }
        });
      });

      const score = (amountMatch?10:0) + nameScore;
      if (score > bestScore) { bestScore=score; bestMatch=inv; }
    });

    matchResults.push({ entry, match: bestMatch, score: bestScore, confirmed: bestScore>=10, invId: bestMatch?.id });
    if (bestMatch && bestScore>=10) usedPendingIds.add(bestMatch.id);
  });

  // عرض النتائج
  const matched = matchResults.filter(r=>r.confirmed).length;
  const unmatched = matchResults.filter(r=>!r.confirmed).length;
  const totalMatched = matchResults.filter(r=>r.confirmed).reduce((s,r)=>s+r.entry.amount,0);

  document.getElementById('reconcile-summary').innerHTML = `
    <div class="stat-card green"><div class="label">✅ متطابق</div><div class="value">${matched}</div><div class="sub">${fmt(totalMatched)} ₪</div></div>
    <div class="stat-card orange"><div class="label">❓ غير متطابق</div><div class="value">${unmatched}</div></div>
    <div class="stat-card blue"><div class="label">إجمالي الكشف</div><div class="value">${bankEntries.length}</div><div class="sub">معاملة</div></div>`;

  document.getElementById('reconcile-results').innerHTML = matchResults.map((r,i)=>`
    <div style="border:1px solid ${r.confirmed?'var(--success)':'var(--border)'};border-radius:8px;padding:12px;margin-bottom:10px;background:${r.confirmed?'#f0fdf4':'var(--surface)'}">
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
        <input type="checkbox" id="rec-cb-${i}" ${r.confirmed?'checked':''} style="width:16px;height:16px;cursor:pointer" ${r.match?'':'disabled'}>
        <div style="flex:1">
          <div style="font-size:13px;font-weight:700">${r.entry.name} — <span style="color:var(--success)">${fmt(r.entry.amount)} ₪</span> <span style="font-size:11px;color:var(--text-muted)">${r.entry.date}</span></div>
          ${r.match
            ? `<div style="font-size:12px;color:var(--success);margin-top:3px">✅ يطابق: <b>${r.match.customerName}</b> — ${fmt(r.match.total)} ₪ — فاتورة #${r.match.id}</div>`
            : `<div style="font-size:12px;color:var(--danger);margin-top:3px">❌ لا يوجد تطابق في الحوالات الآجلة</div>`
          }
        </div>
        ${r.confirmed?'<span class="badge badge-green">متطابق</span>':'<span class="badge badge-gray">غير متطابق</span>'}
      </div>
      <div style="font-size:10px;color:var(--text-muted);margin-top:6px;font-family:monospace;direction:ltr">${r.entry.raw}</div>
      ${r.match && !r.confirmed ? `
        <div style="margin-top:8px;font-size:12px">
          <label>مطابقة يدوية مع: </label>
          <select id="rec-manual-${i}" style="font-size:12px;padding:4px;border-radius:6px;border:1px solid var(--border);font-family:inherit">
            <option value="">— اختر حوالة —</option>
            ${DB.get('invoices').filter(p=>p.status==='pending').map(p=>`<option value="${p.id}">${p.customerName} — ${fmt(p.total)} ₪</option>`).join('')}
          </select>
          <button class="btn btn-ghost btn-sm" style="margin-right:4px" onclick="manualMatch(${i})">✓ ربط</button>
        </div>`: r.match ? '' : `
        <div style="margin-top:8px;font-size:12px">
          <label>ربط يدوي: </label>
          <select id="rec-manual-${i}" style="font-size:12px;padding:4px;border-radius:6px;border:1px solid var(--border);font-family:inherit">
            <option value="">— اختر حوالة —</option>
            ${DB.get('invoices').filter(p=>p.status==='pending').map(p=>`<option value="${p.id}">${p.customerName} — ${fmt(p.total)} ₪</option>`).join('')}
          </select>
          <button class="btn btn-ghost btn-sm" style="margin-right:4px" onclick="manualMatch(${i})">✓ ربط</button>
        </div>`}
    </div>`).join('');

  // حفظ النتائج للاستخدام عند التأكيد
  window._reconcileResults = matchResults;
  document.getElementById('reconcile-step1').style.display = 'none';
  document.getElementById('reconcile-step2').style.display = 'block';
}

function manualMatch(idx) {
  const sel = document.getElementById(`rec-manual-${idx}`);
  if (!sel || !sel.value) return;
  window._reconcileResults[idx].match = DB.get('invoices').find(i=>i.id===sel.value);
  window._reconcileResults[idx].invId = sel.value;
  window._reconcileResults[idx].confirmed = true;
  document.getElementById(`rec-cb-${idx}`).checked = true;
  showToast('✅ تم الربط اليدوي');
}

function confirmMatchedTransfers() {
  const results = window._reconcileResults || [];
  let count = 0;
  results.forEach((r,i) => {
    const cb = document.getElementById(`rec-cb-${i}`);
    if (!cb || !cb.checked || !r.match) return;
    confirmTransfer(r.match.id, true);
    count++;
  });
  closeModal('modal-bank-reconcile');
  showToast(`✅ تم تأكيد ${count} حوالة من كشف البنك`);
  renderDebts();
}

function confirmTransfer(id, silent=false) {
  if (!silent && !confirm('تأكيد استلام هذه الحوالة البنكية وتسجيلها كمدفوعة؟')) return;
  const invoices = DB.get('invoices');
  const idx = invoices.findIndex(i=>i.id===id);
  if (idx===-1) return;
  invoices[idx].status = 'paid';
  invoices[idx].confirmedAt = today();
  DB.set('invoices', invoices);
  if (!silent) {
    closeModal('modal-invoice-detail');
    showToast('✅ تم تأكيد الحوالة وتسجيلها كمدفوعة');
    renderInvoices();
    renderDebts();
    renderDashboard();
  }
}
function showCreditsCustomers() {
  const customers = DB.get('customers').filter(c => parseFloat(c.credit||0) > 0);
  const tbody = document.getElementById('credits-customers-tbody');
  tbody.innerHTML = customers.sort((a,b)=>b.credit-a.credit).map(c=>`
    <tr>
      <td><b>${c.name}</b></td>
      <td style="color:var(--text-muted)">${c.phone||'—'}</td>
      <td style="font-weight:700;color:var(--success);font-size:15px">${fmt(c.credit)} ₪</td>
      <td><button class="btn btn-ghost btn-sm" onclick="closeModal('modal-credits-customers');showCustomerDetail('${c.id}')">التفاصيل</button></td>
    </tr>`).join('') || '<tr><td colspan="4" class="empty-state" style="padding:20px">لا يوجد عملاء أصحاب رصيد</td></tr>';
  openModal('modal-credits-customers');
}
function renderDebts() {
  const customers = DB.get('customers').filter(c=>parseFloat(c.debt||0)>0||parseFloat(c.credit||0)>0).sort((a,b)=>b.debt-a.debt);
  const totalDebt = customers.reduce((s,c)=>s+parseFloat(c.debt||0),0);
  const totalCredit = customers.reduce((s,c)=>s+parseFloat(c.credit||0),0);
  const debtors = customers.filter(c=>parseFloat(c.debt||0)>0).length;
  document.getElementById('debts-total').textContent = fmt(totalDebt)+' ₪';
  document.getElementById('debts-count').textContent = debtors;
  document.getElementById('credits-total').textContent = fmt(totalCredit)+' ₪';

  // حساب توزيع الأموال — بنك ومحفظة منفصلين
  const allInvoices = DB.get('invoices');
  const cashInvoices = allInvoices.filter(i=>i.payType==='cash'&&i.status==='paid');
  const cashTotal = cashInvoices.reduce((s,i)=>s+parseFloat(i.total||0),0);
  // بنك مؤكد
  const bankConfirmedInv = allInvoices.filter(i=>i.payType==='bank'&&i.status==='paid'&&i.bankType&&i.bankType.includes('bank')&&!i.bankType.startsWith('pending'));
  const bankTotal = bankConfirmedInv.reduce((s,i)=>s+parseFloat(i.total||0),0);
  // محفظة مؤكدة
  const walletConfirmedInv = allInvoices.filter(i=>i.payType==='bank'&&i.status==='paid'&&i.bankType&&i.bankType.includes('wallet')&&!i.bankType.startsWith('pending'));
  const walletTotal = walletConfirmedInv.reduce((s,i)=>s+parseFloat(i.total||0),0);
  // حوالات آجلة — بنك
  const pendingBankInv = allInvoices.filter(i=>i.status==='pending'&&i.bankType&&i.bankType.includes('bank'));
  const pendingBankTotal = pendingBankInv.reduce((s,i)=>s+parseFloat(i.total||0),0);
  // حوالات آجلة — محفظة
  const pendingWalletInv = allInvoices.filter(i=>i.status==='pending'&&i.bankType&&i.bankType.includes('wallet'));
  const pendingWalletTotal = pendingWalletInv.reduce((s,i)=>s+parseFloat(i.total||0),0);
  const pendingInvs = allInvoices.filter(i=>i.status==='pending');
  const pendingTotal = pendingInvs.reduce((s,i)=>s+parseFloat(i.total||0),0);
  const allCustomers2 = DB.get('customers');
  const totalUnpaidDebt = allCustomers2.reduce((s,c)=>s+parseFloat(c.debt||0),0);

  const elCash = document.getElementById('balance-cash');
  const elBank = document.getElementById('balance-bank');
  const elWallet = document.getElementById('balance-wallet');
  const elPendingBank = document.getElementById('balance-pending-bank');
  const elPendingWallet = document.getElementById('balance-pending-wallet');
  const elDebtUnpaid = document.getElementById('balance-debt-unpaid');
  if(elCash) elCash.textContent = fmt(cashTotal)+' ₪';
  if(elBank) elBank.textContent = fmt(bankTotal)+' ₪';
  if(elWallet) elWallet.textContent = fmt(walletTotal)+' ₪';
  if(elPendingBank) elPendingBank.textContent = fmt(pendingBankTotal)+' ₪';
  if(elPendingWallet) elPendingWallet.textContent = fmt(pendingWalletTotal)+' ₪';
  if(elDebtUnpaid) elDebtUnpaid.textContent = fmt(totalUnpaidDebt)+' ₪';

  document.getElementById('debts-tbody').innerHTML = customers.map(c=>`
    <tr>
      <td><b>${c.name}</b>${c.prevDebt>0?`<br><small style="color:var(--warning)">منها سابق: ${fmt(c.prevDebt)} ₪</small>`:''}</td>
      <td>${c.phone||'—'}</td>
      <td style="color:var(--danger);font-weight:700">${fmt(c.debt)} ₪</td>
      <td style="color:var(--success);font-weight:700">${fmt(c.credit||0)} ₪</td>
      <td style="font-weight:700;color:${parseFloat(c.debt||0)-parseFloat(c.credit||0)>0?'var(--danger)':'var(--success)'}">
        ${fmt(Math.abs(parseFloat(c.debt||0)-parseFloat(c.credit||0)))} ₪ ${parseFloat(c.debt||0)-parseFloat(c.credit||0)>0?'دين':'رصيد'}
      </td>
      <td><button class="btn btn-primary btn-sm" onclick="showCustomerDetail('${c.id}')">التفاصيل</button></td>
    </tr>`).join('') || '<tr><td colspan="6" class="empty-state" style="padding:20px">لا توجد ديون أو أرصدة 🎉</td></tr>';

  // Pending bank transfers
  const pendingCountEl = document.getElementById('debts-pending-count');
  const pendingTotalEl = document.getElementById('debts-pending-total');
  if (pendingCountEl) pendingCountEl.textContent = pendingInvs.length;
  if (pendingTotalEl) pendingTotalEl.textContent = fmt(pendingTotal)+' ₪';
  const tbody = document.getElementById('pending-transfers-tbody');
  const emptyEl = document.getElementById('pending-transfers-empty');
  const tableEl = document.getElementById('pending-transfers-table');
  if (tbody) {
    if (!pendingInvs.length) {
      if (emptyEl) emptyEl.style.display='block';
      if (tableEl) tableEl.style.display='none';
    } else {
      if (emptyEl) emptyEl.style.display='none';
      if (tableEl) tableEl.style.display='';
      tbody.innerHTML = pendingInvs.slice().reverse().map(inv=>`
        <tr style="background:#fffbeb">
          <td><b>${inv.customerName||'زبون زائر'}</b></td>
          <td style="font-weight:700;color:var(--warning)">${fmt(inv.total)} ₪</td>
          <td><code style="font-size:12px">${inv.bankRef||'—'}</code></td>
          <td>${inv.date}</td>
          <td style="font-size:12px;color:var(--text-muted)">${inv.note||'—'}</td>
          <td>
            <button class="btn btn-sm" style="background:var(--success-light);color:var(--success);border:none;cursor:pointer;font-family:Cairo,sans-serif;font-size:12px;font-weight:700;border-radius:6px;padding:6px 12px" onclick="confirmTransfer('${inv.id}')">✅ تأكيد الاستلام</button>
          </td>
        </tr>`).join('');
    }
  }
}

// ==================== PROFITS ====================
function switchProfitTab(tab, el) {
  ['summary','daily','monthly'].forEach(t=>document.getElementById('profit-tab-'+t).style.display='none');
  document.getElementById('profit-tab-'+tab).style.display='block';
  document.querySelectorAll('#page-profits .page-tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  if (tab==='daily') { document.getElementById('profit-date').value=today(); renderDailyProfit(); }
  if (tab==='monthly') { document.getElementById('profit-month').value=today().substr(0,7); renderMonthlyProfit(); }
}
function renderProfits() {
  const invoices = DB.get('invoices').filter(i=>i.status!=='pending');
  const expenses = DB.get('expenses');
  const totalSales = invoices.reduce((s,i)=>s+parseFloat(i.total||0),0);
  const totalCost = invoices.reduce((s,i)=>s+parseFloat(i.costTotal||0),0);
  const grossProfit = totalSales - totalCost;
  const totalExpenses = expenses.reduce((s,e)=>s+parseFloat(e.amount||0),0);
  const net = grossProfit - totalExpenses;
  const margin = totalSales>0?(net/totalSales*100):0;
  document.getElementById('pf-total-sales').textContent = fmt(totalSales)+' ₪';
  document.getElementById('pf-total-cost').textContent = fmt(totalCost)+' ₪';
  document.getElementById('pf-net').textContent = fmt(net)+' ₪';
  document.getElementById('pf-net').style.color = net>=0?'var(--success)':'var(--danger)';
  document.getElementById('pf-margin').textContent = margin.toFixed(1)+'%';
  // إضافة بطاقة المصاريف لو موجودة
  const expCard = document.getElementById('pf-expenses-card');
  if (expCard) {
    expCard.innerHTML = `
      <div class="stats-grid" style="grid-template-columns:1fr 1fr 1fr;margin-bottom:16px">
        <div class="stat-card"><div class="label">إجمالي ربح المبيعات</div><div class="value" style="color:var(--success)">${fmt(grossProfit)} ₪</div></div>
        <div class="stat-card red"><div class="label">إجمالي مصاريف المحل</div><div class="value">${fmt(totalExpenses)} ₪</div></div>
        <div class="stat-card ${net>=0?'green':'red'}"><div class="label">صافي الربح الحقيقي</div><div class="value" style="color:${net>=0?'var(--success)':'var(--danger)'}">${fmt(net)} ₪</div></div>
      </div>`;
  }
  const breakdown={};
  invoices.forEach(inv=>{
    (inv.items||[]).forEach(item=>{
      const t=item.type||'single';
      if(!breakdown[t])breakdown[t]={sales:0,cost:0};
      breakdown[t].sales+=item.qty*item.price;
      breakdown[t].cost+=item.qty*(item.buyPrice||0);
    });
  });
  const types={single:'منتجات مفردة',box:'كراتين',card:'بطاقات إنترنت',charge_service:'شحن هاتف',weight:'بيع بالوزن'};
  document.getElementById('profit-breakdown-tbody').innerHTML = Object.entries(breakdown).map(([t,v])=>`
    <tr><td>${types[t]||t}</td><td>${fmt(v.sales)} ₪</td><td>${fmt(v.cost)} ₪</td><td style="color:var(--success);font-weight:700">${fmt(v.sales-v.cost)} ₪</td></tr>`).join('') || '<tr><td colspan="4" class="empty-state" style="padding:20px">لا توجد بيانات</td></tr>';
}
function renderDailyProfit() {
  const date = document.getElementById('profit-date').value||today();
  const invoices = DB.get('invoices').filter(i=>i.date===date&&i.status!=='pending');
  const sales=invoices.reduce((s,i)=>s+parseFloat(i.total||0),0);
  const cost=invoices.reduce((s,i)=>s+parseFloat(i.costTotal||0),0);
  const net=sales-cost;
  document.getElementById('daily-profit-content').innerHTML=`
    <div class="stats-grid" style="margin-bottom:16px">
      <div class="stat-card"><div class="label">المبيعات</div><div class="value green">${fmt(sales)} ₪</div></div>
      <div class="stat-card"><div class="label">التكاليف</div><div class="value red">${fmt(cost)} ₪</div></div>
      <div class="stat-card"><div class="label">صافي الربح</div><div class="value blue">${fmt(net)} ₪</div></div>
    </div>
    <div class="table-wrap"><table>
      <thead><tr><th>#</th><th>العميل</th><th>المبلغ</th><th>الدفع</th><th>الربح</th></tr></thead>
      <tbody>${invoices.map(inv=>`
        <tr><td>#${inv.id}</td><td>${inv.customerName||'زبون زائر'}</td><td>${fmt(inv.total)} ₪</td><td>${inv.payType}</td><td style="color:var(--success)">${fmt(inv.profit||0)} ₪</td></tr>`).join('')||'<tr><td colspan="5" class="empty-state" style="padding:16px">لا توجد فواتير</td></tr>'}
      </tbody></table></div>`;
}
function renderMonthlyProfit() {
  const month = document.getElementById('profit-month').value||today().substr(0,7);
  const invoices = DB.get('invoices').filter(i=>i.date&&i.date.startsWith(month)&&i.status!=='pending');
  const sales=invoices.reduce((s,i)=>s+parseFloat(i.total||0),0);
  const cost=invoices.reduce((s,i)=>s+parseFloat(i.costTotal||0),0);
  const net=sales-cost;
  document.getElementById('monthly-profit-content').innerHTML=`
    <div class="stats-grid" style="margin-bottom:16px">
      <div class="stat-card"><div class="label">إجمالي المبيعات</div><div class="value green">${fmt(sales)} ₪</div></div>
      <div class="stat-card"><div class="label">إجمالي التكاليف</div><div class="value red">${fmt(cost)} ₪</div></div>
      <div class="stat-card"><div class="label">صافي الربح الشهري</div><div class="value blue">${fmt(net)} ₪</div></div>
      <div class="stat-card"><div class="label">عدد الفواتير</div><div class="value">${invoices.length}</div></div>
    </div>`;
}

// ==================== DASHBOARD ====================
function renderDashboard() {
  const invoices = DB.get('invoices');
  const todayInvs = invoices.filter(i=>i.date===today());
  const todaySales = todayInvs.reduce((s,i)=>s+parseFloat(i.total||0),0);
  document.getElementById('stat-today-sales').textContent = fmt(todaySales)+' ₪';
  document.getElementById('stat-today-count').textContent = todayInvs.length+' فاتورة';
  const customers = DB.get('customers');
  const totalDebt = customers.reduce((s,c)=>s+parseFloat(c.debt||0),0);
  const debtors = customers.filter(c=>c.debt>0).length;
  document.getElementById('stat-total-debt').textContent = fmt(totalDebt)+' ₪';
  // Also refresh pending count on dashboard if element exists
  const pendingAll = DB.get('invoices').filter(i=>i.status==='pending');
  const pdEl = document.getElementById('debts-pending-count');
  if(pdEl) pdEl.textContent = pendingAll.length;
  const ptEl = document.getElementById('debts-pending-total');
  if(ptEl) ptEl.textContent = fmt(pendingAll.reduce((s,i)=>s+parseFloat(i.total||0),0))+' ₪';
  document.getElementById('stat-debt-count').textContent = debtors+' عميل';
  const products = DB.get('products');
  const lowStock = products.filter(p=>p.stock<=p.minStock).length;
  document.getElementById('stat-low-stock').textContent = lowStock;
  const thisMonth = today().substr(0,7);
  const monthInvs = invoices.filter(i=>i.date&&i.date.startsWith(thisMonth)&&i.status!=='pending');
  const monthProfit = monthInvs.reduce((s,i)=>s+parseFloat(i.profit||0),0);
  document.getElementById('stat-month-profit').textContent = fmt(monthProfit)+' ₪';
  const lastInvs = invoices.slice(-5).reverse();
  const payBadge={cash:'<span class="badge badge-green">نقدي</span>',debt:'<span class="badge badge-red">دين</span>',bank:'<span class="badge badge-blue">بنكي</span>'};
  document.getElementById('dash-invoices').querySelector('tbody').innerHTML = lastInvs.map(inv=>`
    <tr><td>${inv.customerName||'زبون زائر'}</td><td>${fmt(inv.total)} ₪</td><td>${payBadge[inv.payType]||inv.payType}</td><td>${inv.date}</td></tr>`).join('') || '<tr><td colspan="4" class="empty-state" style="padding:12px">لا توجد فواتير</td></tr>';
  const topDebts = customers.filter(c=>c.debt>0).sort((a,b)=>b.debt-a.debt).slice(0,5);
  document.getElementById('dash-debts').querySelector('tbody').innerHTML = topDebts.map(c=>`
    <tr><td>${c.name}</td><td style="color:var(--danger);font-weight:700">${fmt(c.debt)} ₪</td></tr>`).join('') || '<tr><td colspan="2" class="empty-state" style="padding:12px">لا توجد ديون 🎉</td></tr>';
}

// ==================== SETTINGS ====================
function loadSettings() {
  const s = DB.getSingle('settings');
  document.getElementById('store-name-input').value = s.storeName||'سوبرماركت بلس';
}
function saveSettings() {
  const storeName = document.getElementById('store-name-input').value.trim()||'سوبرماركت بلس';
  DB.setSingle('settings', { storeName });
  showToast('✅ تم حفظ الإعدادات');
}
function resetData(type) {
  const msgs = {
    invoices:'⚠️ سيتم حذف كل الفواتير نهائياً. هل أنت متأكد؟',
    products:'⚠️ سيتم حذف كل المنتجات نهائياً. هل أنت متأكد؟',
    customers:'⚠️ سيتم حذف كل العملاء نهائياً. هل أنت متأكد؟',
    all:'🔥 سيتم حذف كل البيانات (فواتير، منتجات، عملاء، تسجيلات). هذا لا يمكن التراجع عنه! هل أنت متأكد 100%؟'
  };
  if (!confirm(msgs[type])) return;
  if (type==='all') {
    if (!confirm('تأكيد أخير: مسح كل شيء؟')) return;
    ['invoices','products','customers','adjLog','purchases','chargeServices','serviceSales','debtPayments','returns','expenses','electricityBills','internetBills','capitalMovements'].forEach(k=>DB.set(k,[]));
    showToast('🔥 تم مسح كل البيانات. البرنامج جاهز للبداية من جديد.');
  } else if (type==='invoices') {
    DB.set('invoices',[]);
    // Reset customer debts
    const customers = DB.get('customers');
    customers.forEach(c=>{ c.debt=0; });
    DB.set('customers',customers);
    showToast('✅ تم مسح كل الفواتير');
  } else if (type==='products') {
    DB.set('products',[]);
    showToast('✅ تم مسح كل المنتجات');
  } else if (type==='customers') {
    DB.set('customers',[]);
    showToast('✅ تم مسح كل العملاء');
  }
  renderDashboard();
}


// تحديث الصفحة المفتوحة عند وصول تغييرات من جهاز آخر (لا يلمس النماذج المفتوحة)
window.refreshActivePage = function() {
  try { runAlertChecks(); } catch (e) {}
  const el = document.querySelector('.page.active'); if (!el) return;
  const id = el.id.replace('page-','');
  const f = {dashboard:()=>renderDashboard(), invoices:()=>renderInvoices(), customers:()=>renderCustomers(), products:()=>renderProducts(),
    inventory:()=>renderInventory(), services:()=>renderServices(), expenses:()=>renderExpenses(), debts:()=>renderDebts(),
    profits:()=>renderProfits(), pos:()=>renderPosProducts()}[id];
  if (f) f();
};
// وضع أوفلاين: الـ Service Worker يحفظ التطبيق كاملاً على الجهاز
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(e => console.warn('SW:', e)));
}

// ==================== NOTIFICATIONS (إشعارات الجهاز) ====================
const NOTIF_KEY = 'sm_notif_prefs', NOTIF_SEEN = 'sm_notif_seen';
function notifPrefs() {
  let p = {}; try { p = JSON.parse(localStorage.getItem(NOTIF_KEY) || '{}'); } catch (e) {}
  return Object.assign({ on:false, lowStock:true, debtLimit:true, pending:true, remoteInvoice:true }, p);
}
function notifSupported() { return typeof Notification !== 'undefined'; }
function notifActive() { return notifSupported() && Notification.permission === 'granted' && notifPrefs().on; }
// force=true يتجاوز شرط "التطبيق مخفي". بدونه: لا نزعجك بإشعار والتطبيق أمامك (التنبيه الداخلي يكفي)
async function notify(title, body, tag, opts) {
  opts = opts || {};
  if (!notifActive()) return false;
  if (!opts.force && !document.hidden) return false;
  if (tag) {
    let seen = {}; try { seen = JSON.parse(localStorage.getItem(NOTIF_SEEN) || '{}'); } catch (e) {}
    const now = Date.now(), cool = opts.cool || 12 * 3600 * 1000;
    if (seen[tag] && now - seen[tag] < cool) return false;
    seen[tag] = now;
    Object.keys(seen).forEach(k => { if (now - seen[k] > 7 * 86400000) delete seen[k]; });
    try { localStorage.setItem(NOTIF_SEEN, JSON.stringify(seen)); } catch (e) {}
  }
  const o = { body, icon:'icon-192.png', badge:'icon-192.png', tag: tag || undefined, dir:'rtl', lang:'ar', vibrate:[120,60,120] };
  try {
    const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration();
    if (reg && reg.showNotification) { await reg.showNotification(title, o); return true; }
  } catch (e) {}
  try { new Notification(title, o); return true; } catch (e) { return false; }
}
function _hashIds(ids) { let h = 0; ids.sort().join(',').split('').forEach(c => { h = (h * 31 + c.charCodeAt(0)) | 0; }); return ids.length + ':' + h; }
function _stockLabel(x) { return x.type === 'weight' ? (parseFloat(x.stock||0) * 1000).toFixed(0) + ' غ' : String(x.stock); }
function _names(list, f) { return list.slice(0, 5).map(f).join('، ') + (list.length > 5 ? ' و' + (list.length - 5) + ' أخرى' : ''); }
function runAlertChecks() {
  if (!notifActive()) return;
  const p = notifPrefs();
  try {
    if (p.lowStock) {
      const low = DB.get('products').filter(x => parseFloat(x.stock||0) <= parseFloat(x.minStock||0));
      const out = low.filter(x => parseFloat(x.stock||0) <= 0), few = low.filter(x => parseFloat(x.stock||0) > 0);
      if (out.length) notify('⚠️ نفد المخزون (' + out.length + ')', _names(out, x => x.name), 'out:' + _hashIds(out.map(x => x.id)));
      if (few.length) notify('📉 مخزون منخفض (' + few.length + ')', _names(few, x => x.name + ' (' + _stockLabel(x) + ')'), 'few:' + _hashIds(few.map(x => x.id)));
    }
    if (p.debtLimit) {
      DB.get('customers').filter(c => parseFloat(c.debtLimit||0) > 0 && parseFloat(c.debt||0) >= parseFloat(c.debtLimit))
        .forEach(c => notify('🚨 تجاوز حد الدين', c.name + ': ' + fmt(c.debt) + ' ₪ (الحد ' + fmt(c.debtLimit) + ' ₪)', 'lim:' + c.id, { cool: 24 * 3600 * 1000 }));
    }
    if (p.pending) {
      const old = DB.get('invoices').filter(i => i.status === 'pending' && i.date && (Date.now() - new Date(i.date).getTime()) > 3 * 86400000);
      if (old.length) notify('⏳ حوالات آجلة متأخرة', old.length + ' حوالة بقيمة ' + fmt(old.reduce((s, i) => s + parseFloat(i.total||0), 0)) + ' ₪ لم تصل بعد', 'pend:' + old.length, { cool: 24 * 3600 * 1000 });
    }
  } catch (e) { console.warn('alerts', e); }
}
// فاتورة وصلت من جهاز آخر (تُستدعى من طبقة المزامنة). نجمّع الدفعة الواحدة في إشعار واحد
let _ri = [], _riT = null;
window.onRemoteInvoice = function (inv) {
  if (!notifActive() || !notifPrefs().remoteInvoice) return;
  _ri.push(inv); clearTimeout(_riT);
  _riT = setTimeout(() => {
    const list = _ri; _ri = [];
    if (list.length === 1) {
      const i = list[0], t = { cash:'نقدي', bank:'بنكي', debt:'دين' }[i.payType] || '';
      notify('🧾 فاتورة جديدة ' + (i.id || ''), (i.customerName || 'زبون زائر') + ' — ' + fmt(i.total) + ' ₪' + (t ? ' (' + t + ')' : ''), 'inv:' + i.id, { cool: 7 * 86400000 });
    } else {
      notify('🧾 ' + list.length + ' فواتير جديدة', 'بإجمالي ' + fmt(list.reduce((s, i) => s + parseFloat(i.total||0), 0)) + ' ₪', 'invb:' + Date.now(), { cool: 1000 });
    }
  }, 1500);
};
function renderNotifSettings() {
  const st = document.getElementById('notif-status'); if (!st) return;
  const p = notifPrefs(), btn = document.getElementById('notif-toggle-btn'), opts = document.getElementById('notif-options');
  let msg, color = 'var(--text-muted)';
  btn.style.display = '';
  if (!notifSupported()) { msg = '❌ هذا المتصفح لا يدعم الإشعارات. على الآيفون: افتح الرابط من سفاري ← مشاركة ← «إضافة إلى الشاشة الرئيسية» ثم افتح التطبيق من الأيقونة (يحتاج iOS 16.4 أو أحدث).'; color = 'var(--danger)'; btn.style.display = 'none'; }
  else if (Notification.permission === 'denied') { msg = '🚫 الإشعارات محظورة لهذا الموقع. فعّلها من إعدادات المتصفح أو الجهاز ثم أعد المحاولة.'; color = 'var(--danger)'; btn.style.display = 'none'; }
  else if (Notification.permission === 'granted' && p.on) { msg = '✅ الإشعارات مفعّلة على هذا الجهاز'; color = 'var(--success)'; btn.textContent = 'إيقاف الإشعارات'; }
  else { msg = '🔕 غير مفعّلة على هذا الجهاز'; btn.textContent = 'تفعيل الإشعارات'; }
  st.textContent = msg; st.style.color = color;
  opts.style.display = (notifSupported() && Notification.permission === 'granted' && p.on) ? 'block' : 'none';
  ['lowStock','debtLimit','pending','remoteInvoice'].forEach(k => { const c = document.getElementById('np-' + k); if (c) c.checked = !!p[k]; });
}
async function toggleNotifications() {
  if (!notifSupported()) { renderNotifSettings(); return; }
  const p = notifPrefs();
  if (p.on && Notification.permission === 'granted') {
    p.on = false; localStorage.setItem(NOTIF_KEY, JSON.stringify(p)); renderNotifSettings(); showToast('تم إيقاف الإشعارات'); return;
  }
  let perm = Notification.permission;
  if (perm !== 'granted') { try { perm = await Notification.requestPermission(); } catch (e) { perm = 'denied'; } }
  if (perm === 'granted') {
    p.on = true; localStorage.setItem(NOTIF_KEY, JSON.stringify(p));
    showToast('✅ تم تفعيل الإشعارات');
    notify('🔔 الإشعارات شغّالة', 'ستصلك تنبيهات المحل على هذا الجهاز', 'welcome:' + Date.now(), { force: true });
  }
  renderNotifSettings();
}
function saveNotifPrefs() {
  const p = notifPrefs();
  ['lowStock','debtLimit','pending','remoteInvoice'].forEach(k => { const c = document.getElementById('np-' + k); if (c) p[k] = c.checked; });
  localStorage.setItem(NOTIF_KEY, JSON.stringify(p));
}
function testNotification() {
  if (!notifActive()) { showToast('فعّل الإشعارات أولاً'); return; }
  notify('🔔 إشعار تجريبي', 'هكذا تظهر تنبيهات المحل على جهازك', 'test:' + Date.now(), { force: true });
}

// ==================== INIT ====================
window.initApp = function() {
  setTimeout(() => { try { runAlertChecks(); } catch (e) {} }, 5000);
  setInterval(() => { try { runAlertChecks(); } catch (e) {} }, 3600000);
  document.getElementById('todayDate').textContent = new Date().toLocaleDateString('ar-SA',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
  renderPosProducts();
  renderDashboard();
  handleProductTypeChange();
  if (window.innerWidth<=768) {
    document.getElementById('menuBtn').style.display='flex';
  }
};

// لو Firebase جاهز بالفعل (localStorage fallback)
if (!window._firebaseReady) {
  // ننتظر Firebase — initApp سيُستدعى من module
} else {
  window.initApp();
}
</script>
</body>
</html>
