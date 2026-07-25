document.getElementById('today').textContent=new Date().toDateString();
const pages=document.querySelectorAll('.page');
document.querySelectorAll('.nav').forEach(btn=>{
 btn.onclick=()=>{
  document.querySelectorAll('.nav').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  pages.forEach(p=>p.classList.add('hidden'));
  document.getElementById(btn.dataset.page).classList.remove('hidden');
 };
});
const tasks=[...document.querySelectorAll('.task')];
const notes=document.getElementById('notes');
notes.value=localStorage.getItem('forge_notes')||'';
notes.oninput=()=>localStorage.setItem('forge_notes',notes.value);
const saved=JSON.parse(localStorage.getItem('forge_tasks')||'[]');
tasks.forEach((t,i)=>{t.checked=!!saved[i];t.onchange=save;});
function save(){
 localStorage.setItem('forge_tasks',JSON.stringify(tasks.map(t=>t.checked)));
 document.getElementById('progress').textContent=tasks.filter(t=>t.checked).length+'/'+tasks.length;
}
save();
