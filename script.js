(function(){
var KEY="portfolioOM-v6",app=document.getElementById("app"),btn=document.getElementById("editBtn"),
photo=document.getElementById("photo"),file=document.getElementById("file"),editing=false,
nodes=[].slice.call(document.querySelectorAll("[data-k]"));
function load(){try{var s=localStorage.getItem(KEY);return s?JSON.parse(s):{};}catch(e){return {};}}
function save(d){try{localStorage.setItem(KEY,JSON.stringify(d));}catch(e){}}
var data=load();
nodes.forEach(function(n){if(data[n.dataset.k])n.textContent=data[n.dataset.k];});
if(photo&&data.photo)photo.style.backgroundImage="url('"+data.photo+"')";
if(btn)btn.addEventListener("click",function(){
editing=!editing;app.classList.toggle("editing",editing);
nodes.forEach(function(n){n.contentEditable=editing?"true":"false";});
btn.textContent=editing?"Save changes":"Edit portfolio";
if(!editing){nodes.forEach(function(n){data[n.dataset.k]=n.textContent.trim();});save(data);}
});
nodes.forEach(function(n){n.addEventListener("keydown",function(e){if(e.key==="Enter")e.preventDefault();});});
if(photo){
function pick(){file.click();}
photo.addEventListener("click",pick);
photo.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();pick();}});
file.addEventListener("change",function(){var f=file.files[0];if(!f)return;var r=new FileReader();
r.onload=function(){var img=new Image();img.onload=function(){var c=document.createElement("canvas"),w=400,h=500;c.width=w;c.height=h;
var s=Math.max(w/img.width,h/img.height),dw=img.width*s,dh=img.height*s;c.getContext("2d").drawImage(img,(w-dw)/2,(h-dh)/2,dw,dh);
var u=c.toDataURL("image/jpeg",.85);photo.style.backgroundImage="url('"+u+"')";data.photo=u;save(data);};img.src=r.result;};r.readAsDataURL(f);});
}

})();
