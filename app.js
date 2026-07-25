const pages=document.querySelectorAll('.page');
document.querySelectorAll('.nav').forEach(b=>b.onclick=()=>{
document.querySelector('.nav.active').classList.remove('active');
b.classList.add('active');
pages.forEach(p=>p.classList.add('hidden'));
document.getElementById(b.dataset.page).classList.remove('hidden');
});
date.textContent=new Date().toDateString();
['focus','project','notes'].forEach(id=>{
const e=document.getElementById(id);
e.value=localStorage.getItem(id)||'';
e.oninput=()=>localStorage.setItem(id,e.value);
});
let tasks=JSON.parse(localStorage.getItem('tasks')||'[]');
function save(){localStorage.setItem('tasks',JSON.stringify(tasks));render();}
function render(){
tasksList.innerHTML='';
let done=0;
tasks.forEach((t,i)=>{
let li=document.createElement('li');
let c=document.createElement('input');c.type='checkbox';c.checked=t.done;
c.onchange=()=>{t.done=c.checked;save();}
if(t.done)done++;
li.append(c,' '+t.text);
tasksList.append(li);
});
bar.style.width=(tasks.length?done/tasks.length*100:0)+'%';
}
addTask.onclick=()=>{if(taskInput.value){tasks.push({text:taskInput.value,done:false});taskInput.value='';save();}}
reset.onclick=()=>{tasks=[];save();}
render();
