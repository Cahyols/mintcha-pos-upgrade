/* ==========================================================================
   Mintcha POS — Order Management redesign
   Save as: css/order-management.css
   Load AFTER css/style.css (see <link> order in order-management.html).

   Everything is scoped under `body.om`, so no other page is affected.
   The sidebar's layout/toggle behaviour is left to style.css / common.js —
   only its colours and typography are restyled here.
   ========================================================================== */

.om {
  /* palette — tweak these and the whole page follows */
  --cream:   #f4efe2;
  --paper:   #fffdf8;
  --sand:    #ebe5d2;
  --line:    #e4ddc9;
  --ink:     #1c2a21;
  --muted:   #7b8377;
  --g900:    #173222;
  --g700:    #2e5b3b;
  --g600:    #3d7449;
  --g100:    #e3eed6;
  --leaf:    #b7d68f;
  --gold:    #e0a63a;
  --danger:  #c4472f;
  --danger-soft: #f9e5df;

  --radius:  20px;
  --shadow:  0 1px 2px rgba(23,50,34,.06), 0 8px 24px rgba(23,50,34,.07);
  --font-display: "Fraunces", Georgia, "Times New Roman", serif;
  --font-body: "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;

  background: var(--cream);
  color: var(--ink);
  font-family: var(--font-body);
  -webkit-tap-highlight-color: transparent;
}

.om button { font-family: inherit; touch-action: manipulation; }
.om input, .om textarea { font-family: inherit; color: var(--ink); }
.om :focus-visible { outline: 3px solid var(--leaf); outline-offset: 2px; }

/* ---------- Sidebar (colours only — layout stays in style.css) ---------- */
.om .sidebar {
  background: var(--g900);
  color: #dfe9d3;
  border-right: 0;
}
.om .sidebar .brand {
  font-family: var(--font-display);
  font-weight: 700;
  letter-spacing: .01em;
  color: #fff;
}
.om .sidebar .section-title {
  font-size: .68rem;
  font-weight: 700;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: rgba(223,233,211,.5);
}
.om .sidebar a {
  color: #dfe9d3;
  border-radius: 12px;
  font-weight: 600;
  transition: background .15s ease, color .15s ease;
}
.om .sidebar a:hover { background: rgba(255,255,255,.08); color: #fff; }
.om .sidebar li.active a { background: var(--cream); color: var(--g900); }
.om .sidebar .bold { color: var(--leaf); font-weight: 700; }

/* ---------- Page header ---------- */
.om .dashboard.page { background: transparent; padding: 28px clamp(16px, 3vw, 36px) 40px; }
.om .dashboard-header { margin-bottom: 22px; padding: 0; background: none; border: 0; box-shadow: none; }
.om .dashboard-header h1 {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.7rem, 3vw, 2.3rem);
  font-weight: 700;
  letter-spacing: -.01em;
  color: var(--g900);
}
.om .page-sub { margin: 4px 0 0; font-size: .88rem; color: var(--muted); font-weight: 500; }

/* ---------- Two-column layout ---------- */
.om .order-container {
  display: grid;
  grid-template-columns: minmax(0, 1fr) clamp(320px, 34vw, 380px);
  gap: 24px;
  align-items: start;
}

/* ---------- Menu side ---------- */
.om .menu-panel {
  flex: none; width: auto; min-width: 0;
  background: transparent; border: 0; box-shadow: none; padding: 0;
}
.om .menu-title {
  margin: 0 0 12px;
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--g900);
}

.om .menu-toolbar-row {
  display: flex; align-items: center; justify-content: space-between;
  flex-wrap: wrap; gap: 12px; margin-bottom: 14px;
}

