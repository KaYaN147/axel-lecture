(()=>{
'use strict';
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const catalog=[
 {
  name:'Midjourney',file:'midjourney.ico',url:'https://www.midjourney.com/',cat:'Изображения',
  purpose:'Поиск стиля, фактуры и света · --sref',
  img:'media/tools/midjourney.webp',pos:'50% 35%',tag:'Пример генерации · Midjourney',
  prompts:[
   'Скульптурная механическая птица из матового гипса и латунных шестерён, боковой студийный свет, глубокий тёмно-зелёный фон, тактильная фактура, без глянца --sref [код стиля]',
   'Тот же образ в графическом ключе: контрастный плакат с ограниченной палитрой (чёрный, бумага, алый), чистый силуэт и воздух вокруг фигуры --ar 16:9'
  ]
 },
 {
  name:'Recraft',file:'recraft.svg',url:'https://www.recraft.ai/',cat:'Изображения',
  purpose:'Графика, вектор, чистый дизайн-стиль и серии',
  img:'media/tools/recraft.webp',pos:'50% 28%',tag:'Официальный пример · Recraft V3',
  prompts:[
   'Персонаж-маскот на стадионе поднимает кубок, мягкий киношный свет, живой мех и фактура ткани, малая глубина резкости, естественные цвета без неонового пересвета.',
   'Собери серию из трёх иллюстраций в одном стиле Recraft: один и тот же персонаж в разных ракурсах, единая толщина контура и ограниченная палитра.'
  ]
 },
 {
  name:'Gemini / Imagen',file:'gemini.svg',url:'https://gemini.google.com/',cat:'Изображения',
  purpose:'Работа по фото-референсу и точное сохранение сцены',
  img:'art/90.webp',pos:'50% 24%',tag:'Мой кадр · Gemini',
  prompts:[
   'Совмести две мои фотографии: героя с макетом города на голове и ночной фасад вокзала Иванова. Сохрани одежду героя, масштаб здания, мокрый асфальт и реальные отражения.',
   'Оставь композицию и архитектуру с исходного фото без изменений. Измени только освещение на мягкие сумерки с тёплым светом в окнах.'
  ]
 },
 {
  name:'ChatGPT',file:'chatgpt.svg',url:'https://chatgpt.com/',cat:'Изображения',
  purpose:'Визуальные концепты, правка по описанию и текст',
  img:'media/tools/chatgpt.webp',pos:'50% 42%',tag:'Пример генерации · ChatGPT (GPT Image)',
  prompts:[
   'Иллюстрация в духе европейского графического романа: человек сидит спиной у окна в комнате, заваленной стопками книг, за окном силуэт большого города. Чёткий контур, спокойный свет.',
   'Поправь только одну деталь на изображении: сделай небо за окном предзакатным и убери лишние рамки на стенах, остальную композицию сохрани.'
  ]
 },
 {
  name:'Grok Imagine',file:'grok.svg',url:'https://grok.com/',cat:'Изображения',
  purpose:'Быстрые и смелые стилевые и фотореалистичные пробы',
  img:'media/tools/grok.webp',pos:'50% 34%',tag:'Пример генерации · Grok Imagine',
  prompts:[
   'Фотореалистичная сюрреалистичная сцена: космонавт верхом на лошади на поверхности Луны, резкий боковой солнечный свет, длинные тени, Земля у горизонта, плёночное зерно.',
   'Сделай более широкий план с низкого ракурса: уменьши фигуру героя, добавь пустое пространство и ощущение масштаба среды.'
  ]
 },
 {
  name:'Kling',file:'kling.png',url:'https://klingai.com/',cat:'Видео',
  purpose:'Оживление кадров, набросков и 3D-сцен',
  img:'art/46.webp',pos:'50% 38%',tag:'Моя проба · оживление 3D',
  prompts:[
   'Оживи мою 3D-сцену. Камера медленно движется вперёд к светящемуся порталу, фигуры на переднем плане едва заметно колышутся. Геометрия монумента и свет стабильны.',
   'Один плавный план без склеек. Сохрани штриховку и контуры исходного рисунка, двигаются только облака и световой акцент в центре.'
  ]
 },
 {
  name:'Seedance 2.5',file:'seedance.svg',url:'https://seed.bytedance.com/en/seedance',cat:'Видео',
  purpose:'Кинематографичная динамика и сложные переходы',
  img:'art/41.webp',pos:'50% 42%',tag:'Моя проба · оживление наброска',
  prompts:[
   'Плавное кинематографичное движение камеры по дуге, выразительный motion blur на движущемся объекте, стабильный фон и чистая смена ракурса без морфинга.',
   'Собери сцену по двум референсам: стартовый и финальный кадр. Переход происходит через движение света и цветовых плоскостей в одном непрерывном плане.'
  ]
 },
 {
  name:'Veo / Runway',file:'runway.png',url:'https://runwayml.com/',cat:'Видео',
  purpose:'Движение камеры и авангардная трансформация города',
  img:'media/vf3.jpg',pos:'50% 24%',tag:'Мой кадр · «Сквозь время»',
  prompts:[
   'Герой идёт вперёд по улице Иванова, камера держит его в центре. За его спиной фасад здания распадается на красные, синие и жёлтые супрематические плоскости, герой остаётся неизменным.',
   'Медленный пролёт камеры вдоль реального фасада без искажения перспективы. Геометрические формы проявляются из окон и плавно исчезают.'
  ]
 },
 {
  name:'ComfyUI',file:'comfy.svg',url:'https://www.comfy.org/',cat:'Контроль',
  purpose:'Локальные пайплайны на нодах, маски и ControlNet',
  img:'media/tools/comfyui.webp',pos:'50% 45%',tag:'Интерфейс нод · ComfyUI',
  prompts:[
   'Повторяемый пайплайн: загрузка референса глубины (Depth / Canny ControlNet) + локальная маска (Inpaint) для правки только фактуры стены без изменения силуэта.',
   'Пакетная проверка одного сида с разными весами LoRA и шагами KSampler — полный контроль над каждым этапом генерации локально на ПК.'
  ]
 },
 {
  name:'Antigravity',file:'antigravity.svg',url:'https://antigravity.google/',cat:'Идея и код',
  purpose:'Агентная разработка сайтов, интерактивов и презентаций',
  img:'media/tools/antigravity.webp',pos:'50% 18%',tag:'Эта презентация · собрано в Antigravity',
  prompts:[
   'Собери интерактивный сайт-презентацию в светлом журнальном стиле: чистая сетка, переключение слайдов с клавиатуры, режим показа и проверка вёрстки на 1280×720 и мобильном.',
   'Добавь интерактивный блок с сохранением чек-листа в браузере, проверь консоль на ошибки и подготовь чистую сборку для публикации в Cloudflare Pages.'
  ]
 },
 {
  name:'Claude',file:'claude.svg',url:'https://claude.ai/',cat:'Идея и код',
  purpose:'Архитектура интерфейса, тексты и чистый код',
  img:'media/site-works.png',pos:'50% 0%',tag:'Мой проект · вёрстка и структура',
  prompts:[
   'Собери галерею работ на HTML, CSS и JavaScript без фреймворков. Слева список проектов, справа крупный просмотр с увеличением и переключением стрелками.',
   'Отредактируй текст выступления: убери канцеляризмы, оставь живую разговорную интонацию и чёткие переходы между слайдами.'
  ]
 },
 {
  name:'ChatGPT / Codex',file:'chatgpt.svg',url:'https://chatgpt.com/',cat:'Идея и код',
  purpose:'Сценарии, раскадровка, наговор голосом в промпт и код',
  img:'media/site-sep.png',pos:'50% 0%',tag:'Мой проект · прототип и промпты',
  prompts:[
   'Я наговорю голосом идею сцены для выставочного видео. Разложи её на три чётких блока для промпта: что сохранить, что двигается и что должно остаться неподвижным.',
   'Сделай интерактивную заставку на Canvas с частицами, которые реагируют на курсор и мягко возвращаются в исходный знак.'
  ]
 }
];

const btn=(target,label,fn)=>{let el=document.createElement('button');el.innerHTML=label;el.onclick=fn;$(target).append(el);return el};
let current,version=0,reset;
function showPrompt(){
 clearTimeout(reset);$('#copy-status').textContent='Скопировать';
 $('#prompt-body').textContent=current.prompts[version];
 $('#variant').textContent='Вариант '+(version+1)+' / '+current.prompts.length+' ↻';
}
function choose(b){
 current=b;version=0;
 all('#models button').forEach(el=>el.setAttribute('aria-pressed',el.dataset.name===b.name));
 $('#model').textContent=b.name;$('#purpose').textContent=b.purpose;$('#service').href=b.url;
 $('#brand-icon').src='brands/'+b.file;
 const ex=$('#example'), tag=$('#example-tag');
 ex.classList.remove('reveal');void ex.offsetWidth;
 ex.src=b.img;ex.alt=b.name+' — '+b.tag;ex.style.objectPosition=b.pos||'50% 50%';
 ex.classList.add('reveal');
 if(tag)tag.textContent=b.tag;
 showPrompt();
}
function group(category){
 all('#categories button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===category));
 $('#models').replaceChildren();
 const items=catalog.filter(b=>b.cat===category);
 items.forEach(b=>{
  let el=btn('#models','<img alt="" src="brands/'+b.file+'"><span>'+b.name+'</span><b>→</b>',()=>choose(b));
  el.dataset.name=b.name;
 });
 choose(items[0]);
}
const categories=['Изображения','Видео','Контроль','Идея и код'];
categories.forEach(c=>btn('#categories',c,()=>group(c)));
group(categories[0]);
$('#variant').onclick=()=>{version=(version+1)%current.prompts.length;showPrompt()};
const demoImg=$('#example');
if(demoImg){
 demoImg.style.cursor='zoom-in';
 demoImg.title='Открыть пример крупно';
 demoImg.onclick=()=>{
  const list=catalog.filter(b=>b.cat===current.cat);
  const idx=list.indexOf(current);
  document.dispatchEvent(new CustomEvent('view-art',{detail:{
   item:{src:current.img,name:current.name+' · '+current.tag},
   title:current.name+' · '+current.tag,
   index:idx,
   items:list.map(x=>({src:x.img,name:x.name+' · '+x.tag}))
  }}));
 };
}
$('#prompt-copy').onclick=async()=>{
 let t=$('#prompt-body').textContent,ok=false;
 try{await navigator.clipboard.writeText(t);ok=true}catch{
 const range=document.createRange();range.selectNodeContents($('#prompt-body'));const s=getSelection();s.removeAllRanges();s.addRange(range);
 try{ok=document.execCommand('copy')}catch{}if(ok)s.removeAllRanges()
 }
 if(t!==$('#prompt-body').textContent)return;
 $('#copy-status').textContent=ok?'Скопировано ✓':'Выделено · Ctrl+C';
 clearTimeout(reset);reset=setTimeout(showPrompt,2500)
};
const dlg=$('#portfolio-window'),pane=$('.window-content');
function live(){
 const frame=document.createElement('iframe');frame.title='Интерактивный сайт Александра Гущина';frame.src='https://kayan147.github.io/';frame.allow='fullscreen';pane.replaceChildren(frame);$('#fallback').textContent='Снимки сайта';
}
function snapshots(){
 pane.innerHTML='<div class="snapshots"><img alt="Снимки сайта axlgch.art"><div></div></div>';
 const view=$('.snapshots img');
 ['sep','works'].forEach((s,i)=>btn('.snapshots div',['Заставка','Портфолио'][i],()=>{view.src='media/site-'+s+'.png'}));
 $('.snapshots button').click();$('#fallback').textContent='К сайту'
}
function expand(on){dlg.classList.toggle('wide',on);$('#expand').textContent=on?'Свернуть':'Развернуть'}
all('[data-live]').forEach(el=>el.onclick=()=>{
 dlg.showModal();expand(false);document.documentElement.classList.add('web-open');navigator.onLine?live():snapshots()
});
$('#reconnect').onclick=live;$('#fallback').onclick=()=>pane.querySelector('iframe')?snapshots():live();
$('#expand').onclick=()=>expand(!dlg.classList.contains('wide'));$('#dismiss').onclick=()=>dlg.close();
dlg.onclose=()=>{pane.replaceChildren();document.documentElement.classList.remove('web-open')};
const decisions=all('.zi-practice-line');
if(decisions.length){
 decisions.forEach((el,i)=>{
  el.tabIndex=0;el.role='button';
  el.onclick=()=>{decisions.forEach(node=>node.setAttribute('aria-pressed',node===el));$('#z-independence')?.style.setProperty('--shot','url("art/'+[47,79,88][i]+'.webp")')};
  el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}}
 });decisions[0].click();
}
const movie=$('#exVid'), vidMeta=$('#video .z-mono');
if(movie && vidMeta){
 const times=document.createElement('div');
 times.id='cue-list';vidMeta.after(times);
 for(let sec of [0,25,50,75]){
  btn('#cue-list',String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0'),()=>{
    movie.currentTime=sec;movie.play().catch(()=>{});
  });
 }
 movie.ontimeupdate=()=>all('#cue-list button').forEach((b,i)=>b.setAttribute('aria-pressed',i===Math.min(3,Math.floor(movie.currentTime/25))));
}
const guideIconMap=[
 ['Qwen','qwen.svg'],['DeepSeek','deepseek.svg'],
 ['ГигаЧат','giga-chat.png'],['Шедеврум','shedevrum.jpg'],['Midjourney','midjourney.ico'],
 ['ComfyUI','comfy.svg'],['Runway','runway.png'],['Kling','kling.png']
];
function guideIcons(){
 all('#servicesList a').forEach(a=>{
  if(a.querySelector('img'))return;
  const hit=guideIconMap.find(([k])=>a.textContent.includes(k));
  if(!hit)return;
  const icon=new Image();icon.alt='';icon.src='brands/'+hit[1];a.prepend(icon);
 });
}
guideIcons();new MutationObserver(guideIcons).observe($('#servicesList'),{childList:true});
})();
