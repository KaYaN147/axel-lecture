(() => {
  const art = window.art || [];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const prompts = ["Make a quick camera slide into the city streets, houses are disassembled and assembled into various geometric elements of the avant-garde era, dynamic camera movement along the red line, dynamics and movement, as if the camera is flying on a quadcopter. Preserve the buildings and perspective from the original photo as the starting point. Russian avant-garde and constructivist aesthetic.","A cinematic static shot featuring a character from the reference image, dressed in an identical black suit, boots, headphones, and a wristwatch, with the same miniature painted urban sculpture on his head. The face is hidden by the painted urban sculpture. He is sitting calmly on a bench in Ivanovo. A wave of constructivist transformation sweeps across the building behind him: the windows and walls turn into red, blue, yellow, and cream‑colored geometric blocks and lines, and then gradually revert to the original realistic appearance of the facade. The character is completely identical to the reference one and undergoes no changes. Realistic street atmosphere, the aesthetics of the Russian avant‑garde, 720p resolution.","Preserve the original photo and Ivanovo architecture. Existing buildings smoothly disassemble into simple geometric shapes and architectural fragments, float for a moment, then assemble into the next recognizable building. Russian avant-garde visual language, realistic materials and lighting, no fantasy city generation.","Subtle animation of the original Ivanovo photograph. Do not redesign the city. Keep buildings, street layout, perspective and lighting. Add only gentle avant-garde transformations: facade lines extend, windows become geometric patterns, circles and colored planes briefly appear from existing architecture and disappear again."];
  const labels = {
    0:"Дом-корабль · неудачный дубль",1:"Дом-корабль · удачный дубль",2:"Выставочная работа",3:"Проба с экспонатом",
    4:"Проба на скамейке",5:"Дубль 02",6:"Дубль 03",7:"Дубль 04",8:"Дубль 05",9:"Проба без фотореференса",10:"Проба движения",
    11:"Герой в городе · 01",12:"Герой в городе · 02",13:"Герой в городе · 03",14:"Герой в городе · 04",
    15:"Церковь у вокзала · удачный дубль",16:"Иваново с высоты",17:"Фотография экспоната",18:"Лицо выставки · исходник",
    19:"Дом-корабль",20:"Дом-птица",21:"Дом-корабль · траектория камеры",22:"Драматический театр · ракурс для фильма",
    23:"Драматический театр",24:"Железнодорожный вокзал · исходник",25:"Вечернее Иваново",26:"Красная церковь",
    27:"Музей Бурылина",28:"Набережная",29:"Почта",30:"Церковь у вокзала",31:"Улица Иванова · 01",32:"Улица Иванова · 02",
    33:"Панорама улицы",34:"Университет",35:"Художественный музей",
    90:"Результат генерации · человек у вокзала",91:"Итоговое видео · вокзал в фильме"
  };
  function media(id,cls='') {
    const a=art[id]; if(!a) return '<p>Материал недоступен</p>';
    return /\.mp4$/i.test(a.name)
      ? `<video class="${cls}" controls playsinline webkit-playsinline disablepictureinpicture preload="metadata" poster="${esc(a.poster||'')}" src="${esc(a.src)}"></video>`
      : `<img class="${cls}" src="${esc(a.src)}" alt="${esc(labels[id]||a.name)}">`;
  }
  async function copy(text, status) {
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
      else {
        const el=document.createElement('textarea');el.value=text;el.style.position='fixed';el.style.opacity='0';document.body.append(el);el.select();
        const ok=document.execCommand('copy');el.remove();if(!ok) throw Error();
      }
      status.textContent='Скопировано';
    } catch { status.textContent='Выделите текст и скопируйте вручную'; }
  }
  function promptBlock(text) {
    return `<div class="fw-prompt"><div class="fw-prompt-head"><span>Промпт / EN</span><button type="button" class="fw-copy">Копировать ↗</button></div><p class="fw-prompt-text">${esc(text)}</p><span class="fw-status" role="status"></span></div>`;
  }
  function bindCopy(root) {
    root.querySelectorAll('.fw-prompt-text').forEach(p=>{p.tabIndex=0;p.role='button';p.title='Скопировать промпт';p.onclick=()=>p.parentNode.querySelector('.fw-copy').click();p.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();p.click()}}});
    root.querySelectorAll('.fw-copy').forEach(btn=>btn.onclick=()=>copy(btn.closest('.fw-prompt').querySelector('.fw-prompt-text').textContent,btn.closest('.fw-prompt').querySelector('.fw-status')));
  }
  const process=document.getElementById('z-process');
  if(process && art.length) {
    process.classList.add('fw-section');
    new IntersectionObserver(es=>{if(!es[0].isIntersecting)process.querySelectorAll('video').forEach(v=>v.pause())}).observe(process);
    const chapters=[
      ['Сцена у вокзала',[
        ['Два исходника',[18,24],'Как герой вышел из музея?','На выставке я увидел человека с городом на голове. Мне захотелось перенести его на знакомую улицу Иванова. Для первого кадра я выбрал вокзал.'],
        ['Общий кадр',[90],'Встреча у вокзала','Я соединил два снимка. Герой теперь стоит перед вокзалом. По свету на одежде и отражению на асфальте можно проверить, насколько убедительно он вписался в город.'],
        ['Фрагмент фильма',[91],'Фасад оживает','Герой остаётся на месте, пока фасад за его спиной превращается в композицию из цветных фигур.']
      ]],
      ['Герой в городе',[
        ['Стоит и сидит',[11,12],'Как узнать героя?','Место и поза меняются. Чёрный костюм и макет города вместо головы связывают кадры. На скамейке важно сохранить позу, пока за спиной меняется фасад.',1],
        ['В движении',[13,14],'Герой меняет маршрут','Сравните силуэт в профиль и со спины. Что помогает узнать героя на другой улице?'],
        ['Фотографии города',[19,22,27,35],'Где поставить героя?','По снимкам я выбирал ракурс. На какой улице фигура будет хорошо читаться на фоне домов?',2]
      ]],
      ['Как оживить кадр',[
        ['Траектория камеры',[21],'Путь камеры','На фотографии Дома-корабля я провёл красную линию. Она показывает, как камера должна обогнуть угол и выйти на улицу.',0],
        ['Пролёт вдоль дома',[1],'Удачный пролёт','Проследите за углом здания. Сравните начало движения камеры с красной линией на фотографии.'],
        ['Статичная камера',[15],'Контраст: камера на месте','Здесь, в отличие от пролёта, камера не двигается. Здание остаётся прежним, а поверх силуэта церкви появляются и исчезают лёгкие авангардные линии.',3]
      ]],
      ['Неудачные дубли',[
        ['Камера',[0,10],'Куда ушла камера?','Сначала посмотрите на край здания, затем на последний кадр. Получилось бы продолжить это движение в следующем плане?'],
        ['Герой',[3,4,5,6,7,8],'Остался ли герой тем же?','Следите за головой, руками и позой. В каком месте меняется силуэт? Можно ли вырезать этот момент, сохранив сцену?'],
        ['Без исходного фото',[9],'Где здесь Иваново?','Я попробовал обойтись без фотографии. Вместо знакомой улицы получился пустынный пейзаж. Для фильма мне было важно, чтобы зритель узнал свой город.']
      ]],
      ['Сравнение',[
        ['Два дубля',[0,1],'Какой дубль оставить?','Оба ролика сделаны по одной траектории. Сравните, куда камера уходит за углом и где заканчивается движение. Какой план легче продолжить?']
      ]]
    ]
    let tab=0,row=0,index=0
    process.innerHTML='<div class="cut-head"><p class="fw-kicker">05 / Разбор фильма</p><h2 id="z-process-title">Как я делал <em>«Сквозь время»</em></h2></div><nav class="cut-nav" aria-label="Разбор фильма"></nav><div class="cut-body"></div>'
    const nav=process.querySelector('.cut-nav'),body=process.querySelector('.cut-body')
    function action(parent,label,fn,selected){
      const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn
      if(selected!==undefined)b.setAttribute('aria-pressed',selected)
      parent.append(b);return b
    }
    chapters.forEach(([name],i)=>action(nav,'0'+(i+1)+'　'+name,()=>{tab=i;row=index=0;paint()}))
    function paint(){
      body.querySelectorAll('video').forEach(v=>v.pause())
      Array.from(nav.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===tab))
      const rows=chapters[tab][1], [,ids,title,desc,prompt]=rows[row]
      const rejected=tab===3,compare=tab===4,visible=rejected?[ids[index]]:ids
      body.innerHTML='<div class="cut-stage"></div><aside><small></small><h3></h3><p></p><div class="cut-list"></div><div class="cut-actions"></div></aside>'
      const stage=body.firstChild,aside=body.lastChild,buttons=aside.lastChild
      stage.dataset.count=visible.length
      if(!tab&&!row)stage.classList.add('sources')
      aside.querySelector('small').textContent=rejected?'Вне монтажа / '+(index+1)+' из '+ids.length:compare?'Выбор режиссёра':'0'+(row+1)+' / 0'+rows.length
      aside.querySelector('h3').textContent=title;aside.querySelector('p').textContent=desc
      visible.forEach((id,k)=>{
        const fig=document.createElement('figure')
        const caption=compare?['Дубль А','Дубль Б'][k]:rejected?'Проба '+String(index+1).padStart(2,'0')+' / '+rows[row][0]:({18:'Герой с выставки',24:'Вокзал Иванова',90:'Собранный кадр',91:'Фрагмент фильма',11:'Улица',12:'Скамейка',13:'В профиль',14:'Со спины',15:'Церковь у вокзала · статичная камера'})[id]||labels[id]
        fig.innerHTML=media(id)+'<figcaption>'+esc(caption)+'</figcaption>'
        stage.append(fig)
        let img=fig.querySelector('img')
        if(img){
          const items=ids.map(j=>({src:art[j].src,name:labels[j]}))
          img.tabIndex=0;img.role='button';img.onclick=()=>document.dispatchEvent(new CustomEvent('view-art',{detail:{items,item:items[k],index:k,title:caption}}))
          img.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();img.click()}}
        }
      })
      if(!compare)rows.forEach(([name,group],i)=>action(aside.querySelector('.cut-list'),(i+1)+'　'+name+(rejected?' ('+group.length+')':''),()=>{row=i;index=0;paint()},i===row))
      if(rejected&&ids.length>1)ids.forEach((id,i)=>action(buttons,String(i+1),()=>{index=i;paint()},index===i))
      if(prompt!==undefined)action(buttons,'Промпт 0'+(prompt+1)+' ↗',()=>{
        const d=document.createElement('dialog');d.className='cut-dialog';d.innerHTML=promptBlock(prompts[prompt]);process.append(d);bindCopy(d);action(d,'Закрыть ×',()=>d.close());d.onclose=()=>d.remove();d.showModal()
      })
      if(compare){
        const vs=[...stage.querySelectorAll('video')]
        const play=action(buttons,'▶ Сравнить вместе',()=>{
          if(vs.some(v=>!v.paused)){vs.forEach(v=>v.pause());return}
          vs.forEach(v=>{v.muted=true;v.currentTime=0;v.play().catch(()=>{})})
        })
        vs.forEach(v=>v.onplay=v.onpause=()=>play.textContent=vs.some(x=>!x.paused)?'Пауза':'▶ Сравнить вместе')
        action(buttons,'Мой выбор →',()=>{stage.querySelectorAll('figcaption')[1].textContent='Дубль Б · мой выбор';aside.querySelector('h3').textContent='Оставил дубль Б';aside.querySelector('p').textContent='Я сверял движение с красной линией на фото. Посмотрите ещё раз, как камера огибает дом и куда выходит в конце.'})
      }
    }
    paint()
  }

  const city=document.getElementById('z-city-prompt');
  if(city && art.length) {
    city.classList.add('fw-section');
    const photos=[19,24,16,20,22,23,25,26,27,28,29,30,31,32,33,34,35];
    city.innerHTML=`<p class="fw-kicker">13 / Практика · Иваново</p><h2 id="z-city-title" class="fw-title">Один дом, разный свет</h2>
      <div class="fw-grid"><div class="fw-visual"><div class="fw-media"><img class="fw-city-photo" alt=""></div>
      <div class="fw-caption"><span class="fw-city-caption"></span><span>Цветопроба</span></div>
      <div class="fw-tabs fw-moods" role="group" aria-label="Свет на цветопробе">${['Исходник','Вечер','Туман','Солнце'].map((m,i)=>`<button type="button" data-mood="${i}">${m}</button>`).join('')}</div>
      <div class="fw-city-bar">
        <label class="fw-select"><span>Иваново</span><select class="fw-photo-select">${photos.map(n=>`<option value="${n}">${esc(labels[n])}</option>`).join('')}</select></label>
        <label class="fw-upload"><span>Загрузить своё фото ↑</span><input type="file" accept="image/jpeg,image/png,image/webp"></label>
      </div>
      <p class="fw-note">Цветопробы используют фильтры браузера. Своё фото остаётся на устройстве.</p></div>
      <div class="fw-aside"><h3>Настройте запрос</h3><p>Выберите детали, которые важно сохранить. Запрос можно перенести вместе с фото в генератор.</p>
      <fieldset class="fw-options"><legend>Сохранить</legend>
        <label class="fw-chip"><input type="checkbox" value="геометрию фасада" checked><span>Фасад</span></label>
        <label class="fw-chip"><input type="checkbox" value="перспективу улицы" checked><span>Перспективу</span></label>
        <label class="fw-chip"><input type="checkbox" value="фактуру материалов"><span>Фактуру</span></label>
      </fieldset>
      <div class="fw-strength-wrap"><span>Сила изменения</span>
        <div class="fw-seg" role="group" aria-label="Сила изменения">
          <button type="button" data-strength="soft" aria-pressed="true">Деликатно</button>
          <button type="button" data-strength="bold" aria-pressed="false">Выразительнее</button>
        </div>
      </div>
      ${promptBlock('')}</div></div>`;
    let mood=0,strengthVal='soft',url;
    const photo=city.querySelector('.fw-city-photo'), select=city.querySelector('.fw-photo-select'), caption=city.querySelector('.fw-city-caption');
    const filters=['none','sepia(.38) saturate(1.42) brightness(.88)','saturate(.52) contrast(.72) brightness(1.2)','contrast(1.32) saturate(1.25)'];
    function update() {
      city.querySelectorAll('[data-mood]').forEach((b,i)=>b.setAttribute('aria-pressed',i===mood));
      city.querySelectorAll('[data-strength]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.strength===strengthVal));
      photo.style.filter=filters[mood];
      const chosen=[...city.querySelectorAll('.fw-options input:checked')].map(el=>el.value);
      const light=['естественный свет','мягкий вечерний свет','лёгкий туман и холодную палитру','контрастный солнечный свет'][mood];
      const strength=strengthVal==='soft'?'Меняй изображение деликатно.':'Добавь выразительные геометрические плоскости в духе авангарда.';
      city.querySelector('.fw-prompt-text').textContent=`Используй моё фото города как основу. ${chosen.length?'Сохрани '+chosen.join(', ')+'. ':''}Покажи ${light}. ${strength} Не добавляй текст и случайные объекты.`;
      city.querySelector('.fw-status').textContent='';
    }
    function pick() {
      if(url){URL.revokeObjectURL(url);url=null}
      photo.src=art[Number(select.value)].src;photo.alt=art[Number(select.value)].name;caption.textContent=labels[Number(select.value)];
    }
    city.querySelectorAll('[data-mood]').forEach(b=>b.onclick=()=>{mood=Number(b.dataset.mood);update()});
    city.querySelectorAll('[data-strength]').forEach(b=>b.onclick=()=>{strengthVal=b.dataset.strength;update()});
    select.onchange=pick;
    photo.tabIndex=0;photo.role='button';photo.title='Рассмотреть фотографию';
    photo.onclick=()=>{const items=url?[{src:url,name:caption.textContent}]:photos.map(id=>({src:art[id].src,name:labels[id]}));const index=url?0:photos.indexOf(Number(select.value));document.dispatchEvent(new CustomEvent('view-art',{detail:{items,index,title:caption.textContent,item:items[index],onChange:i=>{if(!url){select.value=photos[i];pick()}}}}))};
    photo.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();photo.click()}};
    city.querySelector('input[type=file]').onchange=e=>{
      if(!e.target.files[0])return;
      if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(e.target.files[0]);photo.src=url;photo.alt='Своё фото';caption.textContent=e.target.files[0].name;
    };
    city.querySelectorAll('.fw-options input').forEach(el=>el.onchange=update);
    city.querySelector('.fw-prompt-head span').textContent='Промпт / RU';
    bindCopy(city);pick();update();
  }
})();
