(() => {
  'use strict';
  const modal = document.querySelector('#toolkitModal');
  if (!modal) return;
  const drawer = modal.querySelector('.toolkit-drawer');
  const tabs = drawer.querySelector('[data-tk-tab]').parentElement;
  const tab = document.createElement('button');
  tab.type = 'button';
  tab.className = 'act';
  tab.textContent = 'Практика дома';
  tab.setAttribute('aria-pressed', 'false');
  tab.setAttribute('aria-controls', 'tk-home-practice');
  tabs.append(tab);
  const panel = document.createElement('div');
  panel.id = 'tk-home-practice';
  panel.className = 'tk-panel';
  panel.hidden = true;
  panel.innerHTML = `
    <p class="practice-time">15 минут · свой материал</p>
    <h3>Один снимок, две версии</h3>
    <ol class="practice-steps">
      <li><b>3 минуты · Выбери фото</b><p>Возьми свой снимок улицы или предмета. Отметь, что важно сохранить, например форму окна и ракурс.</p></li>
      <li><b>4 минуты · Сделай первую пробу</b><p>Загрузи фото в сервис с редактированием изображений. Скопируй запрос ниже.</p>
        <button class="practice-copy" type="button">Скопировать запрос</button>
        <blockquote>Используй моё фото как основу. Сохрани ракурс, форму здания и расположение окон. Сделай мягкий вечерний свет. Не добавляй надписи.</blockquote>
      </li>
      <li><b>5 минут · Уточни результат</b><p>Сравни с исходником. Если изменились окна, приложи исходное фото ещё раз и уточни только это.</p>
        <button class="practice-copy" type="button">Скопировать уточнение</button>
        <blockquote>Оставь вечерний свет. Восстанови количество и расположение окон по исходному фото. Остальную композицию сохрани.</blockquote>
      </li>
      <li><b>3 минуты · Выбери</b><p>Положи версии рядом. Запиши, что изменилось и какой вариант подходит твоей задаче.</p></li>
    </ol>
    <h3>Если начинаешь со скетча</h3>
    <p>Сфотографируй набросок. Выбери материал и место. Попробуй тот же порядок с двумя вариантами.</p>
    <button class="practice-copy" type="button">Скопировать запрос для скетча</button>
    <blockquote>Сохрани силуэт и пропорции моего наброска. Покажи его как роспись на фасаде. Учти окна и масштаб здания. Сделай второй вариант для печати на бумаге.</blockquote>
    <div class="practice-links">
      <button type="button" class="act" data-practice-jump="services">Выбрать сервис</button>
      <button type="button" class="act" data-practice-jump="prompts">Другие шаблоны</button>
    </div>
    <p class="practice-status" role="status" aria-live="polite"></p>`;
  drawer.append(panel);
  const style = document.createElement('style');
  style.textContent = `
    #tk-home-practice {max-width: 65ch; font-size: 16px; line-height: 1.5}
    #tk-home-practice[hidden] {display:none!important}
    #tk-home-practice h3 {font: 750 24px/1.2 var(--font-body, sans-serif); margin: 12px 0}
    #tk-home-practice .practice-time {font: 600 13px/1.4 var(--font-mono, monospace);color:var(--cobalt);margin:0}
    #tk-home-practice .practice-steps {padding-left:25px}
    #tk-home-practice li {padding:9px 0;border-top:1px solid #aaa}
    #tk-home-practice p {margin:5px 0 10px}
    #tk-home-practice blockquote {margin:8px 0 14px;border-left:3px solid var(--cobalt);padding:8px 12px;background:#e4e5df}
    #tk-home-practice .practice-copy {background:#17181a;color:white;border:0;padding:9px 12px;font:600 14px/1.3 var(--font-body,sans-serif);cursor:pointer}
    #tk-home-practice .practice-links {display:flex;gap:8px;flex-wrap:wrap;margin-top:18px}
    #tk-home-practice .practice-status {color:var(--cobalt);font-size:14px}
  `;
  document.head.append(style);
  tab.addEventListener('click', () => {
    drawer.querySelectorAll('[data-tk-tab]').forEach(b => b.setAttribute('aria-pressed', 'false'));
    drawer.querySelectorAll('.tk-panel').forEach(p => { p.hidden = p !== panel; });
    tab.setAttribute('aria-pressed', 'true');
    drawer.scrollTop = 0;
  });
  drawer.querySelectorAll('[data-tk-tab]').forEach(b => b.addEventListener('click', () => {
    panel.hidden = true;
    tab.setAttribute('aria-pressed', 'false');
  }));
  new MutationObserver(() => {
    if (modal.hidden) {
      panel.hidden = true;
      tab.setAttribute('aria-pressed', 'false');
    }
  }).observe(modal, {attributes: true, attributeFilter: ['hidden']});
  panel.querySelectorAll('[data-practice-jump]').forEach(b => b.onclick = () => {
    drawer.querySelector('[data-tk-tab="' + b.dataset.practiceJump + '"]').click();
    drawer.querySelector('[data-tk-tab="' + b.dataset.practiceJump + '"]').focus();
  });
  panel.querySelectorAll('.practice-copy').forEach(b => b.onclick = async () => {
    const quote = b.nextElementSibling.matches('blockquote') ? b.nextElementSibling : b.nextElementSibling.nextElementSibling;
    const status = panel.querySelector('.practice-status');
    try {
      await navigator.clipboard.writeText(quote.textContent);
      status.textContent = 'Запрос скопирован.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(quote);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Текст выделен. Нажми Ctrl+C или скопируй его через меню.';
    }
    b.insertAdjacentElement('afterend', status);
  });
})();
