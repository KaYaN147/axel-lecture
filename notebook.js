(()=>{
const root=document.querySelector('#notebook'),$=q=>root.querySelector(q)
const names=['Задача','Деталь','Карта','Связи','Пауза','Образ']
let pair=[5,0],page=0
const data=[
['Архитектура','Дом-корабль → нос судна → горизонт','Школа-птица → крыло → взлёт','изгиб Дома-корабля','продолжи линию фасада за край листа'],
['Текстиль','Ситец → набивной рисунок → повтор','Нить → переплетение → маршрут','рисунок ситца','повтори его детали, как узор на ткани'],
['Фабрики','Красный кирпич → модуль → ритм','Станок → такт → пауза','ряд фабричных окон','пропусти один такт в повторяющемся ряду'],
['Река Уводь','Поверхность → отражение → двойник','Рябь → излом → дрожащая линия','отражение улицы в воде','сохрани силуэт и искази только отражение'],
['Вокзал','Платформа → ожидание → встреча','Окно вагона → рамка → смена планов','окно поезда','покажи его через череду проезжающих окон'],
['Человек','Прохожий → шаг → след','Дом → память → то, что несёшь с собой','силуэт прохожего','поменяй масштаб по отношению к человеку'],
['Авангард','Плакат → диагональ → напряжение','Плоскость → сдвиг → новая композиция','красную диагональ','разложи силуэт на три цветовые плоскости'],
['Личная память','Знакомый двор → деталь → история','Старая фотография → тот же ракурс → сегодня','деталь знакомого двора','совмести старый и сегодняшний вид одной улицы']]
root.innerHTML='<nav aria-label="Развороты скетчбука"><strong id="z-sketch-title">04 / Скетчбук</strong></nav>'
function btn(parent,label,fn){let b=document.createElement('button');b.innerHTML=label;b.onclick=fn;parent.append(b);return b}
function select(list,n){Array.from(list.children).forEach((b,i)=>b.setAttribute('aria-pressed',n===i))}
function spread(title,left,right){
 let el=document.createElement('article');el.hidden=true;el.innerHTML='<div><h2>'+title+'</h2>'+left+'</div><div>'+right+'</div>';root.append(el);return el}
function open(ids,i,labels,onChange){const items=ids.map((id,n)=>({...art[id],name:labels[n]}));document.dispatchEvent(new CustomEvent('view-art',{detail:{items,item:items[i],title:labels[i],index:i,onChange}}))}
let a=spread('Как показать Иваново тому, кто здесь никогда не был?', '<p>Что первым приходит вам в голову, когда вы слышите название города?</p><form id="words"><input maxlength="32" aria-label="Ассоциация из зала" placeholder="Слово из зала" required><button>Добавить ↗</button></form><div class="choices"><button id="seed">Мои примеры</button><button id="undoWord" hidden>Убрать последнее</button></div>', '<small>01 / Слова из зала</small><h3 class="cityword">Иваново</h3><div class="wordcloud"></div>')
let audiencePair=null
const words=[],base=data.length
function addWord(v){
 v=v.trim()
 if(!v||words.some(w=>w.toLowerCase()===v.toLowerCase()))return
 words.push(v)
 const b=btn($('.wordcloud'),'',()=>{selectBranch(branch(v));turn(2)})
 b.textContent=v
 $('#undoWord').hidden=false;refresh()
}
function branch(v){
 let i=data.findIndex(d=>d[0].toLowerCase()===v.toLowerCase())
 if(i<0){i=data.length;data.push([v,'Как выглядит «'+v+'»?','Какое воспоминание вызывает это слово?',v,'представь, что «'+v+'» меняет весь город'])}
 return i
}
$('#words').onsubmit=e=>{e.preventDefault();let f=e.target.elements[0];addWord(f.value);f.value='';f.focus()}
$('#seed').onclick=()=>['Человек','Архитектура','Текстиль','Река Уводь'].forEach(addWord)
$('#undoWord').onclick=()=>{let v=words.pop();$('.wordcloud').lastChild?.remove();$('#undoWord').hidden=!words.length;let i=data.findIndex(d=>d[0]===v);if(i>=base){data.splice(i,1);pair=[5,0];current=0}refresh()}
a=spread('Как деталь становится идеей?', '<div class="observations"></div><p class="memory"></p><aside class="detailIdea"></aside>', '<div class="cityView"></div>')
const places=[
 ['Дом-корабль',19,'Длинные балконы идут вдоль закруглённого фасада. Они похожи на палубы.','Если это корабль, куда он поплывёт? На карте соединим архитектуру и Уводь.'],
 ['Вокзал',24,'Круглые окна в дверях похожи на рамки для портретов.','Кто появится в каждом окне? Соединим вокзал и человека.'],
 ['Уводь',28,'Вода собирается в складки, как ткань. А Иваново известно своим ситцем.','Что, если по руслу реки потечёт ткань? Соединим Уводь и текстиль.']]
places.forEach(([title,id,detail,idea],i)=>btn($('.observations'),title,()=>{
 select($('.observations'),i);$('.memory').textContent=detail;$('.detailIdea').textContent=idea
 $('.cityView').replaceChildren();imageButton($('.cityView'),art[id].src,title)
}))
$('.observations button').click()
a=spread('Карта ассоциаций','<div class="branches"></div>','<small>03 / Ветка ассоциаций</small><h3 class="branchName"></h3><div class="twigs"></div><div class="choices"><button id="take">Взять в пару →</button></div><p class="picked"></p>')
$('.branches').addEventListener('dragstart',e=>{if(e.target.matches('button'))e.dataTransfer.setData('text/plain',String([...$('.branches').children].indexOf(e.target)))})
$('.branches').addEventListener('dragover',e=>e.preventDefault())
$('.branches').addEventListener('drop',e=>{
 e.preventDefault()
 let from=Number(e.dataTransfer.getData('text/plain')),to=[...$('.branches').children].indexOf(e.target)
 if(data[from]&&data[to]&&from!==to){pair=[from,to];current=to;refresh();turn(3)}
})

let current=0
function selectBranch(i){
 current=i;select($('.branches'),i);$('.branches strong')?.removeAttribute('aria-pressed');$('.branchName').textContent=data[i][0];$('.twigs').replaceChildren()
 data[i].slice(1,3).forEach(t=>{let p=document.createElement('p');p.textContent=t;$('.twigs').append(p)})
}
$('#take').onclick=()=>{audiencePair=null;if(!pair.includes(current))pair=[pair[1],current];else pair=[pair.find(x=>x!==current),current];refresh()}
a=spread('А если соединить?', '<div class="pairs"></div><button id="heroPair">Человек + архитектура</button><button id="backPair" hidden>Вернуть пару зала</button>', '<small>04 / Эскиз кадра</small><h3 class="combo"></h3><div class="montage"></div><p class="proposal"></p><div class="choices"><button id="imagine">Соединить →</button><button id="comparePair">Сравнить ↗</button></div>')
const captions=[
'Фасад Дома-корабля распускается в полотно цветного ситца.',
'Фабричные трубы вырастают над жилым кварталом.',
'Дом-корабль отходит от берега Уводи.',
'Балконы дома продолжаются в здании вокзала.',
'Человек несёт город на плечах. Вместо головы — знакомый дом.',
'Изгиб фасада распадается на круги и диагонали.',
'Старая фотография находит своё место на сегодняшней улице.',
'Из окон фабрики тянется цветная ткань.',
'Вода в Уводи превращается в складки ситца.',
'От дверей вокзала по рельсам стелется ткань.',
'Улицы Иванова складываются в узор на платье.',
'Геометрия плаката переходит на ткань.',
'Семейные фотографии сшиты в одно одеяло.',
'Отражения фабричных труб вытягиваются в нити.',
'Поезд связывает вокзал и фабрику в одно здание.',
'В силуэте работницы загораются окна фабрики.',
'Ритм труб и станков превращается в плакат.',
'Рабочие со старой фотографии возвращаются к фабрике.',
'Вокзал плывёт по Уводи.',
'В отражении человека проступают городские огни.',
'Рябь раскладывает город на цветные фигуры.',
'Семейные фотографии становятся бумажными корабликами.',
'Вся история вокзала уместилась в одном объятии.',
'Фасад вокзала рассыпается на круги и стрелки.',
'Из открытого чемодана появляется двор детства.',
'Портрет человека собран из цветных плоскостей.',
'На берегу встречаются взрослый и его детство.',
'Фотография из детства превращается в авангардный плакат.']
const refs=[19,19,19,24,19,19,19,28,28,24,28,24,28,28,24,28,28,28,24,19,28,28,24,24,24,19,28,19]
function indexOfPair(){
 const [i,j]=pair.slice().sort((a,b)=>a-b)
 return j<8?i*(15-i)/2+j-i-1:-1
}
function idea(){return captions[indexOfPair()]||'Как показать оба слова в одном кадре? Сформулируйте свой вариант вместе с залом.'}
function imageButton(box,src,name){
 const item={src,name}
 const b=btn(box,'<img alt=""><span>⤢</span>',()=>document.dispatchEvent(new CustomEvent('view-art',{detail:{items:[item],index:0,item,title:name}})))
 b.className='bookpic';b.firstChild.src=src;b.firstChild.alt=name
}
function paintPair(){
 const n=indexOfPair(),box=$('.montage')
 box.replaceChildren()
 const src=art[refs[n]??19].src
 if(n>=0)imageButton(box,revealed?'media/pairs/'+n+'.webp':src,revealed?idea():'Фотография Иванова')
 $('.proposal').textContent=n<0?'Для слов из зала придумайте сцену сами или выберите две основные ветки.':revealed?idea():'Что изменится на фотографии, если соединить эти слова?'
 $('.montage').previousElementSibling.previousElementSibling.textContent=revealed?'04 / ИИ-иллюстрация':n<0?'04 / Идея зала':'04 / Фото Иванова'
 $('#comparePair').hidden=n<0||!revealed;$('#imagine').hidden=n<0
 $('#imagine').textContent=revealed?'Вернуть фотографию':'Показать ИИ-иллюстрацию →'
 const preview=$('.pairResult');preview.replaceChildren()
 if(n>=0)imageButton(preview,'media/pairs/'+n+'.webp',idea())
 else preview.textContent='Идея зала'
 $('.finalIdea').textContent=idea()
}

let revealed=false
function refresh(){
 revealed=false
 $('#backPair').hidden=!audiencePair
 words.forEach(branch)
 for(const q of ['.branches','.pairs']){
 const box=$(q);box.replaceChildren()
 data.forEach(([n],i)=>{let b=btn(box,'',()=>{if(q==='.branches')selectBranch(i);else if(!pair.includes(i)){pair=[pair[1],i];refresh()}});b.textContent=n;if(q==='.branches'){if(i<8){b.style.gridColumn=i%2?'3':'1';b.style.gridRow=[1,1,2,2,4,4,5,5][i]}else b.style.gridColumn='span 3';b.draggable=true;b.title='Перетащите на другое слово, чтобы соединить'}if(q==='.pairs')b.setAttribute('aria-pressed',pair.includes(i))})
 if(q==='.branches'){let center=document.createElement('strong');center.textContent='Иваново';box.append(center)}
 }
 selectBranch(current)
 const title=pair.map(i=>data[i][0]).join(' + ')
 for(let q of ['.picked','.combo','.finalPair','.pausePair'])$(q).textContent=title
 $('.proposal').textContent='Какой кадр вы себе представили?'
 paintPair()
}
$('#heroPair').onclick=()=>{if(!pair.includes(0)||!pair.includes(5))audiencePair=pair.slice();pair=[5,0];refresh()}
$('#backPair').onclick=()=>{pair=audiencePair;audiencePair=null;refresh()}
$('#imagine').onclick=()=>{revealed=!revealed;paintPair()}
a=spread('Зачем откладывать рисунок?', '<p>На поиск идеи я обычно оставляю два-три дня. Иногда после прогулки вижу в наброске то, чего вчера не замечал.</p><aside>Такую паузу называют инкубацией. Она может помочь, но у каждого свой ритм.</aside><small>Наша пара</small><p class="pausePair"></p>', '<small>05 / Если мысль застряла</small><div class="breaks"></div><p class="tip"></p>')
;[['Погружение','Соберите три фотографии одной улицы. Что повторяется на всех трёх?'],['Поиск','Набросайте десять разных решений. Первое, самое очевидное, пока отложите.'],['Пауза','Закройте скетчбук. Пройдитесь знакомым маршрутом или займитесь простым делом.'],['Новая связь','Посмотрите на пару свежим взглядом. А если поменять местами героя и фон?'],['Проверка','Покажите набросок без пояснений. Что человек увидел первым?']].forEach(([n,t],i)=>btn($('.breaks'),'0'+(i+1)+'　'+n,()=>{select($('.breaks'),i);$('.tip').textContent=t}))
$('.breaks').children[2].click()
a=spread('Что мы придумали?', '<h3 class="finalPair"></h3><div class="pairResult"></div><p class="finalIdea"></p>', '<small>06 / Кадр из «Сквозь время»</small><h3>Человек + город</h3><div class="filmResult"></div><p>В фильме я сделал город частью героя. Вместо головы у него целый квартал.</p><div class="choices"><button id="extras">Другие опыты ↗</button><button id="takes">Сравнить дубли ↗</button></div>')
imageButton($('.filmResult'),'media/vf3.jpg','Кадр из «Сквозь время»')
refresh()
a=spread('Один вечер<br>на пробы','<div class="modes"></div><p class="how"></p><div class="choices cliplist"></div>','<div class="motion"></div>')
const sets=[[39,40,41,42,44,45],[46],[36]]
const previews=new Map()
function preview(id){
 if(!previews.has(id)){
  const v=document.createElement('video')
  const manual=id===36
  v.controls=manual;v.muted=!manual;v.loop=!manual;v.playsInline=true;v.setAttribute('webkit-playsinline','');v.preload='auto'
  v.poster=art[id].poster;v.src=art[id].src
  previews.set(id,v)
 }
 return previews.get(id)
}
function startPreview(v){
 if(v.controls)return
 v.play().catch(()=>{if(v.isConnected&&v.closest('dialog[open]'))v.onclick=()=>v.play().catch(()=>{})})
}
function clip(k,i){
 const box=$('.motion'),id=sets[k][i];box.querySelector('video')?.pause()
 const v=preview(id)
 box.replaceChildren(v)
 if(box.closest('dialog[open]'))startPreview(v)
 if(k===1){box.insertAdjacentHTML('beforeend','<img src="'+art[47].src+'" alt="Исходный рендер"><label>Видео <input type=range value=50 aria-label="Сравнение с 3D"> 3D</label>');const r=box.querySelector('input');r.oninput=()=>box.querySelector('img').style.clipPath='inset(0 '+(100-r.value)+'% 0 0)';r.oninput()}
 select($('.cliplist'),i)
}
function mode(k){select($('.modes'),k);$('.how').textContent=['Выберите рисунок.','Сдвигайте границу между анимацией и исходной 3D-сценой.','Я заметил красный фонарик среди веток и воссоздал эту сцену в Blender. А с помощью ИИ превратил её в ночную историю с крошечным героем и светящимися огоньками.'][k];$('.cliplist').replaceChildren();if(!k)sets[k].forEach((id,i)=>btn($('.cliplist'),'<img src="'+art[id].poster+'" alt="Рисунок '+(i+1)+'">',()=>clip(k,i)));clip(k,0)}
;['Ожившие рисунки','Из 3D в видео','Фонарик во дворе: 3D и ИИ'].forEach((t,i)=>btn($('.modes'),t,()=>mode(i)));mode(0)
a=spread('Какой дубль оставить?','<p>Проследите за углом дома. Где камера точнее повторяет траекторию?</p>','<p class="decision">Сначала выберите сами, затем откройте мой вариант.</p>')
;[0,1].forEach((id,i)=>{let side=a.children[i];side.insertAdjacentHTML('beforeend','<video controls muted playsinline poster="'+art[id].poster+'" src="'+art[id].src+'"></video>');btn(side,'Выбираю '+(i?'Б':'А'),()=>{a.querySelectorAll('button.pick').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$('.decision').textContent='Ваш выбор — '+(i?'Б':'А')+'. Теперь можно сравнить.';answer.hidden=false}).className='pick'})
const answer=btn(a.lastChild,'Мой выбор →',()=>{$('.decision').textContent='Я выбрал Б. Сравните, как начинается движение и куда уходит край здания в конце.';answer.hidden=true});answer.hidden=true

const comparison=document.createElement('dialog')
comparison.id='photoCompare'
root.append(comparison)
comparison.innerHTML='<button>Закрыть ×</button><div><figure><figcaption>Фотография Иванова</figcaption><img alt="Фотография Иванова"></figure><figure><figcaption>ИИ-иллюстрация</figcaption><img alt="Иллюстрация по фотографии"></figure></div>'
comparison.firstChild.onclick=()=>comparison.close()
$('#comparePair').onclick=()=>{let n=indexOfPair(),imgs=comparison.querySelectorAll('img');imgs[0].src=art[refs[n]].src;imgs[1].src='media/pairs/'+n+'.webp';comparison.showModal()}
const extra=document.createElement('dialog')
extra.id='bookExtra'
root.append(extra)
const close=btn(extra,'Закрыть ×',()=>extra.close())
const bonus=Array.from(root.children).filter(el=>el.tagName==='ARTICLE').slice(6)
bonus.forEach(el=>extra.append(el))
function showExtra(i){bonus.forEach((el,j)=>el.hidden=i!==j);extra.showModal();if(i===0){startPreview($(".motion video"));sets.flat().forEach(preview)}}
$('#extras').onclick=()=>showExtra(0)
$('#takes').onclick=()=>showExtra(1)
extra.onclose=()=>extra.querySelectorAll('video').forEach(v=>v.pause())
const host=new URLSearchParams(location.search).has('speaker')?window.opener:null
window.reportBook=()=>host?.postMessage({type:'lecture:book',index:page},'*')
function turn(i,send=true){
 if(!Number.isInteger(i)||!names[i])return
 if(comparison.open)comparison.close();if(extra.open)extra.close();const prev=page
 root.querySelectorAll('video').forEach(v=>v.pause());page=i
 root.querySelectorAll(':scope > article').forEach((el,k)=>{
  el.hidden=k!==i
  el.classList.remove('turn-next','turn-prev')
  if(k===i&&prev!==i){void el.offsetWidth;el.classList.add(i>prev?'turn-next':'turn-prev')}
 })
 root.querySelectorAll('nav button').forEach((el,k)=>el.setAttribute('aria-pressed',k===i))
 if(send)window.reportBook()
}
names.forEach((n,i)=>btn($('nav'),n,()=>turn(i)));turn(0,false)
window.addEventListener('message',e=>{if(host&&e.source===host&&e.data?.type==='lecture:book')turn(e.data.index,false)})
function step(d,e){if(!root.closest('.active')||document.querySelector('dialog[open]')||!document.querySelector('#toolkitModal').hidden||!document.querySelector('#toc').hidden||!names[page+d])return;e.preventDefault();e.stopImmediatePropagation();turn(page+d)}
document.addEventListener('keydown',e=>{if(e.target?.matches?.('textarea,input,video')&&root.contains(e.target)){e.stopPropagation();return}if(['ArrowLeft','ArrowRight'].includes(e.key))step(e.key==='ArrowRight'?1:-1,e)},true)
;['prevBtn','nextBtn'].forEach((id,i)=>document.getElementById(id).addEventListener('click',e=>step(i?1:-1,e),true))
})()
