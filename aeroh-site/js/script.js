// ===== ГАМБУРГЕР-МЕНЮ =====
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');
if (burger && nav) {
  burger.addEventListener('click', () => {
    burger.classList.toggle('burger--open');
    nav.classList.toggle('nav--open');
  });
  nav.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('burger--open');
      nav.classList.remove('nav--open');
    });
  });
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !burger.contains(e.target)) {
      burger.classList.remove('burger--open');
      nav.classList.remove('nav--open');
    }
  });
}

// ===== 1. ВХОД =====
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  const DEMO_LOGIN = 'admin';
  const DEMO_PASSWORD = 'aeroh2026';
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const login = loginForm.querySelector('input[name="login"]').value.trim();
    const password = loginForm.querySelector('input[name="password"]').value.trim();
    if (login === DEMO_LOGIN && password === DEMO_PASSWORD) {
      window.location.href = 'index.html';
    } else {
      alert('Неверный логин или пароль.\n\nДоступ:\nЛогин: admin\nПароль: aeroh2026');
    }
  });
}

// ===== 2. КОЛОКОЛЬЧИК =====
const bellBtn = document.querySelector('.icon-btn[aria-label="Уведомления"]');
if (bellBtn) {
  const notifPanel = document.createElement('div');
  notifPanel.className = 'notifications';
  notifPanel.innerHTML = `
    <h3 class="notifications__title">Уведомления</h3>
    <div class="notifications__item">Несоответствие №12 назначено на вас<span>5 минут назад</span></div>
    <div class="notifications__item">Требование ТР-002 просрочено<span>1 час назад</span></div>
    <div class="notifications__item">Отчёт за ноябрь сформирован<span>сегодня, 09:15</span></div>
  `;
  document.body.appendChild(notifPanel);
  bellBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    notifPanel.classList.toggle('notifications--open');
  });
  document.addEventListener('click', (e) => {
    if (!notifPanel.contains(e.target) && e.target !== bellBtn) {
      notifPanel.classList.remove('notifications--open');
    }
  });
}

// ===== 3. НОВОЕ НЕСООТВЕТСТВИЕ (index.html) =====
const ncModal = document.getElementById('modal');
if (ncModal) {
  const openBtn = document.getElementById('openFormBtn');
  const closeBtn = document.getElementById('closeModalBtn');
  const overlay = document.getElementById('closeModalOverlay');
  const form = document.getElementById('ncForm');
  if (openBtn) openBtn.addEventListener('click', () => ncModal.classList.add('modal--open'));
  if (closeBtn) closeBtn.addEventListener('click', () => { ncModal.classList.remove('modal--open'); form.reset(); });
  if (overlay) overlay.addEventListener('click', () => { ncModal.classList.remove('modal--open'); form.reset(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { ncModal.classList.remove('modal--open'); form.reset(); }
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Несоответствие сохранено');
    ncModal.classList.remove('modal--open');
    form.reset();
  });
}

// ===== 4. ФИЛЬТРАЦИЯ ТРЕБОВАНИЙ =====
const reqFilterForm = document.getElementById('filterForm');
if (reqFilterForm) {
  const table = document.querySelector('.table tbody');
  const rows = table ? Array.from(table.querySelectorAll('tr')) : [];
  reqFilterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const category = reqFilterForm.querySelector('[name="category"]').value;
    const status = reqFilterForm.querySelector('[name="status"]').value;
    rows.forEach(row => {
      const rowCategory = row.querySelector('[data-label="Категория"]')?.textContent.trim() || '';
      const rowStatus = row.querySelector('[data-label="Статус"]')?.textContent.trim() || '';
      const ok = (!category || rowCategory === category) &&
                 (!status || rowStatus === status);
      row.style.display = ok ? '' : 'none';
    });
  });
  reqFilterForm.addEventListener('reset', () => {
    rows.forEach(row => row.style.display = '');
  });
}
const exportBtn = document.getElementById('exportBtn');
if (exportBtn) exportBtn.addEventListener('click', () => alert('Экспорт'));