/* order type = segmented control */
.om .order-type-tabs {
  display: inline-flex; gap: 2px; padding: 4px;
  background: var(--sand); border-radius: 16px;
}
.om .order-type-tab {
  display: flex; align-items: center; justify-content: center; gap: 7px;
  border: 0; background: transparent; color: #5d6657;
  padding: 11px 18px; min-height: 44px;
  border-radius: 12px; font-size: .86rem; font-weight: 700; cursor: pointer;
  transition: background .15s ease, color .15s ease, box-shadow .15s ease;
}
.om .order-type-tab .order-type-icon { font-size: 1.1rem; line-height: 1; }
.om .order-type-tab:hover { color: var(--g900); }
.om .order-type-tab.active {
  background: var(--paper); color: var(--g700);
  box-shadow: 0 1px 3px rgba(23,50,34,.18);
}

/* admin tools */
.om #priceControls { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.om .admin-mode-tab {
  display: flex; align-items: center; justify-content: center; gap: 6px;
  min-height: 44px; padding: 10px 16px;
  border: 1.5px dashed #c9c1a8; background: transparent; color: #5d6657;
  border-radius: 14px; font-size: .82rem; font-weight: 700; cursor: pointer;
  transition: all .15s ease;
}
.om .admin-mode-tab:hover { border-color: var(--g600); color: var(--g700); background: var(--paper); }
.om .admin-mode-tab.active-mode {
  border-style: solid; background: var(--g700); border-color: var(--g700); color: #fff;
}
.om .admin-mode-tab:disabled { opacity: .45; cursor: not-allowed; }

/* categories = chip row */
.om .menu-body-layout { display: flex; flex-direction: column; gap: 16px; align-items: stretch; }
.om .menu-cat-tabs {
  display: flex; flex-direction: row; flex: none; gap: 8px;
  border: 0; overflow-x: auto; padding-bottom: 2px;
  scrollbar-width: none;
}
.om .menu-cat-tabs::-webkit-scrollbar { display: none; }
.om .menu-cat-tab {
  flex: 0 0 auto; margin: 0;
  border: 1.5px solid var(--line); background: var(--paper); color: #5d6657;
  padding: 10px 18px; min-height: 42px;
  border-radius: 999px; font-size: .86rem; font-weight: 700; cursor: pointer; text-align: center;
  transition: all .15s ease;
}
.om .menu-cat-tab:hover { border-color: var(--g600); color: var(--g700); background: var(--paper); }
.om .menu-cat-tab.active {
  background: var(--g900); border-color: var(--g900); color: #fff;
}

.om .menu-main { flex: 1 1 auto; min-width: 0; }

/* menu tiles */
.om .menu-items {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(168px, 1fr));
  gap: 12px;
}
.om .menu-item {
  position: relative;
  height: 118px; box-sizing: border-box;
  display: flex; flex-direction: column; justify-content: space-between; align-items: flex-start;
  text-align: left;
  padding: 14px 14px 12px;
  background: var(--paper);
  border: 1.5px solid rgba(23,50,34,.07);
  border-radius: var(--radius);
  box-shadow: 0 1px 2px rgba(23,50,34,.05);
  transition: transform .15s ease, box-shadow .15s ease, background .2s ease;
  user-select: none;
}
.om .menu-item:not(.draggable-item):not(.menu-item-unavailable) { cursor: pointer; }
.om .menu-item:not(.draggable-item):hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 22px rgba(23,50,34,.12);
}
.om .menu-item:not(.draggable-item):active { transform: scale(.97); }
.om .menu-item strong {
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  padding-right: 20px;
  font-size: .98rem; line-height: 1.25; font-weight: 700; color: var(--ink);
}
.om .menu-item .price-tag {
  display: inline-block;
  padding: 4px 11px; border-radius: 999px;
  background: rgba(255,255,255,.78);
  color: var(--g700); font-size: .88rem; font-weight: 800;
  font-variant-numeric: tabular-nums;
}
.om .menu-item.just-added { animation: om-pop .3s ease; }
@keyframes om-pop {
  0%   { transform: scale(1); }
  40%  { transform: scale(.95); box-shadow: 0 0 0 4px var(--leaf); }
  100% { transform: scale(1); }
}

