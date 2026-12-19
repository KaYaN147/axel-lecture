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
const desk=all('#desk .polaroid img')
const works=desk.map(el=>({src:el.src,name:el.alt}))
desk.forEach((el,i)=>{
 el.draggable=false
 let origin
 el.addEventListener('pointerdown',e=>{origin=[e.clientX,e.clientY]})
 el.parentElement.addEventListener('click',e=>{
   if(e.target.closest('a')){origin=null;return}
   if(origin&&Math.hypot(e.clientX-origin[0],e.clientY-origin[1])<6)open(works,i)
   origin=null
 })
 el.role='button';el.tabIndex=0;el.title='Увеличить'
 el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();open(works,i)}}
})
})()
