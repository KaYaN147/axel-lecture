(()=>{
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
function open(items,index,onChange){
  document.dispatchEvent(new CustomEvent('view-art',{detail:{item:items[index],title:items[index].name,items,index,onChange}}))
}
const rows=all('#z-independence .zi-practice-line')
const artwork=$('#author-work')
if(artwork && rows.length){
 const images=[47,79,88].map((id,i)=>({src:art[id].src,name:['Работа в 3D · сцена на ПК','Два фасада в Великом Новгороде','Обложка к треку · сборка на ПК'][i]}))
 let current=0
 function update(i){current=i;const img=artwork.firstChild;img.classList.remove('reveal');void img.offsetWidth;img.src=images[i].src;img.alt=images[i].name;img.classList.add('reveal')}
 rows.forEach((row,i)=>row.addEventListener('click',()=>update(i)))
 update(0)
 artwork.onclick=()=>open(images,current,i=>rows[i].click())
}
const deskSeries={
 sketches:[
  {src:'media/sketches/01.webp',name:'01 / 07 · Скетчбук — графика, золото и цвет'},
  {src:'media/sketches/02.webp',name:'02 / 07 · Скетчбук — портрет, красная и чёрная тушь'},
  {src:'media/sketches/03.webp',name:'03 / 07 · Скетчбук — анатомия и линия'},
  {src:'media/sketches/04.webp',name:'04 / 07 · Скетчбук — штриховка синей ручкой'},
  {src:'media/sketches/05.webp',name:'05 / 07 · Скетчбук — портрет и формы'},
  {src:'media/sketches/06.webp',name:'06 / 07 · Скетчбук — Ice Cream и персонаж'},
  {src:'art/37.webp',name:'07 / 07 · Скетчбук — быстрые наброски'}
 ],
 formSearch:[
  {src:'media/form-search/02.webp',name:'01 / 02 · Поиск формы — цветовые пробы красками'},
  {src:'media/form-search/01.webp',name:'02 / 02 · Поиск формы — графика в скетчбуке'}
 ],
 monstera:[
  {src:'media/monstera/01.webp',name:'01 / 05 · Живое наблюдение — я с монстерой'},
  {src:'media/monstera/02.webp',name:'02 / 05 · Живое наблюдение — лист монстеры вблизи'},
  {src:'media/monstera/03.webp',name:'03 / 05 · Работа с монстерой — общий план'},
  {src:'media/monstera/04.webp',name:'04 / 05 · Работа с монстерой — крупный план'},
  {src:'media/monstera/05.webp',name:'05 / 05 · Финал — обложка Inspiration Daily'}
 ]
}
const desk=all('#desk .polaroid img')
const works=desk.map(el=>({src:el.src,name:el.alt}))
desk.forEach((el,i)=>{
 el.draggable=false
 let origin
 el.addEventListener('pointerdown',e=>{origin=[e.clientX,e.clientY]})
 const trigger=()=>{
  const key=el.parentElement.dataset.series
  if(key&&deskSeries[key])open(deskSeries[key],0)
  else open(works,i)
 }
 el.parentElement.addEventListener('click',e=>{
   if(e.target.closest('a')){origin=null;return}
   if(origin&&Math.hypot(e.clientX-origin[0],e.clientY-origin[1])<6)trigger()
   origin=null
 })
 el.role='button';el.tabIndex=0;el.title='Увеличить'
 el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();trigger()}}
})
})()