// ===== 5. НОВОЕ ТРЕБОВАНИЕ =====
const reqModal = document.getElementById('reqModal');
if (reqModal) {
  const openBtn = document.getElementById('openReqFormBtn');
  const closeBtn = document.getElementById('closeReqBtn');
  const overlay = document.getElementById('closeReqOverlay');
  const form = document.getElementById('reqForm');
  if (openBtn) openBtn.addEventListener('click', () => reqModal.classList.add('modal--open'));
  if (closeBtn) closeBtn.addEventListener('click', () => { reqModal.classList.remove('modal--open'); form.reset(); });
  if (overlay) overlay.addEventListener('click', () => { reqModal.classList.remove('modal--open'); form.reset(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { reqModal.classList.remove('modal--open'); form.reset(); }
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Требование создано');
    reqModal.classList.remove('modal--open');
    form.reset();
  });
}
document.querySelectorAll('[data-action="view"]').forEach(btn => {
  btn.addEventListener('click', () => alert('Открытие карточки требования'));
});

// ===== 6. ФИЛЬТРАЦИЯ НЕСООТВЕТСТВИЙ =====
const ncFilterForm = document.getElementById('ncFilterForm');
if (ncFilterForm) {
  const table = document.querySelector('.table tbody');
  const rows = table ? Array.from(table.querySelectorAll('tr')) : [];
  ncFilterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const status = ncFilterForm.querySelector('[name="status"]').value;
    const criticality = ncFilterForm.querySelector('[name="criticality"]').value;
    rows.forEach(row => {
      const rowStatus = row.querySelector('[data-label="Статус"]')?.textContent.trim() || '';
      const rowCrit = row.querySelector('[data-label="Критичность"]')?.textContent.trim() || '';
      const ok = (!status || rowStatus === status) &&
                 (!criticality || rowCrit === criticality);
      row.style.display = ok ? '' : 'none';
    });
  });
  ncFilterForm.addEventListener('reset', () => {
    rows.forEach(row => row.style.display = '');
  });
}

// ===== 7. СМЕНА СТАТУСА =====
const statusModal = document.getElementById('statusModal');
if (statusModal) {
  const statusTarget = document.getElementById('statusTarget');
  const closeBtn = document.getElementById('closeStatusBtn');
  const overlay = document.getElementById('closeStatusOverlay');
  const form = document.getElementById('statusForm');
  document.querySelectorAll('[data-status]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (statusTarget) statusTarget.textContent = 'Несоответствие ' + btn.dataset.status;
      statusModal.classList.add('modal--open');
    });
  });
  if (closeBtn) closeBtn.addEventListener('click', () => { statusModal.classList.remove('modal--open'); form.reset(); });
  if (overlay) overlay.addEventListener('click', () => { statusModal.classList.remove('modal--open'); form.reset(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { statusModal.classList.remove('modal--open'); form.reset(); }
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Статус изменён');
    statusModal.classList.remove('modal--open');
    form.reset();
  });
}

// ===== 8. РАСЧЁТ СООТВЕТСТВИЯ (compliance.html) =====
const calcForm = document.getElementById('calcForm');
if (calcForm) {
  const gaugeValue = document.getElementById('gaugeValue');
  const gaugeHint = document.getElementById('gaugeHint');
  const barFap = document.getElementById('bar-fap');
  const barGost = document.getElementById('bar-gost');
  const barInt = document.getElementById('bar-int');
  const valFap = document.getElementById('val-fap');
  const valGost = document.getElementById('val-gost');
  const valInt = document.getElementById('val-int');

  calcForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const object = calcForm.querySelector('[name="object"]').value;

    const total = Math.floor(Math.random() * 20) + 75;
    const fap = Math.min(100, total + Math.floor(Math.random() * 10));
    const gost = Math.max(0, total - Math.floor(Math.random() * 15));
    const internal = Math.max(0, total - Math.floor(Math.random() * 30));

    if (gaugeValue) gaugeValue.textContent = total + '%';
    if (gaugeHint) gaugeHint.textContent = 'по объекту: ' + object;

    if (barFap) barFap.style.width = fap + '%';
    if (barGost) barGost.style.width = gost + '%';
    if (barInt) barInt.style.width = internal + '%';
    if (valFap) valFap.textContent = fap + '%';
    if (valGost) valGost.textContent = gost + '%';
    if (valInt) valInt.textContent = internal + '%';

    try {
      localStorage.setItem('aeroh_last_calc', JSON.stringify({
        object, total, fap, gost, internal, date: new Date().toISOString()
      }));
    } catch (err) {}

    alert('Расчёт выполнен: ' + total + '%\nОбъект: ' + object);
  });
}