/* edit mode */
.om .menu-item:has(.price-edit-label) { height: auto; min-height: 118px; gap: 8px; }
.om .menu-item .name-input {
  width: 100%; box-sizing: border-box; margin: 0;
  padding: 7px 9px; font-size: .9rem; font-weight: 700;
  background: rgba(255,255,255,.85); border: 1.5px solid var(--line); border-radius: 10px;
}
.om .price-edit-label {
  display: flex; align-items: center; justify-content: space-between; gap: 6px; width: 100%;
  font-size: .68rem; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: var(--muted);
}
.om .price-edit-label .price-tag { background: none; padding: 0; font-size: .85rem; }
.om .price-input-delivery, .om .price-edit-label input[type="number"] {
  width: 72px; padding: 6px 8px; font-size: .88rem;
  background: rgba(255,255,255,.9); border: 1.5px solid var(--line); border-radius: 10px;
}

/* reorder mode */
.om .menu-item.draggable-item { cursor: grab; border-style: dashed; border-color: #c9c1a8; }
.om .menu-item.draggable-item:active { cursor: grabbing; }
.om .menu-item.dragging { opacity: .4; }
.om .menu-item.drag-over { outline: 3px dashed var(--gold); outline-offset: 2px; }
.om .drag-handle { cursor: grab; margin-right: 4px; opacity: .55; user-select: none; }

/* colour tag */
.om .color-dot-btn {
  position: absolute; top: 10px; right: 10px;
  width: 14px; height: 14px; padding: 0; border-radius: 50%;
  border: 2px solid rgba(255,255,255,.9);
  box-shadow: 0 0 0 1px rgba(23,50,34,.25);
  cursor: pointer; z-index: 2;
}
.om .color-dot-btn::after { content: ""; position: absolute; inset: -12px; } /* bigger touch target */
.om .color-dot-empty { background: repeating-conic-gradient(#ddd 0% 25%, #fff 0% 50%) 0 / 6px 6px; }
.om .color-swatch-popover {
  position: absolute; top: 32px; right: 8px; z-index: 10;
  display: flex; flex-wrap: wrap; gap: 6px; width: 148px; padding: 10px;
  background: var(--paper); border: 1px solid var(--line); border-radius: 14px;
  box-shadow: 0 12px 28px rgba(23,50,34,.22);
}
.om .color-swatch {
  width: 26px; height: 26px; padding: 0; border-radius: 50%;
  border: 2px solid rgba(23,50,34,.12); cursor: pointer; transition: transform .1s ease;
}
.om .color-swatch:hover { transform: scale(1.15); }
.om .color-swatch-clear {
  background: #fff; color: var(--muted); font-size: .75rem;
  display: flex; align-items: center; justify-content: center;
}

/* sold out */
.om .menu-item.menu-item-unavailable {
  filter: grayscale(90%); opacity: .5; cursor: not-allowed; pointer-events: none;
}
.om .menu-item.menu-item-unavailable:hover { transform: none; box-shadow: none; }
.om .menu-item.menu-item-unavailable strong {
  text-decoration: line-through; text-decoration-color: var(--danger); text-decoration-thickness: 2px;
}
.om .sold-out-badge {
  position: absolute; top: 10px; left: 12px; z-index: 1;
  background: var(--danger); color: #fff;
  font-size: .62rem; font-weight: 800; letter-spacing: .06em; text-transform: uppercase;
  padding: 3px 8px; border-radius: 999px;
}
.om .menu-item-unavailable strong { margin-top: 18px; }

/* ---------- Cart (ticket) ---------- */
.om .cart-panel {
  flex: none; width: auto; box-sizing: border-box;
  position: sticky; top: 20px;
  display: flex; flex-direction: column;
  max-height: calc(100vh - 40px); overflow-y: auto;
  padding: 22px 22px 20px;
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 26px;
  box-shadow: var(--shadow);
}
.om .cart-panel > h2 {
  margin: 0 0 4px; padding: 0 0 14px;
  font-family: var(--font-display); font-size: 1.4rem; font-weight: 700; color: var(--g900);
  border-bottom: 2px dashed var(--line);
}
.om .cart-list { flex: 1 1 auto; min-height: 110px; max-height: 38vh; overflow-y: auto; margin: 0 -4px; padding: 0 4px; }
.om .empty-state {
  display: block; text-align: center; padding: 26px 12px;
  color: var(--muted); font-size: .9rem; font-style: normal;
}
.om #cartEmptyState::before { content: "🍵"; display: block; font-size: 2rem; margin-bottom: 6px; opacity: .8; }

.om .cart-item {
  display: flex; flex-direction: column; align-items: stretch; gap: 8px;
  padding: 12px 0; border-bottom: 1px dashed var(--line);
  background: none; border-radius: 0; box-shadow: none;
}
.om .cart-item:last-child { border-bottom: 0; }
.om .cart-item-top { display: flex; justify-content: space-between; gap: 10px; font-weight: 700; font-size: .95rem; }
.om .cart-item-top .unit-price { font-weight: 500; color: var(--muted); font-size: .78rem; white-space: nowrap; padding-top: 2px; }
.om .cart-item-bottom { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.om .item-controls {
  display: inline-flex; align-items: center; gap: 2px;
  background: #f3eedf; border-radius: 999px; padding: 3px;
}
.om .item-controls button {
  width: 36px; height: 36px; padding: 0;
  border: 0; border-radius: 50%;
  background: var(--paper); color: var(--g900);
  font-size: 1.15rem; font-weight: 800; line-height: 1; cursor: pointer;
  box-shadow: 0 1px 2px rgba(23,50,34,.15);
  transition: transform .08s ease, background .15s ease;
}
.om .item-controls button:active { transform: scale(.9); }
.om .item-controls button:hover { background: var(--g100); }
.om .item-controls span { min-width: 30px; text-align: center; font-weight: 800; font-variant-numeric: tabular-nums; }
.om .item-controls .remove-btn { background: transparent; box-shadow: none; margin-left: 2px; font-size: .95rem; }
.om .item-controls .remove-btn:hover { background: var(--danger-soft); }
.om .line-total { font-weight: 800; color: var(--g700); white-space: nowrap; font-variant-numeric: tabular-nums; }

/* totals */
.om .cart-summary { margin-top: 8px; padding-top: 12px; border-top: 2px dashed var(--line); font-size: .92rem; }
.om .cart-summary-row { display: flex; justify-content: space-between; padding: 3px 0; color: #5d6657; font-variant-numeric: tabular-nums; }
.om .cart-summary-row.discount { color: var(--danger); font-weight: 700; }
.om .cart-summary-row.total {
  margin-top: 8px; padding-top: 10px; border-top: 1px solid var(--line);
  align-items: baseline; color: var(--ink);
  font-family: var(--font-display); font-weight: 700; font-size: 1.6rem;
}
.om .cart-summary-row.total span:last-child { color: var(--g700); }

/* fields */
.om .field-label { display: block; margin: 12px 0 5px; font-size: .72rem; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: var(--muted); }
.om #customerName, .om #orderNote, .om .cash-others-row input {
  width: 100%; box-sizing: border-box;
  padding: 11px 13px; font-size: .92rem;
  background: #faf6ea; border: 1.5px solid var(--line); border-radius: 13px;
  transition: border-color .15s ease, box-shadow .15s ease;
}
.om #orderNote { height: 58px; min-height: 58px; resize: none; }
.om #customerName:focus, .om #orderNote:focus, .om .cash-others-row input:focus {
  outline: none; border-color: var(--g600); box-shadow: 0 0 0 4px rgba(61,116,73,.15);
}

/* actions */
.om .cart-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 16px; }
.om .cart-actions button { order: 0; min-height: 50px; border-radius: 15px; font-size: .92rem; font-weight: 800; cursor: pointer; transition: all .15s ease; }
.om #proceedPayment {
  grid-column: 1 / -1; min-height: 58px; font-size: 1.05rem; letter-spacing: .01em;
  color: #fff; border: 0;
  background: linear-gradient(135deg, var(--g700), var(--g600));
  box-shadow: 0 10px 20px rgba(46,91,59,.28);
}
.om #proceedPayment:hover { filter: brightness(1.08); transform: translateY(-1px); }
.om #proceedPayment:active { transform: scale(.98); }
.om #discountBtn { background: var(--paper); color: var(--g700); border: 1.5px solid var(--g600); }
.om #discountBtn:hover { background: var(--g100); }
.om #cancelOrder { background: var(--danger-soft); color: var(--danger); border: 1.5px solid transparent; text-decoration: none; }
.om #cancelOrder:hover { background: var(--danger); color: #fff; }

/* ---------- Modals ---------- */
.om .modal {
  position: fixed; inset: 0; z-index: 200;
  align-items: center; justify-content: center; padding: 16px;
  background: rgba(23,50,34,.5);
  -webkit-backdrop-filter: blur(5px); backdrop-filter: blur(5px);
}
.om .modal-content {
  position: relative; box-sizing: border-box;
  width: min(440px, 100%); max-height: 92vh; overflow-y: auto;
  padding: 28px 24px 24px;
  background: var(--paper); border-radius: 28px;
  box-shadow: 0 30px 70px rgba(0,0,0,.35);
  animation: om-modal .22s ease;
}
@keyframes om-modal { from { opacity: 0; transform: translateY(14px) scale(.97); } to { opacity: 1; transform: none; } }
.om .modal-content h3 {
  margin: 0 40px 18px 0;
  font-family: var(--font-display); font-size: 1.35rem; font-weight: 700; color: var(--g900);
}
.om .modal .close {
  position: absolute; top: 16px; right: 16px;
  width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;
  border-radius: 50%; background: var(--sand); color: var(--g900);
  font-size: 1.4rem; line-height: 1; cursor: pointer; transition: background .15s ease;
}
.om .modal .close:hover { background: var(--leaf); }

/* payment + discount choices */
.om .payment-options, .om .discount-options { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.om .payment-btn, .om .discount-option {
  min-height: 68px; padding: 12px 10px;
  display: flex; align-items: center; justify-content: center; text-align: center;
  background: var(--paper); color: var(--ink);
  border: 1.5px solid var(--line); border-radius: 16px;
  font-size: .9rem; font-weight: 700; line-height: 1.25; cursor: pointer;
  transition: transform .1s ease, border-color .15s ease, background .15s ease;
}
.om .payment-btn:hover, .om .discount-option:hover { border-color: var(--g600); background: #f4f9ec; }
.om .payment-btn:active, .om .discount-option:active { transform: scale(.97); }

.om .discount-option.discount-free { background: #fdf0cf; border-color: #ecc66d; color: #7a5410; }
.om .discount-option.discount-free:hover { background: #fae6b0; }
.om .discount-option.discount-cookiedoh { background: #EED7A1; color: #6d4c1f; border-color: #d8b96e; }
.om .discount-option.discount-cookiedoh:hover { background: #e6c780; }
.om .discount-options .discount-free,
.om .discount-options .discount-cookiedoh { grid-column: 1 / -1; min-height: 56px; }

.om .payment-btn.payment-cookiedoh { background: #EED7A1; color: #6d4c1f; border-color: #d8b96e; }
.om .payment-btn.payment-cookiedoh:hover { background: #e6c780; }
/* Mala Bistro: cross-tenant payment method, settles Mon.
   Same settlement pattern as Cookiedoh, but never carries a discount, so there
   is deliberately NO .discount-option.discount-mala counterpart. */
.om .payment-btn.payment-mala { background: #ffccbc; color: #a13800; border-color: #ff8a65; }
.om .payment-btn.payment-mala:hover { background: #ffab91; }
.om .payment-options .payment-cookiedoh,
.om .payment-options .payment-mala { grid-column: 1 / -1; min-height: 56px; }

.om #removeDiscountBtn {
  width: 100%; margin-top: 14px; padding: 12px;
  background: transparent; color: var(--danger);
  border: 1.5px solid transparent; border-radius: 14px;
  font-size: .88rem; font-weight: 700; cursor: pointer;
}
.om #removeDiscountBtn:hover { background: var(--danger-soft); }

/* ---------- Cash modal ---------- */
.om .cash-total-row {
  display: flex; justify-content: space-between; align-items: baseline;
  padding: 14px 18px; margin-bottom: 14px;
  background: var(--g900); color: #fff; border-radius: 18px;
}
.om .cash-total-row span:first-child { font-size: .72rem; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--leaf); }
.om .cash-total-row span:last-child { font-family: var(--font-display); font-size: 1.8rem; font-weight: 700; font-variant-numeric: tabular-nums; }

.om .cash-denoms { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 12px; }
.om .cash-denom-btn {
  --note: var(--g600);
  min-height: 56px; padding: 10px 6px;
  background: var(--paper); color: var(--ink);
  border: 1.5px solid var(--line); border-left: 7px solid var(--note);
  border-radius: 12px; font-size: 1rem; font-weight: 800; cursor: pointer;
  transition: transform .08s ease, background .12s ease;
}
.om .cash-denom-btn:hover { background: #f6f9ee; }
.om .cash-denom-btn:active { transform: scale(.95); }
/* Ringgit note colours */
.om .cash-denom-btn[data-amount="1"]   { --note: #1e6fbf; }
.om .cash-denom-btn[data-amount="5"]   { --note: #2e8b4f; }
.om .cash-denom-btn[data-amount="10"]  { --note: #c4472f; }
.om .cash-denom-btn[data-amount="20"]  { --note: #d9822b; }
.om .cash-denom-btn[data-amount="50"]  { --note: #1c8a8a; }
.om .cash-denom-btn[data-amount="100"] { --note: #7a4fb0; }

.om .cash-others-row { display: grid; grid-template-columns: 1fr auto auto; gap: 8px; margin-bottom: 14px; }
.om .cash-others-row input { min-width: 0; }
.om .cash-others-row button {
  padding: 0 14px; min-height: 44px; white-space: nowrap;
  background: var(--paper); color: var(--g700);
  border: 1.5px solid var(--g600); border-radius: 13px;
  font-size: .82rem; font-weight: 800; cursor: pointer;
}
.om .cash-others-row button:hover { background: var(--g100); }

.om .cash-received-row {
  display: flex; justify-content: space-between; padding: 10px 2px;
  border-top: 2px dashed var(--line); font-size: .92rem; color: #5d6657;
}
.om .cash-received-row span:last-child { font-weight: 800; color: var(--ink); font-variant-numeric: tabular-nums; }

.om .cash-balance-row {
  display: flex; justify-content: space-between; align-items: center;
  padding: 14px 16px; margin: 6px 0 16px; border-radius: 16px;
  background: #efeadb; color: #6b7366;
  font-size: 1rem; font-weight: 800; font-variant-numeric: tabular-nums;
  transition: background .15s ease, color .15s ease;
}
.om .cash-balance-row.has-change { background: var(--g100); color: var(--g700); }
.om .cash-balance-row.insufficient { background: var(--danger-soft); color: var(--danger); }

.om .cash-modal-actions { display: flex; gap: 10px; }
.om .cash-modal-actions button { flex: 1; min-height: 52px; border-radius: 15px; font-size: .95rem; font-weight: 800; cursor: pointer; }
.om #cashClearBtn { background: var(--paper); border: 1.5px solid var(--line); color: #5d6657; }
.om #cashClearBtn:hover { border-color: var(--danger); color: var(--danger); }
.om #cashConfirmBtn { flex: 2; border: 0; color: #fff; background: linear-gradient(135deg, var(--g700), var(--g600)); }
.om #cashConfirmBtn:hover:not(:disabled) { filter: brightness(1.08); }
.om #cashConfirmBtn:disabled { background: #d8d2bf; color: #fff; cursor: not-allowed; }

/* ---------- Receipt ---------- */
.om #receiptContent {
  position: relative; box-sizing: border-box;
  width: min(340px, 92vw); margin-bottom: 8px; padding: 28px 24px 26px;
  background: #fff; color: #222;
  font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace; font-size: 12.5px; line-height: 1.5;
  border-radius: 6px 6px 0 0;
  box-shadow: 0 24px 60px rgba(0,0,0,.35);
  animation: om-modal .25s ease;
}
.om #receiptContent::after {   /* torn paper edge */
  content: ""; position: absolute; left: 0; right: 0; bottom: -10px; height: 10px;
  background:
    linear-gradient(135deg, #fff 25%, transparent 25%) -6px 0 / 12px 12px,
    linear-gradient(225deg, #fff 25%, transparent 25%) -6px 0 / 12px 12px;
}
.om .receipt-brand { text-align: center; font-family: var(--font-display); font-size: 1.5rem; font-weight: 700; color: var(--g900); margin-bottom: 8px; }
.om .receipt-header { text-align: center; padding-bottom: 12px; border-bottom: 1px dashed #bbb; }
.om .receipt-body { padding: 12px 0; border-bottom: 1px dashed #bbb; }
.om .receipt-body > div { padding: 2px 0; }
.om .receipt-footer { padding-top: 12px; text-align: left; }
.om .receipt-footer > div { margin-top: 8px; text-align: center; }
.om .receipt-barcode {
  height: 38px; margin: 14px 0 8px;
  background: repeating-linear-gradient(90deg, #111 0 2px, transparent 2px 4px, #111 4px 5px, transparent 5px 8px, #111 8px 11px, transparent 11px 13px);
}
.om #closeReceiptModal {
  display: block; width: 100%; margin-top: 14px; padding: 13px;
  background: var(--g900); color: #fff; border: 0; border-radius: 12px;
  font-family: var(--font-body); font-size: .95rem; font-weight: 800; cursor: pointer;
}
.om #closeReceiptModal:hover { background: var(--g700); }

/* ---------- Toast ---------- */
.om .toast {
  position: fixed; left: 50%; bottom: 28px; z-index: 300;
  max-width: calc(100vw - 32px);
  padding: 13px 22px; border-radius: 999px;
  background: var(--g900); color: #fff;
  font-size: .9rem; font-weight: 600; text-align: center;
  box-shadow: 0 12px 30px rgba(0,0,0,.3);
  opacity: 0; pointer-events: none;
  transform: translate(-50%, 16px);
  transition: opacity .2s ease, transform .2s ease;
}
.om .toast.show { opacity: 1; transform: translate(-50%, 0); }

/* ---------- Responsive ---------- */
@media (max-width: 860px) {
  .om .order-container { grid-template-columns: 1fr; }
  .om .cart-panel { position: static; max-height: none; overflow: visible; }
  .om .cart-list { max-height: none; }
  .om .menu-toolbar-row { flex-direction: column; align-items: stretch; }
  .om .order-type-tabs { display: flex; }
  .om .order-type-tab { flex: 1 1 0; padding: 11px 6px; }
  .om #priceControls { width: 100%; }
  .om .admin-mode-tab { flex: 1 1 0; }
}
@media (max-width: 480px) {
  .om .menu-items { grid-template-columns: repeat(2, 1fr); gap: 10px; }
  .om .menu-item { height: 108px; padding: 12px; }
}

/* ---------- Hidden helpers (keep LAST; must not be !important — JS toggles inline display) ---------- */
.om .hidden,
.om .empty-state.hidden,
.om .payment-options.hidden,
.om .cart-summary-row.hidden,
.om .modal.hidden { display: none; }

@media (prefers-reduced-motion: reduce) {
  .om *, .om *::before, .om *::after { transition: none !important; animation: none !important; }
}