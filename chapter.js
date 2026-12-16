(()=>{
const root=document.querySelector('#pathArchive')
root.className='chapter'
const pages=[
['Обо мне','Александр<br><em>Гущин</em>','Я расписывал фасады в разных городах России. Сейчас работаю с иллюстрацией, 3D и видео.','portrait',78,'shchukino'],
['Таврида','Таврида.АРТ','С 2017 по 2021 год я восемь раз ездил на «Тавриду». Здесь я получил грант на фестиваль граффити в Иванове.',65,66,67],
['Сочи','Фестиваль молодёжи','В 2017 году я участвовал во Всемирном фестивале молодёжи и студентов в Сочи.',68,64],
['Иваново','Дай цвета!','На грант Росмолодёжи я организовал в Иванове фестиваль граффити. В День города мы рисовали на глазах у зрителей.',70,71,69],
['Москва','КЦ «Щукино»','В Москве я расписывал культурный центр в рамках проекта Моспродюсера «Контуры культуры».','shchukino-process.png','shchukino'],
['Великий Новгород','Крестецкая строчка','Крестецкая строчка — сквозная вышивка из Новгородской области. На фасаде тонкие нити стали белыми линиями высотой в несколько этажей. Так узор, который обычно рассматривают вблизи, виден с другого конца улицы.',78,77],
['Великий Новгород','Страницы истории','На Нехинской улице мы расписали два девятиэтажных дома. Оба мурала посвящены Николаю Миклухо-Маклаю.',76,79],
['Кировск','Старый вокзал','В Кировске мы с командой Марии Хардиковой расписали заброшенный вокзал. В пустых проёмах появились лица. Моя работа — портрет внутри здания. О проекте сняли фильм «Вокзал для…».',81,83,84,82,80],
['Дальше','От росписей<br><em>к генерациям<br>с ИИ</em>','В росписях я работал с фасадами. Для фильма «Сквозь время» я взял фотографии города и с помощью нейросетей оживил здания.','vf3','vf2','vf4']]
root.innerHTML='<nav aria-label="Мой путь"></nav><article></article>'
const nav=root.firstChild,stage=root.lastChild
let active=0
function show(i){
 active=i
 const [city,title,desc,...ids]=pages[i],intro=i===0||i===8
 root.dataset.spread=i===8?6:i===0?0:'project'
 root.dataset.layout=['intro','festival','pair','ivanovo','moscow','wall','walls','kirov','end'][i]
 Array.from(nav.children).forEach((el,k)=>el.setAttribute('aria-pressed',(i===6?5:i)===Number(el.dataset.page)))
 const items=ids.map((id,j)=>({src:typeof id==='string'?'media/'+(id.endsWith('.png')?id:id+'.jpg'):art[id].src,name:i===0?['Александр Гущин','Великий Новгород','Москва'][j]:i===4?['КЦ «Щукино» · В процессе','КЦ «Щукино» · Готовая роспись'][j]:i===8?'Сквозь время':id===67?'Грант на «Дай цвета!»':title}))
 stage.innerHTML='<header><div><small>0'+(i+1)+' / 09　 '+(i===0?'Художник и графический дизайнер':i===8?'Цифровое творчество':city)+'</small><h2 id="t-bio">'+title+'</h2></div><p>'+desc+'</p><button class="advance">'+(intro?(i?'К инструментам':'Мои проекты'):'')+' <span>→</span></button></header><div class="prints"></div>'
 stage.querySelector('.advance').ariaLabel='Дальше'
 stage.querySelector('.advance').onclick=()=>i===8?document.querySelector('#nextBtn').click():show(i+1)
 if(i===5||i===6){
 const choices=document.createElement('div')
 choices.className='wall-links'
 ;['Крестецкая строчка','Миклухо-Маклай'].forEach((label,k)=>{
 const button=document.createElement('button')
 button.textContent=label
 button.setAttribute('aria-pressed',i===5+k)
 button.onclick=()=>show(5+k)
 choices.append(button)
 })
 stage.querySelector('small').after(choices)
 }
 items.forEach((item,j)=>{
 let b=document.createElement('button');b.innerHTML='<img alt=""><i>↗</i>';b.firstChild.src=item.src;b.firstChild.alt=item.name;b.style.setProperty('--j',j)
 if(i===7)b.dataset.photo=ids[j]
 b.onclick=()=>document.dispatchEvent(new CustomEvent('view-art',{detail:{items,index:j,item,title:item.name}}))
 stage.lastChild.append(b)
 })
 if(nav.scrollWidth>nav.clientWidth)nav.scrollLeft=nav.querySelector('[aria-pressed=true]').offsetLeft-nav.offsetLeft-15
}
pages.forEach(([label],i)=>{if(i===6)return;let b=document.createElement('button');b.dataset.page=i;b.textContent=label;b.onclick=()=>show(i);nav.append(b)})
document.addEventListener('keydown',e=>{
 if(!root.closest('.active')||document.querySelector('dialog[open]')||!document.querySelector('#toolkitModal').hidden||!document.querySelector('#toc').hidden||e.altKey||e.ctrlKey)return
 const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0
 if(d&&pages[active+d]){e.preventDefault();e.stopImmediatePropagation();show(active+d)}
},true)
show(0)
})()
