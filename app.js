/* CaseDemo — CS2 cases with real market.csgo.com prices & images */

(function () {
  'use strict';

  const state = {
    user: null,
    token: null,
    serverOnline: false,
    currentCase: null,
    filter: 'all',
    upgradeFrom: null,
    upgradeTo: null,
    isOpening: false,
    isUpgrading: false,
  };

  const STORAGE_USERS = 'casedemo_users';
  const STORAGE_SESSION = 'casedemo_session';
  const STORAGE_TOKEN = 'casedemo_token';

  async function checkServer() {
    try {
      const r = await fetch('/api/status', { signal: AbortSignal.timeout(1500) });
      state.serverOnline = r.ok;
    } catch {
      state.serverOnline = false;
    }
    updateServerBadge();
    return state.serverOnline;
  }

  function updateServerBadge() {
    let el = document.getElementById('serverBadge');
    if (!el) {
      const logo = document.querySelector('.logo');
      if (logo) {
        el = document.createElement('span');
        el.id = 'serverBadge';
        logo.after(el);
      }
    }
    if (!el) return;
    el.className = 'server-badge' + (state.serverOnline ? '' : ' offline');
    el.textContent = state.serverOnline ? 'сервер' : 'локально';
    el.title = state.serverOnline
      ? 'Аккаунты синхронизируются через сервер'
      : 'Режим localStorage — данные только в этом браузере';
  }

  async function api(path, opts = {}) {
    const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
    if (state.token) headers.Authorization = 'Bearer ' + state.token;
    const r = await fetch(path, { ...opts, headers });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(data.error || 'Ошибка сервера');
    return data;
  }

  async function syncToServer() {
    if (!state.serverOnline || !state.token || !state.user) return;
    try {
      await api('/api/sync', {
        method: 'POST',
        body: JSON.stringify({ balance: state.user.balance, inventory: state.user.inventory }),
      });
    } catch (e) {
      console.warn('sync failed', e);
    }
  }

  function loadUsersLocal() {
    try { return JSON.parse(localStorage.getItem(STORAGE_USERS)) || {}; }
    catch { return {}; }
  }
  function saveUsersLocal(users) {
    localStorage.setItem(STORAGE_USERS, JSON.stringify(users));
  }
  function persistUser() {
    if (!state.user) return;
    if (state.serverOnline && state.token) {
      syncToServer();
      return;
    }
    const users = loadUsersLocal();
    users[state.user.login] = {
      login: state.user.login,
      pass: users[state.user.login]?.pass || '',
      balance: state.user.balance,
      inventory: state.user.inventory,
    };
    saveUsersLocal(users);
  }

  let authMode = 'login';

  function showAuthModal() {
    document.getElementById('authModal').classList.add('show');
    document.getElementById('authTitle').textContent = authMode === 'login' ? 'Вход' : 'Регистрация';
    document.getElementById('authSubmit').textContent = authMode === 'login' ? 'Войти' : 'Зарегистрироваться';
    document.getElementById('toggleAuthMode').textContent =
      authMode === 'login' ? 'Нет аккаунта? Зарегистрироваться' : 'Уже есть аккаунт? Войти';
  }
  function hideAuthModal() {
    document.getElementById('authModal').classList.remove('show');
    document.getElementById('authForm').reset();
  }

  async function doAuth(login, pass) {
    if (state.serverOnline) {
      try {
        const path = authMode === 'register' ? '/api/register' : '/api/login';
        const data = await api(path, { method: 'POST', body: JSON.stringify({ login, pass }) });
        state.token = data.token;
        state.user = data.user;
        localStorage.setItem(STORAGE_TOKEN, data.token);
        localStorage.setItem(STORAGE_SESSION, login);
        updateAuthUI();
        updateBalanceUI();
        hideAuthModal();
        toast(authMode === 'register' ? 'Аккаунт создан! +1000 ₽' : 'С возвращением, ' + login + '!', 'success');
        return true;
      } catch (e) {
        toast(e.message, 'error');
        return false;
      }
    }

    const users = loadUsersLocal();
    if (authMode === 'register') {
      if (users[login]) { toast('Такой логин уже занят', 'error'); return false; }
      users[login] = { login, pass, balance: 1000, inventory: [] };
      saveUsersLocal(users);
      toast('Аккаунт создан! +1000 ₽ (локально)', 'success');
    } else {
      if (!users[login] || users[login].pass !== pass) {
        toast('Неверный логин или пароль', 'error');
        return false;
      }
    }
    state.user = {
      login: users[login].login,
      balance: users[login].balance,
      inventory: users[login].inventory || [],
    };
    localStorage.setItem(STORAGE_SESSION, login);
    updateAuthUI();
    updateBalanceUI();
    hideAuthModal();
    toast('Добро пожаловать, ' + login + '!', 'success');
    return true;
  }

  function logout() {
    state.user = null;
    state.token = null;
    localStorage.removeItem(STORAGE_SESSION);
    localStorage.removeItem(STORAGE_TOKEN);
    updateAuthUI();
    updateBalanceUI();
    renderInventory();
    renderUpgradeLists();
    toast('Вы вышли', 'success');
  }

  async function tryRestoreSession() {
    const token = localStorage.getItem(STORAGE_TOKEN);
    if (state.serverOnline && token) {
      state.token = token;
      try {
        const data = await api('/api/me');
        state.user = data.user;
        return;
      } catch {
        localStorage.removeItem(STORAGE_TOKEN);
        state.token = null;
      }
    }
    const login = localStorage.getItem(STORAGE_SESSION);
    if (!login) return;
    const users = loadUsersLocal();
    if (users[login]) {
      state.user = {
        login: users[login].login,
        balance: users[login].balance,
        inventory: users[login].inventory || [],
      };
    }
  }

  function updateAuthUI() {
    const area = document.getElementById('authArea');
    if (state.user) {
      area.innerHTML = '<div class="user-menu"><span class="user-name">' + esc(state.user.login) + '</span><button class="btn btn-ghost btn-sm" id="logoutBtn">Выйти</button></div>';
      document.getElementById('logoutBtn').onclick = logout;
    } else {
      area.innerHTML = '<button class="btn btn-primary" id="loginBtn">Войти</button>';
      document.getElementById('loginBtn').onclick = function () { authMode = 'login'; showAuthModal(); };
    }
    const hint = document.getElementById('caseHint');
    if (hint) {
      hint.textContent = state.user
        ? (state.serverOnline ? 'Выигрыши сохраняются на сервере' : 'Выигрыши сохраняются в этом браузере')
        : 'Войдите, чтобы сохранять выигрыши';
    }
  }

  function updateBalanceUI() {
    document.getElementById('balanceValue').textContent = formatPrice(state.user ? state.user.balance : 0);
  }
  function addDemoBalance() {
    if (!state.user) { toast('Сначала войдите', 'error'); showAuthModal(); return; }
    state.user.balance += 500;
    persistUser();
    updateBalanceUI();
    toast('+500 ₽ демо-баланса', 'success');
  }

  function goPage(page) {
    document.querySelectorAll('.page').forEach(function (p) { p.classList.remove('active'); });
    document.querySelectorAll('.nav-link').forEach(function (l) { l.classList.remove('active'); });
    var pageEl = document.getElementById('page-' + page);
    if (pageEl) pageEl.classList.add('active');
    var nav = document.querySelector('.nav-link[data-page="' + page + '"]');
    if (nav) nav.classList.add('active');
    if (page === 'inventory') renderInventory();
    if (page === 'upgrade') { renderUpgradeLists(); resetUpgradeSlots(); }
    if (page === 'home') renderCases();
  }

  function renderCases() {
    var grid = document.getElementById('casesGrid');
    var list = CASES.filter(function (c) { return state.filter === 'all' || c.category === state.filter; });
    grid.innerHTML = list.map(function (c) {
      var top = c.items.slice().sort(function (a, b) { return b.price - a.price; })[0];
      var img = top && top.image
        ? '<img class="item-img" src="' + top.image + '" alt="" loading="lazy" onerror="this.style.display=\'none\'" />'
        : '<span style="font-size:3rem">' + c.emoji + '</span>';
      return '<div class="case-card" data-id="' + c.id + '"><div class="case-card-img">' + img + '</div><div class="case-card-body"><div class="case-card-name">' + esc(c.name) + '</div><div class="case-card-meta"><span>' + c.items.length + ' предметов</span><span class="case-card-price">' + formatPrice(c.price) + '</span></div></div></div>';
    }).join('');
    grid.querySelectorAll('.case-card').forEach(function (card) {
      card.onclick = function () { openCasePage(card.dataset.id); };
    });
  }

  function openCasePage(id) {
    var c = CASES.find(function (x) { return x.id === id; });
    if (!c) return;
    state.currentCase = c;
    var top = c.items.slice().sort(function (a, b) { return b.price - a.price; })[0];
    document.getElementById('casePreview').innerHTML = top && top.image
      ? '<img class="item-img" src="' + top.image + '" alt="" />'
      : c.emoji;
    document.getElementById('caseTitle').textContent = c.name;
    document.getElementById('casePrice').textContent = formatPrice(c.price);
    document.getElementById('contentsList').innerHTML = c.items
      .slice()
      .sort(function (a, b) { return b.price - a.price; })
      .map(itemCardHtml)
      .join('');
    goPage('case');
  }

  function volumeClass(v) {
    if (v >= 100) return 'in-stock';
    if (v >= 20) return '';
    return 'low-stock';
  }
  function volumeLabel(v) {
    if (v >= 100) return v + ' на market.csgo';
    if (v >= 20) return v + ' лотов';
    return 'мало (' + v + ')';
  }

  function itemCardHtml(it) {
    var img = it.image
      ? '<img class="item-img" src="' + it.image + '" alt="" loading="lazy" onerror="this.outerHTML=\'📦\'" />'
      : '<div class="item-icon">📦</div>';
    var marketUrl = 'https://market.csgo.com/ru/?search=' + encodeURIComponent(it.short || it.name);
    return '<div class="item-card rarity-' + it.rarity + '">' + img +
      '<div class="item-name">' + esc(it.short || it.name) + '</div>' +
      '<div class="item-price">' + formatPrice(it.price) + '</div>' +
      '<div class="item-chance">' + it.chance + '%</div>' +
      '<div class="item-volume ' + volumeClass(it.volume || 0) + '">' + volumeLabel(it.volume || 0) + '</div>' +
      '<a class="market-link" href="' + marketUrl + '" target="_blank" rel="noopener" onclick="event.stopPropagation()">market.csgo.com</a></div>';
  }

  function pickWeighted(items) {
    var total = items.reduce(function (s, it) { return s + (RARITY[it.rarity] && RARITY[it.rarity].weight || 1); }, 0);
    var r = Math.random() * total;
    for (var i = 0; i < items.length; i++) {
      r -= (RARITY[items[i].rarity] && RARITY[items[i].rarity].weight || 1);
      if (r <= 0) return items[i];
    }
    return items[items.length - 1];
  }

  function openCase(fast) {
    if (state.isOpening) return;
    if (!state.currentCase) return;
    if (!state.user) { toast('Войдите, чтобы открывать кейсы', 'error'); showAuthModal(); return; }
    if (state.user.balance < state.currentCase.price) {
      toast('Недостаточно баланса. Нажмите «+ Баланс»', 'error');
      return;
    }

    state.user.balance -= state.currentCase.price;
    persistUser();
    updateBalanceUI();

    var won = pickWeighted(state.currentCase.items);
    var invItem = {
      id: 'inv_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8),
      name: won.name,
      short: won.short || won.name,
      rarity: won.rarity,
      price: won.price,
      volume: won.volume,
      image: won.image,
      fromCase: state.currentCase.name,
      openedAt: Date.now(),
    };

    if (fast) {
      state.user.inventory.push(invItem);
      persistUser();
      showResult(invItem);
      return;
    }

    state.isOpening = true;
    var overlay = document.getElementById('openingOverlay');
    var reel = document.getElementById('reel');
    var resultEl = document.getElementById('openingResult');
    resultEl.classList.remove('show');
    resultEl.innerHTML = '';

    var reelItems = [];
    for (var i = 0; i < 40; i++) reelItems.push(pickWeighted(state.currentCase.items));
    var winIndex = 32;
    reelItems[winIndex] = won;

    reel.innerHTML = reelItems.map(function (it) {
      return '<div class="reel-item rarity-' + it.rarity + '">' +
        (it.image ? '<img class="item-img" src="' + it.image + '" alt="" />' : '📦') +
        '<div class="item-name">' + esc(it.short || it.name) + '</div></div>';
    }).join('');

    overlay.classList.add('show');
    reel.style.transition = 'none';
    reel.style.transform = 'translateX(0)';

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        var itemWidth = 120;
        var containerWidth = reel.parentElement.offsetWidth;
        var offset = winIndex * itemWidth - containerWidth / 2 + itemWidth / 2;
        reel.style.transition = 'transform 4s cubic-bezier(0.15, 0.85, 0.25, 1)';
        reel.style.transform = 'translateX(-' + offset + 'px)';
      });
    });

    setTimeout(function () {
      state.user.inventory.push(invItem);
      persistUser();
      showResult(invItem);
      state.isOpening = false;
    }, 4200);
  }

  function showResult(item) {
    var resultEl = document.getElementById('openingResult');
    var img = item.image
      ? '<img class="item-img" src="' + item.image + '" alt="" />'
      : '<div class="won-icon">📦</div>';
    resultEl.innerHTML = '<div class="won-item">' + img +
      '<div class="won-name">' + esc(item.short || item.name) + '</div>' +
      '<div class="won-price">' + formatPrice(item.price) + '</div>' +
      '<div class="item-volume">' + volumeLabel(item.volume || 0) + ' · market.csgo.com</div></div>' +
      '<button class="btn btn-primary" id="closeOpening">Забрать</button>';
    resultEl.classList.add('show');
    document.getElementById('openingOverlay').classList.add('show');
    document.getElementById('closeOpening').onclick = function () {
      document.getElementById('openingOverlay').classList.remove('show');
      resultEl.classList.remove('show');
      toast('Получено: ' + (item.short || item.name), 'success');
    };
  }

  function renderInventory() {
    var grid = document.getElementById('inventoryGrid');
    var empty = document.getElementById('invEmpty');
    var inv = state.user && state.user.inventory || [];
    document.getElementById('invCount').textContent = inv.length + ' предметов';
    document.getElementById('invValue').textContent = '~ ' + formatPrice(inv.reduce(function (s, i) { return s + (i.price || 0); }, 0));

    if (!inv.length) {
      empty.style.display = 'block';
      grid.innerHTML = '';
      return;
    }
    empty.style.display = 'none';
    grid.innerHTML = inv.map(function (it) {
      return '<div class="inv-item rarity-' + it.rarity + '" data-id="' + it.id + '">' +
        (it.image ? '<img class="item-img" src="' + it.image + '" alt="" loading="lazy" />' : '<div class="item-icon">📦</div>') +
        '<div class="item-name">' + esc(it.short || it.name) + '</div>' +
        '<div class="item-price">' + formatPrice(it.price) + '</div>' +
        '<button class="btn btn-ghost sell-btn" data-sell="' + it.id + '">Продать</button></div>';
    }).join('');
    grid.querySelectorAll('[data-sell]').forEach(function (btn) {
      btn.onclick = function (e) { e.stopPropagation(); sellItem(btn.dataset.sell); };
    });
  }

  function sellItem(id) {
    if (!state.user) return;
    var idx = state.user.inventory.findIndex(function (i) { return i.id === id; });
    if (idx < 0) return;
    var item = state.user.inventory[idx];
    state.user.balance += item.price;
    state.user.inventory.splice(idx, 1);
    persistUser();
    updateBalanceUI();
    renderInventory();
    toast('Продано: ' + (item.short || item.name) + ' (+' + formatPrice(item.price) + ')', 'success');
  }

  function resetUpgradeSlots() {
    state.upgradeFrom = null;
    state.upgradeTo = null;
    document.getElementById('upgradeFromSlot').innerHTML = '<span class="slot-placeholder">Выберите из инвентаря</span>';
    document.getElementById('upgradeFromSlot').classList.remove('filled');
    document.getElementById('upgradeToSlot').innerHTML = '<span class="slot-placeholder">Выберите цель</span>';
    document.getElementById('upgradeToSlot').classList.remove('filled');
    updateChanceUI();
    document.getElementById('upgradeResult').innerHTML = '';
  }

  function slotHtml(item) {
    return '<div style="text-align:center">' +
      (item.image ? '<img class="item-img" src="' + item.image + '" alt="" style="height:70px" />' : '') +
      '<div class="item-name">' + esc(item.short || item.name) + '</div>' +
      '<div class="item-price">' + formatPrice(item.price) + '</div></div>';
  }

  function renderUpgradeLists() {
    var fromList = document.getElementById('upgradeFromList');
    var toList = document.getElementById('upgradeToList');
    var inv = state.user && state.user.inventory || [];

    if (!state.user) {
      fromList.innerHTML = '<p class="hint" style="grid-column:1/-1">Войдите, чтобы использовать апгрейд</p>';
      toList.innerHTML = '';
      return;
    }

    fromList.innerHTML = inv.length
      ? inv.map(function (it) {
          return '<div class="inv-item rarity-' + it.rarity + '" data-from="' + it.id + '" style="cursor:pointer">' +
            (it.image ? '<img class="item-img" src="' + it.image + '" alt="" loading="lazy" />' : '') +
            '<div class="item-name">' + esc(it.short || it.name) + '</div>' +
            '<div class="item-price">' + formatPrice(it.price) + '</div></div>';
        }).join('')
      : '<p class="hint" style="grid-column:1/-1">Инвентарь пуст</p>';

    toList.innerHTML = UPGRADE_TARGETS.map(function (t, i) {
      return '<div class="inv-item rarity-' + t.rarity + '" data-to="' + i + '" style="cursor:pointer">' +
        (t.image ? '<img class="item-img" src="' + t.image + '" alt="" loading="lazy" />' : '') +
        '<div class="item-name">' + esc(t.short || t.name) + '</div>' +
        '<div class="item-price">' + formatPrice(t.price) + '</div>' +
        '<div class="item-volume ' + volumeClass(t.volume || 0) + '">' + volumeLabel(t.volume || 0) + '</div></div>';
    }).join('');

    fromList.querySelectorAll('[data-from]').forEach(function (el) {
      el.onclick = function () { selectFrom(el.dataset.from); };
    });
    toList.querySelectorAll('[data-to]').forEach(function (el) {
      el.onclick = function () { selectTo(+el.dataset.to); };
    });
  }

  function selectFrom(id) {
    var item = state.user.inventory.find(function (i) { return i.id === id; });
    if (!item) return;
    state.upgradeFrom = item;
    document.getElementById('upgradeFromSlot').innerHTML = slotHtml(item);
    document.getElementById('upgradeFromSlot').classList.add('filled');
    updateChanceUI();
  }
  function selectTo(idx) {
    var item = UPGRADE_TARGETS[idx];
    if (!item) return;
    state.upgradeTo = Object.assign({}, item);
    document.getElementById('upgradeToSlot').innerHTML = slotHtml(item);
    document.getElementById('upgradeToSlot').classList.add('filled');
    updateChanceUI();
  }

  function calcChance(fromPrice, toPrice) {
    if (!fromPrice || !toPrice || toPrice <= fromPrice) return 0;
    var ch = (fromPrice / toPrice) * 85;
    return Math.max(1, Math.min(75, Math.round(ch * 10) / 10));
  }

  function updateChanceUI() {
    var circle = document.getElementById('chanceCircle');
    var val = document.getElementById('chanceValue');
    var btn = document.getElementById('doUpgradeBtn');
    var hint = document.getElementById('upgradeHint');

    if (!state.upgradeFrom || !state.upgradeTo) {
      val.textContent = '0%';
      circle.className = 'chance-circle';
      btn.disabled = true;
      hint.textContent = 'Выберите оба предмета';
      return;
    }
    if (state.upgradeTo.price <= state.upgradeFrom.price) {
      val.textContent = '—';
      circle.className = 'chance-circle';
      btn.disabled = true;
      hint.textContent = 'Цель должна быть дороже';
      return;
    }
    var ch = calcChance(state.upgradeFrom.price, state.upgradeTo.price);
    val.textContent = ch + '%';
    circle.className = 'chance-circle ' + (ch >= 40 ? 'good' : ch >= 15 ? 'mid' : 'low');
    btn.disabled = false;
    hint.textContent = 'Шанс ' + ch + '% · при проигрыше предмет сгорает';
  }

  function ensureUpgradeOverlay() {
    var el = document.getElementById('upgradeAnimOverlay');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'upgradeAnimOverlay';
    el.className = 'upgrade-anim-overlay';
    el.innerHTML = '<div class="upgrade-spinner" id="upgradeSpinner"><span class="upgrade-spinner-inner" id="upgradeSpinnerText">?</span></div><div class="upgrade-anim-result" id="upgradeAnimResult"></div>';
    document.body.appendChild(el);
    return el;
  }

  function doUpgrade() {
    if (!state.user || !state.upgradeFrom || !state.upgradeTo || state.isUpgrading) return;
    if (state.upgradeTo.price <= state.upgradeFrom.price) return;

    var ch = calcChance(state.upgradeFrom.price, state.upgradeTo.price);
    var roll = Math.random() * 100;
    var win = roll < ch;

    var fromCopy = Object.assign({}, state.upgradeFrom);
    var toCopy = Object.assign({}, state.upgradeTo);

    var idx = state.user.inventory.findIndex(function (i) { return i.id === state.upgradeFrom.id; });
    if (idx >= 0) state.user.inventory.splice(idx, 1);

    state.isUpgrading = true;
    var overlay = ensureUpgradeOverlay();
    var spinner = document.getElementById('upgradeSpinner');
    var spinnerText = document.getElementById('upgradeSpinnerText');
    var resultEl = document.getElementById('upgradeAnimResult');

    spinner.className = 'upgrade-spinner';
    spinnerText.textContent = Math.round(ch) + '%';
    resultEl.classList.remove('show');
    resultEl.innerHTML = '';
    overlay.classList.add('show');

    var ticks = 0;
    var tickTimer = setInterval(function () {
      ticks++;
      spinnerText.textContent = (Math.random() * 100).toFixed(0) + '%';
      if (ticks > 12) clearInterval(tickTimer);
    }, 120);

    setTimeout(function () {
      clearInterval(tickTimer);
      if (win) {
        var newItem = {
          id: 'inv_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8),
          name: toCopy.name,
          short: toCopy.short || toCopy.name,
          rarity: toCopy.rarity,
          price: toCopy.price,
          volume: toCopy.volume,
          image: toCopy.image,
          fromCase: 'Апгрейд',
          openedAt: Date.now(),
        };
        state.user.inventory.push(newItem);
        spinner.className = 'upgrade-spinner done-win';
        spinnerText.textContent = '✓';
        resultEl.innerHTML = '<div style="color:var(--success);font-weight:700;font-size:1.2rem;margin-bottom:12px">🎉 Успех!</div>' +
          (toCopy.image ? '<img class="item-img" src="' + toCopy.image + '" alt="" />' : '') +
          '<div style="font-weight:600">' + esc(toCopy.short || toCopy.name) + '</div>' +
          '<div class="item-price">' + formatPrice(toCopy.price) + '</div>' +
          '<button class="btn btn-primary" style="margin-top:16px" id="closeUpgradeAnim">Отлично</button>';
        toast('Апгрейд успешен!', 'success');
      } else {
        spinner.className = 'upgrade-spinner done-lose';
        spinnerText.textContent = '✗';
        resultEl.innerHTML = '<div style="color:var(--danger);font-weight:700;font-size:1.2rem;margin-bottom:12px">💔 Неудача</div>' +
          '<div style="color:var(--muted)">Выпало ' + roll.toFixed(1) + '% при шансе ' + ch + '%</div>' +
          '<div style="margin-top:8px;color:var(--muted)">Предмет сгорел: ' + esc(fromCopy.short || fromCopy.name) + '</div>' +
          '<button class="btn btn-ghost" style="margin-top:16px" id="closeUpgradeAnim">Закрыть</button>';
        toast('Апгрейд не удался', 'error');
      }
      resultEl.classList.add('show');
      persistUser();
      updateBalanceUI();
      resetUpgradeSlots();
      renderUpgradeLists();
      state.isUpgrading = false;

      document.getElementById('closeUpgradeAnim').onclick = function () {
        overlay.classList.remove('show');
      };
    }, 1800);
  }

  function formatPrice(n) {
    return new Intl.NumberFormat('ru-RU').format(Math.round(n)) + ' ₽';
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function toast(msg, type) {
    var el = document.getElementById('toast');
    el.textContent = msg;
    el.className = 'toast show ' + (type || '');
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove('show'); }, 2800);
  }

  async function init() {
    await checkServer();
    await tryRestoreSession();
    updateAuthUI();
    updateBalanceUI();
    renderCases();

    var promo = document.querySelector('.promo-text p');
    if (promo && typeof MARKET_SOURCE !== 'undefined') {
      promo.innerHTML = 'Цены и наличие с <a href="' + MARKET_SOURCE + '" target="_blank" rel="noopener" style="color:var(--primary)">market.csgo.com</a> (на ' + MARKET_UPDATED + '). Открывай кейсы, апгрейди, сохраняй инвентарь.';
    }

    document.querySelectorAll('[data-page]').forEach(function (el) {
      el.addEventListener('click', function (e) { e.preventDefault(); goPage(el.dataset.page); });
    });
    document.querySelectorAll('.filter-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        state.filter = btn.dataset.filter;
        renderCases();
      });
    });

    document.getElementById('openCaseBtn').onclick = function () { openCase(false); };
    document.getElementById('openFastBtn').onclick = function () { openCase(true); };
    document.getElementById('addBalanceBtn').onclick = addDemoBalance;
    document.getElementById('closeAuth').onclick = hideAuthModal;
    document.getElementById('toggleAuthMode').onclick = function (e) {
      e.preventDefault();
      authMode = authMode === 'login' ? 'register' : 'login';
      showAuthModal();
    };
    document.getElementById('authForm').onsubmit = function (e) {
      e.preventDefault();
      var login = document.getElementById('authLogin').value.trim();
      var pass = document.getElementById('authPass').value;
      if (login && pass) doAuth(login, pass);
    };
    document.getElementById('authModal').addEventListener('click', function (e) {
      if (e.target.id === 'authModal') hideAuthModal();
    });
    document.getElementById('doUpgradeBtn').onclick = doUpgrade;

    var loginBtn = document.getElementById('loginBtn');
    if (loginBtn) loginBtn.onclick = function () { authMode = 'login'; showAuthModal(); };
  }

  document.addEventListener('DOMContentLoaded', init);
})();