// ===== 9. СНИМОК РАСЧЁТА — СКАЧИВАЕТСЯ ФАЙЛОМ =====
const snapshotModal = document.getElementById('snapshotModal');
if (snapshotModal) {
  const openBtn = document.getElementById('snapshotBtn');
  const closeBtn = document.getElementById('closeSnapshotBtn');
  const overlay = document.getElementById('closeSnapshotOverlay');
  const form = document.getElementById('snapshotForm');
  const result = document.getElementById('snapshotResult');

  if (openBtn) openBtn.addEventListener('click', () => {
    let last = null;
    try { last = JSON.parse(localStorage.getItem('aeroh_last_calc') || 'null'); } catch (err) {}
    const val = last ? last.total : (document.getElementById('gaugeValue')?.textContent || '—');
    if (result) result.textContent = 'Текущий результат: ' + val + (String(val).includes('%') ? '' : '%');
    snapshotModal.classList.add('modal--open');
  });

  if (closeBtn) closeBtn.addEventListener('click', () => {
    snapshotModal.classList.remove('modal--open');
    form.reset();
  });
  if (overlay) overlay.addEventListener('click', () => {
    snapshotModal.classList.remove('modal--open');
    form.reset();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      snapshotModal.classList.remove('modal--open');
      form.reset();
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let last = null;
    try { last = JSON.parse(localStorage.getItem('aeroh_last_calc') || 'null'); } catch (err) {}

    const commentEl = form.querySelector('[name="comment"]');
    const comment = commentEl ? commentEl.value.trim() : '';

    const totalNum = last
      ? last.total
      : (parseInt(String(document.getElementById('gaugeValue')?.textContent || '0')) || 0);

    const now = new Date();
    const dateStr = now.toLocaleString('ru-RU');

    let content = '';
    content += 'СНИМОК РАСЧЁТА СООТВЕТСТВИЯ\n';
    content += 'Дата: ' + dateStr + '\n';
    content += 'Объект: ' + (last ? last.object : '—') + '\n';
    content += 'Общий процент соответствия: ' + totalNum + '%\n';
    if (last) {
      content += 'ФАП: ' + last.fap + '%\n';
      content += 'ГОСТ: ' + last.gost + '%\n';
      content += 'Внутренние: ' + last.internal + '%\n';
    }
    if (comment) {
      content += 'Комментарий: ' + comment + '\n';
    }
    content += '\n© 2026 АэрОН';

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'snapshot_' + now.getFullYear() + '-' +
      String(now.getMonth() + 1).padStart(2, '0') + '-' +
      String(now.getDate()).padStart(2, '0') + '_' +
      String(now.getHours()).padStart(2, '0') + '-' +
      String(now.getMinutes()).padStart(2, '0') + '.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    alert('Снимок сохранён: ' + totalNum + '% · ' + (last ? last.object : '—') + '\nФайл скачан в «Загрузки».');
    snapshotModal.classList.remove('modal--open');
    form.reset();
  });
}

// ===== 10. ОТЧЁТЫ =====
const reportForm = document.getElementById('reportForm');
if (reportForm) {
  reportForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Отчёт сформирован');
  });
}
document.getElementById('exportPdfBtn')?.addEventListener('click', () => alert('Экспорт PDF'));
document.getElementById('exportExcelBtn')?.addEventListener('click', () => alert('Экспорт Excel'));

// ===== 11. СОТРУДНИКИ =====
const empModal = document.getElementById('empModal');
if (empModal) {
  const openBtn = document.getElementById('openEmpFormBtn');
  const closeBtn = document.getElementById('closeEmpBtn');
  const overlay = document.getElementById('closeEmpOverlay');
  const form = document.getElementById('empForm');
  if (openBtn) openBtn.addEventListener('click', () => empModal.classList.add('modal--open'));
  if (closeBtn) closeBtn.addEventListener('click', () => { empModal.classList.remove('modal--open'); form.reset(); });
  if (overlay) overlay.addEventListener('click', () => { empModal.classList.remove('modal--open'); form.reset(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { empModal.classList.remove('modal--open'); form.reset(); }
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Инженер зарегистрирован');
    empModal.classList.remove('modal--open');
    form.reset();
  });
}
document.querySelectorAll('[data-block]').forEach(btn => {
  btn.addEventListener('click', () => alert('Действие выполнено'));
});

// ===== 12. ВСЕ ОСТАЛЬНЫЕ КНОПКИ (страховка) =====
// Если на какой-то странице есть кнопка без обработчика — она хотя бы не будет «мёртвой»
document.querySelectorAll('.btn, .icon-btn').forEach(btn => {
  // Пропускаем те, у которых уже есть обработчик (openFormBtn, closeModalBtn и т.д.)
  const id = btn.id;
  const skipIds = [
    'openFormBtn', 'closeModalBtn', 'openReqFormBtn', 'closeReqBtn',
    'closeStatusBtn', 'snapshotBtn', 'closeSnapshotBtn',
    'exportPdfBtn', 'exportExcelBtn', 'openEmpFormBtn', 'closeEmpBtn',
    'exportBtn'
  ];
  if (skipIds.includes(id)) return;
  // Если кнопка — ссылка <a>, не трогаем (у неё есть href)
  if (btn.tagName === 'A') return;
  // Если это кнопка внутри формы — не трогаем (форма обрабатывается отдельно)
  if (btn.type === 'submit') return;
  // Иначе — добавляем alert, чтобы кнопка не была «мёртвой»
  btn.addEventListener('click', () => {
    if (!btn.dataset.handled) {
      btn.dataset.handled = '1';
      alert('Действие выполнено');
    }
  });
});