/* RescandellOS 4.0
   Это лишь пример, а не копия rescandellos.exe!
*/
(() => {
  'use strict';

  if (window.RescandellOS4?.destroy) {
    window.RescandellOS4.destroy();
  }

  const STYLE_ID = 'rescandellos4-style';
  document.getElementById(STYLE_ID)?.remove();
  document.getElementById('rescandellos4-root')?.remove();

  const css = `
  #rescandellos4-root{
    position:fixed;
    inset:0;
    z-index:2147483000;
    font:14px Georgia,'Times New Roman',serif;
    color:#d8f3d6;
    overflow:hidden;
    background:#102017;
    isolation:isolate;
  }

  #rescandellos4-root *{
    box-sizing:border-box;
  }

  #rescandellos4-root .r4-wall{
    position:absolute;
    inset:0;
    background:
      linear-gradient(180deg,rgba(0,20,7,.08),rgba(0,18,8,.36)),
      url('https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=2200&q=90')
      center/cover no-repeat;
    filter:saturate(1.08);
  }

  #rescandellos4-root .r4-shade{
    position:absolute;
    inset:0;
    background:linear-gradient(
      90deg,
      rgba(0,15,5,.25),
      transparent 35%,
      rgba(0,15,5,.2)
    );
    pointer-events:none;
  }

  #rescandellos4-root .r4-sidebar{
    position:absolute;
    left:clamp(12px,2.2vw,42px);
    top:12px;
    bottom:12px;
    width:154px;
    display:flex;
    flex-direction:column;
    gap:7px;
    z-index:3;
  }

  #rescandellos4-root .r4-btn{
    border:1px solid rgba(125,210,135,.26);
    border-radius:3px;
    background:linear-gradient(
      180deg,
      rgba(7,55,24,.91),
      rgba(2,35,15,.88)
    );
    color:#b9e7bd;
    text-shadow:0 1px 2px #001c08;
    padding:9px 10px;
    min-height:36px;
    cursor:pointer;
    font:bold 13px Georgia,serif;
    letter-spacing:.3px;
    box-shadow:0 2px 8px #00150770,inset 0 1px #ffffff12;
    transition:.15s;
  }

  #rescandellos4-root .r4-btn:hover,
  #rescandellos4-root .r4-btn.active{
    background:linear-gradient(
      180deg,
      rgba(15,105,40,.96),
      rgba(4,64,23,.96)
    );
    border-color:#6dc77a;
    color:#effff0;
    transform:translateY(-1px);
  }

  #rescandellos4-root .r4-btn.blue{color:#79aaff}
  #rescandellos4-root .r4-btn.cyan{color:#66e4dc}
  #rescandellos4-root .r4-btn.green{color:#74e88a}

  #rescandellos4-root .r4-gap{
    height:20px;
    flex-shrink:0;
  }

  #rescandellos4-root .r4-spacer{
    flex:1;
  }

  #rescandellos4-root .r4-bar-controls{
    display:flex;
    gap:4px;
    flex-shrink:0;
    margin-bottom:5px;
  }

  #rescandellos4-root .r4-bar-controls button{
    flex:1;
  }

  #rescandellos4-root .r4-app-viewport{
    flex:1;
    min-height:0;
    overflow:hidden;
    position:relative;
  }

  #rescandellos4-root .r4-app-list{
    display:flex;
    flex-direction:column;
    gap:7px;
    padding:2px 0 8px;
    transition:transform .38s cubic-bezier(.2,.75,.25,1);
    will-change:transform;
  }

  #rescandellos4-root .r4-app-list button{
    width:100%;
    flex-shrink:0;
    text-align:left;
  }

  #rescandellos4-root .r4-sidepanel{
    position:absolute;
    right:0;
    top:0;
    bottom:0;
    width:clamp(170px,15vw,270px);
    background:rgba(0,17,8,.48);
    border-left:2px solid rgba(170,91,42,.6);
    box-shadow:inset 5px 0 18px #00130655;
    z-index:2;
    padding:12px 10px;
    overflow:auto;
    backdrop-filter:blur(2px);
  }

  #rescandellos4-root .r4-side-title{
    font-size:12px;
    color:#c4e8c3;
    text-align:center;
    margin:8px 0 14px;
  }

  #rescandellos4-root .r4-click{
    display:block;
    margin:0 auto;
    color:#b6f1b5;
    background:#073b1c;
    border:1px solid #4d9e57;
    padding:3px 12px;
    cursor:pointer;
    font:bold 12px Georgia;
  }

  #rescandellos4-root .r4-desktop-store{
    position:absolute;
    left:205px;
    top:20px;
    z-index:3;
    width:90px;
    min-height:85px;
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:center;
    gap:5px;
    background:rgba(0,25,8,.35);
    border:1px solid transparent;
    cursor:pointer;
    color:#e0ffe0;
    text-align:center;
    transition:.15s;
  }

  #rescandellos4-root .r4-desktop-store:hover{
    background:rgba(0,55,15,.65);
    border-color:#75c982;
  }

  #rescandellos4-root .r4-desktop-store-icon{
    font-size:34px;
  }

  #rescandellos4-root .r4-window{
    position:absolute;
    left:50%;
    top:50%;
    transform:translate(-50%,-50%);
    width:min(74vw,1050px);
    height:min(76vh,700px);
    z-index:5;
    background:rgba(0,45,12,.77);
    border:2px solid rgba(105,202,112,.82);
    box-shadow:0 12px 50px #00180799,inset 0 0 25px #42ff531c;
    backdrop-filter:blur(5px);
    display:none;
    flex-direction:column;
  }

  #rescandellos4-root .r4-window.open{
    display:flex;
    animation:r4-in .16s ease-out;
  }

  @keyframes r4-in{
    from{
      opacity:0;
      transform:translate(-50%,-48%) scale(.985);
    }
    to{
      opacity:1;
      transform:translate(-50%,-50%) scale(1);
    }
  }

  #rescandellos4-root .r4-window-head{
    height:31px;
    flex-shrink:0;
    display:flex;
    align-items:center;
    justify-content:space-between;
    padding:0 8px;
    background:rgba(0,35,10,.7);
    border-bottom:1px solid #7acb7b66;
    color:#d9ffda;
    font-weight:bold;
    cursor:move;
  }

  #rescandellos4-root .r4-window-head button{
    background:#073c1b;
    color:#c8f5cb;
    border:1px solid #5eaa64;
    cursor:pointer;
    padding:2px 9px;
  }

  #rescandellos4-root .r4-window-body{
    flex:1;
    min-height:0;
    position:relative;
    padding:12px;
    overflow:auto;
  }

  #rescandellos4-root textarea.r4-editor{
    width:100%;
    height:100%;
    resize:none;
    background:rgba(0,95,22,.48);
    border:1px solid #76c77b;
    color:#e4ffe4;
    outline:none;
    padding:14px;
    font:16px Consolas,monospace;
    user-select:text;
  }

  #rescandellos4-root .r4-bottom{
    display:flex;
    justify-content:flex-end;
    gap:8px;
    padding:8px;
    border-top:1px solid #6ac27466;
  }

  #rescandellos4-root .r4-search{
    display:flex;
    gap:8px;
    margin:0 auto 12px;
    max-width:600px;
  }

  #rescandellos4-root input.r4-input{
    min-width:0;
    flex:1;
    background:#e8f2e8;
    color:#12351a;
    border:1px solid #9ccea0;
    padding:6px 9px;
    outline:none;
    font:14px Georgia;
  }

  #rescandellos4-root .r4-content{
    color:#d9f4d8;
    line-height:1.5;
    white-space:pre-wrap;
    user-select:text;
  }

  #rescandellos4-root .r4-calc{
    max-width:330px;
    margin:25px auto;
    display:grid;
    grid-template-columns:repeat(4,1fr);
    gap:7px;
  }

  #rescandellos4-root .r4-calc input{
    grid-column:1/-1;
    height:48px;
    text-align:right;
    font:22px Consolas;
    background:#e7f4e8;
    color:#123;
    border:1px solid #9bca9f;
    padding:8px;
  }

  #rescandellos4-root .r4-calc button{
    height:42px;
    background:#06421c;
    color:#d9ffdb;
    border:1px solid #68b973;
    cursor:pointer;
    font:bold 16px Georgia;
  }

  #rescandellos4-root .r4-status{
    position:absolute;
    left:50%;
    bottom:12px;
    transform:translateX(-50%);
    padding:5px 12px;
    background:#001b0dcc;
    border:1px solid #6ab87588;
    color:#c8f5ca;
    font-size:11px;
    z-index:20;
    opacity:0;
    transition:opacity .2s;
    pointer-events:none;
  }

  #rescandellos4-root .r4-status.show{
    opacity:1;
  }

  #rescandellos4-root .r4-palette{
    display:flex;
    gap:6px;
    flex-wrap:wrap;
    margin:0 0 8px;
  }

  #rescandellos4-root .r4-color{
    width:25px;
    height:25px;
    border:1px solid #d6ffd6;
    cursor:pointer;
  }

  #rescandellos4-root canvas.r4-canvas{
    display:block;
    width:100%;
    height:calc(100% - 38px);
    background:rgba(0,25,5,.28);
    border:1px solid #9ad99c;
    cursor:crosshair;
    touch-action:none;
  }

  #rescandellos4-root .r4-music{
    display:flex;
    gap:8px;
    flex-wrap:wrap;
    align-items:center;
  }

  #rescandellos4-root .r4-note{
    padding:16px 10px;
    min-width:42px;
    background:#06451e;
    border:1px solid #7acb80;
    color:#d9ffda;
    cursor:pointer;
    font:bold 16px Georgia;
  }

  #rescandellos4-root .r4-muted{
    color:#a5caa7;
    font-size:12px;
  }

  #rescandellos4-root .r4-track{
    background:rgba(0,25,8,.65);
    border:1px solid #65a96b77;
    padding:10px;
    margin-bottom:9px;
  }

  #rescandellos4-root .r4-track-title{
    font-weight:bold;
    margin-bottom:4px;
  }

  #rescandellos4-root .r4-track-artist{
    color:#a5caa7;
    font-size:12px;
    margin-bottom:8px;
  }

  #rescandellos4-root .r4-track audio{
    width:100%;
    height:32px;
  }

  #rescandellos4-root .r4-track a{
    color:#a9e6b0;
    display:inline-block;
    margin-top:7px;
  }

  #rescandellos4-root .r4-browser-frame{
    width:100%;
    height:calc(100% - 45px);
    border:1px solid #78c77e;
    background:white;
  }

  #rescandellos4-root .r4-browser-address{
    display:flex;
    gap:6px;
    margin-bottom:8px;
  }

  #rescandellos4-root .r4-store-grid{
    display:grid;
    grid-template-columns:repeat(auto-fill,minmax(180px,1fr));
    gap:10px;
  }

  #rescandellos4-root .r4-store-item{
    background:rgba(0,25,8,.65);
    border:1px solid #65a96b77;
    padding:12px;
  }

  @media(max-width:650px){
    #rescandellos4-root .r4-sidebar{
      width:118px;
      left:7px;
      gap:5px;
    }

    #rescandellos4-root .r4-btn{
      font-size:11px;
      padding:7px 5px;
      min-height:31px;
    }

    #rescandellos4-root .r4-sidepanel{
      width:125px;
    }

    #rescandellos4-root .r4-window{
      width:calc(100vw - 145px);
      height:72vh;
      left:calc(50% + 48px);
    }

    #rescandellos4-root .r4-desktop-store{
      left:135px;
    }
  }
  `;

  const style=document.createElement('style');
  style.id=STYLE_ID;
  style.textContent=css;
  document.head.appendChild(style);

  const root=document.createElement('div');
  root.id='rescandellos4-root';

  root.innerHTML=`
    <div class="r4-wall"></div>
    <div class="r4-shade"></div>

    <nav class="r4-sidebar">

      <div class="r4-bar-controls">
        <button class="r4-btn r4-small" id="r4-up">Up ▲</button>
        <button class="r4-btn r4-small" id="r4-down">Down ▼</button>
      </div>

      <div class="r4-app-viewport">
        <div class="r4-app-list" id="r4-app-list"></div>
      </div>

    </nav>

    <div class="r4-desktop-store" id="r4-desktop-store">
      <div class="r4-desktop-store-icon">▣</div>
      <div>QOS Store</div>
    </div>

    <aside class="r4-sidepanel">
      <div class="r4-side-title">Панель управления</div>
      <button class="r4-click" id="r4-click">Click Q</button>
      <p class="r4-muted" style="margin-top:12px;text-align:center">
        RescandellOS 4.0
      </p>
    </aside>

    <div class="r4-status" id="r4-status"></div>

    <section class="r4-window" id="r4-window">
      <header class="r4-window-head">
        <span id="r4-window-title">Paint</span>
        <button id="r4-close">✕</button>
      </header>
      <div class="r4-window-body" id="r4-window-body"></div>
    </section>

    <div style="
      position:absolute;
      bottom:4px;
      left:50%;
      transform:translateX(-50%);
      z-index:30;
      color:#e0ffe0;
      background:#001b0b99;
      padding:4px 8px;
      font-size:10px;
      pointer-events:none;
    ">
      Это лишь пример, а не копия rescandellos.exe!
    </div>
  `;

  document.body.appendChild(root);

  const $=s=>root.querySelector(s);

  const win=$('#r4-window');
  const body=$('#r4-window-body');
  const title=$('#r4-window-title');
  const appList=$('#r4-app-list');

  let z=5;
  let statusTimer;
  let paintColor='#28d34b';
  let drawing=false;
  let lastPoint=null;
  let currentAudio=null;
  let barOffset=0;

  const notify=message=>{
    const el=$('#r4-status');
    el.textContent=message;
    el.classList.add('show');

    clearTimeout(statusTimer);

    statusTimer=setTimeout(()=>{
      el.classList.remove('show');
    },1900);
  };

  const openWindow=(name,html)=>{
    title.textContent=name;
    body.innerHTML=html;
    win.classList.add('open');
    win.style.zIndex=String(++z);

    root.querySelectorAll('[data-app]').forEach(b=>{
      b.classList.toggle('active',b.dataset.app===name);
    });
  };

  const closeWindow=()=>{
    win.classList.remove('open');

    if(currentAudio){
      currentAudio.pause();
      currentAudio=null;
    }

    root.querySelectorAll('[data-app]').forEach(b=>{
      b.classList.remove('active');
    });
  };

  $('#r4-close').onclick=closeWindow;

  // APPLICATION CATALOG

  const apps={
    'Paint':{
      icon:'✎',
      color:'',
      run:openPaint
    },

    'Settings':{
      icon:'⚙',
      color:'',
      run:openSettings
    },

    'Music Lab':{
      icon:'♫',
      color:'blue',
      run:openMusicLab
    },

    'NotePad':{
      icon:'▤',
      color:'cyan',
      run:openNotes
    },

    'MegaChat EL':{
      icon:'◉',
      color:'green',
      run:openMegaChat
    },

    'Calculator':{
      icon:'▦',
      color:'green',
      run:openCalculator
    },

    'Music Notes':{
      icon:'♪',
      color:'cyan',
      run:openMusicNotes
    },

    'Rescandell Browser':{
      icon:'🌐',
      color:'blue',
      run:openBrowser
    }
  };

  // По умолчанию приложения уже установлены.
  // QOS Store не добавляется в панель.

  let installed=JSON.parse(
    localStorage.getItem('r4-installed')||'null'
  );

  if(!Array.isArray(installed)){
    installed=Object.keys(apps);
    localStorage.setItem(
      'r4-installed',
      JSON.stringify(installed)
    );
  }

  installed=installed.filter(name=>apps[name]);

  function saveInstalled(){
    localStorage.setItem(
      'r4-installed',
      JSON.stringify(installed)
    );

    renderApps();
  }

  function renderApps(){
    appList.innerHTML='';

    installed.forEach(name=>{
      const app=apps[name];

      if(!app)return;

      const button=document.createElement('button');
      button.className='r4-btn '+app.color;
      button.textContent=app.icon+' '+name;

      button.onclick=app.run;

      appList.appendChild(button);
    });

    barOffset=0;
    appList.style.transform='translateY(0)';
  }

  // UP / DOWN — ПРОКРУТКА ПАНЕЛИ

  function scrollBar(direction){
    const viewport=$('.r4-app-viewport');

    const maxScroll=Math.max(
      0,
      appList.scrollHeight-viewport.clientHeight
    );

    barOffset=Math.max(
      -maxScroll,
      Math.min(0,barOffset+direction*100)
    );

    appList.style.transform=
      `translateY(${barOffset}px)`;
  }

  $('#r4-up').onclick=()=>scrollBar(1);
  $('#r4-down').onclick=()=>scrollBar(-1);

  // PAINT

  function openPaint(){
    openWindow('Paint',`
      <div class="r4-palette">
        ${[
          '#28d34b',
          '#ffffff',
          '#111111',
          '#ffdf36',
          '#ff4e4e',
          '#42c8ff',
          '#e45aff',
          '#a87943'
        ].map(c=>`
          <button
            class="r4-color"
            data-color="${c}"
            style="background:${c}"
          ></button>
        `).join('')}

        <button class="r4-btn r4-small" id="r4-clear">
          Очистить
        </button>
      </div>

      <canvas class="r4-canvas" id="r4-canvas"></canvas>

      <div class="r4-bottom">
        <button class="r4-btn" id="r4-save-paint">
          Сохранить рисунок
        </button>
      </div>
    `);

    const canvas=$('#r4-canvas');
    const ctx=canvas.getContext('2d');

    const resize=()=>{
      const old=document.createElement('canvas');

      old.width=canvas.width;
      old.height=canvas.height;

      if(old.width&&old.height){
        old.getContext('2d').drawImage(canvas,0,0);
      }

      const r=canvas.getBoundingClientRect();

      canvas.width=Math.max(
        1,
        Math.floor(r.width*devicePixelRatio)
      );

      canvas.height=Math.max(
        1,
        Math.floor(r.height*devicePixelRatio)
      );

      if(old.width&&old.height){
        ctx.drawImage(old,0,0,canvas.width,canvas.height);
      }

      ctx.lineWidth=3*devicePixelRatio;
      ctx.lineCap='round';
      ctx.strokeStyle=paintColor;
    };

    requestAnimationFrame(resize);

    const ro=new ResizeObserver(resize);
    ro.observe(canvas);

    const point=e=>{
      const r=canvas.getBoundingClientRect();

      return {
        x:(e.clientX-r.left)*devicePixelRatio,
        y:(e.clientY-r.top)*devicePixelRatio
      };
    };

    canvas.addEventListener('pointerdown',e=>{
      drawing=true;
      lastPoint=point(e);
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove',e=>{
      if(!drawing)return;

      const p=point(e);

      ctx.beginPath();
      ctx.moveTo(lastPoint.x,lastPoint.y);
      ctx.lineTo(p.x,p.y);

      ctx.strokeStyle=paintColor;
      ctx.lineWidth=3*devicePixelRatio;
      ctx.lineCap='round';
      ctx.stroke();

      lastPoint=p;
    });

    const stop=()=>{
      drawing=false;
      lastPoint=null;
    };

    canvas.addEventListener('pointerup',stop);
    canvas.addEventListener('pointercancel',stop);

    body.querySelectorAll('[data-color]').forEach(b=>{
      b.onclick=()=>{
        paintColor=b.dataset.color;
      };
    });

    $('#r4-clear').onclick=()=>{
      ctx.clearRect(0,0,canvas.width,canvas.height);
    };

    $('#r4-save-paint').onclick=()=>{
      const a=document.createElement('a');

      a.download='RescandellOS-Paint.png';
      a.href=canvas.toDataURL('image/png');
      a.click();

      notify('Рисунок сохранён');
    };
  }

  // NOTEPAD

  function openNotes(){
    openWindow('NotePad',`
      <textarea
        class="r4-editor"
        id="r4-notepad"
        placeholder="Начните писать..."
      ></textarea>

      <div class="r4-bottom">
        <button class="r4-btn" id="r4-save-note">
          Сохранить заметку
        </button>
      </div>
    `);

    const area=$('#r4-notepad');

    area.value=localStorage.getItem('r4-notepad')||'';

    $('#r4-save-note').onclick=()=>{
      localStorage.setItem('r4-notepad',area.value);
      notify('Заметка сохранена');
    };
  }

  // CALCULATOR

  function openCalculator(){
    openWindow('Calculator',`
      <div class="r4-calc">
        <input id="r4-calc-display" value="0" readonly>

        ${[
          '7','8','9','÷',
          '4','5','6','×',
          '1','2','3','−',
          '0','.','=','+',
          'C'
        ].map(v=>`
          <button data-key="${v}">${v}</button>
        `).join('')}
      </div>
    `);

    const d=$('#r4-calc-display');
    let expr='';

    body.querySelectorAll('[data-key]').forEach(b=>{
      b.onclick=()=>{
        const k=b.dataset.key;

        if(k==='C'){
          expr='';
          d.value='0';
          return;
        }

        if(k==='='){
          try{
            const safe=expr
              .replace(/×/g,'*')
              .replace(/÷/g,'/')
              .replace(/−/g,'-');

            if(!/^[0-9+*/.()\\- ]+$/.test(safe)){
              throw Error();
            }

            const result=Function(
              '"use strict";return ('+safe+')'
            )();

            if(!Number.isFinite(result)){
              throw Error();
            }

            expr=String(result);
            d.value=expr;

          }catch{
            d.value='Ошибка';
            expr='';
          }

          return;
        }

        expr+=k;
        d.value=expr;
      };
    });
  }

  // SETTINGS

  function openSettings(){
    openWindow('Settings',`
      <div class="r4-content">
        <h2>RescandellOS 4.0 — Settings</h2>

        <p>Настройки рабочего стола</p>

        <p style="margin-top:15px">
          <label>
            <input type="checkbox" id="r4-dim" checked>
            Затемнение фона
          </label>
        </p>

        <p style="margin-top:12px">
          <label>
            Прозрачность окон
            <input
              type="range"
              id="r4-opacity"
              min="35"
              max="95"
              value="77"
            >
          </label>
        </p>

        <p class="r4-muted" style="margin-top:18px">
          Изменения применяются сразу.
        </p>
      </div>
    `);

    $('#r4-dim').onchange=e=>{
      $('.r4-shade').style.background=e.target.checked
        ?'linear-gradient(90deg,rgba(0,15,5,.25),transparent 35%,rgba(0,15,5,.2))'
        :'transparent';
    };

    $('#r4-opacity').oninput=e=>{
      win.style.background=
        `rgba(0,45,12,${e.target.value/100})`;
    };
  }

  // QOS STORE — НА РАБОЧЕМ СТОЛЕ

  function openStore(){
    openWindow('QOS Store',`
      <div class="r4-content">
        <h2>QOS Store</h2>

        <p>Магазин приложений RescandellOS 4.0</p>

        <p class="r4-muted">
          Установите приложения, чтобы они появились
          на левой панели.
        </p>

        <div class="r4-store-grid" id="r4-store-grid"></div>
      </div>
    `);

    const grid=$('#r4-store-grid');

    Object.entries(apps).forEach(([name,app])=>{
      const card=document.createElement('div');
      card.className='r4-store-item';

      const installedNow=installed.includes(name);

      card.innerHTML=`
        <h3>${app.icon} ${name}</h3>
        <p class="r4-muted">Приложение RescandellOS</p>
        <button class="r4-btn">
          ${installedNow?'Удалить':'Установить'}
        </button>
      `;

      card.querySelector('button').onclick=()=>{
        if(installed.includes(name)){
          installed=installed.filter(x=>x!==name);
          notify(name+' удалено');
        }else{
          installed.push(name);
          notify(name+' установлено');
        }

        saveInstalled();
        openStore();
      };

      grid.appendChild(card);
    });
  }

  $('#r4-desktop-store').onclick=openStore;

  // MEGACHAT EL

  function openMegaChat(){
    openWindow('MegaChat EL',`
      <div class="r4-content">
        <h2>MegaChat EL</h2>

        <p>Локальное окно чата RescandellOS.</p>

        <div
          id="r4-chat-log"
          style="
            height:55%;
            overflow:auto;
            margin:15px 0;
            padding:10px;
            background:#001b0d88;
            border:1px solid #6ab87566;
          "
        >
          MegaChat EL готов к работе.
        </div>

        <div class="r4-search">
          <input
            class="r4-input"
            id="r4-chat-input"
            placeholder="Введите сообщение"
          >

          <button class="r4-btn" id="r4-chat-send">
            Отправить
          </button>
        </div>
      </div>
    `);

    const send=()=>{
      const i=$('#r4-chat-input');
      const v=i.value.trim();

      if(!v)return;

      const log=$('#r4-chat-log');
      const p=document.createElement('p');

      p.textContent='Вы: '+v;

      log.append(p);
      i.value='';
      log.scrollTop=log.scrollHeight;
    };

    $('#r4-chat-send').onclick=send;

    $('#r4-chat-input').onkeydown=e=>{
      if(e.key==='Enter')send();
    };
  }

  // MUSIC LAB

  function openMusicLab(){
    openWindow('Music Lab',`
      <div class="r4-content">
        <h2>Music Lab</h2>

        <p class="r4-muted">
          Поиск песен по музыкальному каталогу.
          Максимум 20 результатов.
        </p>

        <div class="r4-search">
          <input
            class="r4-input"
            id="r4-music-query"
            placeholder="Название песни или исполнитель..."
          >

          <button class="r4-btn" id="r4-music-search">
            Найти
          </button>

          <button class="r4-btn" id="r4-music-reload">
            Перезагрузить
          </button>
        </div>

        <p class="r4-muted" id="r4-music-status">
          Введите название песни.
        </p>

        <div id="r4-music-results"></div>
      </div>
    `);

    const query=$('#r4-music-query');
    const status=$('#r4-music-status');
    const results=$('#r4-music-results');

    let requestNumber=0;

    async function searchMusic(term){
      if(!term.trim())return;

      const current=++requestNumber;

      results.innerHTML='';
      status.textContent='Поиск музыки...';

      try{
        const url=
          'https://itunes.apple.com/search?media=music&entity=song&limit=20&term='+
          encodeURIComponent(term);

        const response=await fetch(url);

        if(!response.ok){
          throw new Error('Music API error');
        }

        const data=await response.json();

        if(current!==requestNumber)return;

        const tracks=data.results||[];

        if(!tracks.length){
          status.textContent='Ничего не найдено.';
          return;
        }

        status.textContent=
          'Найдено песен: '+tracks.length+' из 20.';

        tracks.forEach(track=>{
          const card=document.createElement('div');
          card.className='r4-track';

          const name=document.createElement('div');
          name.className='r4-track-title';
          name.textContent=track.trackName;

          const artist=document.createElement('div');
          artist.className='r4-track-artist';
          artist.textContent=
            track.artistName+' — '+(track.collectionName||'');

          card.append(name,artist);

          if(track.previewUrl){
            const audio=document.createElement('audio');

            audio.controls=true;
            audio.preload='none';
            audio.src=track.previewUrl;

            audio.addEventListener('play',()=>{
              if(currentAudio&&currentAudio!==audio){
                currentAudio.pause();
              }

              currentAudio=audio;
            });

            card.appendChild(audio);
          }else{
            const unavailable=document.createElement('div');
            unavailable.className='r4-muted';
            unavailable.textContent='Превью недоступно.';
            card.appendChild(unavailable);
          }

          if(track.trackViewUrl){
            const link=document.createElement('a');

            link.href=track.trackViewUrl;
            link.target='_blank';
            link.rel='noopener';
            link.textContent='Открыть песню';

            card.appendChild(link);
          }

          results.appendChild(card);
        });

      }catch(error){
        if(current!==requestNumber)return;

        status.textContent=
          'Ошибка загрузки музыки. Проверьте подключение к интернету.';

        console.error(error);
      }
    }

    $('#r4-music-search').onclick=()=>{
      searchMusic(query.value);
    };

    query.onkeydown=e=>{
      if(e.key==='Enter'){
        searchMusic(query.value);
      }
    };

    $('#r4-music-reload').onclick=()=>{
      const randomQueries=[
        'popular music',
        'rock music',
        'electronic music',
        'pop hits',
        'jazz music',
        'classical music',
        'indie music',
        'hip hop',
        'dance music',
        'alternative rock',
        'soundtrack',
        'ambient music',
        'metal music',
        'lofi music'
      ];

      const random=
        randomQueries[
          Math.floor(Math.random()*randomQueries.length)
        ];

      query.value='';
      searchMusic(random);
    };
  }

  // MUSIC NOTES

  function openMusicNotes(){
    openWindow('Music Notes',`
      <div class="r4-content">
        <h2>Music Notes</h2>

        <p>Набор музыкальных нот.</p>

        <div class="r4-music" style="margin-top:20px">
          ${['Do','Re','Mi','Fa','Sol','La','Si'].map(n=>`
            <button class="r4-note">${n}</button>
          `).join('')}
        </div>

        <p class="r4-muted" style="margin-top:18px">
          Откройте Music Lab для поиска музыки.
        </p>
      </div>
    `);
  }

  // RESCANDELL BROWSER

  function openBrowser(){
    openWindow('Rescandell Browser',`
      <div class="r4-browser-address">
        <input
          class="r4-input"
          id="r4-browser-url"
          value="https://www.google.com"
          placeholder="Адрес сайта или поисковый запрос"
        >

        <button class="r4-btn" id="r4-browser-go">
          Перейти
        </button>

        <button class="r4-btn" id="r4-browser-new">
          Новая вкладка
        </button>
      </div>

      <iframe
        class="r4-browser-frame"
        id="r4-browser-frame"
        title="Rescandell Browser"
        referrerpolicy="no-referrer"
      ></iframe>

      <p class="r4-muted">
        Некоторые сайты запрещают открытие внутри браузера.
        В таком случае используйте новую вкладку.
      </p>
    `);

    const input=$('#r4-browser-url');
    const frame=$('#r4-browser-frame');

    function getAddress(){
      let value=input.value.trim();

      if(!value)return '';

      if(!/^https?:\/\//i.test(value)){
        if(value.includes('.')&&!value.includes(' ')){
          value='https://'+value;
        }else{
          value=
            'https://www.google.com/search?q='+
            encodeURIComponent(value);
        }
      }

      return value;
    }

    $('#r4-browser-go').onclick=()=>{
      const address=getAddress();

      if(address){
        frame.src=address;
      }
    };

    $('#r4-browser-new').onclick=()=>{
      const address=getAddress();

      if(address){
        window.open(address,'_blank','noopener');
      }
    };

    input.onkeydown=e=>{
      if(e.key==='Enter'){
        $('#r4-browser-go').click();
      }
    };

    frame.src='https://www.google.com';
  }

  // SEARCH

  function openSearch(){
    openWindow('Поиск',`
      <div class="r4-search">
        <input
          class="r4-input"
          id="r4-search-input"
          placeholder="Найти..."
        >

        <button class="r4-btn" id="r4-search-go">
          Найти
        </button>
      </div>

      <div class="r4-content" id="r4-search-result">
        Введите запрос для поиска по текущей странице.
      </div>
    `);

    const run=()=>{
      const q=$('#r4-search-input').value.trim();

      if(!q)return;

      const found=[...document.querySelectorAll('body *')]
        .filter(el=>
          el.id!=='rescandellos4-root'&&
          !root.contains(el)&&
          el.children.length===0&&
          (el.textContent||'')
            .toLowerCase()
            .includes(q.toLowerCase())
        )
        .slice(0,8);

      $('#r4-search-result').textContent=found.length
        ?'Найдено: '+found.map(el=>
          (el.textContent||'').trim()
        ).join('\n\n')
        :'Совпадений не найдено.';
    };

    $('#r4-search-go').onclick=run;

    $('#r4-search-input').onkeydown=e=>{
      if(e.key==='Enter')run();
    };
  }

  // WINDOW DRAGGING

  const head=win.querySelector('.r4-window-head');
  let drag=null;

  head.addEventListener('pointerdown',e=>{
    if(e.target.tagName==='BUTTON')return;

    const r=win.getBoundingClientRect();

    drag={
      x:e.clientX-r.left,
      y:e.clientY-r.top
    };

    win.style.transform='none';
    win.style.left=r.left+'px';
    win.style.top=r.top+'px';

    head.setPointerCapture(e.pointerId);
  });

  head.addEventListener('pointermove',e=>{
    if(!drag)return;

    win.style.left=Math.max(
      0,
      Math.min(
        innerWidth-win.offsetWidth,
        e.clientX-drag.x
      )
    )+'px';

    win.style.top=Math.max(
      0,
      Math.min(
        innerHeight-win.offsetHeight,
        e.clientY-drag.y
      )
    )+'px';
  });

  const stopDrag=()=>drag=null;

  head.addEventListener('pointerup',stopDrag);
  head.addEventListener('pointercancel',stopDrag);

  // EVENT HANDLERS

  $('#r4-click').onclick=openSearch;

  const keyHandler=e=>{
    if(e.key==='Escape'){
      closeWindow();
    }
  };

  document.addEventListener('keydown',keyHandler);

  // START

  renderApps();

  window.RescandellOS4={
    version:'4.0',

    destroy(){
      document.removeEventListener('keydown',keyHandler);

      if(currentAudio){
        currentAudio.pause();
        currentAudio=null;
      }

      root.remove();

      document.getElementById(STYLE_ID)?.remove();

      delete window.RescandellOS4;
    },

    open(app){
      if(app==='QOS Store'){
        openStore();
        return;
      }

      if(apps[app]&&installed.includes(app)){
        apps[app].run();
      }
    }
  };

  notify('RescandellOS 4.0 запущена');

})();
