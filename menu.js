const button=document.querySelector('.menu'),nav=document.querySelector('nav')
function toggle(open){
 nav.classList.toggle('open',open)
 button.setAttribute('aria-expanded',String(open))
 button.textContent=open?'Закрыть ×':'Меню ☰'
}
button.onclick=()=>toggle(!nav.classList.contains('open'))
nav.onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);button.focus()}
})
