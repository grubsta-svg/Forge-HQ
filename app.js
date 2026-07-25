document.addEventListener("DOMContentLoaded",()=>{
const $=id=>document.getElementById(id);
const pages=document.querySelectorAll(".page");
const navs=document.querySelectorAll(".nav");
navs.forEach(btn=>{
 btn.addEventListener("click",()=>{
  navs.forEach(n=>n.classList.remove("active"));
  btn.classList.add("active");
  pages.forEach(p=>p.classList.add("hidden"));
  const page=$(btn.dataset.page);
  if(page) page.classList.remove("hidden");
 });
});
$("date").textContent=new Date().toDateString();

["focus","project","notes"].forEach(id=>{
 const el=$(id);
 el.value=localStorage.getItem(id)||"";
 el.addEventListener("input",()=>localStorage.setItem(id,el.value));
});

let tasks=JSON.parse(localStorage.getItem("tasks")||"[]");
function render(){
 const list=$("tasksList");
 list.innerHTML="";
 let done=0;
 tasks.forEach((t,i)=>{
  const li=document.createElement("li");
  const cb=document.createElement("input");
  cb.type="checkbox";
  cb.checked=t.done;
  cb.onchange=()=>{tasks[i].done=cb.checked;save();}
  if(t.done) done++;
  li.appendChild(cb);
  li.append(" "+t.text);
  list.appendChild(li);
 });
 $("bar").style.width=(tasks.length?done/tasks.length*100:0)+"%";
}
function save(){localStorage.setItem("tasks",JSON.stringify(tasks));render();}
$("addTask").onclick=()=>{
 const input=$("taskInput");
 if(input.value.trim()){
  tasks.push({text:input.value.trim(),done:false});
  input.value="";
  save();
 }
};
$("resetTasks").onclick=()=>{tasks=[];save();}
render();
});
