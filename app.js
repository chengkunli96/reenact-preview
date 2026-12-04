const tasks=[{name:'Walking',head:'Walk toward the black chair: whole-body locomotion and synchronized labels generated from head-camera video.',room:'Walk toward the sofa: paired robot views generated from room-camera video.'},{name:'Doors & drawers',head:'Move along the kitchen counter and operate a drawer, combining locomotion and articulated-object interaction.',room:'Walk to the wall counter and open a drawer, showing grasping, articulated motion, and physics checks.'},{name:'Pick & place',head:'Pick up the yellow cup and perform the task, showing dexterous grasping and hand–object contact.',room:'Pour water from the mug onto the potted plant in a task-level manipulation re-enactment.'},{name:'Carrying',head:'Pick up a metal carafe from the kitchen counter and carry it to the dining table, re-enacted from head-camera video.',room:'Pick up a metal carafe from the kitchen counter, step back, and walk toward the dining table. Paired renders, depth, and appearance transfer are shown together.'}];
let task=3,view='room';
let quality='preview';
function videoSource(clip){return `assets/${quality==='preview'?'preview/':''}${clip}.mp4`}

const demo=document.querySelector('#demo-video');
function updateDemo(){const id='v'+String(task*2+(view==='head'?1:2)).padStart(2,'0');demo.pause();demo.poster=`assets/${id}.jpg`;demo.dataset.clip=id;demo.src=videoSource(id);demo.load();document.querySelector('#video-id').textContent=id.toUpperCase();document.querySelector('#demo-title').textContent=`${tasks[task].name} · ${view==='head'?'Head-camera':'Room-camera'} input`;document.querySelector('#demo-description').textContent=tasks[task][view];document.querySelector('#download-video').href=`assets/${id}.mp4`;document.querySelectorAll('[data-task]').forEach(b=>{const active=Number(b.dataset.task)===task;b.classList.toggle('active',active);b.setAttribute('aria-pressed',active)});document.querySelectorAll('[data-view]').forEach(b=>{const active=b.dataset.view===view;b.classList.toggle('active',active);b.setAttribute('aria-pressed',active)})}
document.querySelectorAll('[data-task]').forEach(b=>b.addEventListener('click',()=>{task=Number(b.dataset.task);updateDemo()}));document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>{view=b.dataset.view;updateDemo()}));document.querySelectorAll('[data-edit]').forEach(b=>b.addEventListener('click',()=>{const v=document.querySelector('#edit-video');v.pause();v.poster=`assets/${b.dataset.edit}.jpg`;v.dataset.clip=b.dataset.edit;v.src=videoSource(b.dataset.edit);v.load();document.querySelectorAll('[data-edit]').forEach(e=>{e.classList.toggle('active',e===b);e.setAttribute('aria-pressed',e===b)})}));
const hero=document.querySelector('#hero-video'),toggle=document.querySelector('#hero-toggle');function updateHeroButton(){toggle.textContent=hero.paused?'▶':'Ⅱ';toggle.setAttribute('aria-label',hero.paused?'Play hero animation':'Pause hero animation')};toggle.addEventListener('click',()=>{if(hero.paused)hero.play().catch(()=>{});else hero.pause()});hero.addEventListener('play',updateHeroButton);hero.addEventListener('pause',updateHeroButton);if(matchMedia('(prefers-reduced-motion: reduce)').matches){hero.autoplay=false;hero.pause()}updateHeroButton();document.querySelectorAll('video:not(#hero-video)').forEach(v=>v.addEventListener('play',()=>document.querySelectorAll('video').forEach(other=>{if(other!==v)other.pause()})));document.querySelector('.comparison').addEventListener('toggle',e=>{if(!e.target.open)e.target.querySelector('video').pause()});
document.querySelectorAll('button[data-task],button[data-view],button[data-edit]').forEach(b=>{if(!b.hasAttribute('aria-pressed'))b.setAttribute('aria-pressed','false')});

// One quality setting for every research demo; original download links stay unchanged.
document.querySelector('#video-quality').addEventListener('change',e=>{
 quality=e.target.value;
 document.querySelectorAll('video[data-clip]').forEach(v=>{
  const time=v.currentTime, resume=!v.paused;
  v.pause();v.src=videoSource(v.dataset.clip);
  if(time>0||resume){v.preload='metadata';v.addEventListener('loadedmetadata',()=>{v.currentTime=Math.min(time,v.duration||time);if(resume)v.play().catch(()=>{})},{once:true})}
  v.load();
 });
});
// Pause the decorative loop when it is off screen, while retaining its manual controls.
if('IntersectionObserver' in window){
 const visibility=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)hero.pause()}},{threshold:0});
 visibility.observe(hero);
}
