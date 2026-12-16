(()=>{
const $=q=>document.querySelector(q),pad=n=>String(n).padStart(2,'0')
$('.mast').onclick=e=>{e.preventDefault();$('#toc ol a')?.click()}
const still=(name,title)=>({src:'media/'+name+'.jpg',poster:'media/'+name+'.jpg',name:title})
const dialog=document.createElement('dialog')
dialog.id='inspect';dialog.setAttribute('aria-label','Просмотр фотографий');dialog.innerHTML='<div><strong></strong><button aria-label="Уменьшить">−</button><button aria-label="Увеличить">+</button><button aria-label="Закрыть">×</button></div><section><img autofocus tabindex="-1" draggable="false"></section><footer><button aria-label="Предыдущая фотография">←</button><span aria-live="polite"></span><button aria-label="Следующая фотография">→</button></footer>'
document.body.append(dialog)
const frame=dialog.querySelector('section'),big=frame.firstChild
let scale=1
function zoom(by,atX=frame.clientWidth/2,atY=frame.clientHeight/2){
 const old=scale
 scale=Math.min(5,Math.max(1,scale+by));big.style.width=big.style.height=scale*100+'%'
 frame.scrollTo((frame.scrollLeft+atX)*scale/old-atX,(frame.scrollTop+atY)*scale/old-atY)
 big.style.cursor=scale===1?'zoom-in':'zoom-out'
}
const [out,inside,close,back,forward]=dialog.querySelectorAll('button')
out.onclick=()=>zoom(-.5);inside.onclick=()=>zoom(.5);close.onclick=()=>dialog.close()
big.onclick=e=>{const r=frame.getBoundingClientRect();zoom(scale===1?1:-5,e.clientX-r.left,e.clientY-r.top)}
let photos=[],position=0,changed=null
function display(){
 const a=photos[position],title=a.name||a.title||'Фотография'
 big.src=a.src;big.alt=title;dialog.querySelector('strong').textContent=title
 dialog.querySelector('footer span').textContent=(position+1)+' / '+photos.length
 back.disabled=forward.disabled=photos.length<2
 dialog.querySelector('footer').hidden=photos.length<2
 zoom(0-scale);frame.scrollTo(0,0)
}
function move(delta){if(photos.length<2)return;position=(position+delta+photos.length)%photos.length;display();changed?.(position)}
function inspect(a,title,items,index=0,onChange){
 photos=items?.length?items.map(x=>({...x,name:x.name||x.title||title})): [{...a,name:title}]
 position=Math.max(0,Math.min(index,photos.length-1));changed=onChange;display()
 if(!dialog.open)dialog.showModal()
}
back.onclick=()=>move(-1);forward.onclick=()=>move(1)
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();e.stopPropagation();move(e.key==='ArrowLeft'?-1:1)}})
dialog.addEventListener('close',()=>{photos=[];changed=null})
let touchX=null
frame.addEventListener('touchstart',e=>{touchX=scale===1?e.changedTouches[0].screenX:null},{passive:true})
frame.addEventListener('touchend',e=>{if(touchX!==null){const dx=e.changedTouches[0].screenX-touchX;if(Math.abs(dx)>55)move(dx<0?1:-1)}touchX=null},{passive:true})
document.addEventListener('view-art',e=>inspect(e.detail.item,e.detail.title,e.detail.items,e.detail.index,e.detail.onChange))
const compare=$('#comparison')
compare.innerHTML='<div><button>Знакомые клише</button><button>Что меня зацепило</button></div><div></div>'
const options=compare.querySelectorAll('button')
options.forEach((b,i)=>b.onclick=()=>{
 options.forEach(c=>c.setAttribute('aria-pressed',c===b))
 compare.lastChild.replaceChildren();compare.lastChild.classList.toggle('portrait-set',!!i)
 const ids=i?[56,57,58,59,63]:[60,61,62]
 const images=ids.map(j=>({...art[j],name:b.textContent}))
 for(let j of ids){
 let t=document.createElement('button');t.innerHTML='<img alt="">';t.firstChild.src=art[j].poster;t.setAttribute('aria-label','Рассмотреть пример '+(compare.lastChild.children.length+1));t.onclick=()=>inspect(art[j],b.textContent,images,ids.indexOf(j));compare.lastChild.append(t)
 }
 document.dispatchEvent(new CustomEvent('risks-tab',{detail:{index:i}}))
});options[0].click()
new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)e.target.querySelectorAll('video').forEach(v=>v.pause())})).observe($('#z-sketch'))
})();
