/* RescandellOS 4.0
   Это лишь пример, а не копия rescandellos.exe!
*/
(() => {
  'use strict';

  window.RescandellOS4?.destroy?.();
  document.getElementById('r4-style')?.remove();
  document.getElementById('r4-root')?.remove();

  const css = `
  #r4-root{position:fixed;inset:0;z-index:2147483000;overflow:hidden;color:#d9f5d9;font:14px Georgia,serif;background:#071b0d;isolation:isolate}
  #r4-root *{box-sizing:border-box}
  #r4-root .wall{position:absolute;inset:0;background:linear-gradient(#00180722,#00180755),url('https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=2200&q=90') center/cover}
  #r4-root button{cursor:pointer;font:bold 13px Georgia,serif;color:#d5f6d7;background:linear-gradient(#0b5426ed,#032c13ed);border:1px solid #6bb77a66;border-radius:3px;padding:8px 10px;box-shadow:0 2px 8px #00140777}
  #r4-root button:hover{background:#14743a;border-color:#9be4a4}
  #r4-root .bar{position:absolute;left:18px;top:10px;bottom:10px;width:160px;display:flex;flex-direction:column;z-index:3}
  #r4-root .bar-head{display:flex;gap:5px;margin-bottom:6px}
  #r4-root .bar-head button{flex:1;padding:4px;font-size:11px}
  #r4-root .app-viewport{overflow:hidden;flex:1;position:relative}
  #r4-root .app-list{display:flex;flex-direction:column;gap:7px;transition:transform .35s cubic-bezier(.2,.8,.2,1);will-change:transform;padding:2px 0}
  #r4-root .app-list button{width:100%;min-height:36px;text-align:left}
  #r4-root .app-list:empty:after{content:'Откройте QOS Store на рабочем столе и установите приложения';font-size:11px;color:#b8d9bb;line-height:1.5;padding:12px;background:#001b0b99}
  #r4-root .side{position:absolute;right:0;top:0;bottom:0;width:clamp(160px,15vw,260px);background:#00160977;border-left:2px solid #9b5d3b88;backdrop-filter:blur(2px);padding:12px;z-index:2;text-align:center}
  #r4-root .desktop-store{position:absolute;left:205px;top:18px;z-index:2;display:flex;flex-direction:column;align-items:center;gap:5px;width:86px;background:#00220caa;padding:9px 5px;border:1px solid #a1d6a155;color:#e1ffe2;cursor:pointer}
  #r4-root .desktop-store .store-icon{font-size:32px}
  #r4-root .desktop-store span:last-child{font-size:12px}
  #r4-root .notice{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);z-index:20;background:#001b0dee;border:1px solid #74c982;padding:7px 14px;opacity:0;transition:opacity .2s;pointer-events:none}
  #r4-root .notice.show{opacity:1}
  #r4-root .win{display:none;position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(78vw,1050px);height:min(78vh,720px);z-index:10;background:#00300fdb;border:2px solid #76c77e;box-shadow:0 12px 50px #001407bb;backdrop-filter:blur(6px);flex-direction:column}
  #r4-root .win.open{display:flex}
  #r4-root .winhead{height:34px;flex-shrink:0;display:flex;align-items:center;justify-content:space-between;padding:0 9px;background:#00250dcc;border-bottom:1px solid #75c78066;font-weight:bold;cursor:move}
  #r4-root .winhead button{padding:2px 10px}
  #r4-root .winbody{padding:12px;overflow:auto;min-height:0;flex:1;color:#e0f8e1}
  #r4-root .row{display:flex;gap:7px;align-items:center;margin-bottom:10px}
  #r4-root input,#r4-root textarea{font:14px Arial;color:#123;background:#eff9ef;border:1px solid #8bc994;padding:8px;min-width:0}
  #r4-root input[type=text]{flex:1}
  #r4-root textarea{width:100%;height:calc(100% - 45px);resize:none}
  #r4-root .muted{font-size:12px;color:#b3d5b5}
  #r4-root .results{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:9px}
  #r4-root .track,#r4-root .storeitem{padding:10px;background:#00230c99;border:1px solid #70b97b66;min-width:0}
  #r4-root .track b,#r4-root .storeitem b{display:block;margin-bottom:5px}
  #r4-root .track small{display:block;color:#b7d8b9;margin-bottom:8px}
  #r4-root audio{width:100%;height:32px}
  #r4-root .browserbar{display:flex;gap:6px;margin-bottom:8px}
  #r4-root .browserframe{width:100%;height:calc(100% - 46px);border:1px solid #82c98a;background:white}
  #r4-root .paintcanvas{width:100%;height:calc(100% - 44px);background:#f7fff7;touch-action:none;display:block}
  #r4-root .calc{max-width:330px;margin:20px auto;display:grid;grid-template-columns:repeat(4,1fr);gap:7px}
  #r4-root .calc input{grid-column:1/-1;text-align:right;font-size:22px}
  #r4-root .calc button{height:42px}
  @media(max-width:650px){
    #r4-root .bar{left:5px;width:120px}
    #r4-root .desktop-store{left:135px}
    #r4-root .side{width:115px}
    #r4-root .win{width:calc(100vw - 135px);height:75vh;left:calc(50% + 45px)}
  }`;

  const style=document.createElement('style');
  style.id='r4-style';
  style.textContent=css;
  document.head.append(style);

  const root=document.createElement('div');
  root.id='r4-root';

  root.innerHTML=`
    <div class="wall"></div>

    <nav class="bar">
      <div class="bar-head">
        <button id="r4-up">Up ▲</button>
        <button id="r4-down">Down ▼</button>
      </div>
      <div class="app-viewport">
        <div class="app-list" id="r4-app-list"></div>
      </div>
    </nav>

    <div class="desktop-store" id="r4-store">
      <span class="store-icon">▣</span>
      <span>QOS Store</span>
    </div>

    <aside class="side">
      <b>RescandellOS 4.0</b>
      <p class="muted">Панель рабочего стола</p>
      <p class="muted">Приложения устанавливаются через QOS Store.</p>
    </aside>

    <div class="notice" id="r4-notice"></div>

    <section class="win" id="r4-win">
      <header class="winhead">
        <span id="r4-title"></span>
        <button id="r4-close">✕</button>
      </header>
      <div class="winbody" id="r4-body"></div>
    </section>

    <div style="position:absolute;bottom:4px;left:50%;transform:translateX(-50%);z-index:4;color:#e0ffe0;background:#001b0b99;padding:4px 8px;font-size:10px;pointer-events:none">
      Это лишь пример, а не копия rescandellos.exe!
    </div>
  `;

  document.body.append(root);

  const $=s=>root.querySelector(s);
  const win=$('#r4-win');
  const body=$('#r4-body');
  const appList=$('#r4-app-list');

  let noticeTimer;
  let barOffset=0;
  let paintColor='#19a844';
  let currentAudio=null;

  const catalog={
    Paint:{icon:'✎',run:openPaint},
    Settings:{icon:'⚙',run:openSettings},
    'Music Lab':{icon:'♫',run:openMusicLab},
    NotePad:{icon:'▤',run:openNotes},
    'MegaChat EL':{icon:'◉',run:openChat},
    Calculator:{icon:'▦',run:openCalculator},
    'Music Notes':{icon:'♪',run:openMusicNotes},
    Browser:{icon:'🌐',run:openBrowser}
  };

  let installed=JSON.parse(
    localStorage.getItem('r4-installed-apps')||'[]'
  ).filter(n=>catalog[n]);

  function toast(t){
    const n=$('#r4-notice');
    n.textContent=t;
    n.classList.add('show');
    clearTimeout(noticeTimer);
    noticeTimer=setTimeout(()=>n.classList.remove('show'),2300);
  }

  function saveInstalled(){
    localStorage.setItem('r4-installed-apps',JSON.stringify(installed));
    renderBar();
  }

  function renderBar(){
    appList.innerHTML='';
    installed.forEach(name=>{
      const b=document.createElement('button');
      b.textContent=catalog[name].icon+' '+name;
      b.onclick=()=>catalog[name].run();
      appList.append(b);
    });
    barOffset=0;
    appList.style.transform='translateY(0)';
  }

  function scrollBar(dir){
    const viewport=$('.app-viewport');
    const max=Math.max(0,appList.scrollHeight-viewport.clientHeight);
    barOffset=Math.max(-max,Math.min(0,barOffset+dir*100));
    appList.style.transform=`translateY(${barOffset}px)`;
  }

  $('#r4-up').onclick=()=>scrollBar(1);
  $('#r4-down').onclick=()=>scrollBar(-1);

  function openWindow(name,html){
    $('#r4-title').textContent=name;
    body.innerHTML=html;
    win.classList.add('open');
    win.style.zIndex='20';
  }

  function closeWindow(){
    win.classList.remove('open');
    if(currentAudio){
      currentAudio.pause();
      currentAudio=null;
    }
  }

  $('#r4-close').onclick=closeWindow;
  $('#r4-store').onclick=openStore;

  // QOS STORE
  function openStore(){
    openWindow('QOS Store',`
      <h2>QOS Store</h2>
      <p class="muted">Выберите приложение и установите его на панель слева.</p>
      <div class="results" id="r4-store-list"></div>
    `);

    const list=$('#r4-store-list');

    Object.entries(catalog).forEach(([name,item])=>{
      const card=document.createElement('div');
      card.className='storeitem';

      const installedNow=installed.includes(name);

      card.innerHTML=`
        <b>${item.icon} ${name}</b>
        <p class="muted">Приложение RescandellOS</p>
        <button>${installedNow?'Удалить':'Установить'}</button>
      `;

      card.querySelector('button').onclick=()=>{
        if(installed.includes(name)){
          installed=installed.filter(x=>x!==name);
        }else{
          installed.push(name);
        }

        saveInstalled();

        card.querySelector('button').textContent=
          installed.includes(name)?'Удалить':'Установить';

        toast(installed.includes(name)
          ?name+' установлено'
          :'Приложение удалено');
      };

      list.append(card);
    });
  }

  // SETTINGS
  function openSettings(){
    openWindow('Settings',`
      <h2>Settings</h2>
      <p>
        <label>
          <input type="checkbox" id="r4-dim" checked>
          Затемнение фона
        </label>
      </p>
      <p>
        Прозрачность окон
        <input type="range" id="r4-opacity" min="40" max="98" value="87">
      </p>
    `);

    $('#r4-dim').onchange=e=>{
      $('.wall').style.filter=e.target.checked
        ?'brightness(.78)'
        :'brightness(1)';
    };

    $('#r4-opacity').oninput=e=>{
      win.style.background=`rgba(0,48,15,${e.target.value/100})`;
    };
  }

  // NOTEPAD
  function openNotes(){
    openWindow('NotePad',`
      <textarea id="r4-note" placeholder="Начните писать..."></textarea>
      <div class="row">
        <button id="r4-note-save">Сохранить</button>
      </div>
    `);

    $('#r4-note').value=localStorage.getItem('r4-note')||'';

    $('#r4-note-save').onclick=()=>{
      localStorage.setItem('r4-note',$('#r4-note').value);
      toast('Заметка сохранена');
    };
  }

  // CALCULATOR
  function openCalculator(){
    openWindow('Calculator',`
      <div class="calc">
        <input id="r4-calc-display" value="0" readonly>
        ${['7','8','9','÷','4','5','6','×','1','2','3','−','0','.','=','+','C']
          .map(x=>`<button data-k="${x}">${x}</button>`).join('')}
      </div>
    `);

    let exp='';
    const d=$('#r4-calc-display');

    body.querySelectorAll('[data-k]').forEach(b=>{
      b.onclick=()=>{
        const k=b.dataset.k;

        if(k==='C'){
          exp='';
          d.value='0';
          return;
        }

        if(k==='='){
          try{
            const s=exp
              .replace(/×/g,'*')
              .replace(/÷/g,'/')
              .replace(/−/g,'-');

            if(!/^[\d+*/.() -]+$/.test(s))throw 0;

            const v=Function('return ('+s+')')();

            if(!Number.isFinite(v))throw 0;

            exp=String(v);
            d.value=exp;
          }catch{
            exp='';
            d.value='Ошибка';
          }
          return;
        }

        exp+=k;
        d.value=exp;
      };
    });
  }

  // PAINT
  function openPaint(){
    openWindow('Paint',`
      <div class="row">
        ${['#19a844','#111111','#ffffff','#ffdf36','#ff4545','#35bfff','#e45aff']
          .map(c=>`<button data-c="${c}" style="background:${c};width:28px;height:28px;padding:0"></button>`).join('')}
        <button id="r4-clear">Очистить</button>
        <button id="r4-png">Сохранить PNG</button>
      </div>
      <canvas class="paintcanvas" id="r4-canvas"></canvas>
    `);

    const c=$('#r4-canvas');
    const ctx=c.getContext('2d');

    function size(){
      const old=document.createElement('canvas');
      old.width=c.width;
      old.height=c.height;

      if(old.width)old.getContext('2d').drawImage(c,0,0);

      const r=c.getBoundingClientRect();
      c.width=r.width*devicePixelRatio;
      c.height=r.height*devicePixelRatio;

      if(old.width)ctx.drawImage(old,0,0,c.width,c.height);

      ctx.lineWidth=3*devicePixelRatio;
      ctx.lineCap='round';
    }

    requestAnimationFrame(size);
    new ResizeObserver(size).observe(c);

    body.querySelectorAll('[data-c]').forEach(b=>{
      b.onclick=()=>paintColor=b.dataset.c;
    });

    let down=false;
    let last;

    const pos=e=>{
      const r=c.getBoundingClientRect();
      return [
        (e.clientX-r.left)*devicePixelRatio,
        (e.clientY-r.top)*devicePixelRatio
      ];
    };

    c.onpointerdown=e=>{
      down=true;
      last=pos(e);
      c.setPointerCapture(e.pointerId);
    };

    c.onpointermove=e=>{
      if(!down)return;

      const p=pos(e);
      ctx.beginPath();
      ctx.moveTo(...last);
      ctx.lineTo(...p);
      ctx.strokeStyle=paintColor;
      ctx.stroke();
      last=p;
    };

    c.onpointerup=c.onpointercancel=()=>down=false;

    $('#r4-clear').onclick=()=>{
      ctx.clearRect(0,0,c.width,c.height);
    };

    $('#r4-png').onclick=()=>{
      const a=document.createElement('a');
      a.download='RescandellOS-Paint.png';
      a.href=c.toDataURL();
      a.click();
    };
  }

  // MEGACHAT
  function openChat(){
    openWindow('MegaChat EL',`
      <h2>MegaChat EL</h2>
      <div id="r4-log" style="height:70%;overflow:auto;background:#001b0b99;padding:10px;margin-bottom:10px">
        Чат запущен.
      </div>
      <div class="row">
        <input id="r4-msg" type="text" placeholder="Сообщение">
        <button id="r4-send">Отправить</button>
      </div>
    `);

    const send=()=>{
      const i=$('#r4-msg');
      if(!i.value.trim())return;

      const p=document.createElement('p');
      p.textContent='Вы: '+i.value;
      $('#r4-log').append(p);
      i.value='';
    };

    $('#r4-send').onclick=send;
    $('#r4-msg').onkeydown=e=>{
      if(e.key==='Enter')send();
    };
  }

  // MUSIC LAB — поиск до 20 песен через iTunes API
  function openMusicLab(){
    openWindow('Music Lab',`
      <h2>Music Lab</h2>
      <p class="muted">
        Поиск по музыкальному каталогу iTunes.
        Максимум 20 результатов за запрос.
      </p>

      <div class="row">
        <input id="r4-music-query" type="text" placeholder="Название песни или исполнитель...">
        <button id="r4-music-search">Найти</button>
        <button id="r4-music-reload">Перезагрузить</button>
      </div>

      <div class="muted" id="r4-music-status">
        Введите название песни или нажмите «Перезагрузить».
      </div>

      <div class="results" id="r4-tracks"></div>
    `);

    const query=$('#r4-music-query');
    const status=$('#r4-music-status');
    const results=$('#r4-tracks');

    let requestId=0;

    async function search(term){
      const id=++requestId;

      results.innerHTML='';
      status.textContent='Ищем музыку...';

      try{
        const url=
          'https://itunes.apple.com/search?media=music&entity=song&limit=20&term='
          +encodeURIComponent(term);

        const response=await fetch(url);

        if(!response.ok)throw Error('HTTP '+response.status);

        const data=await response.json();

        if(id!==requestId)return;

        const tracks=data.results||[];

        status.textContent=tracks.length
          ?'Найдено: '+tracks.length+' (максимум 20). Источник: iTunes.'
          :'Ничего не найдено. Попробуйте другое написание.';

        tracks.forEach(t=>{
          const card=document.createElement('article');
          card.className='track';

          const artist=document.createElement('small');
          artist.textContent=t.artistName+' · '+(t.collectionName||'');

          const name=document.createElement('b');
          name.textContent=t.trackName;

          card.append(name,artist);

          if(t.previewUrl){
            const audio=document.createElement('audio');
            audio.controls=true;
            audio.preload='none';
            audio.src=t.previewUrl;

            audio.onplay=()=>{
              if(currentAudio&&currentAudio!==audio){
                currentAudio.pause();
              }
              currentAudio=audio;
            };

            card.append(audio);
          }else{
            const no=document.createElement('small');
            no.textContent='Превью недоступно';
            card.append(no);
          }

          if(t.trackViewUrl){
            const link=document.createElement('a');
            link.href=t.trackViewUrl;
            link.target='_blank';
            link.rel='noopener';
            link.textContent='Открыть трек';
            link.style.color='#b9e8bd';
            card.append(link);
          }

          results.append(card);
        });

      }catch(e){
        if(id!==requestId)return;

        status.textContent=
          'Не удалось загрузить музыку. Проверьте интернет или попробуйте позже.';

        console.error('Music Lab:',e);
      }
    }

    $('#r4-music-search').onclick=()=>{
      const q=query.value.trim();

      if(q)search(q);
      else status.textContent='Сначала введите название песни.';
    };

    query.onkeydown=e=>{
      if(e.key==='Enter')$('#r4-music-search').click();
    };

    $('#r4-music-reload').onclick=()=>{
      const seeds=[
        'top hits',
        'pop music',
        'rock classics',
        'electronic music',
        'indie music',
        'soundtrack',
        'hip hop',
        'jazz',
        'ambient music',
        'dance music',
        'alternative rock',
        'classical music'
      ];

      const term=seeds[Math.floor(Math.random()*seeds.length)];

      query.value='';
      search(term);
    };
  }

  // MUSIC NOTES
  function openMusicNotes(){
    openWindow('Music Notes',`
      <h2>Music Notes</h2>
      <p>Музыкальные ноты</p>
      <div class="row" style="flex-wrap:wrap">
        ${['Do','Re','Mi','Fa','Sol','La','Si']
          .map(n=>`<button>${n}</button>`).join('')}
      </div>
    `);
  }

  // RESCANDELL BROWSER
  function openBrowser(){
    openWindow('Rescandell Browser',`
      <div class="browserbar">
        <input id="r4-url" type="text" value="https://www.google.com" placeholder="Введите адрес или поисковый запрос">
        <button id="r4-go">Перейти</button>
        <button id="r4-newtab">В новой вкладке</button>
      </div>

      <iframe class="browserframe" id="r4-frame"
        title="Rescandell Browser"
        referrerpolicy="no-referrer">
      </iframe>

      <p class="muted">
        Если сайт запрещает показ во фрейме, используйте «В новой вкладке».
      </p>
    `);

    const input=$('#r4-url');
    const frame=$('#r4-frame');

    function address(){
      let v=input.value.trim();

      if(!v)return '';

      if(!/^https?:\/\//i.test(v)){
        if(v.includes('.')&&!v.includes(' ')){
          v='https://'+v;
        }else{
          v='https://www.google.com/search?q='+encodeURIComponent(v);
        }
      }

      return v;
    }

    $('#r4-go').onclick=()=>{
      const u=address();
      if(u)frame.src=u;
    };

    $('#r4-newtab').onclick=()=>{
      const u=address();
      if(u)window.open(u,'_blank','noopener');
    };

    input.onkeydown=e=>{
      if(e.key==='Enter')$('#r4-go').click();
    };

    frame.src='https://www.google.com';
  }

  // Установка приложений через QOS Store
  renderBar();

  // Перемещение окна мышкой
  const head=$('.winhead');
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
      Math.min(innerWidth-win.offsetWidth,e.clientX-drag.x)
    )+'px';

    win.style.top=Math.max(
      0,
      Math.min(innerHeight-win.offsetHeight,e.clientY-drag.y)
    )+'px';
  });

  head.onpointerup=head.onpointercancel=()=>drag=null;

  const key=e=>{
    if(e.key==='Escape')closeWindow();
  };

  document.addEventListener('keydown',key);

  window.RescandellOS4={
    version:'4.0',

    destroy(){
      document.removeEventListener('keydown',key);
      root.remove();
      style.remove();
      delete window.RescandellOS4;
    },

    open(name){
      if(catalog[name]&&installed.includes(name)){
        catalog[name].run();
      }else if(name==='QOS Store'){
        openStore();
      }
    }
  };

  toast('RescandellOS 4.0 запущена');
})();
