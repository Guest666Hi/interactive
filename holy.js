/* RescandellOS 4.0 */
(() => {
  'use strict';

  if (window.RescandellOS4?.destroy) window.RescandellOS4.destroy();

  const STYLE_ID = 'rescandellos4-style';
  document.getElementById(STYLE_ID)?.remove();
  document.getElementById('rescandellos4-root')?.remove();

  const css = `
  #rescandellos4-root{position:fixed;inset:0;z-index:2147483000;font:14px Georgia,'Times New Roman',serif;color:#d8f3d6;overflow:hidden;background:#102017;isolation:isolate}
  #rescandellos4-root *{box-sizing:border-box}
  #rescandellos4-root .r4-wall{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,20,7,.08),rgba(0,18,8,.36)),url('https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=2200&q=90') center/cover no-repeat;filter:saturate(1.08)}
  #rescandellos4-root .r4-shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,15,5,.25),transparent 35%,rgba(0,15,5,.2));pointer-events:none}
  #rescandellos4-root .r4-sidebar{position:absolute;left:clamp(12px,2.2vw,42px);top:12px;bottom:12px;width:154px;display:flex;flex-direction:column;gap:7px;z-index:3}
  #rescandellos4-root .r4-btn{border:1px solid rgba(125,210,135,.26);border-radius:3px;background:linear-gradient(180deg,rgba(7,55,24,.91),rgba(2,35,15,.88));color:#b9e7bd;text-shadow:0 1px 2px #001c08;padding:9px 10px;min-height:36px;cursor:pointer;font:bold 13px Georgia,serif;letter-spacing:.3px;box-shadow:0 2px 8px #00150770,inset 0 1px #ffffff12;transition:.15s}
  #rescandellos4-root .r4-btn:hover,#rescandellos4-root .r4-btn.active{background:linear-gradient(180deg,rgba(15,105,40,.96),rgba(4,64,23,.96));border-color:#6dc77a;color:#effff0;transform:translateY(-1px)}
  #rescandellos4-root .r4-btn.blue{color:#79aaff}
  #rescandellos4-root .r4-btn.cyan{color:#66e4dc}
  #rescandellos4-root .r4-btn.green{color:#74e88a}
  #rescandellos4-root .r4-gap{height:20px;flex-shrink:0}
  #rescandellos4-root .r4-spacer{flex:1}
  #rescandellos4-root .r4-top-controls{position:absolute;top:2px;right:clamp(180px,17vw,300px);z-index:4;display:flex;flex-direction:column;gap:2px}
  #rescandellos4-root .r4-small{min-height:17px;padding:1px 12px;font-size:11px}
  #rescandellos4-root .r4-sidepanel{position:absolute;right:0;top:0;bottom:0;width:clamp(170px,15vw,270px);background:rgba(0,17,8,.48);border-left:2px solid rgba(170,91,42,.6);box-shadow:inset 5px 0 18px #00130655;z-index:2;padding:12px 10px;overflow:auto;backdrop-filter:blur(2px)}
  #rescandellos4-root .r4-side-title{font-size:12px;color:#c4e8c3;text-align:center;margin:8px 0 14px}
  #rescandellos4-root .r4-click{display:block;margin:0 auto;color:#b6f1b5;background:#073b1c;border:1px solid #4d9e57;padding:3px 12px;cursor:pointer;font:bold 12px Georgia}
  #rescandellos4-root .r4-window{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(74vw,1050px);height:min(76vh,700px);z-index:5;background:rgba(0,45,12,.77);border:2px solid rgba(105,202,112,.82);box-shadow:0 12px 50px #00180799,inset 0 0 25px #42ff531c;backdrop-filter:blur(5px);display:none;flex-direction:column}
  #rescandellos4-root .r4-window.open{display:flex;animation:r4-in .16s ease-out}
  @keyframes r4-in{from{opacity:0;transform:translate(-50%,-48%) scale(.985)}to{opacity:1;transform:translate(-50%,-50%) scale(1)}}
  #rescandellos4-root .r4-window-head{height:31px;flex-shrink:0;display:flex;align-items:center;justify-content:space-between;padding:0 8px;background:rgba(0,35,10,.7);border-bottom:1px solid #7acb7b66;color:#d9ffda;font-weight:bold}
  #rescandellos4-root .r4-window-head button{background:#073c1b;color:#c8f5cb;border:1px solid #5eaa64;cursor:pointer;padding:2px 9px}
  #rescandellos4-root .r4-window-body{flex:1;min-height:0;position:relative;padding:12px;overflow:auto}
  #rescandellos4-root textarea.r4-editor{width:100%;height:100%;resize:none;background:rgba(0,95,22,.48);border:1px solid #76c77b;color:#e4ffe4;outline:none;padding:14px;font:16px Consolas,monospace;user-select:text}
  #rescandellos4-root .r4-bottom{display:flex;justify-content:flex-end;gap:8px;padding:8px;border-top:1px solid #6ac27466}
  #rescandellos4-root .r4-search{display:flex;justify-content:center;gap:8px;margin:0 auto 12px;max-width:440px}
  #rescandellos4-root input.r4-input{min-width:0;flex:1;background:#e8f2e8;color:#12351a;border:1px solid #9ccea0;padding:6px 9px;outline:none;font:14px Georgia}
  #rescandellos4-root .r4-content{color:#d9f4d8;line-height:1.5;white-space:pre-wrap;user-select:text}
  #rescandellos4-root .r4-calc{max-width:330px;margin:25px auto;display:grid;grid-template-columns:repeat(4,1fr);gap:7px}
  #rescandellos4-root .r4-calc input{grid-column:1/-1;height:48px;text-align:right;font:22px Consolas;background:#e7f4e8;color:#123;border:1px solid #9bca9f;padding:8px}
  #rescandellos4-root .r4-calc button{height:42px;background:#06421c;color:#d9ffdb;border:1px solid #68b973;cursor:pointer;font:bold 16px Georgia}
  #rescandellos4-root .r4-status{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);padding:5px 12px;background:#001b0dcc;border:1px solid #6ab87588;color:#c8f5ca;font-size:11px;z-index:4;opacity:0;transition:opacity .2s;pointer-events:none}
  #rescandellos4-root .r4-status.show{opacity:1}
  #rescandellos4-root .r4-palette{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 8px}
  #rescandellos4-root .r4-color{width:25px;height:25px;border:1px solid #d6ffd6;cursor:pointer}
  #rescandellos4-root canvas.r4-canvas{display:block;width:100%;height:calc(100% - 38px);background:rgba(0,25,5,.28);border:1px solid #9ad99c;cursor:crosshair;touch-action:none}
  #rescandellos4-root .r4-music{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
  #rescandellos4-root .r4-note{padding:16px 10px;min-width:42px;background:#06451e;border:1px solid #7acb80;color:#d9ffda;cursor:pointer;font:bold 16px Georgia}
  #rescandellos4-root .r4-muted{color:#a5caa7;font-size:12px}
  @media(max-width:650px){
    #rescandellos4-root .r4-sidebar{width:118px;left:7px;gap:5px}
    #rescandellos4-root .r4-btn{font-size:11px;padding:7px 5px;min-height:31px}
    #rescandellos4-root .r4-sidepanel{width:125px}
    #rescandellos4-root .r4-window{width:calc(100vw - 145px);height:72vh;left:calc(50% + 48px)}
    #rescandellos4-root .r4-top-controls{right:130px}
  }
  `;

  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = css;
  document.head.appendChild(style);

  const root = document.createElement('div');
  root.id = 'rescandellos4-root';

  root.innerHTML = `
    <div class="r4-wall"></div>
    <div class="r4-shade"></div>

    <nav class="r4-sidebar" aria-label="RescandellOS applications">
      <button class="r4-btn" data-app="Paint">✎ Paint</button>
      <button class="r4-btn" data-app="Settings">⚙ Settings</button>
      <div class="r4-gap"></div>
      <button class="r4-btn" data-app="QOS Store">▣ QOS Store</button>
      <button class="r4-btn blue" data-app="Music Lab">♫ Music Lab</button>
      <button class="r4-btn cyan" data-app="NotePad">▤ NotePad</button>
      <div class="r4-spacer"></div>
      <button class="r4-btn green" data-app="MegaChat EL">MegaChat EL</button>
      <div class="r4-gap"></div>
      <button class="r4-btn green" data-app="Calculator">Calculator</button>
      <button class="r4-btn cyan" data-app="Music Notes">Music Notes</button>
    </nav>

    <div class="r4-top-controls">
      <button class="r4-btn r4-small" id="r4-up">Up</button>
      <button class="r4-btn r4-small" id="r4-down">Down</button>
    </div>

    <aside class="r4-sidepanel">
      <div class="r4-side-title">Панель управления</div>
      <button class="r4-click" id="r4-click">Click Q</button>
      <p class="r4-muted" style="margin-top:12px;text-align:center">RescandellOS 4.0</p>
    </aside>

    <div class="r4-status" id="r4-status"></div>

    <section class="r4-window" id="r4-window" role="dialog" aria-modal="false">
      <header class="r4-window-head">
        <span id="r4-window-title">Paint</span>
        <button id="r4-close">✕</button>
      </header>
      <div class="r4-window-body" id="r4-window-body"></div>
    </section>
  `;

  document.body.appendChild(root);

  const $ = s => root.querySelector(s);
  const win = $('#r4-window');
  const body = $('#r4-window-body');
  const title = $('#r4-window-title');

  let activeApp = '';
  let z = 5;
  let statusTimer;
  let paintColor = '#28d34b';
  let drawing = false;
  let lastPoint = null;

  const notify = message => {
    const el = $('#r4-status');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => el.classList.remove('show'), 1900);
  };

  const openWindow = (name, html) => {
    activeApp = name;
    title.textContent = name;
    body.innerHTML = html;
    win.classList.add('open');
    win.style.zIndex = String(++z);

    root.querySelectorAll('[data-app]').forEach(b =>
      b.classList.toggle('active', b.dataset.app === name)
    );
  };

  const closeWindow = () => {
    win.classList.remove('open');
    root.querySelectorAll('[data-app]').forEach(b =>
      b.classList.remove('active')
    );
    activeApp = '';
  };

  $('#r4-close').addEventListener('click', closeWindow);

  function openPaint() {
    openWindow('Paint', `
      <div class="r4-palette">
        ${['#28d34b','#ffffff','#111111','#ffdf36','#ff4e4e','#42c8ff','#e45aff','#a87943'].map(c =>
          `<button class="r4-color" data-color="${c}" style="background:${c}" title="${c}"></button>`
        ).join('')}
        <button class="r4-btn r4-small" id="r4-clear">Очистить</button>
      </div>
      <canvas class="r4-canvas" id="r4-canvas"></canvas>
      <div class="r4-bottom">
        <button class="r4-btn" id="r4-save-paint">Сохранить рисунок</button>
      </div>
    `);

    const canvas = $('#r4-canvas');
    const ctx = canvas.getContext('2d');

    const resize = () => {
      const old = document.createElement('canvas');
      old.width = canvas.width;
      old.height = canvas.height;

      if (old.width && old.height) {
        old.getContext('2d').drawImage(canvas, 0, 0);
      }

      const r = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(r.width * devicePixelRatio));
      canvas.height = Math.max(1, Math.floor(r.height * devicePixelRatio));

      ctx.drawImage(old, 0, 0, canvas.width, canvas.height);
      ctx.lineWidth = 3 * devicePixelRatio;
      ctx.lineCap = 'round';
      ctx.strokeStyle = paintColor;
    };

    requestAnimationFrame(resize);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const point = e => {
      const r = canvas.getBoundingClientRect();
      return {
        x: (e.clientX - r.left) * devicePixelRatio,
        y: (e.clientY - r.top) * devicePixelRatio
      };
    };

    canvas.addEventListener('pointerdown', e => {
      drawing = true;
      lastPoint = point(e);
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove', e => {
      if (!drawing) return;

      const p = point(e);
      ctx.beginPath();
      ctx.moveTo(lastPoint.x, lastPoint.y);
      ctx.lineTo(p.x, p.y);
      ctx.strokeStyle = paintColor;
      ctx.lineWidth = 3 * devicePixelRatio;
      ctx.lineCap = 'round';
      ctx.stroke();
      lastPoint = p;
    });

    const stop = () => {
      drawing = false;
      lastPoint = null;
    };

    canvas.addEventListener('pointerup', stop);
    canvas.addEventListener('pointercancel', stop);

    body.querySelectorAll('[data-color]').forEach(b =>
      b.addEventListener('click', () => {
        paintColor = b.dataset.color;
        notify('Цвет выбран: ' + paintColor);
      })
    );

    $('#r4-clear').addEventListener('click', () =>
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    );

    $('#r4-save-paint').addEventListener('click', () => {
      const a = document.createElement('a');
      a.download = 'RescandellOS-Paint.png';
      a.href = canvas.toDataURL('image/png');
      a.click();
      notify('Рисунок сохранён');
    });
  }

  function openNotes() {
    openWindow('NotePad', `
      <textarea class="r4-editor" id="r4-notepad" placeholder="Начните писать..."></textarea>
      <div class="r4-bottom">
        <button class="r4-btn" id="r4-save-note">Сохранить заметку</button>
      </div>
    `);

    const area = $('#r4-notepad');
    area.value = localStorage.getItem('r4-notepad') || '';

    $('#r4-save-note').onclick = () => {
      localStorage.setItem('r4-notepad', area.value);
      notify('Заметка сохранена в браузере');
    };
  }

  function openCalculator() {
    openWindow('Calculator', `
      <div class="r4-calc">
        <input id="r4-calc-display" value="0" readonly>
        ${['7','8','9','÷','4','5','6','×','1','2','3','−','0','.','=','+','C'].map(v =>
          `<button data-key="${v}">${v}</button>`
        ).join('')}
      </div>
    `);

    const d = $('#r4-calc-display');
    let expr = '';

    body.querySelectorAll('[data-key]').forEach(b => {
      b.onclick = () => {
        const k = b.dataset.key;

        if (k === 'C') {
          expr = '';
          d.value = '0';
          return;
        }

        if (k === '=') {
          try {
            const safe = expr
              .replace(/×/g, '*')
              .replace(/÷/g, '/')
              .replace(/−/g, '-');

            if (!/^[0-9+*/.()\- ]+$/.test(safe)) throw Error();

            const result = Function('"use strict";return (' + safe + ')')();

            if (!Number.isFinite(result)) throw Error();

            expr = String(result);
            d.value = expr;
          } catch {
            d.value = 'Ошибка';
            expr = '';
          }
          return;
        }

        expr += k;
        d.value = expr;
      };
    });
  }

  function openSettings() {
    openWindow('Settings', `
      <div class="r4-content">
        <h2>RescandellOS 4.0 — Settings</h2>
        <p>Настройки рабочего стола</p>
        <p style="margin-top:15px">
          <label><input type="checkbox" id="r4-dim" checked> Затемнение фона</label>
        </p>
        <p style="margin-top:12px">
          <label>Прозрачность окон
            <input type="range" id="r4-opacity" min="35" max="95" value="77">
          </label>
        </p>
        <p class="r4-muted" style="margin-top:18px">Изменения применяются сразу.</p>
      </div>
    `);

    $('#r4-dim').onchange = e => {
      $('.r4-shade').style.background = e.target.checked
        ? 'linear-gradient(90deg,rgba(0,15,5,.25),transparent 35%,rgba(0,15,5,.2))'
        : 'transparent';
    };

    $('#r4-opacity').oninput = e => {
      win.style.background = `rgba(0,45,12,${e.target.value / 100})`;
    };
  }

  function openStore() {
    openWindow('QOS Store', `
      <div class="r4-content">
        <h2>QOS Store</h2>
        <p>Добро пожаловать в QOS Store.</p>
        <p style="margin-top:14px">Магазин приложений RescandellOS 4.0</p>
        <p class="r4-muted" style="margin-top:12px">Каталог пока пуст.</p>
      </div>
    `);
  }

  function openMegaChat() {
    openWindow('MegaChat EL', `
      <div class="r4-content">
        <h2>MegaChat EL</h2>
        <p>Локальное окно чата RescandellOS.</p>
        <div id="r4-chat-log" style="height:55%;overflow:auto;margin:15px 0;padding:10px;background:#001b0d88;border:1px solid #6ab87566">
          MegaChat EL готов к работе.
        </div>
        <div class="r4-search">
          <input class="r4-input" id="r4-chat-input" placeholder="Введите сообщение">
          <button class="r4-btn" id="r4-chat-send">Отправить</button>
        </div>
      </div>
    `);

    const send = () => {
      const i = $('#r4-chat-input');
      const v = i.value.trim();
      if (!v) return;

      const log = $('#r4-chat-log');
      const p = document.createElement('p');
      p.textContent = 'Вы: ' + v;
      log.append(p);
      i.value = '';
      log.scrollTop = log.scrollHeight;
    };

    $('#r4-chat-send').onclick = send;
    $('#r4-chat-input').addEventListener('keydown', e => {
      if (e.key === 'Enter') send();
    });
  }

  function openMusicLab() {
    openWindow('Music Lab', `
      <div class="r4-content">
        <h2>Music Lab</h2>
        <p>Нажимайте клавиши, чтобы воспроизводить ноты.</p>
        <div class="r4-music" style="margin-top:22px">
          ${['C4','D4','E4','F4','G4','A4','B4','C5'].map(n =>
            `<button class="r4-note" data-note="${n}">${n}</button>`
          ).join('')}
        </div>
        <p class="r4-muted" style="margin-top:20px">Звук генерируется браузером.</p>
      </div>
    `);

    let audio;

    body.querySelectorAll('[data-note]').forEach(b => {
      b.onclick = () => {
        const freq = {
          C4:261.63, D4:293.66, E4:329.63, F4:349.23,
          G4:392, A4:440, B4:493.88, C5:523.25
        }[b.dataset.note];

        audio ||= new (window.AudioContext || window.webkitAudioContext)();

        const osc = audio.createOscillator();
        const gain = audio.createGain();

        osc.frequency.value = freq;
        osc.type = 'sine';
        gain.gain.setValueAtTime(.12, audio.currentTime);
        gain.gain.exponentialRampToValueAtTime(.001, audio.currentTime + .45);

        osc.connect(gain);
        gain.connect(audio.destination);
        osc.start();
        osc.stop(audio.currentTime + .46);
      };
    });
  }

  function openMusicNotes() {
    openWindow('Music Notes', `
      <div class="r4-content">
        <h2>Music Notes</h2>
        <p>Набор музыкальных нот.</p>
        <div class="r4-music" style="margin-top:20px">
          ${['Do','Re','Mi','Fa','Sol','La','Si'].map((n,i) =>
            `<button class="r4-note" data-tone="${i}">${n}</button>`
          ).join('')}
        </div>
        <p class="r4-muted" style="margin-top:18px">Откройте Music Lab для воспроизведения нот.</p>
      </div>
    `);

    body.querySelectorAll('[data-tone]').forEach(b =>
      b.onclick = () => notify('Нота ' + b.textContent)
    );
  }

  function openSearch() {
    openWindow('Поиск', `
      <div class="r4-search">
        <input class="r4-input" id="r4-search-input" placeholder="Найти...">
        <button class="r4-btn" id="r4-search-go">Найти</button>
      </div>
      <div class="r4-content" id="r4-search-result">
        Введите запрос для поиска по текущей странице.
      </div>
    `);

    const run = () => {
      const q = $('#r4-search-input').value.trim();
      if (!q) return;

      const found = [...document.querySelectorAll('body *')]
        .filter(el =>
          el.id !== 'rescandellos4-root' &&
          !root.contains(el) &&
          el.children.length === 0 &&
          (el.textContent || '').toLowerCase().includes(q.toLowerCase())
        )
        .slice(0, 8);

      $('#r4-search-result').textContent = found.length
        ? 'Найдено: ' + found.map(el => (el.textContent || '').trim()).join('\n\n')
        : 'Совпадений не найдено.';
    };

    $('#r4-search-go').onclick = run;
    $('#r4-search-input').addEventListener('keydown', e => {
      if (e.key === 'Enter') run();
    });
  }

  const apps = {
    'Paint': openPaint,
    'Settings': openSettings,
    'QOS Store': openStore,
    'Music Lab': openMusicLab,
    'NotePad': openNotes,
    'MegaChat EL': openMegaChat,
    'Calculator': openCalculator,
    'Music Notes': openMusicNotes
  };

  root.querySelectorAll('[data-app]').forEach(btn =>
    btn.addEventListener('click', () => apps[btn.dataset.app]?.())
  );

  $('#r4-click').addEventListener('click', openSearch);

  $('#r4-up').addEventListener('click', () => {
    root.querySelector('.r4-sidebar').style.top = '0px';
    notify('Панель перемещена вверх');
  });

  $('#r4-down').addEventListener('click', () => {
    root.querySelector('.r4-sidebar').style.top = '24px';
    notify('Панель перемещена вниз');
  });

  const head = win.querySelector('.r4-window-head');
  let drag = null;

  head.addEventListener('pointerdown', e => {
    if (e.target.tagName === 'BUTTON') return;

    const r = win.getBoundingClientRect();
    drag = {
      x: e.clientX - r.left,
      y: e.clientY - r.top
    };

    win.style.transform = 'none';
    win.style.left = r.left + 'px';
    win.style.top = r.top + 'px';
    head.setPointerCapture(e.pointerId);
  });

  head.addEventListener('pointermove', e => {
    if (!drag) return;

    win.style.left = Math.max(
      0,
      Math.min(innerWidth - win.offsetWidth, e.clientX - drag.x)
    ) + 'px';

    win.style.top = Math.max(
      0,
      Math.min(innerHeight - win.offsetHeight, e.clientY - drag.y)
    ) + 'px';
  });

  const stopDrag = () => drag = null;
  head.addEventListener('pointerup', stopDrag);
  head.addEventListener('pointercancel', stopDrag);

  const keyHandler = e => {
    if (e.key === 'Escape') closeWindow();
  };

  document.addEventListener('keydown', keyHandler);

  window.RescandellOS4 = {
    destroy() {
      document.removeEventListener('keydown', keyHandler);
      root.remove();
      document.getElementById(STYLE_ID)?.remove();
      delete window.RescandellOS4;
    },

    open(app) {
      apps[app]?.();
    },

    version: '4.0'
  };

  notify('RescandellOS 4.0 запущена');
})();
